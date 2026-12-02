# Runbook

How the API is provisioned, deployed, checked and rolled back on AWS, and, at the end, how it runs
anywhere: [local development](#local-development), [configuration](#configuration),
[the scripts](#project-key-and-admin-scripts) and [the scheduled jobs](#scheduled-jobs).

Account ids, the state bucket, the distribution id and the database endpoints are written as
`<placeholders>`: the filled-in values live with the operator, never in this public repository.

## What runs where

| Piece                                  | Where                                                                                                                                                           |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTTP function `pyxis-api`              | Lambda in sa-east-1, container image from ECR, behind a public Function URL                                                                                     |
| Migration function `pyxis-api-migrate` | Same image, `dist/lambda/migrate-entry.handler`; invoked by the deploy script                                                                                   |
| CloudFront distribution                | In front of the Function URL; adds the `x-origin-verify` secret header; serves `api.pyxis-analytics.dev` and, while clients move, `api.pyxis.samuelsantana.dev` |
| Configuration                          | Parameter Store under `/pyxis-api/app/` (HTTP) and `/pyxis-api/migrate/` (migrations)                                                                           |
| Database                               | Neon, São Paulo; the HTTP function connects as `pyxis_app` through the pooler, migrations as the owner on the direct host                                       |

| Jobs function `pyxis-api-jobs` | Same image, `dist/lambda/jobs-entry.handler`; run daily at 06:00 UTC by the EventBridge schedule `pyxis-api-retention`, and on Mondays at 11:00 UTC by `pyxis-api-weekly-digest` with `{"job":"weekly-digest"}`, as the application role; reads `/pyxis-api/jobs/` |

The daily job deletes events older than 13 months (per project, 10,000 rows at a time), then
expired or revoked dashboard sessions and expired sign-in codes. A failed step does not skip the
others, but fails the run, and the scheduler retries it twice within the hour.

CloudFront forwards to the function only the paths listed in `infra/edge-paths.json` (`/v1/*`,
`/health`, `/mcp`, `/oauth/*` and `/.well-known/oauth-*`). Every other path gets the API's own
`404` body from the CloudFront Function `<project>-unknown-path`, so a scanner asking for
hundreds of paths that do not exist never starts the function. A route added outside those
prefixes needs its pattern in that file and a `terraform apply`; the e2e test
`edge-paths.e2e-spec.ts` fails until the file covers every route the application registers. To
check the edge answers, look for the missing `x-amzn-requestid` header (only the function sets
it):

```bash
curl -s -D - https://<api_domain>/wp-login.php | grep -ci x-amzn-requestid
```

## First-time setup

1. **Provisioning identity.** A role `pyxis-api-terraform` holding the permissions, scoped to the
   `pyxis-api` prefix and to sa-east-1, and a user `pyxis-api-deployer` that may only assume it.
   The three documents are in [`docs/iam/`](iam/): replace `<account-id>` in each, then create
   them as an administrator (AWS CloudShell keeps the administrator's keys off your machine):

   ```bash
   aws iam create-user --user-name pyxis-api-deployer
   aws iam create-role --role-name pyxis-api-terraform \
     --assume-role-policy-document file://docs/iam/pyxis-api-terraform-trust.json
   aws iam create-policy --policy-name pyxis-api-terraform \
     --policy-document file://docs/iam/pyxis-api-terraform-policy.json
   aws iam attach-role-policy --role-name pyxis-api-terraform \
     --policy-arn arn:aws:iam::<account-id>:policy/pyxis-api-terraform
   aws iam put-user-policy --user-name pyxis-api-deployer --policy-name assume-pyxis-api-terraform \
     --policy-document file://docs/iam/pyxis-api-deployer-assume.json
   ```

   The role trusts the user, so the user comes first; IAM can take a few seconds to see it. Create
   the user's access key in the console and store it with `aws configure --profile
pyxis-api-deployer`; never paste it anywhere else. Terraform runs with that profile and assumes
   the role itself; the scripts and the CLI commands below use a profile that assumes it, in
   `~/.aws/config`:

   ```ini
   [profile pyxis-api]
   role_arn = arn:aws:iam::<account-id>:role/pyxis-api-terraform
   source_profile = pyxis-api-deployer
   region = sa-east-1
   ```

2. **State bucket** `pyxis-api-tfstate-<account-id>` in sa-east-1, versioned, encrypted, public
   access blocked, created outside Terraform.
3. **Local Terraform files**, both ignored by git:

   ```bash
   cp infra/backend.example.hcl infra/backend.hcl          # fill in <account-id>
   cp infra/terraform.tfvars.example infra/terraform.tfvars
   ```

   `terraform.tfvars` takes the role, the API's domain (`api_domain`), the dashboard's origin
   (`dashboard_origin`), the sender of the e-mails (`mail_from`) and the address that receives the
   alarms (`alert_email`). None of them has a default: the first apply requests the certificate
   for `api_domain`, and the API accepts sign-ins from `dashboard_origin` only. `support_email` is
   optional: the address every e-mail names in its footer and sends replies to.

4. **Application role.** As the database owner (Neon's SQL editor or `psql`), create the role the
   API connects as. Create it in SQL rather than in Neon's roles page, which would make it a member
   of `neon_superuser`:

   ```sql
   CREATE ROLE pyxis_app WITH LOGIN PASSWORD '<a long random password>';
   ```

   The migrations refuse to run without it, and grant it row access to every table.

5. **First image.** The functions need an image to point at:

   ```bash
   aws ecr create-repository --repository-name pyxis-api --region sa-east-1 --profile pyxis-api
   scripts/deploy-lambda.sh --image-only     # prints the tag; put it in terraform.tfvars
   ```

6. **Apply**, letting Terraform own the repository first:

   ```bash
   cd infra
   export AWS_PROFILE=pyxis-api-deployer
   terraform init -backend-config=backend.hcl
   terraform import aws_ecr_repository.api pyxis-api
   terraform plan -out plan.tfplan && terraform apply plan.tfplan && rm plan.tfplan
   terraform output -raw cloudfront_domain
   unset AWS_PROFILE
   ```

7. **Parameter values**, in the Parameter Store console (Terraform created placeholders and never
   reads the values back): `/pyxis-api/app/DATABASE_URL` (pooler host, `pyxis_app`,
   `sslmode=verify-full`), `/pyxis-api/app/EDGE_SHARED_SECRET` (a long random value),
   `/pyxis-api/app/RESEND_API_KEY` (a Resend key allowed to send only),
   `/pyxis-api/jobs/DATABASE_URL` (the same value as `/pyxis-api/app/DATABASE_URL`),
   `/pyxis-api/jobs/RESEND_API_KEY` (the same value as `/pyxis-api/app/RESEND_API_KEY`; rotate both),
   `/pyxis-api/migrate/MIGRATION_DATABASE_URL` (direct host, owner, `sslmode=verify-full`),
   `/pyxis-api/app/SLACK_WEBHOOK_KEYS` and `/pyxis-api/jobs/SLACK_WEBHOOK_KEYS` (the same value:
   `1:` and 32 random bytes in base64, which seal the Slack webhooks; until it is set the Slack
   routes answer 503).
   `DASHBOARD_ORIGIN` and `MAIL_FROM` are plain parameters Terraform sets from its variables, for
   the HTTP and the jobs functions; the e-mails link to `DASHBOARD_ORIGIN` and load their logo
   from it, and the domain of `MAIL_FROM` must be verified in Resend before the first sign-in.
8. **Edge secret in CloudFront.** In the distribution's origin, set the `x-origin-verify` custom
   header to the same value as `EDGE_SHARED_SECRET`. Terraform ignores the origin from then on.
   Until both hold the same value, every request through CloudFront answers 403 by design.
9. **Migrate and deploy.** `api_domain` does not answer yet, so point the script's closing health
   check at the distribution:

   ```bash
   API_HOST=<cloudfront_domain output> scripts/deploy-lambda.sh
   ```

   From the next deploy on, `API_HOST=<api_domain>`. Then confirm the alarm subscription: AWS
   emails `alert_email` a link, and the SNS topic `pyxis-api-alerts` delivers nothing until it is
   clicked.

10. **Domain.** Add the certificate's validation CNAMEs (`terraform output
certificate_validation_record`, one per domain) and keep a CAA record allowing `amazon.com` on
    each apex that has CAA records. Once the certificate is issued, set `api_domain_enabled = true`,
    apply, and add a CNAME from `api_domain` and from each of `api_domain_aliases` to `terraform
output cloudfront_domain`.

### Moving the API to another domain

Set the new domain as `api_domain` and keep the current one in `api_domain_aliases`. Terraform
creates a certificate for both before replacing the old one, so:

1. `terraform apply -target=aws_acm_certificate.api` creates the new certificate. It then fails to
   delete the old one, still in use by the distribution (`ResourceInUseException`, after about ten
   minutes of retries); that is expected, and the full apply removes it later.
2. Add the new domain's validation CNAME (`terraform output certificate_validation_record`; the
   names already validated in this account keep their record).
3. Check CAA before ACM does. Every name in the certificate, and each of its parents, must allow
   `amazon.com` or have no CAA records. A parent that is a CNAME answers with its target's CAA
   records: a dashboard name pointing at a host's CNAME can forbid Amazon for the API's name below
   it. Make such a parent an ALIAS or an A record instead. A certificate that failed (`CAA_ERROR`)
   never revalidates: `terraform apply -replace=aws_acm_certificate.api`.
4. Run the full apply: the distribution then answers on every name.
5. Add the new domain's CNAME to the distribution, check `/health` on every name, and only then
   point the clients at it. Drop the old domain from `api_domain_aliases` once nothing calls it.

## Deploy

```bash
scripts/deploy-lambda.sh
```

From a clean working tree on a commit already in `origin/main`. It builds and pushes the image,
runs the migrations, updates the HTTP function only if they succeed, and checks `/health`.
Merging a pull request never deploys. The repository's tags are immutable, so when the commit's
image is already in ECR the script skips the build and the push and deploys that image: running
it again on the same commit, after a failed migration or to recycle the functions, needs no other
command.

## Checks after a deploy

```bash
curl -s https://api.pyxis-analytics.dev/health                       # {"status":"ok"}
curl -s -o /dev/null -w '%{http_code}\n' "$(terraform -chdir=infra output -raw function_url)health"   # 403
aws logs tail /aws/lambda/pyxis-api --since 15m --profile pyxis-api | grep -E 'client_ip.sources|database.role_ok'
```

`client_ip.sources` must show `"cloudfrontViewerAddress":true`, `"cloudfrontViewerAsn":true` and
`"resolvedFrom":"header"` (without the network header nothing is refused as data center traffic);
`database.role_ok` confirms the function connects as the least-privilege role. A batch sent from
an allowed origin must store a row whose `country`, `region` and `region_name` are filled, which
proves `CloudFront-Viewer-Country` and `CloudFront-Viewer-Country-Region(-Name)` arrive. Send it
from a browser outside AWS: CloudFront sets no region for requests from AWS's own network.

## Alarms

Every alarm e-mails `alert_email` through the SNS topic `pyxis-api-alerts`, once when it fires
and once when it clears; the throttles alarm only when it fires.

| Alarm                                     | Fires when                                                                   |
| ----------------------------------------- | ---------------------------------------------------------------------------- |
| `pyxis-api-unhandled-errors`              | 5 or more requests end in an unexpected 500 within five minutes              |
| `pyxis-api-function-errors`               | 3 or more HTTP function invocations fail or time out in five minutes         |
| `pyxis-api-function-throttles`            | 10 or more throttled requests in each of three five-minute periods in a row  |
| `pyxis-api-jobs-function-errors`          | A jobs function invocation fails or times out (a daily step, digest, export) |
| `pyxis-api-daily-jobs-missed`             | No daily run logged `jobs.daily_done` within 26 hours                        |
| `pyxis-api-daily-job-step-failures`       | A step of the jobs function logs its failure (see The daily jobs)            |
| `pyxis-api-database-size`                 | The database passes 70% of the 1 GB of a free Neon branch                    |
| `pyxis-api-rejected-sign-in-codes`        | 20 wrong sign-in codes within 15 minutes                                     |
| `pyxis-api-refused-sign-in-code-requests` | 5 refused code requests within an hour                                       |
| `pyxis-api-repeated-trials`               | A card starts a free trial already started by another account                |
| `pyxis-api-refund-failures`               | A refund fails when an account is closed (refund by hand in Stripe)          |
| `pyxis-api-account-notice-failures`       | An end-of-access, reminder or deletion e-mail fails (tried again tomorrow)   |
| `pyxis-api-sign-up-daily-cap`             | A sign-up code request is refused because the day's codes ran out            |
| `pyxis-api-ses-bounce-rate`               | The SES account's bounce rate reaches 2% (AWS reviews it from 5%)            |
| `pyxis-api-ses-complaint-rate`            | The SES account's complaint rate reaches 0.08% (AWS reviews it from 0.1%)    |

The refund and account e-mail alarms count `accounts.refund_failed` and `accounts.notice_failed`
in both functions' logs; `account:close` runs on the operator's machine, so its failures show in
its own output instead. The two SES alarms read the account's own reputation metrics
(`AWS/SES`, `Reputation.BounceRate` and `Reputation.ComplaintRate`) and exist only when the mail
goes through SES; a run of sign-up codes sent to made-up addresses is the likely cause of a
bounce alarm, and the sign-up cap alarm usually comes first. The throttles alarm waits for three
periods because a cold function throttles any burst of more than `http_reserved_concurrency`
requests for the four seconds its environments take to start, and a burst of a minute or two can
fall across the edge of two periods: one or two periods of throttles are a burst that already
ended, read in the `Throttles` metric of `AWS/Lambda` rather than in an e-mail. The thresholds are Terraform variables. All of them watch sa-east-1, so an outage before the
function (DNS, the certificate, CloudFront itself) raises none; an external uptime check of
`/health` would cover it. To see an alert e-mail arrive without breaking anything:

```bash
aws cloudwatch set-alarm-state --alarm-name pyxis-api-unhandled-errors --state-value ALARM --state-reason "Checking the alert email" --region sa-east-1 --profile pyxis-api
```

### Edge metrics

The function logs nothing for a request it refuses early (an unknown path, a missing token, a
throttled invocation), and the distribution keeps no access log, because an access log stores the
client address. CloudFront's additional metrics fill that gap: the `aws_cloudfront_monitoring_subscription`
in `infra/cloudfront.tf` turns on the 401, 403, 404, 502, 503 and 504 error rates, the origin
latency and the cache hit rate (eight metrics, US$ 0.30 each per month). They live in CloudWatch in
**us-east-1**, namespace `AWS/CloudFront`, with the dimensions `DistributionId` and
`Region=Global`:

```bash
aws cloudwatch get-metric-statistics --namespace AWS/CloudFront --metric-name 404ErrorRate --dimensions Name=DistributionId,Value=<distribution-id> Name=Region,Value=Global --start-time <iso> --end-time <iso> --period 300 --statistics Average --region us-east-1 --profile pyxis-api
```

A burst of 404s with the function's durations under 5 ms is a scanner probing paths; a burst of
401s is someone trying tokens.

## The daily jobs

Run them once by hand, for example after the first deploy:

```bash
aws lambda invoke --function-name pyxis-api-jobs --region sa-east-1 --profile pyxis-api \
  --cli-read-timeout 910 jobs.json && cat jobs.json   # {"ok":true,"job":"daily","databaseSize":{...},"retention":{...}}
aws logs tail /aws/lambda/pyxis-api-jobs --since 1h --profile pyxis-api | grep -E 'database.size|retention.'
```

The job first logs `database.size { bytes, limitBytes, ratio }`: the size of the database against
the 1 GB of a free Neon branch. A metric filter turns `ratio` into the CloudWatch metric
`Pyxis/DatabaseSizeRatio`, and the alarm `pyxis-api-database-size` fires at 0.7 or more (the
`database_size_alarm_ratio` variable), emailing `alert_email` through `pyxis-api-alerts`. To see
the email arrive without waiting for a full database:

```bash
aws cloudwatch set-alarm-state --alarm-name pyxis-api-database-size --state-value ALARM --state-reason "Checking the alert email" --region sa-east-1 --profile pyxis-api
```

Then `retention.step_done { step, deleted }` is logged for each step; `retention.step_failed`
names a step that failed and why. A failed `cities` step means the cities of a project that
turned the city off were not erased, which the Terms promise within 48 hours: fix the cause and
run the daily jobs by hand the same day. The schedule can be paused with `aws scheduler update-schedule`
or by setting its state to `DISABLED` in Terraform.

After measuring the accounts, the job runs the account lifecycle and logs
`accounts.lifecycle_done` with what it did: subscriptions reconciled with Stripe, keys revoked at
the end of access, end and reminder e-mails, accounts deleted thirty days after the end, abandoned
sign-ups removed, and people left without any project or account: `projectlessMarked` counts the
ones found alone for the first time, `projectlessRemoved` the ones deleted thirty days after that
mark (`admin_users.projectless_since`; a person who gets a project back loses the mark). Look for `accounts.reconcile_failed` (Stripe could not be read for one account),
`accounts.notice_failed` (an e-mail that will be tried again tomorrow), and
`accounts.deletion_failed` or `accounts.incomplete_removal_failed`, which also fail the invocation
so the error alarm fires; the next run continues from what is left.

The run ends with `jobs.daily_done`, after the best-effort steps (the site icons and the demo
traffic), whether they succeeded or not. Three alarms watch the jobs function:
`pyxis-api-jobs-function-errors` fires when an invocation fails or times out (a step that throws
ends the run, and nothing retries it before the next schedule);
`pyxis-api-daily-jobs-missed` fires when no `jobs.daily_done` was logged within
`daily_jobs_missed_after_hours` (26 by default), which also catches a schedule that never ran;
`pyxis-api-daily-job-step-failures` counts the failures a run swallows and goes on from:
`retention.step_failed`, `jobs.project_icons_failed`, `jobs.demo_traffic_failed`,
`accounts.reconcile_failed`, `account_usage.notice_failed` and `exports.failed`. The missed-run
alarm treats missing data as breaching, so after a fresh `terraform apply` it stays in ALARM until
an image that logs `jobs.daily_done` has run once. Reconciliation needs
`/<project>/jobs/STRIPE_SECRET_KEY`, the same value as `/<project>/app/STRIPE_SECRET_KEY`.

## The weekly digest

On Mondays at 11:00 UTC the schedule `pyxis-api-weekly-digest` invokes the jobs function with
`{"job":"weekly-digest"}`. Every admin who keeps the digest on gets, per project, the week that
ended on Sunday in the project's time zone. To run it by hand:

```bash
aws lambda invoke --function-name pyxis-api-jobs --region sa-east-1 --profile pyxis-api \
  --cli-binary-format raw-in-base64-out --payload '{"job":"weekly-digest"}' \
  --cli-read-timeout 910 digest.json && cat digest.json   # {"ok":true,"job":"weekly-digest",...}
aws logs tail /aws/lambda/pyxis-api-jobs --since 1h --profile pyxis-api | grep -E 'digest\.'
```

Each e-mail Resend accepted logs `digest.sent { projectId, adminUserId, weekStart }` and adds a
row to `digest_deliveries`; a failed one logs `digest.delivery_failed` with Resend's status and is
tried again by the next run. `digest.completed { sent, alreadySent, failed }` closes the run. A run
never sends the same week twice to an admin: to send a week again, delete its row from
`digest_deliveries` first. Without `/pyxis-api/jobs/RESEND_API_KEY` the digest run fails at once
and the daily run is not affected.

## E-mail through Amazon SES

The API sends e-mail through Resend by default. To send through Amazon SES in the same region:

1. Give the Terraform role the SES statements of `docs/iam/pyxis-api-terraform-policy.json`
   (a new version of its managed policy).
2. Set `ses_domain` (the domain of `mail_from`) in `terraform.tfvars`, keep `mail_provider =
"resend"`, and apply. Terraform creates the domain identity, a bounce subdomain
   (`bounce.<domain>`) as its MAIL FROM, the account-level suppression of bounces and complaints,
   and the permission to send for the HTTP and jobs functions.
3. Add the records of `terraform output ses_dns_records` in DNS: three DKIM CNAMEs, and the MX and
   SPF TXT of the bounce subdomain. Leave the domain's own SPF alone: two SPF records on one name
   invalidate both, and the bounce subdomain needs none at the apex. Wait until
   `aws sesv2 get-email-identity --email-identity <domain>` shows `VerifiedForSendingStatus: true`.
4. New accounts start in the SES sandbox (200 e-mails a day, only to verified addresses). Ask for
   production access (`aws sesv2 put-account-details --production-access-enabled
--mail-type TRANSACTIONAL ...` or the console) and wait for the answer.
5. Set `mail_provider = "ses"`, apply, and deploy so the functions read the new parameter at cold
   start. Request a sign-in code for a test inbox and check the headers: `DKIM: PASS` for the
   domain and the return path on `bounce.<domain>`.

Bounces and complaints are suppressed for the whole account, so an address that bounced is not
tried again. To go back, set `mail_provider = "resend"`, apply and deploy: the Resend key
parameters stay in place.

## Billing and sign-up

Billing stays off until the two Stripe parameters hold real values, and sign-up stays closed until
two settings are set. In this order:

1. In Stripe, create a restricted key with write access to Checkout Sessions, Customer portal,
   Customers, Subscriptions and Refunds, and read access to Prices and Invoices (an owner who
   closes the account within seven days of the first payment is refunded with it; if a closure
   logs `accounts.refund_failed`, the key's request log in Stripe names the permission missing,
   and the refund is made by hand), and a webhook endpoint for
   `https://<api_domain>/v1/billing/stripe/webhook` with the events
   `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`,
   `customer.subscription.deleted`, `invoice.paid` and `invoice.payment_failed`. The prices are
   found by their lookup keys, `pyxis_monthly_brl` and `pyxis_yearly_brl`.
2. Paste the key into `/<project>/app/STRIPE_SECRET_KEY` and `/<project>/jobs/STRIPE_SECRET_KEY`,
   and the endpoint's signing secret into `/<project>/app/STRIPE_WEBHOOK_SECRET` (Parameter Store,
   SecureString; Terraform created them with a placeholder and never reads them back). The key
   needs read access to Subscriptions too, for the daily reconciliation. Deploy, or wait for new containers, so the
   function reads them.
3. Publish the terms, then set `terms_version` (the version the dashboard shows, such as
   `2026-11-01`), `terms_url` (where they are published) and `signup_open = true` in
   `terraform.tfvars`, apply, and deploy so the functions read them at cold start.
   `GET /v1/auth/sign-up` answers `{"open":true,"terms_version":"…","terms_url":"…"}` once they are
   read.

To close sign-up again, set `signup_open = false`, apply and deploy; accounts
already created keep working, and an ended account not yet deleted can still subscribe again from
Account and billing (a Checkout with no trial; coming back is not a new sign-up). A new version of the terms is the same change with a new
`terms_version`: a page still showing the old one is refused with `409 terms_outdated`.

### The free plan

The free plan takes no new owner until `free_plan_open = true`. Publish the terms that describe it
first: the version a new owner accepts must say there is a free plan. To open it, set
`free_plan_open = true` (and, if needed, `free_accounts_max`, 200 by default) in
`terraform.tfvars`, apply, and start fresh containers so both functions read them. The same
day, set `trial_offered = false`: the terms of the free plan have no trial, and the trial must not
come back if the free plan closes again later. Check `GET /v1/auth/sign-up` answers
`"free_plan":"open"`. To close it again, set it back to `false`:
accounts already free keep working, a new owner goes through Checkout again, and the daily job
stops opening places to waiting accounts.

### Promotion codes

Checkout takes no promotion code until `promotion_codes_open = true`. To give one:

1. In the Stripe dashboard, create the coupon (for a tester, 100% off, `repeating` for the months
   given) and a promotion code for it, limited to one redemption and with an expiry date.
2. Set `promotion_codes_open = true` in `terraform.tfvars`, apply, and recycle the HTTP function
   (or deploy) so it reads `/<project>/app/PROMOTION_CODES_OPEN` at cold start.
3. Once the code is used, check the subscription's next invoice in Stripe, then set it back to
   `false`, apply and recycle. Hiding the field leaves every discount already applied in place.

### Repeated free trials

When a card that already started a free trial in another account starts one again, the HTTP
function logs `billing.repeated_trial { accountId, earlierAccountIds }` and the alarm
`pyxis-api-repeated-trials` fires. Nothing is done automatically: the customer keeps the trial
Checkout promised. To look into it:

```bash
aws logs tail /aws/lambda/pyxis-api --since 1d --profile pyxis-api | grep -E 'billing.repeated_trial'
npm run -s account:show -- --account <accountId>        # the new account
npm run -s account:show -- --account <earlierAccountId> # each earlier one
```

An earlier account answered with "No account has this id." was closed and deleted; Stripe still
has its customer and subscription. Decide by hand under the terms (for example, write to the
owner, or close the new account). `billing.repeated_trial_check_failed` means the check itself
failed for an event; the event was applied anyway. The cards are deleted twelve months after
their trial started.

### A larger plan for one account

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s account:limits -- --account <id> --events 1000000 --projects 10 --people 10
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s account:limits -- --account <id> --reset
```

For a customer who asked for more than the hosted plan: agree on the limits and the price by
e-mail, create the price in Stripe, link the subscription with `account:link`, then set the limits.
The output lists anything already over a lowered limit (`over_projects=4/3`); nothing is deleted,
the account just cannot add more until it is under. Reset the limits when the larger plan ends.

### Exempting an account from the pause

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s account:exempt-quota -- --account <id> --until <YYYY-MM-DD>
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s account:exempt-quota -- --account <id> --clear
```

For a customer who accepted a version of the terms without the pause at 150%: the pause only
applies to them from their next renewal after the notice, so exempt them until that day. A pause
already in place is lifted at once (batches are taken again within a minute); until that day the
daily measurement neither pauses the account nor sends the pause e-mail (the 80% and 100% notices
still go, without the sentence about a pause). `account:show` prints the exemption.

### Notices to every account owner

For a change of prices or terms (30 days before, Terms 21.1 and 22.1), a new subprocessor, or an
outage longer than a day. Write one folder with `en.txt`, `pt-BR.txt`, `es.txt`, `de.txt`,
`fr.txt`, `it.txt` and `nl.txt`: the first line of each is the subject, then paragraphs separated
by a blank line, plain text only. Then:

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s notice:create -- --campaign prices-2026-12 --dir ./notice --dry-run
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s notice:create -- --campaign prices-2026-12 --dir ./notice
aws lambda invoke --function-name pyxis-api-jobs --region sa-east-1 --profile pyxis-api \
  --cli-binary-format raw-in-base64-out --payload '{"job":"account-notices"}' notices.json && cat notices.json
```

The dry run prints how many owners each language reaches and stores nothing. A campaign name is
used once. Each owner of an account with access gets the notice once, in their language, with
replies going to `SUPPORT_EMAIL`; `--include-ended` adds the ended accounts not yet deleted. The
jobs function sends what is pending on every daily run too, so a failed e-mail
(`notices.delivery_failed`, which fires the account e-mail alarm) is tried again the next day.
Deliveries go with their account; the text of the notice stays, as a record of what was said.

## Abuse

The terms let the operator act on an account that abuses the service, from the mildest measure up.
Each command runs from the operator's machine with the owner's connection, like the project
scripts, and prints `key=value` lines.

### Suspending an account

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s account:suspend -- --account <id> --reason '<what was seen, as written to the owner>'
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s account:resume -- --account <id>
```

Within a minute (each instance caches the state for 60 seconds), the account's batches are
answered `403 account_suspended`, which the tracker drops, and its project screens, its read-only
tokens and the owner's changes to projects, keys and people answer `403 account_suspended` too.
Sign-in, the account and its reason in the dashboard, the billing portal, closing the account,
exports and the secret-key erasure and export of a person's events stay open. The subscription,
the daily job and the thirteen-month retention are not touched. Nothing is e-mailed: write to
the owner with the reason, what was suspended, what to do and how to contest. Writing the reason
again keeps the moment of the first suspension; keys and tokens revoked meanwhile stay revoked
after `account:resume`.

### Suspending the reception of one project

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s project:suspend -- --project <id> --reason '<what was seen, as written to the owner>'
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s project:resume -- --project <id>
```

The lighter measure, for one site of an account (for example events carrying e-mail addresses).
Within a minute the project's batches are answered `403 project_suspended`, which the tracker
drops; its screens, settings, exports and people stay open, and the rest of the account goes on.
The dashboard shows the suspension to everyone who reads the project and the reason to the
account's owner. Works on the operator's own projects too. Billing is not touched. Nothing is
e-mailed: write to the owner with the reason and how to contest. When the whole account is
suspended as well, its batches are answered `account_suspended`.

### Closing an account as the operator

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' STRIPE_SECRET_KEY='<the restricted key>' \
  npm run -s account:close -- --account <id> --reason '<what was seen, as written to the owner>' --refund prorata
```

`--refund full` refunds everything the latest paid invoice paid (a first payment inside the
seven-day withdrawal period), `prorata` the whole days left of its period, counted from the start
of the suspension when the account is suspended, and `none` nothing (a repeated free trial ended
before any charge). The subscription is cancelled at once, the keys are revoked in the same
transaction and the data is deleted thirty days later; the next daily job e-mails the owner the
end of access and the date. If Stripe cannot cancel, nothing is closed; if only the refund fails,
the account is closed, the output says so, and the refund is made by hand in Stripe. The reason is
printed, not stored: write to the owner with it.

### Holding a deletion

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s account:hold -- --account <id> --reason '<the dispute or the order>'
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s account:release -- --account <id>
```

While held, the daily job neither reminds nor deletes the account (nor removes it as an abandoned
sign-up), its owner cannot delete its projects (`409 deletion_on_hold`), and the retention keeps
the events of its projects past thirteen months; the dashboard shows the hold, not the reason. The
erasure of a person's events goes on. Releasing the hold of an account ended more than thirty days
ago lets the next daily run delete it.

To keep one project only (an order that reaches one site), hold the project instead:

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s project:hold -- --project <id> --reason '<the dispute or the order>'
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s project:release -- --project <id>
```

Its owner cannot delete it (`409 deletion_on_hold`), the retention keeps its events, and when its
account is deleted the daily job deletes the other projects and keeps the held one and the account
(`accounts.deletion_partly_held` in the log, `partlyHeld` in `accounts.lifecycle_done`, no
e-mail), finishing the deletion on the first run after `project:release`. The project settings
show `deletion_held_at`, never the reason.

### Stopping one person, one token or one connection

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s admin:suspend -- --email <email>
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s admin:resume -- --email <email>
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s token:revoke -- --token <id>
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s connection:revoke -- --connection <id>
```

`admin:suspend` ends every live session, revokes every token and disconnects every application of
the person at once, keeps their grants, and keeps them out: no sign-in code is sent (the answer is
the usual 202), a code sent before is refused, and a session that survived is refused too.
`admin:resume` lets them sign in again; the old sessions, tokens and connections stay ended.
`token:revoke` takes the id the dashboard's Tokens panel shows; for a project key, use
`key:revoke`. `connection:revoke` takes the id of a connected application (Claude, Claude Code);
its tokens stop at once and the person can connect it again.

## The Claude connector (OAuth)

The API is the OAuth server Claude and Claude Code sign in through
([ADR 0037](adr/0037-the-api-is-its-own-oauth-server-for-claude.md)). It is off until
`remote_mcp_open = true` in `terraform.tfvars`, applied and deployed; Terraform also writes
`/<project>/app/API_ORIGIN` (`https://<api_domain>`), the issuer. Check it once it is on:

```bash
curl -s https://<api_domain>/.well-known/oauth-authorization-server   # issuer = https://<api_domain>
curl -s -o /dev/null -w '%{http_code}\n' 'https://<api_domain>/oauth/authorize'   # 400, never 404
```

While off, both answer 404. The logs name what happens, by id only:
`oauth.authorization_started`, `oauth.authorization_approved`, `oauth.authorization_denied`,
`oauth.connection_created`, `oauth.connection_revoked` (`by: client` or `admin`), and two
warnings worth reading: `oauth.refresh_token_replayed` and `oauth.code_replayed`, each of which
ended a connection because a token or a code came back after it was spent (a stolen token, or a
client that lost its newest one). `oauth.client_metadata_unavailable` means a client's metadata
document could not be read; the last good copy is used meanwhile.

The same switch opens the MCP endpoint, `/mcp`
([ADR 0038](adr/0038-the-mcp-endpoint-runs-the-tools-inside-the-api.md)). Check it too:

```bash
curl -s -o /dev/null -D - -X POST https://<api_domain>/mcp | grep -i www-authenticate   # Bearer resource_metadata="…/mcp", scope="read"
curl -s https://<api_domain>/.well-known/oauth-protected-resource/mcp   # resource = https://<api_domain>/mcp
curl -s -o /dev/null -w '%{http_code}
' -X POST https://<older name>/mcp   # 404, from CloudFront
```

The `WWW-Authenticate` on the first one comes from CloudFront: a Lambda function URL renames the
challenge the API sends to `x-amzn-Remapped-www-authenticate`, so the response headers policy
`<project>-mcp-challenge` adds the same challenge to every `/mcp` response. It is fixed text: the
`error="invalid_token"` of a refused token stays only in the renamed header, and clients renew the
token on the 401 either way.

The last one answers from the CloudFront Function `<project>-connector-host`, which turns away
`/mcp`, `/oauth/*` and `/.well-known/oauth-*` on every host but `api_domain`, before the function
is reached; `aws cloudfront test-function` runs it against a sample event without a request.

CloudFront keeps the two discovery documents (`/.well-known/oauth-*`) for
`connector_metadata_cache_seconds` (300 by default) under the cache policy
`<project>-connector-metadata`; `/mcp` and `/oauth/*` are never cached. Claude reads both documents
for every connection it checks, dozens at once, and with a cold function that burst used to fill
the reserved concurrency and set off `<project>-function-throttles`. The API still answers them
with `Cache-Control: no-store`; the policy's minimum TTL is what makes CloudFront keep them. A
second request within the window shows `x-cache: Hit from cloudfront`:

```bash
curl -s -o /dev/null -D - https://<api_domain>/.well-known/oauth-authorization-server | grep -i x-cache
```

Two consequences: after `REMOTE_MCP_OPEN` is switched off the documents stay readable for up to
that many seconds (the endpoint and the token routes refuse at once), and a deploy that changes
them needs no invalidation as long as that wait is acceptable.

## Exports

Owners export a project's events to a compressed CSV. Terraform creates the private bucket
`<project>-exports-<account-id>` (public access blocked, encrypted, files under `exports/` deleted
after `export_file_days`, 7 by default), lets the jobs function write there and the HTTP function
read (to sign download links) and invoke the jobs function, and writes `EXPORT_BUCKET` and
`JOBS_FUNCTION_NAME` to the parameters. The Terraform role needs the `ExportsBucket` statement of
`docs/iam/pyxis-api-terraform-policy.json` (a new version of its managed policy) before the
first apply.

A request is handed to the jobs function at once (`{"job":"export","exportId":"…"}`); one that
waited more than fifteen minutes is run by the next daily job. Logs: `exports.done { exportId,
events }`, `exports.failed` (the export is marked failed and the invocation fails),
`exports.dispatch_failed` (the daily job will run it). To run one by hand:

```bash
aws lambda invoke --function-name pyxis-api-jobs --region sa-east-1 --profile pyxis-api   --cli-binary-format raw-in-base64-out --payload '{"job":"export","exportId":"<id>"}' out.json
```

## Rollback

ECR keeps the last five tagged images. Point the HTTP function back at the previous tag:

```bash
aws lambda update-function-code --function-name pyxis-api \
  --image-uri <account-id>.dkr.ecr.sa-east-1.amazonaws.com/pyxis-api:<previous-tag> \
  --region sa-east-1 --profile pyxis-api
```

Migrations only add; a rollback of the code never needs a rollback of the schema.

## Projects and keys in production

The project and key scripts run from the operator's machine with the owner's connection:

```bash
npm ci && npm run build
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s project:create -- --name <name> --origin <origin>
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s key:create -- --project <id> --kind secret
```

A secret key is printed once on stdout; put it straight into the consuming site's secret store.
A revoked key may still be accepted for up to 60 seconds by running instances.

To remove a project for good, revoke its keys first (so its site stops sending), then delete it.
The name must be written exactly as the project's, which guards against a copied wrong id; the
command prints the events and keys it removed, and there is no undo:

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s project:delete -- --project <id> --confirm-name '<name>'
```

To see how much each project used in a month (events and visits received, by calendar month in
UTC; the current month when `--month` is left out), for example to compare with a plan's limit:

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s usage:report -- --month 2026-11
```

## Dashboard admins

There is no sign-up. Grant an email a project, and it can ask the dashboard for a sign-in code:

```bash
MIGRATION_DATABASE_URL='<owner connection, direct host>' npm run -s admin:grant -- --email <email> --project <id>
```

Running it again changes nothing. To end every session and token of an admin at once and keep
them out, use `admin:suspend` (see "Stopping one person or one token").

If no code arrives, look for `auth.code_delivery_failed` in the logs: Resend refused the key or
the sender. `auth.code_rate_limited` means five codes were already sent to that email this
hour. Browsers send a `Secure` cookie to `http://localhost` except Safari, so test the
dashboard locally in Chromium or Firefox.

## Rotating the edge secret

Write the new value in CloudFront's origin header and in `/pyxis-api/app/EDGE_SHARED_SECRET`, then
force new execution environments (`aws lambda update-function-configuration --function-name
pyxis-api --description "rotated <date>"`). Requests answer 403 between the two edits.

## Rotating the Slack webhook key

Append the next version to `SLACK_WEBHOOK_KEYS`, in both `/pyxis-api/app` and `/pyxis-api/jobs`
(`1:<old key>,2:<new key>`), then force new execution environments for both functions. New
addresses are sealed with the newest key, the stored ones still open with theirs. Never remove a
version: every webhook sealed with it stops opening until its owner pastes the address again.

## Local development

To sign in as an admin locally, grant yourself a project, then exchange the code the API logs
(outside production codes are logged, never emailed). The compose stack accepts sign-in calls
from `http://localhost:3000`, where the dashboard runs:

```bash
npm run -s admin:grant -- --email you@example.com --project <id>
curl -X POST http://localhost:3040/v1/auth/request-code -H 'Origin: http://localhost:3000' \
  -H 'Content-Type: application/json' -d '{"email":"you@example.com"}'          # 202
docker compose logs api | grep -A2 mail.sign_in_code                           # the code
curl -i -X POST http://localhost:3040/v1/auth/verify-code -H 'Origin: http://localhost:3000' \
  -H 'Content-Type: application/json' -d '{"email":"you@example.com","code":"<code>"}'
# 200 and Set-Cookie: pyxis_session=…; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800
```

To run the API from source instead, keep only the database in Docker:

```bash
docker compose up -d db
npm ci && npm run build
MIGRATION_DATABASE_URL=postgres://pyxis:pyxis@localhost:5446/pyxis APP_DB_ROLE=pyxis_app npm run db:migrate
DATABASE_URL=postgres://pyxis_app:pyxis_app@localhost:5446/pyxis npm start
```

## Configuration

Configuration is validated at boot ([`src/config/env.schema.ts`](../src/config/env.schema.ts)):

| Variable                                    | Default                                                       | Meaning                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                                      | `3040`                                                        | HTTP port                                                                                                                                                                                                                                                                                                 |
| `NODE_ENV`                                  | `development`                                                 | `development`, `production` or `test`                                                                                                                                                                                                                                                                     |
| `SWAGGER_ENABLED`                           | unset                                                         | `true`/`false`; unset means on everywhere except production                                                                                                                                                                                                                                               |
| `DATABASE_URL`                              | required                                                      | The API's connection, as the application role                                                                                                                                                                                                                                                             |
| `MIGRATION_DATABASE_URL`                    | unset                                                         | The owner's connection, used only by `npm run db:migrate`                                                                                                                                                                                                                                                 |
| `APP_DB_ROLE`                               | unset                                                         | The role granted row access after each migration (`pyxis_app`)                                                                                                                                                                                                                                            |
| `CLIENT_IP_HEADER`                          | unset                                                         | A header the edge overwrites with the client address, for the per-address limit (`cloudfront-viewer-address` behind CloudFront); unset means the socket address                                                                                                                                           |
| `DASHBOARD_ORIGIN`                          | unset; required in production                                 | The only origin allowed to call the sign-in routes from a browser (unset refuses them all), and the base of every link and of the logo in the e-mails; required wherever `RESEND_API_KEY` is set                                                                                                          |
| `MAIL_PROVIDER`                             | `resend`                                                      | Which service sends the e-mails: `resend` or `ses` (Amazon SES in the function's region, through its role; see [E-mail through Amazon SES](#e-mail-through-amazon-ses))                                                                                                                                   |
| `RESEND_API_KEY`                            | unset; required in production unless `MAIL_PROVIDER` is `ses` | Sends the e-mails through Resend; without it, outside production, codes are logged instead                                                                                                                                                                                                                |
| `MAIL_FROM`                                 | `Pyxis <noreply@pyxis-analytics.dev>`                         | Sender of every e-mail; its domain must be verified in Resend or SES                                                                                                                                                                                                                                      |
| `SUPPORT_EMAIL`                             | unset                                                         | Named in the footer of every e-mail, which sends replies to it (an invitation's go to whoever invited)                                                                                                                                                                                                    |
| `STRIPE_SECRET_KEY`                         | unset                                                         | Stripe secret or restricted key of the hosted plan's billing (Checkout with the prices whose lookup keys are `pyxis_monthly_brl` and `pyxis_yearly_brl`, the customer portal, cancelling and refunding when an owner closes the account); unset, or anything that is not a Stripe key, leaves billing off |
| `STRIPE_WEBHOOK_SECRET`                     | unset                                                         | Signing secret of the Stripe webhook endpoint; without it no billing event is accepted                                                                                                                                                                                                                    |
| `PROMOTION_CODES_OPEN`                      | `false`                                                       | `true` shows Checkout's promotion code field, for the codes made in Stripe; turning it off again hides the field, and a discount already applied stays on its subscription until it ends                                                                                                                  |
| `SIGNUP_OPEN`                               | `false`                                                       | `true` lets anyone create an account and subscribe, once `TERMS_VERSION` and `TERMS_URL` are set too                                                                                                                                                                                                      |
| `TERMS_VERSION`                             | unset                                                         | The version of the published terms a new owner accepts (at most 32 characters); sign-up stays closed without it                                                                                                                                                                                           |
| `TERMS_URL`                                 | unset                                                         | Where the published terms are (http or https); sign-up stays closed without it, and the welcome e-mail links to it                                                                                                                                                                                        |
| `FREE_PLAN_OPEN`                            | `false`                                                       | `true` lets a new owner start on the free plan without a card, while sign-up is open; `false` sends sign-up straight to Checkout                                                                                                                                                                          |
| `FREE_ACCOUNTS_MAX`                         | `200`                                                         | How many accounts the free plan holds at most; past it, a new owner waits for a place                                                                                                                                                                                                                     |
| `TRIAL_OFFERED`                             | `true`                                                        | `true` offers Checkout's 14-day trial to a customer Stripe does not know yet; `false` from the day terms without a trial take effect. A free account never gets a trial                                                                                                                                   |
| `FREE_PLAN_TERMS_FOR_EARLIER_ACCOUNTS_FROM` | unset                                                         | The instant, with its offset (`2026-12-20T00:00:00-03:00`), from which the terms with the free plan bind the accounts created before them; until then a cancelled subscription of an account that never accepted those terms ends instead of falling back to free                                         |
| `EXPORT_BUCKET`                             | unset                                                         | The bucket project exports are written to; without it exports answer 503                                                                                                                                                                                                                                  |
| `JOBS_FUNCTION_NAME`                        | unset                                                         | The jobs function an export is handed to; without it exports wait for the daily job                                                                                                                                                                                                                       |
| `API_ORIGIN`                                | unset; required when `REMOTE_MCP_OPEN` is `true`              | The API's own origin, such as `https://api.example.com`: the OAuth issuer, and `${API_ORIGIN}/mcp` the only resource a connection reads                                                                                                                                                                   |
| `REMOTE_MCP_OPEN`                           | `false`                                                       | `true` opens `/mcp` and lets Claude and Claude Code connect through OAuth, once `API_ORIGIN` and `DASHBOARD_ORIGIN` are set; otherwise `/mcp`, its metadata, the OAuth addresses and the consent routes answer 404                                                                                        |
| `SLACK_WEBHOOK_KEYS`                        | unset                                                         | The AES-256-GCM keys that seal the Slack webhooks, `version:base64-key[,version:base64-key]` with 32-byte keys; the newest version seals, every one opens. Unset or invalid: the Slack routes answer `503 slack_unavailable` and nothing is stored                                                        |

In production every database URL ends in `sslmode=verify-full`. The production requirements
apply to the API process only: the migration and the scripts validate the shared settings.

## Project, key and admin scripts

They connect with `MIGRATION_DATABASE_URL` (or `DATABASE_URL`) and print `key=value` lines; run
`npm run build` first. `-s` keeps npm's banner out of the output.

| Command                                                                                                                                                                                                                     | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run -s project:create -- --name <name> --origin <origin>… [--timezone <IANA zone>] [--conversion-event <event>] [--account <id>]`                                                                                      | Creates a project and its first public key, printed for the site to embed; with `--account`, inside that account (readable by its owner, within its plan's projects)                                                                                                                                                                                                                                                                                                                                                                                     |
| `npm run -s project:update -- --project <id> [--name <name>] [--origin <origin>…] [--timezone <zone>] [--conversion-event <event> \| --clear-conversion-event] [--city-on \| --city-off] [--visitors-on \| --visitors-off]` | Replaces the settings it is given; `--origin` replaces the whole list; `--city-on` keeps the visitor's city on new events (the operator's projects have no owner to turn it on in the dashboard), `--city-off` stops reading it and the next daily job erases the cities kept; `--visitors-on` counts unique visitors (new events keep the kind of visit and each batch's answer carries `visitor_period`), `--visitors-off` stops keeping the kind and keeps the kinds already stored; each takes effect within a minute (the project lookup is cached) |
| `npm run -s project:delete -- --project <id> --confirm-name <name>`                                                                                                                                                         | Deletes the project with its events, keys, grants, icon and digest records in one transaction, only when the name matches exactly; prints how many events and keys went                                                                                                                                                                                                                                                                                                                                                                                  |
| `npm run -s key:create -- --project <id> --kind <public\|secret>`                                                                                                                                                           | Prints the new key alone on stdout; a secret key is shown only then and stored as a hash                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `npm run -s key:revoke -- --key-id <id>`                                                                                                                                                                                    | Revokes a key; running instances may accept it for up to 60 seconds from their cache                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `npm run -s admin:grant -- --email <email> --project <id>`                                                                                                                                                                  | Creates the admin when needed and lets them sign in to the dashboard and read the project                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `npm run -s admin:revoke -- --email <email> --project <id>`                                                                                                                                                                 | Takes the person off that project; the owner of the project's account always stays                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `npm run -s admin:suspend -- --email <email>`                                                                                                                                                                               | Ends every session, token and connected application of the person and keeps them from signing in until `admin:resume`; their grants stay                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `npm run -s admin:resume -- --email <email>`                                                                                                                                                                                | Lets the person sign in again; their ended sessions and tokens stay ended                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `npm run -s token:revoke -- --token <id>`                                                                                                                                                                                   | Revokes anyone's read-only access token by the id the dashboard shows, for a token published by mistake                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `npm run -s connection:revoke -- --connection <id>`                                                                                                                                                                         | Ends anyone's connected application (Claude, Claude Code) by the id the dashboard shows, its tokens included                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `npm run -s reviewer:open -- --email <email> [--days <n>]`                                                                                                                                                                  | Gives an existing admin a reviewer code, printed once (`code=`), valid for a year by default; replaces any code they had and its failed attempts                                                                                                                                                                                                                                                                                                                                                                                                         |
| `npm run -s reviewer:close -- --email <email>`                                                                                                                                                                              | Ends the admin's reviewer code; the address is e-mailed sign-in codes again                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `npm run -s usage:report -- [--month YYYY-MM]`                                                                                                                                                                              | For every project, the events and distinct visits received in a calendar month in UTC (the current one by default), as tab-separated lines, busiest first                                                                                                                                                                                                                                                                                                                                                                                                |
| `npm run -s account:create -- --owner-email <email>`                                                                                                                                                                        | Opens a comped account for the owner (the paid plan's limits, never billed), creating the admin when needed, and prints its id                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `npm run -s account:show -- --account <id>`                                                                                                                                                                                 | Prints the account's status and owner, its projects and people against the plan limits, the month's events as last measured, any pause, and one line per project                                                                                                                                                                                                                                                                                                                                                                                         |
| `npm run -s account:link -- --account <id> --subscription <sub_…>`                                                                                                                                                          | Ties a subscription paid outside sign-up (a payment link) to the account and copies its state; needs `STRIPE_SECRET_KEY`                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `npm run -s account:suspend -- --account <id> --reason "<why>"`                                                                                                                                                             | Suspends the account for abuse, keeping the reason the owner was told (500 characters at most); its projects stop taking events and opening in the dashboard within a minute                                                                                                                                                                                                                                                                                                                                                                             |
| `npm run -s account:resume -- --account <id>`                                                                                                                                                                               | Lifts the suspension; keys and tokens revoked meanwhile stay revoked                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `npm run -s project:suspend -- --project <id> --reason "<why>"`                                                                                                                                                             | Suspends only the event reception of the project, keeping the reason the owner was told (500 characters at most); within a minute its batches are refused while its screens stay open                                                                                                                                                                                                                                                                                                                                                                    |
| `npm run -s project:resume -- --project <id>`                                                                                                                                                                               | Lifts the suspension of the reception; the project takes events again within a minute                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `npm run -s project:hold -- --project <id> --reason "<why>"`                                                                                                                                                                | Holds the deletion of the project alone, keeping the reason (500 characters at most): its owner cannot delete it, the retention keeps its events, and the deletion of its account keeps it                                                                                                                                                                                                                                                                                                                                                               |
| `npm run -s project:release -- --project <id>`                                                                                                                                                                              | Lets the retention and the deletion of the project go ahead again, with the next daily job                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `npm run -s project:demo-traffic -- --project <id> [--off]`                                                                                                                                                                 | Marks a project without an account for the invented visits the daily job adds; `--off` stops them, keeping what was added                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `npm run -s account:close -- --account <id> --reason "<why>" --refund <full\|prorata\|none>`                                                                                                                                | Ends the account at once as the operator: cancels the subscription, refunds as asked, revokes the keys; the daily job e-mails the owner; needs `STRIPE_SECRET_KEY` when there is a subscription                                                                                                                                                                                                                                                                                                                                                          |
| `npm run -s account:hold -- --account <id> --reason "<why>"`                                                                                                                                                                | Holds the deletion of the account and of its projects, keeping the reason (500 characters at most); the owner sees the hold, not the reason                                                                                                                                                                                                                                                                                                                                                                                                              |
| `npm run -s account:release -- --account <id>`                                                                                                                                                                              | Lets the deletion go ahead again; an account ended more than thirty days ago goes with the next daily job                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `npm run -s account:exempt-quota -- --account <id> --until <YYYY-MM-DD>`                                                                                                                                                    | Keeps the account from the quota pause until the start of that day (UTC), lifting a pause in place within a minute; `--clear` instead of `--until` ends the exemption                                                                                                                                                                                                                                                                                                                                                                                    |
| `npm run -s account:limits -- --account <id> [--events <n>] [--projects <n>] [--people <n>]`                                                                                                                                | Gives the account its own limits (any subset) and prints them, with anything already over; `--reset` alone goes back to the hosted plan                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `npm run -s notice:create -- --campaign <name> --dir <folder> [--include-ended] [--dry-run]`                                                                                                                                | Stores a notice to every account owner from one `<language>.txt` per language in the folder (subject line, then paragraphs), and prints how many owners of each language it reaches; the jobs function sends it                                                                                                                                                                                                                                                                                                                                          |

An origin is written exactly as browsers send it: scheme, host and a non-default port, with no
path or trailing slash (`https://shop.example.com`, `http://localhost:5173`).

## Scheduled jobs

On AWS, EventBridge Scheduler runs the jobs function: the daily jobs at 06:00 UTC and the weekly
digest on Mondays at 11:00 UTC, and the API hands it each export as soon as it is asked for.
Anywhere else, `npm run -s jobs:run` (after `npm run build`) runs the same handler with
`DATABASE_URL` and the rest of the API's environment, and prints the outcome as one JSON line.
Run it from cron at the same times:

| Command                                                | What it runs                                                                                                                                                          |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run -s jobs:run`                                  | The daily jobs: database size, retention, monthly usage and its pause, the account lifecycle, stalled exports, stored notices, the project icons and the demo traffic |
| `npm run -s jobs:run -- --job weekly-digest`           | The weekly digest to every admin who keeps it on                                                                                                                      |
| `npm run -s jobs:run -- --job account-notices`         | The notices stored by `notice:create`, without waiting for the daily run                                                                                              |
| `npm run -s jobs:run -- --job export --export-id <id>` | One export; without `JOBS_FUNCTION_NAME` an export asked for in the dashboard waits for the daily run                                                                 |

It exits with 0 when the job ran, 1 when it failed and 2 for wrong arguments. If nothing runs it,
retention never deletes anything, the monthly usage is never measured and exports never finish.
