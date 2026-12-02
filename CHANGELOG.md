# Changelog

## [0.48.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.47.0...v0.48.0) (2026-12-02)


### Features

* **alerts:** judge no events, failed writes and a conversion drop ([0698e87](https://github.com/samuelcsantana/pyxis-api/commit/0698e87fbe03d77f28c0cf1ea496503add0a1d89))
* **alerts:** keep the alert switches and the alerts sent ([acb422f](https://github.com/samuelcsantana/pyxis-api/commit/acb422f86d77c164638f625a758dcfca7036b03d))
* **alerts:** send the alerts from the daily run ([b5386d8](https://github.com/samuelcsantana/pyxis-api/commit/b5386d84f7b92f1edb3f890afc782a3b17edbb6b))
* **alerts:** write the alert e-mail in seven languages ([181d920](https://github.com/samuelcsantana/pyxis-api/commit/181d920f7b6ddb43242ba9ae3683d2bacc48920f))
* **annotations:** keep short notes on the days of a project ([68f5738](https://github.com/samuelcsantana/pyxis-api/commit/68f573802e5f13e1986070795d670c422765c72d))
* **annotations:** routes for the owner, the readers and the share link ([1350b3e](https://github.com/samuelcsantana/pyxis-api/commit/1350b3e75b48a228631a8a769757c40c86769996))
* **annotations:** write a note with the project's secret key, on Pro ([513dfe2](https://github.com/samuelcsantana/pyxis-api/commit/513dfe2a41082f6c25c6454c354b26ce455cc2f5))
* **annotations:** write, change, delete and list notes ([ee19eec](https://github.com/samuelcsantana/pyxis-api/commit/ee19eecff4674c2d67f58f8126e564e0ea688ddf))
* **database:** store the Slack webhooks and the Slack alerts posted ([08bb812](https://github.com/samuelcsantana/pyxis-api/commit/08bb8120784ea91981a95ad7a07fc6640c78c198))
* **infra:** answer unknown paths at the edge ([e7ac31c](https://github.com/samuelcsantana/pyxis-api/commit/e7ac31c4059d0367faca180d2a83d008b64e6204))
* **jobs:** post the daily alerts to the project's Slack ([29adf0c](https://github.com/samuelcsantana/pyxis-api/commit/29adf0cd27cab266512a9eaef1f24700e6716a20))
* **preferences:** let each person turn each alert off ([0480228](https://github.com/samuelcsantana/pyxis-api/commit/0480228b4163033edff35d5c4430bc1b9e2beb1f))
* **security:** hash passwords with Node's own scrypt ([087f029](https://github.com/samuelcsantana/pyxis-api/commit/087f02979842042ef6b709a548f1285324edf5d7))
* **security:** seal secrets with AES-256-GCM and versioned keys ([3a7ccf9](https://github.com/samuelcsantana/pyxis-api/commit/3a7ccf90d1accec6bd64e2f94ab5adb570f275ec))
* **share-links:** an optional password, traded for an unlock of the link ([de2e670](https://github.com/samuelcsantana/pyxis-api/commit/de2e670332e607e23c22c25940dbefc85b71473a))
* **slack:** accept only Slack Incoming Webhook addresses ([d842aad](https://github.com/samuelcsantana/pyxis-api/commit/d842aadb0805f9d5f13bd363a9948ca77c29aff0))
* **slack:** let the owner set, test and remove the project's Slack webhook ([f15b5bb](https://github.com/samuelcsantana/pyxis-api/commit/f15b5bb9d58f44250a104b36a46e46ab31f2e8fa))
* **slack:** post alerts and test messages to a Slack webhook ([1fcf7a1](https://github.com/samuelcsantana/pyxis-api/commit/1fcf7a165bbb8b4c10f5f4cc90b1a4afde1e5120))


### Bug Fixes

* **infra:** fire the throttles alarm only on sustained throttling ([969cd31](https://github.com/samuelcsantana/pyxis-api/commit/969cd315c65dd9ba4d139a7aefcc1d24640e9d64))
* **infra:** wait three periods before the throttles alarm fires ([c6445e6](https://github.com/samuelcsantana/pyxis-api/commit/c6445e6cb6ac3804adfda8b8c865225d75c6988d))
* **mail:** open Settings on the e-mail section from the alert and digest e-mails ([ef8a0dc](https://github.com/samuelcsantana/pyxis-api/commit/ef8a0dcb377e0b481ca9e9dbdc6ef4b5628d0253))


### Performance

* **infra:** cache the connector's discovery documents at the edge ([cb293dc](https://github.com/samuelcsantana/pyxis-api/commit/cb293dcbaf7b4c28773f2db7b2c790c2df70f1cf))


### Refactoring

* **annotations:** share the rules of a new note between its writers ([0dce83f](https://github.com/samuelcsantana/pyxis-api/commit/0dce83febda9c7c98781affdeeaf525576e3dc08))


### Documentation

* **alerts:** record the e-mail alerts and export the preference routes ([e01c7ca](https://github.com/samuelcsantana/pyxis-api/commit/e01c7ca408c8dde74d7254f9146e16a96cc7b9da))
* **annotations:** record the annotations and export their routes ([7322e6c](https://github.com/samuelcsantana/pyxis-api/commit/7322e6c345f3924040d79c55e44f44e039bc233b))
* **annotations:** record the secret key as the token that writes notes ([19f142f](https://github.com/samuelcsantana/pyxis-api/commit/19f142f27bb1f8525e2ebb93f933f687ec60d34d))
* **share-links:** record the link password and its unlocks ([5043026](https://github.com/samuelcsantana/pyxis-api/commit/5043026cba8ebd1c533a8bfa15cb14876528abb1))
* **slack:** record the Slack alerts and how their key rotates ([c4493fb](https://github.com/samuelcsantana/pyxis-api/commit/c4493fbee470f139aa9b0e4d4c0e3530be3f916e))

## [0.47.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.46.0...v0.47.0) (2026-11-05)


### Features

* **share-links:** create, list, revoke and open share links ([1fbb397](https://github.com/samuelcsantana/pyxis-api/commit/1fbb39799f34dafacf6f26861c6838d0823699bc))
* **share-links:** keep share links per project, as the hash of their token ([87dbb60](https://github.com/samuelcsantana/pyxis-api/commit/87dbb60ae6bd5d94f7ccf480587c70d65b0955e6))
* **share-links:** serve the aggregate reports of a share link without a session ([b36cb16](https://github.com/samuelcsantana/pyxis-api/commit/b36cb165edcb5cab705b71f1dd160bbb0be51a9d))


### Refactoring

* **queries:** export the report bodies for a second set of routes ([47df0a7](https://github.com/samuelcsantana/pyxis-api/commit/47df0a7106028697df5c90d0f7f5aaa291ce66d8))


### Documentation

* **share-links:** record the public share link and export its routes ([80d9c1e](https://github.com/samuelcsantana/pyxis-api/commit/80d9c1e132d3b54d539cff5a31e99e030e5a44c2))

## [0.46.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.45.0...v0.46.0) (2026-11-05)


### Features

* **ingest:** drop a revenue property that is not a usable amount ([fbe7b4c](https://github.com/samuelcsantana/pyxis-api/commit/fbe7b4c0e3e07b8db97d8c9070c200d8ba4416a0))
* **projects:** give each project a currency, BRL by default ([2762b95](https://github.com/samuelcsantana/pyxis-api/commit/2762b95ff6d0623cf59691efa8b126dd008c35d4))
* **queries:** sum revenue per goal in the overview, goals, acquisition and funnel ([c06bfa9](https://github.com/samuelcsantana/pyxis-api/commit/c06bfa92609ddc0a778f1ba05ac6074bcf645cad))


### Documentation

* record revenue in ADR 0059, the features list and the OpenAPI export ([3cebdc8](https://github.com/samuelcsantana/pyxis-api/commit/3cebdc8c8ac2e329eda542b35a9aea94f7f9e6c4))

## [0.45.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.44.0...v0.45.0) (2026-11-05)


### Features

* **accounts:** add the Pro feature gate and the plan_required error ([5d25905](https://github.com/samuelcsantana/pyxis-api/commit/5d2590566796907edf0e83947843266cd2ad689f))
* **accounts:** raise the paid plan to 250,000 events, 10 projects and 10 people ([e908133](https://github.com/samuelcsantana/pyxis-api/commit/e9081333dd212c78030d642173f4a4f1dc3b1557))
* **goals:** add the goal routes and the per-goal summary ([276d1c5](https://github.com/samuelcsantana/pyxis-api/commit/276d1c52125c35d1e45db3093ff8d0b122178e61))
* **goals:** add the goals table and copy each conversion event into goal 1 ([9160583](https://github.com/samuelcsantana/pyxis-api/commit/916058323e1dff9c91c2206eb4daf4e27490d397))
* **goals:** store goals and mirror the first one into conversion_event ([70a0613](https://github.com/samuelcsantana/pyxis-api/commit/70a06133298005f17551ff7e3246d98210f79923))
* **queries:** count a chosen goal as conversions and filter on goals ([42bd7c9](https://github.com/samuelcsantana/pyxis-api/commit/42bd7c91ebe79ec8fa5718002ca873f89145cb83))


### Documentation

* record goals in ADR 0058, the features list and the OpenAPI export ([883301d](https://github.com/samuelcsantana/pyxis-api/commit/883301dc788795850349363aaf15cdda720c6d28))
* record the Pro feature gate in ADR 0057 and the features list ([83a43a9](https://github.com/samuelcsantana/pyxis-api/commit/83a43a9bfe0f9b8c8672c49b57e92721ec473271))

## [0.44.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.43.0...v0.44.0) (2026-11-04)


### Features

* **mail:** name the plans Hobby and Pro in every e-mail ([f0ab281](https://github.com/samuelcsantana/pyxis-api/commit/f0ab28137f6ad9f90d98b8c3bef162a52f55bc86))

## [0.43.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.42.2...v0.43.0) (2026-11-03)


### Features

* **queries:** carry each visit's visitor kind on visits and the timeline ([d9d257f](https://github.com/samuelcsantana/pyxis-api/commit/d9d257f784f7488ae3ae89695e59ba61e8fb67cd))
* **queries:** filter the visits by the unique visitors they counted as ([2ec2b4a](https://github.com/samuelcsantana/pyxis-api/commit/2ec2b4a72696de7d261ae3efc9116cca59ffb838))


### Documentation

* **features:** the unique visitors filter of the visits list ([65aeb13](https://github.com/samuelcsantana/pyxis-api/commit/65aeb1393c97e4cb1838d56b8327f6e71b73c835))
* **features:** the visitor kind on visits and the timeline ([ffdba30](https://github.com/samuelcsantana/pyxis-api/commit/ffdba3012ae0d7974d0b518905477360c9592a1e))

## [0.42.2](https://github.com/samuelcsantana/pyxis-api/compare/v0.42.1...v0.42.2) (2026-11-03)


### Bug Fixes

* **ingest:** cut the query string and the fragment off paths and routes ([cfc8e01](https://github.com/samuelcsantana/pyxis-api/commit/cfc8e01f9c21aa37c4cc5533039b63babb397f4c))
* **ingest:** store only the visible text of free-text fields ([ace231f](https://github.com/samuelcsantana/pyxis-api/commit/ace231f02e327eec470626989171a15adfe274ec))
* **logging:** log a failed database query by its code, never its values ([7da4e58](https://github.com/samuelcsantana/pyxis-api/commit/7da4e58d36b01536a82f0e7d4668a4cb625825ba))


### Documentation

* **adr:** record why ingestion stores only visible text ([7fe9233](https://github.com/samuelcsantana/pyxis-api/commit/7fe92330752fb025bc920816e77f30e466fae4dd))
* **openapi:** say which characters ingestion removes from an event ([53a8405](https://github.com/samuelcsantana/pyxis-api/commit/53a8405d80157f60b1c519e82d7eef364626a120))
* say that the server cuts the query string off paths ([982ac86](https://github.com/samuelcsantana/pyxis-api/commit/982ac861638d82700bd82d997a8277afbfb98407))

## [0.42.1](https://github.com/samuelcsantana/pyxis-api/compare/v0.42.0...v0.42.1) (2026-11-03)


### Documentation

* **readme:** say no cookies and no stored IP addresses instead of no personal data ([a155b01](https://github.com/samuelcsantana/pyxis-api/commit/a155b015e48ba59cdd4f0dabacbcce991e2b1deb))

## [0.42.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.41.0...v0.42.0) (2026-11-02)


### Features

* **accounts:** record the install reminder and find the project to install ([50567ee](https://github.com/samuelcsantana/pyxis-api/commit/50567eee318bbd1534e10f75b063fd7e9e238f09))
* **accounts:** remind empty free accounts to install the tracker in the daily job ([72a20d4](https://github.com/samuelcsantana/pyxis-api/commit/72a20d43147ae9edcddcdbb038cd352e6c3898f9))
* **accounts:** tell when a free account is due for the install reminder ([1d854a1](https://github.com/samuelcsantana/pyxis-api/commit/1d854a13dddb1634887950fd603a39774dd348e8))
* **mail:** write the install reminder in the seven e-mail languages ([08a9fc4](https://github.com/samuelcsantana/pyxis-api/commit/08a9fc493d8b046f8d1974f85393d362a7369b75))


### Documentation

* describe the install reminder for free accounts with no events ([d7e62a2](https://github.com/samuelcsantana/pyxis-api/commit/d7e62a2ade1149d475d9a1eedef6b001730a3b7f))

## [0.41.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.40.0...v0.41.0) (2026-11-02)


### Features

* **demo-traffic:** start every invented visit with a kind of visitor ([399d05f](https://github.com/samuelcsantana/pyxis-api/commit/399d05f7e60facb57fca683b2c4e0d11c5ec2d33))
* **events:** accept the kind of visitor on incoming events ([faa1cdc](https://github.com/samuelcsantana/pyxis-api/commit/faa1cdc8e12f930c738f477e89d5caeee5bb3d01))
* **events:** compute when the site's day and month end ([71d3f6c](https://github.com/samuelcsantana/pyxis-api/commit/71d3f6ccc215b8914223cd51618534a6ace30f33))
* **exports:** carry the visitor kind in the project export and the person's copy ([2ce8e40](https://github.com/samuelcsantana/pyxis-api/commit/2ce8e4023832bb863b29ffdfc334e779484df544))
* **ingest:** keep the visitor kind and answer the site's period when counting visitors ([4038ce5](https://github.com/samuelcsantana/pyxis-api/commit/4038ce53357c90a3bfaa24a762eb34208d1239fb))
* **mail:** send the weekly digest's turn-off link to the e-mail part ([320d920](https://github.com/samuelcsantana/pyxis-api/commit/320d920f863ea1f0c7da58b19a5f72251e2aefe2))
* **overview:** answer the unique visitors of both periods when the project counts them ([5ec8e7e](https://github.com/samuelcsantana/pyxis-api/commit/5ec8e7e4c4f35a5b36934f875e3c376f93cfef7e))
* **overview:** count the visitor kind each visit started with, per local day ([c131aa4](https://github.com/samuelcsantana/pyxis-api/commit/c131aa44003fd0d7744e2fecc707a1a752858270))
* **projects:** let a project count unique visitors, off by default ([1db8f38](https://github.com/samuelcsantana/pyxis-api/commit/1db8f38195492f3e325eb0218b7251f7735bce74))


### Documentation

* **adr:** record unique visitors without an identifier ([8182ed4](https://github.com/samuelcsantana/pyxis-api/commit/8182ed4a3242e814178e3b0ffc72b24bec07a696))
* **adr:** say what happens to stored visitor kinds instead of calling them non-personal ([20bed9a](https://github.com/samuelcsantana/pyxis-api/commit/20bed9af711fd333fc381842a0930d873c73ce00))
* describe the unique visitors of the overview and the demo ([66f2749](https://github.com/samuelcsantana/pyxis-api/commit/66f2749e2739f506e9ac89404d89ff7113f2c1ca))

## [0.40.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.39.1...v0.40.0) (2026-10-30)


### Features

* **auth:** name the account of each project in GET /v1/me ([d27af48](https://github.com/samuelcsantana/pyxis-api/commit/d27af48b77f0c5334c125a2b0dba8b3ae358e31f))
* **projects:** read the account of each of several projects in one query ([7f1964b](https://github.com/samuelcsantana/pyxis-api/commit/7f1964ba2a8e53091b4998e2035af91ec7a69c56))


### Documentation

* **features:** say that GET /v1/me names each project's account ([0f5a21f](https://github.com/samuelcsantana/pyxis-api/commit/0f5a21f4d398b3b247785de7414675a345156bb3))

## [0.39.1](https://github.com/samuelcsantana/pyxis-api/compare/v0.39.0...v0.39.1) (2026-10-29)


### Documentation

* **openapi:** name the cities and the reach in the devices summary ([ce52f62](https://github.com/samuelcsantana/pyxis-api/commit/ce52f620c5b7accaddc5d1c1f0bf0311523d1afe))

## [0.39.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.38.0...v0.39.0) (2026-10-29)


### Features

* **infra:** alarm when a step of the jobs function fails ([6878192](https://github.com/samuelcsantana/pyxis-api/commit/6878192d0f240d983d8afb6e9e7197a88a9fea56))
* **infra:** alarm when no daily run of the jobs finished for a day ([e805361](https://github.com/samuelcsantana/pyxis-api/commit/e80536156a27ce55a1298e331df96b4a8a3570a6))
* **infra:** alarm when the jobs function fails ([6e950ea](https://github.com/samuelcsantana/pyxis-api/commit/6e950ea62674fb56ec8c6f1c1098c7934de1d10e))
* **jobs:** log the end of the daily jobs ([a35fed2](https://github.com/samuelcsantana/pyxis-api/commit/a35fed2b9368cf23f6138b33a55fb6beaaba28f7))
* **mcp:** describe the cities and the reach on /mcp with pyxis-mcp 0.6.0 ([6eb8916](https://github.com/samuelcsantana/pyxis-api/commit/6eb8916f1fe7b5e7046893a8230e24d610cf54d1))


### Bug Fixes

* **infra:** read the database size from the nested log message ([c5bfc90](https://github.com/samuelcsantana/pyxis-api/commit/c5bfc90e330e2bd7ec8d3d50f931a74774568f0d))


### Documentation

* **runbook:** describe the alarms of the jobs function ([2f8c50e](https://github.com/samuelcsantana/pyxis-api/commit/2f8c50e0381652a532f5a83d560d6efbbd7d1ab3))

## [0.38.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.37.0...v0.38.0) (2026-10-29)


### Features

* **queries:** add the reach of the visits to Devices ([517fbd7](https://github.com/samuelcsantana/pyxis-api/commit/517fbd779c0015013a55e2da44b31ed52fca5362))

## [0.37.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.36.0...v0.37.0) (2026-10-29)


### Features

* **demo-traffic:** give each invented visit a city of its region ([88e82f2](https://github.com/samuelcsantana/pyxis-api/commit/88e82f24e1ebdab970fc96fb8bb12d32e80951e5))
* **exports:** carry the city in the project export and the person's copy ([6e6cae4](https://github.com/samuelcsantana/pyxis-api/commit/6e6cae40a223a1b45db04642ea6260a9cd289ca1))
* **ingest:** keep the visitor's city for projects that turned it on ([1e80a60](https://github.com/samuelcsantana/pyxis-api/commit/1e80a6000be3340ba754ef0d3d57b535f6ad1ed2))
* **projects:** let a project keep the visitor's city, off by default ([40cb5ea](https://github.com/samuelcsantana/pyxis-api/commit/40cb5ea7b358b501ba2508948933ffe6ec8695b1))
* **queries:** show the visitor's city in the reports ([ebf29b0](https://github.com/samuelcsantana/pyxis-api/commit/ebf29b0f6b0c4d404c17e4db115dbba86c8a6f52))
* **retention:** erase the cities of a project that turned them off ([610e699](https://github.com/samuelcsantana/pyxis-api/commit/610e699ee30fbcc15826229aa84d50ced7200c97))


### Refactoring

* **events:** share the decoding of CloudFront location names ([00351af](https://github.com/samuelcsantana/pyxis-api/commit/00351aff2b7135cea783eee7e94e2e87f8a53b32))


### Documentation

* **adr:** record the city as a per-project option ([7c58cb0](https://github.com/samuelcsantana/pyxis-api/commit/7c58cb0e0c1ecc77d11577ee06ceb7a9e19a0cfe))

## [0.36.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.35.0...v0.36.0) (2026-10-29)


### Features

* **accounts:** answer mailbox_has_another_free_account with the owner's accounts ([60c64a5](https://github.com/samuelcsantana/pyxis-api/commit/60c64a5e4f2fd59e023177a3c7ee54f24e33bc82))
* **accounts:** ask whether the mailbox of an account has another free account ([e196c65](https://github.com/samuelcsantana/pyxis-api/commit/e196c6570deacaaf2b9688f9d50409a91f178a23))
* **auth:** answer 429 sign_up_busy once the day's sign-up codes ran out ([2121f23](https://github.com/samuelcsantana/pyxis-api/commit/2121f2310bc1b335b655dcb9977d4a57a9082ea3))
* **infra:** alarm when the day's sign-up codes run out ([1631807](https://github.com/samuelcsantana/pyxis-api/commit/163180774895260a40731ad5ac834ebd2ce59c14))


### Documentation

* **features:** list mailbox_has_another_free_account in the accounts answer ([1eb1d26](https://github.com/samuelcsantana/pyxis-api/commit/1eb1d26826a911d19f477667b7735b9bac2991c0))
* **features:** say that sign-up answers busy at the daily cap ([7565258](https://github.com/samuelcsantana/pyxis-api/commit/756525843f6d411a0b44722ee6915b90dc9f5c53))
* list the sign-up cap and SES reputation alarms ([7508a6d](https://github.com/samuelcsantana/pyxis-api/commit/7508a6d57b7713a6c019d54b618979c084a03617))

## [0.35.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.34.2...v0.35.0) (2026-10-29)


### Features

* **accounts:** find the free accounts that measure a site another account measures ([58ad790](https://github.com/samuelcsantana/pyxis-api/commit/58ad7903be7f5569da71fd89e33d93cf015182ea))
* **accounts:** give one free place per mailbox ([485e3f9](https://github.com/samuelcsantana/pyxis-api/commit/485e3f9db6c003bf772d9d033a91b031e6e277d1))
* **accounts:** report the free accounts that share a site in the daily run ([59cfaf2](https://github.com/samuelcsantana/pyxis-api/commit/59cfaf2c303ee9437dd59c73909e9b2491d6dfa6))
* **accounts:** store the mailbox behind each admin address ([3e6d314](https://github.com/samuelcsantana/pyxis-api/commit/3e6d314f66ef2d1ebee4cb46137752f8b86ba70f))
* **auth:** answer what happened to the free place at sign-up ([90945b1](https://github.com/samuelcsantana/pyxis-api/commit/90945b16adbe316f88e6506e319a34f101f328c0))


### Documentation

* **adr:** note what 0053 leaves to the dashboard and to the daily job ([92c1f97](https://github.com/samuelcsantana/pyxis-api/commit/92c1f9781b70315e37fe5b83180d610bcee9b125))
* **adr:** record one free account per mailbox ([4267190](https://github.com/samuelcsantana/pyxis-api/commit/426719000441a2846e5a58ae77c0d8ccd3c1032d))
* **features:** describe the report of free accounts that share a site ([886ab6a](https://github.com/samuelcsantana/pyxis-api/commit/886ab6a060a39352c02e75d0d061d951fba29f5e))
* keep the feature list short and move the detail to FEATURES.md ([cd29327](https://github.com/samuelcsantana/pyxis-api/commit/cd2932756f3a500a732daaf3999a9371f2079475))
* move local development, settings and scripts to the runbook ([aee67a5](https://github.com/samuelcsantana/pyxis-api/commit/aee67a5974ccd3ba3a2047a9431661947a198582))
* point the contributing guide at the runbook's scripts ([895a6a5](https://github.com/samuelcsantana/pyxis-api/commit/895a6a5a1c62e8447c1240f728df99424d12d452))
* shorten the status note and point the roadmap at the changelog ([cf3e001](https://github.com/samuelcsantana/pyxis-api/commit/cf3e00179cc4b8927e66c349640a7f37a0d6a9dc))

## [0.34.2](https://github.com/samuelcsantana/pyxis-api/compare/v0.34.1...v0.34.2) (2026-10-28)


### Bug Fixes

* **events:** drop an api_request error_code that looks personal ([f50773b](https://github.com/samuelcsantana/pyxis-api/commit/f50773b1563b7a2b26615733d0b43df4e7a1bae6))


### Documentation

* **readme:** describe the property-based tests ([32bd60c](https://github.com/samuelcsantana/pyxis-api/commit/32bd60cf4a8e333079b4e018c51f7ef5538bdc95))

## [0.34.1](https://github.com/samuelcsantana/pyxis-api/compare/v0.34.0...v0.34.1) (2026-10-28)


### Documentation

* **readme:** add the OpenSSF Scorecard badge ([9951982](https://github.com/samuelcsantana/pyxis-api/commit/99519820f8fc128b1e212c190c67177d02b99a55))
* **readme:** bring the README up to the free plan ([346ddd8](https://github.com/samuelcsantana/pyxis-api/commit/346ddd8f3c0ab0757a0e402e0da01331a03e2c99))

## [0.34.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.33.0...v0.34.0) (2026-10-28)


### Features

* **infra:** give the HTTP function the support address ([b2a9498](https://github.com/samuelcsantana/pyxis-api/commit/b2a94989a67d49704805ff554c1a51a3e9786a6c))
* **mail:** name the support address in the footer of every e-mail ([04c46b6](https://github.com/samuelcsantana/pyxis-api/commit/04c46b6296ab958024a80f9c793499fd4ae9d4c5))

## [0.33.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.32.0...v0.33.0) (2026-10-28)


### Features

* **mcp:** serve the property summary tool of pyxis-mcp 0.5.0 ([cd07661](https://github.com/samuelcsantana/pyxis-api/commit/cd076614ad8580f4e6d392b10557ffb13abedbb1))


### Documentation

* **readme:** count sixteen tools on the MCP server ([084329a](https://github.com/samuelcsantana/pyxis-api/commit/084329a46821e9df16615ad941c5a5af0e9eccd9))

## [0.32.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.31.0...v0.32.0) (2026-10-28)


### Features

* **accounts:** decide when a free account is empty or idle ([a01bfa7](https://github.com/samuelcsantana/pyxis-api/commit/a01bfa7b6a523b12646e8735ed68dd3d92575490))
* **accounts:** decide when an ended subscription falls back to free ([0921a3f](https://github.com/samuelcsantana/pyxis-api/commit/0921a3fc05df6ae29ca0bfa7fb86ad8d9c6621b4))
* **accounts:** delete free accounts with no events after a notice ([a2d098e](https://github.com/samuelcsantana/pyxis-api/commit/a2d098e97a1810e9ca8b72558b9a90e8c753776c))
* **accounts:** give a withdrawn account over the free plan 30 days to fit ([07a664d](https://github.com/samuelcsantana/pyxis-api/commit/07a664df834c158352f86ea8e2bc4503284c7924))
* **accounts:** read the versions of the terms an account accepted ([ed83c50](https://github.com/samuelcsantana/pyxis-api/commit/ed83c50042b46fb0fc494f465ae4845e4147bb78))
* **accounts:** record when an account enters the free plan ([4851361](https://github.com/samuelcsantana/pyxis-api/commit/4851361efb96844da6e375f511252203dfa2395d))
* **accounts:** tell a quota notice which plan it is about ([9eca577](https://github.com/samuelcsantana/pyxis-api/commit/9eca577d2093ad390261fcbb55826ca0bb85be3c))
* **accounts:** tell the owner what the account holds and when it must fit ([539e201](https://github.com/samuelcsantana/pyxis-api/commit/539e20131d3b6d0285e67d7fc389d4ecc90c8710))
* **accounts:** tell the owner whether terms with the free plan bind the account ([a78f9ee](https://github.com/samuelcsantana/pyxis-api/commit/a78f9ee192f486742b0376f63837b2a2f92a46c0))
* **billing:** fall back to the free plan when a subscription ends ([7c616fd](https://github.com/samuelcsantana/pyxis-api/commit/7c616fd6018b51adc8804f667fcb169459c839d6))
* **config:** add when the free plan terms bind earlier accounts ([76dbadc](https://github.com/samuelcsantana/pyxis-api/commit/76dbadceb8e33fe8dffaa76fca473c930f1e1bdd))
* **db:** mark the back-to-free notice and the deadline to fit ([b12136a](https://github.com/samuelcsantana/pyxis-api/commit/b12136a1f132546a85f46210c6612930703345f7))
* **db:** mark when an account entered the free plan and its inactivity notice ([0ee9d76](https://github.com/samuelcsantana/pyxis-api/commit/0ee9d76f80307d5d2b04a5b742847bff3388c1df))
* **http:** serve the numeric property summary to the dashboard ([488f121](https://github.com/samuelcsantana/pyxis-api/commit/488f121bcc150da8bb5d0b807fe94cebeabc7bfb))
* **mail:** speak of the free plan in the quota e-mails ([cd49d7d](https://github.com/samuelcsantana/pyxis-api/commit/cd49d7d6c9658bc70404e39ca1bd2b11293874c6))
* **mail:** tell the owner the account is back on the free plan ([445d7a3](https://github.com/samuelcsantana/pyxis-api/commit/445d7a35d13c97aa0a3026a7a3b07253dbe6c48d))
* **mail:** warn the owner of a free account with no events ([26d1560](https://github.com/samuelcsantana/pyxis-api/commit/26d1560e74d7b4954b44d040bc3be1b5eff6d74b))
* **queries:** sum up a numeric event property, split by another ([f7aa8c5](https://github.com/samuelcsantana/pyxis-api/commit/f7aa8c5ee084eda581306483fd2a58fb66fe2a39))


### Bug Fixes

* **billing:** record a trial card only while the subscription is trialing ([c32bc97](https://github.com/samuelcsantana/pyxis-api/commit/c32bc97df5cfe7ce7d291647e5d51249637cc6fc))
* **mail:** align the free-plan e-mails with the dashboard and tell of the deletion ([5032e1e](https://github.com/samuelcsantana/pyxis-api/commit/5032e1e07f2a8b9c7804f1fe7bb204ba5a1beb15))
* **mail:** send the owner to each project's Settings to export or remove ([91a3a03](https://github.com/samuelcsantana/pyxis-api/commit/91a3a03ffd590e0a7cf4fce25dc00d11d3cd6314))


### Performance

* **accounts:** count the free accounts at most once a minute for the sign-up status ([bbb184d](https://github.com/samuelcsantana/pyxis-api/commit/bbb184db1dd3a2f2df086f91a92f233b305f6652))


### Refactoring

* **accounts:** decide the binding of the free plan's terms from the accepted versions ([ea4422c](https://github.com/samuelcsantana/pyxis-api/commit/ea4422c082726b06ee7d368d9027ba7df3eb8232))
* **accounts:** move the deletion of an account's data into its own class ([359404b](https://github.com/samuelcsantana/pyxis-api/commit/359404b53bec29601e624cd2efe8ba0000751501))


### Documentation

* describe the free plan's quota e-mails and the cached free account count ([42f9eb3](https://github.com/samuelcsantana/pyxis-api/commit/42f9eb35ebcd10e5db2d8a21dfe4e83a2ecef831))
* describe the numeric property summary among the dashboard queries ([0c4dab6](https://github.com/samuelcsantana/pyxis-api/commit/0c4dab68d96ff92263c9c73aca9c610ff5aa4ddc))
* list bound_by_free_plan_terms among the owner's account fields ([9aa04df](https://github.com/samuelcsantana/pyxis-api/commit/9aa04df5796aa25b18f6172639e1ec5892e573fa))
* record the deletion of free accounts with no events ([62f1377](https://github.com/samuelcsantana/pyxis-api/commit/62f13770e84baeec943b6c8f557a4ec2be0b5677))
* record the fall back to the free plan ([253b4c0](https://github.com/samuelcsantana/pyxis-api/commit/253b4c0f9dd9630ee88c7c2d4c2bf85dd0ff12f3))

## [0.31.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.30.0...v0.31.0) (2026-10-27)


### Features

* **accounts:** withdraw from the paid plan back to the free plan ([536c3e2](https://github.com/samuelcsantana/pyxis-api/commit/536c3e29f20918d4da6d1a13de3d3c511870f242))
* **billing:** move a free account onto the paid plan when it pays ([8551286](https://github.com/samuelcsantana/pyxis-api/commit/85512860ecbb055751f9bf8be2fbd25fe8706537))
* **billing:** open Checkout from the free plan, without a trial ([d89864f](https://github.com/samuelcsantana/pyxis-api/commit/d89864f9ab49c4518cbc188621c04c16b8c8e9c6))
* **config:** add the switch that stops offering the trial ([9096e7c](https://github.com/samuelcsantana/pyxis-api/commit/9096e7cc28d343538173e374ea93b6ae15d22fc9))
* **db:** mark the subscription confirmation a free account is due ([1c44ef9](https://github.com/samuelcsantana/pyxis-api/commit/1c44ef91954a81dbb61ea6e00ec20206d250a044))
* **mail:** confirm a withdrawal back to the free plan by e-mail ([2d4cf0d](https://github.com/samuelcsantana/pyxis-api/commit/2d4cf0d9d7cf14a98eae090a822407a882bccbff))
* **mail:** confirm the subscription of a free account that starts paying ([c771aba](https://github.com/samuelcsantana/pyxis-api/commit/c771aba43fb26ee8975033e358484532c53b6a0d))


### Refactoring

* **site-icons:** ask the resolver for its own order, not the deprecated flag ([1e0f83b](https://github.com/samuelcsantana/pyxis-api/commit/1e0f83b1d9a88513436016e1003e79e9794dd88b))


### Documentation

* record subscribing from the free plan and withdrawing back to it (ADR 0050) ([eb07016](https://github.com/samuelcsantana/pyxis-api/commit/eb0701612a5f07ad652b632ed512536f9ccd0b25))

## [0.30.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.29.0...v0.30.0) (2026-10-27)


### Features

* **accounts:** add the free plan as an account status with its own limits ([dc939a5](https://github.com/samuelcsantana/pyxis-api/commit/dc939a5db0102d700e7452cfc4b112fb62d4ad12))
* **accounts:** keep a sign-up waiting for a free place for 60 days ([bbc16f8](https://github.com/samuelcsantana/pyxis-api/commit/bbc16f81a5b85541fde44c18b872145e4be0a715))
* **accounts:** open free places to the accounts waiting longest ([2299c37](https://github.com/samuelcsantana/pyxis-api/commit/2299c378676846672c66f9ea3e9ac34f451b23f4))
* **accounts:** start new owners on the free plan while it has a place ([6407531](https://github.com/samuelcsantana/pyxis-api/commit/64075316b601d0797edb29205249c7b52631a83d))
* **config:** add the free plan switch and its cap of accounts ([35cff41](https://github.com/samuelcsantana/pyxis-api/commit/35cff41de7cbb574dd325390ddc563a6e2394f41))
* **db:** hold one free account per owner and mark the waiting ones ([2ab3787](https://github.com/samuelcsantana/pyxis-api/commit/2ab3787d6d8d470b90270cb23299bce6e4c54b83))
* **http:** accept the visit filters on every report ([71ab6c4](https://github.com/samuelcsantana/pyxis-api/commit/71ab6c4533f72c71ebc69b4ca0be02b301db40b1))
* **http:** answer the pause point of each account ([8f0dbb1](https://github.com/samuelcsantana/pyxis-api/commit/8f0dbb1aa1e008ad9d0426fc2ff094f0b19cd4e1))
* **http:** say whether the free plan takes new owners ([97c22ad](https://github.com/samuelcsantana/pyxis-api/commit/97c22ade90b6d373305c2c8ff36ae667dd772e6e))
* **mail:** welcome an owner who starts on the free plan ([efe9aea](https://github.com/samuelcsantana/pyxis-api/commit/efe9aea015a19efc043a90647306e7519651ab38))
* **queries:** filter every report by the visits it selects ([5e0dd0b](https://github.com/samuelcsantana/pyxis-api/commit/5e0dd0b1fa0c5cb3022f03f8357a58afffb90205))
* **queries:** filter visits by browser and operating system ([5effe98](https://github.com/samuelcsantana/pyxis-api/commit/5effe9814275622bc2d099384ac79b4d93f6e09d))


### Bug Fixes

* **cli:** name either plan's pause point in account:exempt-quota ([2b40d9a](https://github.com/samuelcsantana/pyxis-api/commit/2b40d9ad1b6fe4d98966b832038f8fa6f7cacaf9))


### Refactoring

* **domain:** list the browser and system families as arrays ([9ec4e42](https://github.com/samuelcsantana/pyxis-api/commit/9ec4e4258f4380a3782a029ed0d6446a7b6e714e))
* **queries:** build the visit filters in one place ([86ef940](https://github.com/samuelcsantana/pyxis-api/commit/86ef940163f0f04415b7b580e98f39cbf4e85387))


### Documentation

* record sign-up without a card (ADR 0049) ([d25ecdb](https://github.com/samuelcsantana/pyxis-api/commit/d25ecdbc28ede53fc4e3db5aad8b2bb4793fbf81))
* record that a filter selects visits (ADR 0047) ([88dbd6b](https://github.com/samuelcsantana/pyxis-api/commit/88dbd6b89f49f14dbe6efd04dfa97e3482051a7d))
* record the free plan as a status with its own limits (ADR 0048) ([8133b3e](https://github.com/samuelcsantana/pyxis-api/commit/8133b3ea798e9ae7b131c8268d34be4a9bb34396))

## [0.29.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.28.0...v0.29.0) (2026-10-24)


### Features

* **http:** say whether the network header reaches the function ([fa7df4c](https://github.com/samuelcsantana/pyxis-api/commit/fa7df4c85862f21551083da54cadd7652b5278ae))
* **ingest:** name the networks of cloud data centers ([1c3cf0c](https://github.com/samuelcsantana/pyxis-api/commit/1c3cf0ca6e30f25ab764d04891d5f022171e7c53))
* **ingest:** refuse batches sent from cloud data centers ([d958a20](https://github.com/samuelcsantana/pyxis-api/commit/d958a2069a92caab401e8612a8ccbd88fbdec66e))
* **oauth:** count the live access tokens of a connection ([b8f28ad](https://github.com/samuelcsantana/pyxis-api/commit/b8f28adb2cdeac5da924a85385c124bafefa6aa8))


### Bug Fixes

* **auth:** count a token's rate limit by its authenticated identity ([e267684](https://github.com/samuelcsantana/pyxis-api/commit/e2676841ac8e1c689310adf7c7d4e33471229fdf))
* **ingest:** refuse a client that is no browser, not only one named bot ([e349248](https://github.com/samuelcsantana/pyxis-api/commit/e349248b637bb349d80d75279999bca0bbd0edc7))
* **oauth:** refuse a refresh replay once a connection holds three tokens ([7bccb82](https://github.com/samuelcsantana/pyxis-api/commit/7bccb82aab5e7579e0cf694696c9af5e88681072))


### Refactoring

* **http:** share the authenticated reader between throttlers ([4bf8acc](https://github.com/samuelcsantana/pyxis-api/commit/4bf8acccf8765f4c7ecaa3a5ee1ec2bd967d3aa7))


### Documentation

* **adr:** record that a token is counted by its identity ([2272388](https://github.com/samuelcsantana/pyxis-api/commit/2272388d4331b6fd7ab0d87272be3250b5856381))
* **adr:** refuse a client that is no browser (ADR 0045) ([7495872](https://github.com/samuelcsantana/pyxis-api/commit/74958722715ba366c1dbfe9ad5b06dacc1be8bc7))
* record the cap on refresh replays ([8a6c24a](https://github.com/samuelcsantana/pyxis-api/commit/8a6c24ab8d2a60ca40d75679726c366770a748b7))
* refuse traffic from cloud data centers (ADR 0046) ([ee6a563](https://github.com/samuelcsantana/pyxis-api/commit/ee6a5636958c9e541cd66fe4a264038c168795e2))
* **runbook:** say that a deploy reuses an image already in ECR ([3d9d0ed](https://github.com/samuelcsantana/pyxis-api/commit/3d9d0ed696b47e5da61f969c6932d52f49e227d8))

## [0.28.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.27.2...v0.28.0) (2026-10-24)


### Features

* **database:** index the events of a project by the time they arrived ([84cf932](https://github.com/samuelcsantana/pyxis-api/commit/84cf93256aa70dca95b31c2748aca919d9504ff0))
* **http:** answer GET /v1/projects/{projectId}/arrivals, limited per session ([bf2fa23](https://github.com/samuelcsantana/pyxis-api/commit/bf2fa231eafc50e40652b9169a6d063f7ddc9a9d))
* **queries:** read the arrivals of a project from Postgres ([91e3648](https://github.com/samuelcsantana/pyxis-api/commit/91e36485d48f3684a2e2df1bf223b86b414b5dbf))
* **queries:** say what reached a project since a moment, kind by kind ([0ce38c7](https://github.com/samuelcsantana/pyxis-api/commit/0ce38c7325f0606f37210c19d31d698ba9d38180))


### Bug Fixes

* **deps:** take body-parser 2.4.0 for the compressed body advisory ([5f20f7f](https://github.com/samuelcsantana/pyxis-api/commit/5f20f7f59312fd77ed76104272faa3ed720641c8))


### Refactoring

* **http:** derive every throttler skip list from one list of throttlers ([8f38b2a](https://github.com/samuelcsantana/pyxis-api/commit/8f38b2addb79ee38a773c38c27202e8b9ff7a586))


### Documentation

* record how arrivals are counted and limited ([8e05055](https://github.com/samuelcsantana/pyxis-api/commit/8e05055bf255bf96a6bc8968579e2bab3b3fae29))

## [0.27.2](https://github.com/samuelcsantana/pyxis-api/compare/v0.27.1...v0.27.2) (2026-10-22)


### Bug Fixes

* **mail:** call a write an escrita in the Portuguese weekly digest ([6a1815d](https://github.com/samuelcsantana/pyxis-api/commit/6a1815da85ee98b8969a0d29c696498e1a1a9000))

## [0.27.1](https://github.com/samuelcsantana/pyxis-api/compare/v0.27.0...v0.27.1) (2026-10-21)


### Bug Fixes

* **ingest:** take the reception time from the request's arrival, not the end of a cold start ([9b0ff35](https://github.com/samuelcsantana/pyxis-api/commit/9b0ff358210e80e82d8ca238d1c9c28f0617d614))
* **lambda:** stamp each request with the time the function URL received it ([ad521e9](https://github.com/samuelcsantana/pyxis-api/commit/ad521e9de83e8daa82acc430ef8a245d87e8e6c6))


### Documentation

* **adr:** record that the reception is the arrival at the function URL ([28e4c3b](https://github.com/samuelcsantana/pyxis-api/commit/28e4c3be8e6a95ef18636e59c54310cd91908cbf))

## [0.27.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.26.0...v0.27.0) (2026-10-21)


### Features

* **infra:** fire the throttle alarm at 10 throttles in five minutes ([13d2f83](https://github.com/samuelcsantana/pyxis-api/commit/13d2f834ea8cece4d9bfeefa8d6d6636db3334fb))
* **infra:** turn on CloudFront additional metrics for the API ([1e488b3](https://github.com/samuelcsantana/pyxis-api/commit/1e488b33c9f96114db23947f6dc447078bb1d66e))


### Bug Fixes

* **ingest:** keep the browser time when a batch is only delivered late ([f74fb13](https://github.com/samuelcsantana/pyxis-api/commit/f74fb13646aea30072ab5209dc15804a606b1dbe))


### Documentation

* **adr:** record that a delivery delay is not a wrong clock ([5946358](https://github.com/samuelcsantana/pyxis-api/commit/5946358e3335e93667db3a13c55f4eb5cec05fbc))

## [0.26.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.25.0...v0.26.0) (2026-10-19)


### Features

* **auth:** sign a directory reviewer in with a code that is not e-mailed ([66495f7](https://github.com/samuelcsantana/pyxis-api/commit/66495f790f3794179826ea4dded353d0a0a56fd7))
* **cli:** mark a project of the operator for demo traffic ([b5c960b](https://github.com/samuelcsantana/pyxis-api/commit/b5c960b6ec27374f28ce626bb87c165538e7d384))
* **cli:** open and close a reviewer code ([2dbf92f](https://github.com/samuelcsantana/pyxis-api/commit/2dbf92f60668399f91dd408ddbea18214afa5b6a))
* **demo-traffic:** invent the visits of one day of a demo store ([9fd1ba0](https://github.com/samuelcsantana/pyxis-api/commit/9fd1ba0a8387d51f7a06a41d7265ae681832e2f8))
* **jobs:** fill the projects marked for demo traffic every day ([9ffa400](https://github.com/samuelcsantana/pyxis-api/commit/9ffa40080fc085398e565f403564a768d377d76e))


### Documentation

* **readme:** bring the status and the roadmap up to date ([9a6a182](https://github.com/samuelcsantana/pyxis-api/commit/9a6a182d1cc67b170ee792abc8247469fbae43de))
* record the demo traffic of a project of the operator ([14db230](https://github.com/samuelcsantana/pyxis-api/commit/14db230841583570c9f1466409ae3df4d776085b))
* record the reviewer code for connector directories ([2767278](https://github.com/samuelcsantana/pyxis-api/commit/27672787fd41a71a7c485b8677a79c9123e997b2))

## [0.25.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.24.0...v0.25.0) (2026-10-19)


### Features

* **mail:** write every e-mail in German, French, Italian and Dutch ([743d5ac](https://github.com/samuelcsantana/pyxis-api/commit/743d5aceda7baee80b561ba0ef4cd98f1495597e))


### Documentation

* **api:** name German, French, Italian and Dutch among the e-mail languages ([c9a021e](https://github.com/samuelcsantana/pyxis-api/commit/c9a021ef341a9dfd5fc104e603cac1d8ed24d579))

## [0.24.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.23.0...v0.24.0) (2026-10-18)


### Features

* **cli:** run the scheduled jobs outside Lambda with jobs:run ([5351f9d](https://github.com/samuelcsantana/pyxis-api/commit/5351f9d7a392148899082faca7c11e884bfe8b25))


### Performance

* **ingest:** remember an unknown key for a minute ([8b49946](https://github.com/samuelcsantana/pyxis-api/commit/8b4994607cd22fbd8e3534e4e4628ca14edfdc74))


### Documentation

* **readme:** add a self-hosting section ([801c2d9](https://github.com/samuelcsantana/pyxis-api/commit/801c2d90be08a12ecc758d7261c913836d8a7128))
* **readme:** say how long an unknown key is remembered ([849c46f](https://github.com/samuelcsantana/pyxis-api/commit/849c46fca862fb80912c384a5350926c94c701bd))
* **readme:** say how the scheduled jobs run outside AWS ([0697300](https://github.com/samuelcsantana/pyxis-api/commit/0697300936ec8327784c3277e00a7ae8b2cf1652))

## [0.23.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.22.1...v0.23.0) (2026-10-18)


### Features

* **ingest:** log each batch refused for its key or its origin ([0abbf54](https://github.com/samuelcsantana/pyxis-api/commit/0abbf54e04b83faf1c9863acc865d52397dfc0a7))


### Bug Fixes

* **ingest:** let the page that sent a refused batch read why ([db6e07d](https://github.com/samuelcsantana/pyxis-api/commit/db6e07dc21683049010f7caa1a00488fedb832e6))


### Documentation

* **adr:** record why a refused batch is readable by the page that sent it ([ec44680](https://github.com/samuelcsantana/pyxis-api/commit/ec446804ab687f4a2cc91084f69e7a36e0f4bd4d))

## [0.22.1](https://github.com/samuelcsantana/pyxis-api/compare/v0.22.0...v0.22.1) (2026-10-18)


### Bug Fixes

* **auth:** authenticate bearer tokens before counting their rate limit ([29491ee](https://github.com/samuelcsantana/pyxis-api/commit/29491ee46b60dfb1f529d38feb06b4952ffbf511))
* **auth:** compare sign-in code and PKCE hashes in constant time ([420d6ff](https://github.com/samuelcsantana/pyxis-api/commit/420d6ffd2ceada5a5f7101dca917b4d4f3bda71c))
* **oauth:** check the live connection cap again when a code is exchanged ([4141dad](https://github.com/samuelcsantana/pyxis-api/commit/4141daddc54518beb9bcea7425bbbdd4fa7d0df0))
* **site-icons:** refuse IPv4-compatible, NAT64 and 6to4 IPv6 addresses ([1fa068a](https://github.com/samuelcsantana/pyxis-api/commit/1fa068ad32efeb57d092b713dd37050be2403a3f))

## [0.22.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.21.0...v0.22.0) (2026-10-16)


### Features

* **billing:** let Checkout take a promotion code behind a switch ([fda1e4b](https://github.com/samuelcsantana/pyxis-api/commit/fda1e4b54411a7da0a1bde61515c84d91bb8e189))
* **infra:** add the promotion codes switch to the app parameters ([fa4b7c6](https://github.com/samuelcsantana/pyxis-api/commit/fa4b7c631617bbe502ea4a82a97e2a09d3dbef93))
* **queries:** name an ad click that came with no source "(ad click)" ([702f52c](https://github.com/samuelcsantana/pyxis-api/commit/702f52c1d53451f0a79b4da8945d1569317c2ffb))
* **queries:** name the project time zone in the answers that list times ([053ff7f](https://github.com/samuelcsantana/pyxis-api/commit/053ff7f9b75486bf90f4a65f6cf106e5d07e8ba9))


### Documentation

* **readme:** say how Acquisition names the source of a visit ([4661cc4](https://github.com/samuelcsantana/pyxis-api/commit/4661cc41476534d7a827f5a07845350c894cae99))
* **readme:** say which query answers carry the project time zone ([11810cb](https://github.com/samuelcsantana/pyxis-api/commit/11810cb76659e06bd7d020149152591726ee05e9))

## [0.21.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.20.0...v0.21.0) (2026-10-16)


### Features

* **auth:** read the dashboard routes with a connection's access token ([3ed7b02](https://github.com/samuelcsantana/pyxis-api/commit/3ed7b022fc2990e480cb76f3ed86647f345c6056))
* **config:** read the remote MCP switch and the API's own origin ([1bc07e8](https://github.com/samuelcsantana/pyxis-api/commit/1bc07e82712f40f58dc7d35b818b76a95a791cf8))
* **mcp:** let only bearer tokens into the MCP endpoint, with a challenge ([722d0f2](https://github.com/samuelcsantana/pyxis-api/commit/722d0f2b9f52355240d2611f249c7b7f1374c9fa))
* **mcp:** publish the protected resource metadata of the MCP endpoint ([44e8830](https://github.com/samuelcsantana/pyxis-api/commit/44e88307ae616c89f1fb444a1226d907f1dfed48))
* **mcp:** read the API in process for the tools of the MCP endpoint ([60d8aed](https://github.com/samuelcsantana/pyxis-api/commit/60d8aed15b285b264043dcc8e12550f3df1fe2a4))
* **mcp:** serve the tools of pyxis-mcp at /mcp ([40b574a](https://github.com/samuelcsantana/pyxis-api/commit/40b574ad45b4e23af8fedb32b72ce0ed249c0b68))
* **oauth:** add the connection policy and the two allowed clients ([49fdc92](https://github.com/samuelcsantana/pyxis-api/commit/49fdc9293998b11b9a4eed30ad538594504ff029))
* **oauth:** authorize, trade, refresh and revoke connection grants ([5895dc2](https://github.com/samuelcsantana/pyxis-api/commit/5895dc2e1a102ee5f44ba227b418334ef25fedca))
* **oauth:** fetch the metadata documents of Claude and Claude Code ([22da3e8](https://github.com/samuelcsantana/pyxis-api/commit/22da3e83b0c9fccf22466da382083ec227c2082f))
* **oauth:** let the operator end connections ([7ea4148](https://github.com/samuelcsantana/pyxis-api/commit/7ea414865ee7fc0f592fce13900342e5a550a8d7))
* **oauth:** serve the authorization server and the consent routes ([6d34ac9](https://github.com/samuelcsantana/pyxis-api/commit/6d34ac990ca637abb22e68f2b7ae3bfdefec8f24))
* **oauth:** store authorization requests, connections and their tokens ([ba0fa4b](https://github.com/samuelcsantana/pyxis-api/commit/ba0fa4bdaf8b8f8f8971e28dc572adc97cbddfb1))
* **retention:** sweep ended connections, spent tokens and finished requests ([b3ccf99](https://github.com/samuelcsantana/pyxis-api/commit/b3ccf9958e497333bdcb48bda7d2de2770da53be))


### Bug Fixes

* **infra:** send the MCP challenge from CloudFront ([c67659d](https://github.com/samuelcsantana/pyxis-api/commit/c67659d9560f2f36eafd1c9a3b330edd94e09fb4))


### Documentation

* describe the MCP endpoint and add ADR 0038 ([0ae6a74](https://github.com/samuelcsantana/pyxis-api/commit/0ae6a74f560fdb85e3cc70c02f1e6c6ee6f35ada))
* describe the OAuth server of the Claude connector and add ADR 0037 ([de72755](https://github.com/samuelcsantana/pyxis-api/commit/de7275596dc8a21fd0e0c51707be6a92297cc02e))
* **readme:** add pyxis-mcp to the ecosystem and the connector to the status ([513f645](https://github.com/samuelcsantana/pyxis-api/commit/513f645f80fa1520e5cf9c22a5ba95e1f30a28ca))
* **runbook:** say where the MCP challenge header comes from ([50c0672](https://github.com/samuelcsantana/pyxis-api/commit/50c067206cf89edef8ffda72d3dfc5affe0dc3f8))

## [0.20.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.19.0...v0.20.0) (2026-10-15)


### Features

* **accounts:** give an account its own plan limits, set by the operator ([0de59f9](https://github.com/samuelcsantana/pyxis-api/commit/0de59f9f00ac07df7816103aee662a92bd72a089))


### Documentation

* describe per-account plan limits and add ADR 0036 ([f3a2bdc](https://github.com/samuelcsantana/pyxis-api/commit/f3a2bdc594329df300ca0979777a47ca13da97a1))

## [0.19.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.18.0...v0.19.0) (2026-10-15)


### Features

* **accounts:** exempt an account from the quota pause until a day ([f8fda78](https://github.com/samuelcsantana/pyxis-api/commit/f8fda78112a0272fa4e705e5a7f2dc16574b6910))
* **accounts:** keep a held project through the deletion of its account ([fe31a00](https://github.com/samuelcsantana/pyxis-api/commit/fe31a006b04d143dab1659d74d89a5dbffdb2d67))
* **accounts:** sweep the people left without a project every day ([021fcf3](https://github.com/samuelcsantana/pyxis-api/commit/021fcf31773c123ce908c65a97384c4328757bfd))
* **billing:** let an ended account subscribe again, even with sign-up closed ([d2a88ce](https://github.com/samuelcsantana/pyxis-api/commit/d2a88ce4b4f13abd7271c366d29a5d6a06f6971d))
* **cli:** hold and release the deletion of a project ([bb41b0d](https://github.com/samuelcsantana/pyxis-api/commit/bb41b0df9e1160aea15520df0ec82f03800bfcb5))
* **cli:** store a notice to every account owner from a folder of texts ([82bc215](https://github.com/samuelcsantana/pyxis-api/commit/82bc215fa2a67930d6c868def65df671c915a77d))
* **cli:** suspend and resume the reception of a project ([df9102f](https://github.com/samuelcsantana/pyxis-api/commit/df9102f0882135f7612e0898913237e797b8791a))
* **infra:** count failed notices in the account e-mail alarm ([166ec15](https://github.com/samuelcsantana/pyxis-api/commit/166ec15b71d0e5d132d1fdd0bb8a36cf9893586e))
* **notices:** send a notice to every account owner from the jobs function ([705b57d](https://github.com/samuelcsantana/pyxis-api/commit/705b57dd1b83c6c22cf1c22b5c7387fb03a79b15))
* **people:** delete people left without a project for thirty days ([eb71861](https://github.com/samuelcsantana/pyxis-api/commit/eb718612fbf67e82510bce3d89aef6ddaa71c242))
* **projects:** hold the deletion of a single project ([9008cee](https://github.com/samuelcsantana/pyxis-api/commit/9008ceea8d2b65e4ef945f6b359e825da217f3de))
* **projects:** suspend the event reception of a single project ([159d986](https://github.com/samuelcsantana/pyxis-api/commit/159d9865eaab741477e753cd2edf6c01e4b1619d))


### Bug Fixes

* **retention:** keep the events of held projects and held accounts ([1b23c84](https://github.com/samuelcsantana/pyxis-api/commit/1b23c8459916ac1a61d4f887aeb2feee4c55003e))


### Documentation

* describe holding one project's deletion and add ADR 0033 ([a5d5c20](https://github.com/samuelcsantana/pyxis-api/commit/a5d5c20d00d65a8969e53db7692d4e58f93f303f))
* describe notices to every account owner and add ADR 0035 ([7a9553b](https://github.com/samuelcsantana/pyxis-api/commit/7a9553b8dbdfc4cc76ca4a47ab894025622d2ae0))
* describe suspending one project's reception and add ADR 0032 ([cfb5883](https://github.com/samuelcsantana/pyxis-api/commit/cfb58833c136ab6edce63a812891c3eb86fb020f))
* describe the exemption from the quota pause and add ADR 0034 ([53f6e91](https://github.com/samuelcsantana/pyxis-api/commit/53f6e916608d5e7cc310844f39c0b3d0d2354ae1))
* describe the sweep of people without a project and add ADR 0031 ([d8bdffe](https://github.com/samuelcsantana/pyxis-api/commit/d8bdffe225f512af5f777a8bf6f61ba26cbcfbd7))
* say an ended account can subscribe again while sign-up is closed ([3e67484](https://github.com/samuelcsantana/pyxis-api/commit/3e67484c346b9d6fdbced979371009b80e4724a3))

## [0.18.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.17.0...v0.18.0) (2026-10-15)


### Features

* **accounts:** close an account as the operator with a chosen refund ([1f8994d](https://github.com/samuelcsantana/pyxis-api/commit/1f8994d82c1750774d8b08bd7283189df886fde9))
* **accounts:** hold the deletion of an account, with the reason ([dd239f7](https://github.com/samuelcsantana/pyxis-api/commit/dd239f733b7677792c52c5de46ee975e423ed3c7))
* **accounts:** keep a held account and its projects from deletion ([d00fa7a](https://github.com/samuelcsantana/pyxis-api/commit/d00fa7a623d5e1b6cbb4b33f17d9433be285b175))
* **accounts:** mark an account suspended, with the reason ([2f47b5e](https://github.com/samuelcsantana/pyxis-api/commit/2f47b5e7391448ab70047b6161e1373540464a00))
* **auth:** keep a suspended person from signing in and from their sessions ([67f396c](https://github.com/samuelcsantana/pyxis-api/commit/67f396c7c3eea8b15c9a0d00c684760dd88b5a9c))
* **auth:** suspend a person and revoke any token as the operator ([5c84fdd](https://github.com/samuelcsantana/pyxis-api/commit/5c84fddf4b0afb999d8c6d63a413b4044fef0857))
* **billing:** read the latest paid invoice and refund part of it ([f6bbeb0](https://github.com/samuelcsantana/pyxis-api/commit/f6bbeb04081c355a180e8732efa3dac1526a47d3))
* **billing:** tell the customer at Checkout the trial is one per customer ([0d330ae](https://github.com/samuelcsantana/pyxis-api/commit/0d330ae53e459c27ff437305f8c26c898c45ebb3))
* **cli:** close an account from the command line ([c8d4d9c](https://github.com/samuelcsantana/pyxis-api/commit/c8d4d9c3b8947c9c4926d09ad87b8cd0dd2800d2))
* **cli:** hold and release the deletion of an account ([04fdbb5](https://github.com/samuelcsantana/pyxis-api/commit/04fdbb5767f8b776f380f49ed732a3b6a2dcd85c))
* **cli:** suspend and resume a person, and revoke a token ([0735bfa](https://github.com/samuelcsantana/pyxis-api/commit/0735bfad3918cfeea7df336501062ebcf47ba91f))
* **cli:** suspend and resume an account from the command line ([b08a808](https://github.com/samuelcsantana/pyxis-api/commit/b08a808025e36dea9303d21b94973af02b6a3f4d))
* **http:** refuse a suspended account's batches and project screens ([7b29730](https://github.com/samuelcsantana/pyxis-api/commit/7b29730ea73d9372e2084e0c52991383a6c223e8))
* **infra:** alarm when a refund or an account e-mail fails ([31d25c2](https://github.com/samuelcsantana/pyxis-api/commit/31d25c2015cbdd46074272c6c66f3045484856ea))


### Refactoring

* **accounts:** name the statuses that have a subscription to cancel ([4b6dbbd](https://github.com/samuelcsantana/pyxis-api/commit/4b6dbbd82b928ba5789b4c0e518931a60611b4e0))


### Documentation

* describe account suspension and add ADR 0027 ([9dabd01](https://github.com/samuelcsantana/pyxis-api/commit/9dabd015cf2db6b721f96e589035584336b38b24))
* describe closing an account as the operator and add ADR 0028 ([a83db11](https://github.com/samuelcsantana/pyxis-api/commit/a83db11775775bc0b8bd7af98ca250eb1ac1dffb))
* describe holding a deletion and add ADR 0029 ([c1aac81](https://github.com/samuelcsantana/pyxis-api/commit/c1aac8154a7b4ce56285437f6d63cb0d6f7ee6b1))
* describe stopping a person or a token and add ADR 0030 ([3276ec2](https://github.com/samuelcsantana/pyxis-api/commit/3276ec2de42cd60bddd550c50fddb7369f8cd36d))
* describe the failure alarms and the trial line at Checkout ([428c26e](https://github.com/samuelcsantana/pyxis-api/commit/428c26e01a207b1bfe862c06e9688347b8530704))

## [0.17.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.16.0...v0.17.0) (2026-10-15)


### Features

* **billing:** keep the cards that started a free trial ([921ec15](https://github.com/samuelcsantana/pyxis-api/commit/921ec1599e5050bd07452bc68262f369a3c5335d))
* **billing:** read the card fingerprint of a subscription ([16258c2](https://github.com/samuelcsantana/pyxis-api/commit/16258c250fcbb0637326e57f9861db4f7c5621d3))
* **billing:** warn when a card starts a second free trial ([05765bc](https://github.com/samuelcsantana/pyxis-api/commit/05765bc79f85b5954369e333640227c2982ac9e8))
* **infra:** alarm when a card starts a second free trial ([758395a](https://github.com/samuelcsantana/pyxis-api/commit/758395a6c19e4dd56ecafe30c1dad946af01484f))
* **retention:** delete the cards of trials older than a year ([fef7a55](https://github.com/samuelcsantana/pyxis-api/commit/fef7a55e9756c10956cdacf3df2e9cbf8fe6bb26))


### Documentation

* describe the detection of repeated free trials ([929235f](https://github.com/samuelcsantana/pyxis-api/commit/929235f756390d763359e9da7660975db552088d))

## [0.16.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.15.0...v0.16.0) (2026-10-15)


### Features

* **accounts:** close an account at once when its owner asks ([7d606f3](https://github.com/samuelcsantana/pyxis-api/commit/7d606f35b62e45302f7bbe264086aa1434adfc92))
* **billing:** cancel a subscription and refund its first payment inside a window ([331cc07](https://github.com/samuelcsantana/pyxis-api/commit/331cc0713c89a739bc1843f41eb52958811c30d5))
* **exports:** ask for an export from the dashboard and run it in the jobs function ([9574f9f](https://github.com/samuelcsantana/pyxis-api/commit/9574f9f6ce7e2da0ebfe7aebf08f91e0b644870a))
* **exports:** export a project's events to a compressed file ([6acc403](https://github.com/samuelcsantana/pyxis-api/commit/6acc403f1b0ff28e43056c6b336fbc995097daa5))
* **exports:** write a project's events as CSV lines ([367a63b](https://github.com/samuelcsantana/pyxis-api/commit/367a63bc75cc69d874014508aa7bd2763eddabcf))
* **http:** let the owner close an account from the dashboard ([f908c5f](https://github.com/samuelcsantana/pyxis-api/commit/f908c5f11a6ac5a4d21e341904a28e5716682772))
* **infra:** keep the exports in a private bucket that forgets them after a week ([09567d3](https://github.com/samuelcsantana/pyxis-api/commit/09567d31098138e2cf92aed9209eb71d35e6499f))
* **mail:** write the export-ready e-mail ([3c30984](https://github.com/samuelcsantana/pyxis-api/commit/3c30984a6dc86c7e03f5472cdd3cf8b92380dc0c))


### Documentation

* describe exports and add ADR 0024 ([f88363f](https://github.com/samuelcsantana/pyxis-api/commit/f88363f51d461c4eccee88d1e626389f5de84785))
* describe the closure of an account and add ADR 0025 ([27a89df](https://github.com/samuelcsantana/pyxis-api/commit/27a89df66b70086b1aebb8d5a3645782de73ab7c))

## [0.15.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.14.0...v0.15.0) (2026-10-15)


### Features

* **accounts:** add accounts that own projects ([f00e1ec](https://github.com/samuelcsantana/pyxis-api/commit/f00e1ecb31293a7a232671f922f21e8363dc6be5))
* **accounts:** create a free account and show an account ([ea576f4](https://github.com/samuelcsantana/pyxis-api/commit/ea576f45642452f0e61974e44abc40749cd474cc))
* **accounts:** hold an account to the plan's project limit ([37f2d0b](https://github.com/samuelcsantana/pyxis-api/commit/37f2d0b3e73fa709b82d335d22c4efd5a94f5dd4))
* **accounts:** mark each step of an account's end, and clear the marks on return ([cc91a57](https://github.com/samuelcsantana/pyxis-api/commit/cc91a57fe2d60c7d0ce8790c2d495d3148f68347))
* **accounts:** measure each account's month and pause it past 150% ([7bd477d](https://github.com/samuelcsantana/pyxis-api/commit/7bd477d5854a36dcfebe87c6e59197ab4e9c2960))
* **accounts:** read an owner's live account and the accounts an admin belongs to ([3771576](https://github.com/samuelcsantana/pyxis-api/commit/37715761b0e7b1fa5e582bffdd27e9cd0cd1c513))
* **accounts:** record each acceptance of the terms ([cf4f692](https://github.com/samuelcsantana/pyxis-api/commit/cf4f6921960eaa8308bbd10f9e0171a5a218416a))
* **accounts:** require the address of the published terms to open sign-up ([d1428ca](https://github.com/samuelcsantana/pyxis-api/commit/d1428cad1ecdfcb1f6c7d8a4e769daffd174106a))
* **accounts:** run each account through the end of its subscription ([5568d91](https://github.com/samuelcsantana/pyxis-api/commit/5568d91938edcd1d86f34af25befb5d0b4b51fb4))
* **accounts:** sign up with an e-mailed code, then subscribe through Checkout ([0e80413](https://github.com/samuelcsantana/pyxis-api/commit/0e80413562b5c3b65ed4cfa3dcddca0fc4ccdb16))
* **accounts:** tell owners at 80%, 100% and when ingestion pauses ([ff36023](https://github.com/samuelcsantana/pyxis-api/commit/ff3602331c250ef5b3aa69f77ce278fafb987cb6))
* **accounts:** welcome the owner right after the subscription starts ([d1f87b6](https://github.com/samuelcsantana/pyxis-api/commit/d1f87b6471e7c5e270a8628ddf44611b696de233))
* **auth:** create, list, revoke and authenticate access tokens ([c601f53](https://github.com/samuelcsantana/pyxis-api/commit/c601f53f346f0b79f7e9eb8f68f427227448cfba))
* **auth:** define read-only access tokens in the domain ([a9d620f](https://github.com/samuelcsantana/pyxis-api/commit/a9d620f83320b9fdd75f2095f1b0fd50c09d6deb))
* **auth:** give each e-mailed code a purpose ([4cf40a3](https://github.com/samuelcsantana/pyxis-api/commit/4cf40a351608ad82f2917fb2aaf1e9e74aca59ee))
* **auth:** read the dashboard queries with access tokens ([e0debce](https://github.com/samuelcsantana/pyxis-api/commit/e0debced2c6a1434df2c0a3f0d3f61b1dba2ed2e))
* **auth:** store access tokens in admin_access_tokens ([ca2a0f2](https://github.com/samuelcsantana/pyxis-api/commit/ca2a0f2b54a89d6aacf3266166054174c036a5d0))
* **billing:** add a billing gateway backed by Stripe ([0a9a3ce](https://github.com/samuelcsantana/pyxis-api/commit/0a9a3ceb14d6da2a29fe5f25d5039af7214345b4))
* **billing:** keep each account's subscription state ([06b4225](https://github.com/samuelcsantana/pyxis-api/commit/06b4225f9564017c08cdb1d5b504405cb7fafe82))
* **billing:** open a Checkout without a trial when asked ([c540465](https://github.com/samuelcsantana/pyxis-api/commit/c540465d3e9c1279608474bbf36ecd24eef300ad))
* **billing:** take Stripe's signed events at a webhook ([c571e24](https://github.com/samuelcsantana/pyxis-api/commit/c571e241d39310bce061d3a10ad2de59f9c02026))
* **cli:** add project:delete ([87cef79](https://github.com/samuelcsantana/pyxis-api/commit/87cef79846d769ac4a932c5e576f758ea2f70cbf))
* **cli:** add usage:report ([a606565](https://github.com/samuelcsantana/pyxis-api/commit/a606565390c9067b597d0336dec247f523f7d6f5))
* **cli:** link a subscription paid by payment link to an account ([fe3973a](https://github.com/samuelcsantana/pyxis-api/commit/fe3973af9b9945974c0365ccfe27c43a69e3a319))
* **cli:** open free accounts and put projects in them ([caab19f](https://github.com/samuelcsantana/pyxis-api/commit/caab19f6cbf4034fc35b31c6b64738cdf1a1a2c7))
* **cli:** take a person off a project with admin:revoke ([43554de](https://github.com/samuelcsantana/pyxis-api/commit/43554de94167a84a8b259b399aacbbeb974422c0))
* **infra:** add the sign-up switch and the terms version to the parameter store ([f6e3e5c](https://github.com/samuelcsantana/pyxis-api/commit/f6e3e5c8f746f32defc53c4c8761f1f8f2d8fc5b))
* **infra:** keep the Stripe keys in the parameter store ([80d1c0c](https://github.com/samuelcsantana/pyxis-api/commit/80d1c0caf031d442be1a3b6474c4db317ee41a88))
* **infra:** verify the mail domain in Amazon SES and let the functions send ([d17d32e](https://github.com/samuelcsantana/pyxis-api/commit/d17d32ea9c825693f3589b3c2f94dc8261b9a850))
* **ingest:** refuse the batches of a paused account ([24e3fff](https://github.com/samuelcsantana/pyxis-api/commit/24e3fff66d577ce77b94e5c482906d6458706aa4))
* **jobs:** run the account lifecycle every day ([5bbd6c2](https://github.com/samuelcsantana/pyxis-api/commit/5bbd6c25e730aa175cbd8eb590f08e7fdc00358a))
* **mail:** link the e-mails to the configured dashboard ([25f0944](https://github.com/samuelcsantana/pyxis-api/commit/25f0944eb987981286391c4a386f780f902922ec))
* **mail:** send e-mail through Amazon SES when configured ([6a287d2](https://github.com/samuelcsantana/pyxis-api/commit/6a287d225c861d0c56a40b7a64cb9521ca567e60))
* **mail:** write and send the invitation e-mail ([b1e1265](https://github.com/samuelcsantana/pyxis-api/commit/b1e12654a3921d90e137a086b90738a6eb1d9854))
* **mail:** write and send the sign-up code e-mail ([92d08f3](https://github.com/samuelcsantana/pyxis-api/commit/92d08f31212f2eeca2dd8001ed708a8ded4e117d))
* **mail:** write the notices of an account's end ([33d4c01](https://github.com/samuelcsantana/pyxis-api/commit/33d4c0175658abd0943e5d772cc62d2e0dc1d9ac))
* **mail:** write the quota notice e-mail in three languages ([f57dbc0](https://github.com/samuelcsantana/pyxis-api/commit/f57dbc07b69061fc28bf531c6c1fb66ae7e15801))
* **mail:** write the welcome e-mail ([6ea6483](https://github.com/samuelcsantana/pyxis-api/commit/6ea6483e47ed9a1d967ce2e0bfb604bee1017ce8))
* **people:** add, list and remove the people of a project ([12f1d6c](https://github.com/samuelcsantana/pyxis-api/commit/12f1d6c24db8689a45c2cde4ecf93cd3806cdae1))
* **people:** manage the people of a project from the dashboard ([1e2802b](https://github.com/samuelcsantana/pyxis-api/commit/1e2802b0e431974d044ce77e519f177b3ff2be13))
* **projects:** delete a project with everything it owns ([7e2e6e0](https://github.com/samuelcsantana/pyxis-api/commit/7e2e6e09133b75ccb16244f0e1b0f92072bbb2a4))
* **projects:** let an account's owner manage its projects and keys ([b2b2d7e](https://github.com/samuelcsantana/pyxis-api/commit/b2b2d7ee86795ca9b84834fe7b8d01871842a085))
* **projects:** manage projects and keys from the dashboard ([960e6d2](https://github.com/samuelcsantana/pyxis-api/commit/960e6d2b88da491ffb5a5aee4e7eacd42daf64a6))
* **projects:** rename a project and allow at most five origins ([750de7b](https://github.com/samuelcsantana/pyxis-api/commit/750de7b35531fda197d00d1f7478473f64c501f2))
* **projects:** report each project's usage in a month ([e18bf2b](https://github.com/samuelcsantana/pyxis-api/commit/e18bf2b2fe37f973a2d03f4ba2e095a4108c2610))
* **queries:** tell the dashboard who may change a project ([97b8511](https://github.com/samuelcsantana/pyxis-api/commit/97b851137bcf64183a7db33b6c10a03948d675ee))


### Bug Fixes

* **lambda:** keep query values with commas whole ([28c4e09](https://github.com/samuelcsantana/pyxis-api/commit/28c4e0990d9f631cdc6bc583a9a7720b8758a813))
* **preferences:** accept the e-mail preferences change only from the dashboard ([4291be5](https://github.com/samuelcsantana/pyxis-api/commit/4291be59f38fa4d3f86bea4ce0b29fe4254f7a13))


### Refactoring

* **mail:** share the call-to-action button of the e-mails ([75c6c45](https://github.com/samuelcsantana/pyxis-api/commit/75c6c45f650a289778207a357ac5aebedae44aa0))


### Documentation

* describe accounts and add ADR 0016 ([9d612d7](https://github.com/samuelcsantana/pyxis-api/commit/9d612d7a9d9638060960e8301b50ed4dee37fbc4))
* describe project management by the owner and add ADR 0020 ([daea20d](https://github.com/samuelcsantana/pyxis-api/commit/daea20d99e25c2f3a835f7f0361dce99b139d3f1))
* describe sending through Amazon SES ([1acbd72](https://github.com/samuelcsantana/pyxis-api/commit/1acbd726aa4b295d39e7e7f4978eac1f2c4d9f78))
* describe sign-up and add ADR 0019 ([8900f57](https://github.com/samuelcsantana/pyxis-api/commit/8900f57bbae5eeafda6d89bb77d5624bb58f3e06))
* describe the billing webhook and add ADR 0018 ([efbd228](https://github.com/samuelcsantana/pyxis-api/commit/efbd228a890da03af6730aff8a4db0fd0c3073c5))
* describe the end of an account and add ADR 0022 ([5f040d4](https://github.com/samuelcsantana/pyxis-api/commit/5f040d4db806cac985ff5c7bad946a4087059ddc))
* describe the monthly quota and add ADR 0017 ([e0f9ce1](https://github.com/samuelcsantana/pyxis-api/commit/e0f9ce1cc5d8ac7ac964aae7984b06cffddec953))
* describe the people of a project and add ADR 0021 ([85e1342](https://github.com/samuelcsantana/pyxis-api/commit/85e1342ed4d4eab26cab90b41e0d253b5e13313c))
* describe the quota notices in the README ([d0bde5c](https://github.com/samuelcsantana/pyxis-api/commit/d0bde5c449866f87ff7ae8306f8be78cf48810bc))
* describe the welcome e-mail and add ADR 0023 ([9ce75a6](https://github.com/samuelcsantana/pyxis-api/commit/9ce75a696842f0f6003c7f7f380a4ba91a06d344))
* document read-only access tokens and add ADR 0015 ([e32f125](https://github.com/samuelcsantana/pyxis-api/commit/e32f1256f47e07de723d4d7fdc0be2bdc0b0fa54))
* **iam:** publish the provisioning role and the deployer's policy ([9a20850](https://github.com/samuelcsantana/pyxis-api/commit/9a2085006ec534c5f9fcf5a9407fdc7b8300b320))
* **runbook:** list the alarms and what they do not cover ([daeb61b](https://github.com/samuelcsantana/pyxis-api/commit/daeb61bcd86160bd9853fa994e4e648ad54ca753))
* **runbook:** walk the first-time setup through on a new account ([093d449](https://github.com/samuelcsantana/pyxis-api/commit/093d449adbb0deb4c93f7ad93a107bf31f774c02))

## [0.14.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.13.0...v0.14.0) (2026-10-13)


### Features

* **mail:** write the sign-in and weekly digest e-mails in Spanish ([6c4acc5](https://github.com/samuelcsantana/pyxis-api/commit/6c4acc5ea18c7f51972cec614af04228e0fac30f))


### Documentation

* **api:** name Spanish among the sign-in e-mail languages ([575358e](https://github.com/samuelcsantana/pyxis-api/commit/575358e4f010b3180779d8efad5e5cfec5cffcfb))
* **readme:** link the introduction post ([ee69372](https://github.com/samuelcsantana/pyxis-api/commit/ee6937262bf26a4b4940fdb72178531be4846f84))

## [0.13.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.12.0...v0.13.0) (2026-10-12)


### Features

* **devices:** break the visits down by region ([1fb66d5](https://github.com/samuelcsantana/pyxis-api/commit/1fb66d5c33eeca40262b62d71fdb704fe3f4b199))
* **events:** normalize the viewer's region from CloudFront headers ([9011ef7](https://github.com/samuelcsantana/pyxis-api/commit/9011ef75045a525e3e393246a4e4bcd51edd496e))
* **ingest:** store the viewer's region next to the country ([127fb61](https://github.com/samuelcsantana/pyxis-api/commit/127fb61a805b1b5d4b8026105b2bee444efb5f19))
* **subjects:** include the region in a person's exported events ([c5dfdee](https://github.com/samuelcsantana/pyxis-api/commit/c5dfdee5996cae2bde1d8cc421c1d68c6a732d4a))
* **timeline:** show the region of each visit ([9c1adec](https://github.com/samuelcsantana/pyxis-api/commit/9c1adece3aeb9047aa976f2c25f4f001dd163f69))
* **visits:** show and filter the visits by region ([a88a110](https://github.com/samuelcsantana/pyxis-api/commit/a88a1105364661c6d26428a72b04b7fe963c75b3))


### Documentation

* record why the region is kept and the city never is ([a7e46e8](https://github.com/samuelcsantana/pyxis-api/commit/a7e46e87008236c2a72afc57f017d88051de35bf))

## [0.12.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.11.0...v0.12.0) (2026-10-11)


### Features

* **domain:** classify a visit tagged with a social network source as social ([b54a069](https://github.com/samuelcsantana/pyxis-api/commit/b54a069c646696ad6a3125cecf2af627df7eb355))

## [0.11.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.10.0...v0.11.0) (2026-10-11)


### Features

* **projects:** choose and recognise a site's icon ([75d322d](https://github.com/samuelcsantana/pyxis-api/commit/75d322db627674f096b6c5d622e6b34bf6fa0dde))
* **projects:** fetch a site's icon behind an address guard ([17ed3af](https://github.com/samuelcsantana/pyxis-api/commit/17ed3afca04b4d323500df2905511a8995fd4145))
* **projects:** keep project icons in Postgres ([696edcf](https://github.com/samuelcsantana/pyxis-api/commit/696edcfc1d5a32b15310c10836ba488bcd44f98e))
* **projects:** refresh the project icons in the daily job ([c71fc3f](https://github.com/samuelcsantana/pyxis-api/commit/c71fc3f89deefeb35ce4bc2539cd64dba641607e))
* **projects:** serve a project's icon and tell its version in /me ([15a8494](https://github.com/samuelcsantana/pyxis-api/commit/15a8494edfe2993a09ff91a62f187077134a7394))


### Documentation

* describe project icons in the README and ADR 0013 ([7147186](https://github.com/samuelcsantana/pyxis-api/commit/714718695c5aacdd1a4fa7e29ab4b0fd0d343092))

## [0.10.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.9.0...v0.10.0) (2026-10-10)


### Features

* **auth:** list the sessions of an admin and end one by id ([46f67cc](https://github.com/samuelcsantana/pyxis-api/commit/46f67cc69e05e3442485bcf1fb84da3eb8673650))
* **auth:** sign an admin out of every device at once ([5376363](https://github.com/samuelcsantana/pyxis-api/commit/53763630bb36cd434faa623ac9e3db6f43504d36))


### Documentation

* **readme:** describe the sessions list among the ways a session ends ([7bea4af](https://github.com/samuelcsantana/pyxis-api/commit/7bea4af93a3cfbeadd6819f227b27542ad16f0c6))
* **readme:** name the sign-out-everywhere route among the ways a session ends ([0b978ec](https://github.com/samuelcsantana/pyxis-api/commit/0b978ec561efca592d58a2338324f110b3d73fff))

## [0.9.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.8.0...v0.9.0) (2026-10-10)


### Features

* **auth:** answer the session token in the sign-in body ([9d194a8](https://github.com/samuelcsantana/pyxis-api/commit/9d194a82659c4d130cf64b89fb904a5e0f18ae49))
* **infra:** alarm when sign-in codes are guessed or an inbox flooded ([911735b](https://github.com/samuelcsantana/pyxis-api/commit/911735b5ec00b3e835919c6dcade7a63a8f76c74))


### Bug Fixes

* **subjects:** throttle the client address before the key is checked ([c7e60ff](https://github.com/samuelcsantana/pyxis-api/commit/c7e60ffcdefbeb6b5f83aff5ebdc6a43a7c30772))


### Refactoring

* **auth:** stop setting the session cookie, the dashboard keeps it ([099db3d](https://github.com/samuelcsantana/pyxis-api/commit/099db3ddd69f8bbab0b30f31c360bf4bf2429737))


### Documentation

* **adr:** mark ADR 0007 as amended by the dashboard-set cookie ([7bdbef6](https://github.com/samuelcsantana/pyxis-api/commit/7bdbef6adcea2ff7443007408176e8532b8d71f8))
* **adr:** record the session cookie moving to the dashboard's host ([7d13f9c](https://github.com/samuelcsantana/pyxis-api/commit/7d13f9ca86f7eeabd92fa5e4a898985055550425))
* **readme:** state the production status ([fc7935d](https://github.com/samuelcsantana/pyxis-api/commit/fc7935d6ace451315fbd70287532c0f47bb1cabd))

## [0.8.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.7.0...v0.8.0) (2026-10-09)


### Features

* **mail:** name the project's time zone in the digest as readers say it ([727874a](https://github.com/samuelcsantana/pyxis-api/commit/727874a7a9d776bddc3affa508b0c444244582ab))
* **mail:** preview the week's numbers in the digest's inbox line ([647739d](https://github.com/samuelcsantana/pyxis-api/commit/647739d6b973c0456d04ef17cf547c6a87f01bf3))
* **mail:** send email from noreply@pyxis-analytics.dev ([a3bbabe](https://github.com/samuelcsantana/pyxis-api/commit/a3bbabec1a99c3dc66aa60f5624a4701ee50e4bf))


### Bug Fixes

* **mail:** correct the warnings and the pt-BR instruction of the sign-in email ([4c05915](https://github.com/samuelcsantana/pyxis-api/commit/4c05915555be3bf868e6bd844d94d3380d9213be))
* **mail:** name the digest's route list and footer as the dashboard does ([2427bb0](https://github.com/samuelcsantana/pyxis-api/commit/2427bb0cc3f26d9dde837bbd22e00ca52e4770fe))
* **mail:** separate the week from the visits in the digest subject with a dot ([9b22b1d](https://github.com/samuelcsantana/pyxis-api/commit/9b22b1dea34d218fdca1e8eb25f20323526a45e0))
* **mail:** word the digest's empty states for the week that ended ([2240507](https://github.com/samuelcsantana/pyxis-api/commit/224050761ff02b5c5ef003f5bdf48092362dcde1))

## [0.7.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.6.1...v0.7.0) (2026-10-09)


### Features

* **infra:** move the dashboard settings to app.pyxis-analytics.dev ([5c770a0](https://github.com/samuelcsantana/pyxis-api/commit/5c770a0db909ad11148c71d4edffa34cbc14fa46))
* **infra:** serve the API on api.pyxis-analytics.dev, keeping the old name ([c1925fa](https://github.com/samuelcsantana/pyxis-api/commit/c1925fabab1b2ed87f67fa83ac9e523bbe4f099e))


### Documentation

* **runbook:** note the traps of moving the API to another domain ([dd76264](https://github.com/samuelcsantana/pyxis-api/commit/dd7626452ba6ac16c0709c359b05b8f6099144c6))

## [0.6.1](https://github.com/samuelcsantana/pyxis-api/compare/v0.6.0...v0.6.1) (2026-10-09)


### Bug Fixes

* **queries:** return lists as jsonb so the Lambda's connection reads them ([9104d54](https://github.com/samuelcsantana/pyxis-api/commit/9104d543c8c45fef2b09111a8758a689649b5a4c))

## [0.6.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.5.0...v0.6.0) (2026-10-09)


### Features

* **auth:** remember the language of the admin's last sign-in ([06d246d](https://github.com/samuelcsantana/pyxis-api/commit/06d246d355574e8a3305e397776ea853b7969434))
* **digest:** assemble a project's week from the dashboard queries ([0b7aff4](https://github.com/samuelcsantana/pyxis-api/commit/0b7aff40d112f11bc636f6d22a1bb9204d075439))
* **digest:** find the last closed week of a project ([c925768](https://github.com/samuelcsantana/pyxis-api/commit/c925768e0e6141f014be56a2637868fc961a25c2))
* **digest:** list the digest recipients and remember what was sent ([94d92ba](https://github.com/samuelcsantana/pyxis-api/commit/94d92baa32bc6cc0eea43692855e230b7a3ad8dc))
* **digest:** send each admin the last closed week of their projects ([ffb609a](https://github.com/samuelcsantana/pyxis-api/commit/ffb609abdb5e72b4b0121981cc6ab52a6945f535))
* **infra:** schedule the weekly digest on Mondays ([7376ddd](https://github.com/samuelcsantana/pyxis-api/commit/7376ddd48eac79fa73a7a2523f5dd4319ec02af3))
* **jobs:** run the weekly digest when the schedule asks for it ([524913b](https://github.com/samuelcsantana/pyxis-api/commit/524913b6a14f5138e116129ef702220a8a2ff90e))
* **mail:** send the weekly digest through Resend ([616b949](https://github.com/samuelcsantana/pyxis-api/commit/616b949c26ff3b13be417ffdd7ca6decffe939ea))
* **mail:** write the weekly digest e-mail in English and Portuguese ([f4ab5bb](https://github.com/samuelcsantana/pyxis-api/commit/f4ab5bbfce8b8c1fd962d3771c774e28e38c8cc6))
* **preferences:** keep a weekly digest switch per admin and project ([ed6ba53](https://github.com/samuelcsantana/pyxis-api/commit/ed6ba53f2f684f96689a93d56d167ef92c2601a0))
* **preferences:** serve the e-mail preferences of the signed-in admin ([7babf0e](https://github.com/samuelcsantana/pyxis-api/commit/7babf0ecfc354ef41b6a83f12ca807922e508823))


### Refactoring

* **mail:** share the e-mail layout between messages ([b0650f7](https://github.com/samuelcsantana/pyxis-api/commit/b0650f7ef3ca412220f58b15044010a4c33d28fa))


### Documentation

* describe the weekly digest ([885ebd8](https://github.com/samuelcsantana/pyxis-api/commit/885ebd8f8fc400e32a964e18ae0fc98ccf514450))
* **readme:** describe the e-mail preferences routes ([72be655](https://github.com/samuelcsantana/pyxis-api/commit/72be655d27571b82e6b0ee3730b332d8a8c73a10))

## [0.5.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.4.0...v0.5.0) (2026-10-09)


### Features

* **keys:** list the live keys of a project ([af781f7](https://github.com/samuelcsantana/pyxis-api/commit/af781f73b888eb8a6171b0be167d750d480a8776))
* **projects:** answer the settings of a project on GET /settings ([8464562](https://github.com/samuelcsantana/pyxis-api/commit/846456240ed44c787eedee3955c27c25293a5100))
* **projects:** describe the settings of a project for its admin ([cdc42ba](https://github.com/samuelcsantana/pyxis-api/commit/cdc42bac209a6f53b9f65d3d52c211381f038d86))
* **queries:** answer a funnel per device or channel on GET /funnel/segments ([0e9e7d2](https://github.com/samuelcsantana/pyxis-api/commit/0e9e7d2b001d8895f971a5f0a154e97da1106f5e))
* **queries:** answer how visits entered, left and lasted on GET /engagement ([9357428](https://github.com/samuelcsantana/pyxis-api/commit/9357428fa6982e5bbdbf894119a30be2fccbb0f9))
* **queries:** answer when the visits started on GET /time-of-day ([99809c9](https://github.com/samuelcsantana/pyxis-api/commit/99809c9c14f82f6db1ad05e127cdb379ee4543ed))
* **queries:** count a funnel per device type or channel of the visit ([943769a](https://github.com/samuelcsantana/pyxis-api/commit/943769a3ad420cfb531fd7496ee8e25b8ca0721e))
* **queries:** count visits by the weekday and hour they started ([4ece273](https://github.com/samuelcsantana/pyxis-api/commit/4ece2732fc878d217fd8057ae1fc44ec1946da14))
* **queries:** describe how the visits of a range entered, left and lasted ([127cce7](https://github.com/samuelcsantana/pyxis-api/commit/127cce7a41cae7441a4d74843d9214deddaa099c))
* **queries:** describe when the visits of a range started ([390ca09](https://github.com/samuelcsantana/pyxis-api/commit/390ca0943dc913012f7c1a5c2ee4e5acc2873c8a))
* **queries:** measure how visits enter, leave and last ([f7869d9](https://github.com/samuelcsantana/pyxis-api/commit/f7869d95c2f1c3024a5a2946a6fa70bbbebdf759))


### Documentation

* **readme:** describe the engagement route ([53b325b](https://github.com/samuelcsantana/pyxis-api/commit/53b325b8ecf2ccc0f4d4d74648001868e4f78e42))
* **readme:** describe the funnel segments route ([2a7c2e9](https://github.com/samuelcsantana/pyxis-api/commit/2a7c2e9df625a7dd2c3610c387553cb3fe8490e7))
* **readme:** describe the read-only settings route ([10cc573](https://github.com/samuelcsantana/pyxis-api/commit/10cc5737eda3f489497aa63ed6bf573dfb2ae62a))
* **readme:** describe the time-of-day route ([bae9d30](https://github.com/samuelcsantana/pyxis-api/commit/bae9d3065bef38a93bfd431c75e05a794b1d4c20))

## [0.4.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.3.0...v0.4.0) (2026-10-08)


### Features

* **auth:** resolve the language a sign-in email is written in ([b411fb7](https://github.com/samuelcsantana/pyxis-api/commit/b411fb7aa5034027247df280350fd43b03b77c18))
* **auth:** take the dashboard's language when it asks for a sign-in code ([d5e5be0](https://github.com/samuelcsantana/pyxis-api/commit/d5e5be08b2b97c129d7b005d36ceba37cc742c29))
* **mail:** write the sign-in email in English or Brazilian Portuguese ([931f658](https://github.com/samuelcsantana/pyxis-api/commit/931f65831e03fb3fb3bc9df077d1484657882de5))


### Documentation

* **readme:** say the sign-in email follows the dashboard's language ([80bc31a](https://github.com/samuelcsantana/pyxis-api/commit/80bc31ad98570c234f3fe6d9dd9356e743e08f4c))

## [0.3.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.2.0...v0.3.0) (2026-10-08)


### Features

* **acquisition:** rank the campaigns that brought visits ([bfc7bd5](https://github.com/samuelcsantana/pyxis-api/commit/bfc7bd58b845a94095957f9c36f5b429acd09b09))
* **funnel:** list the visits or people behind one step ([3ff5baf](https://github.com/samuelcsantana/pyxis-api/commit/3ff5baf44ebfe5ee68212fa924770fcf1d309ec2))
* **funnel:** time each step from the previous one and the whole funnel ([5a65051](https://github.com/samuelcsantana/pyxis-api/commit/5a6505125bd11b7b1e6963b7e0d5911608cccf7a))
* **requests:** count failures per day by status class and add the p95 ([977aa1f](https://github.com/samuelcsantana/pyxis-api/commit/977aa1f2aaf21ceba1cf07bc2db2b9dc5a70a8a5))
* **timeline:** name the person each visit was identified as ([b9800f0](https://github.com/samuelcsantana/pyxis-api/commit/b9800f00107ac99e30f7e1623a20536f994b727e))
* **visits:** filter by country, source, campaign and failed requests ([d632a02](https://github.com/samuelcsantana/pyxis-api/commit/d632a0298100c6242bd6c5b1de6895489876e9ec))


### Refactoring

* **queries:** name the entry page view and the source it carries ([6bd075e](https://github.com/samuelcsantana/pyxis-api/commit/6bd075eb08da1fa80f8a8d1705e2e5d5b3c1e080))


### Documentation

* **readme:** describe the new visit filters and the matching total ([cd47b70](https://github.com/samuelcsantana/pyxis-api/commit/cd47b706560c909b846e1978355732498a5891eb))
* **readme:** describe the per-day health of the requests ([52298b9](https://github.com/samuelcsantana/pyxis-api/commit/52298b93d886c86e98ce0d27868630dc33b8da2e))
* **readme:** describe the visits and people behind a funnel step ([3c287e9](https://github.com/samuelcsantana/pyxis-api/commit/3c287e90423109d9de106ed735a9963742f0ed3f))
* **readme:** mention the campaigns in the acquisition answer ([b805853](https://github.com/samuelcsantana/pyxis-api/commit/b80585300c311f5e9e0e00649ee5d8a62cdc52c8))
* **readme:** say the funnel gives the median time between steps ([a7d03c9](https://github.com/samuelcsantana/pyxis-api/commit/a7d03c9cfea4a2c6cb9a38817fd276e857b8d38d))
* **readme:** say the timeline names the person of each visit ([c506ba8](https://github.com/samuelcsantana/pyxis-api/commit/c506ba8ebbb6e5fd0c00a1b363f14143f0b3795a))

## [0.2.0](https://github.com/samuelcsantana/pyxis-api/compare/v0.1.1...v0.2.0) (2026-10-08)


### Features

* **auth:** tell when each project's first and latest events happened ([7fde3d9](https://github.com/samuelcsantana/pyxis-api/commit/7fde3d9e9c68a8e49a0b090bb1b74a23ab7148b9))
* **http:** add GET /v1/projects/{projectId}/visits ([adc438d](https://github.com/samuelcsantana/pyxis-api/commit/adc438d131b3466009ea587702dbbb409778268a))
* **mail:** send a branded sign-in email that reads in light and dark ([f15c503](https://github.com/samuelcsantana/pyxis-api/commit/f15c5033f1113a39ad4c4e38b3f93bc051c442ab))
* **queries:** add the property breakdown of a named event ([53bbda4](https://github.com/samuelcsantana/pyxis-api/commit/53bbda45b27c4ab111c2a011afc9face8aa6aed0))
* **queries:** add the visits list use case and its port ([a39eb25](https://github.com/samuelcsantana/pyxis-api/commit/a39eb25bd4d3cfcaa248fde99d8c0d8563f35890))
* **queries:** answer the comparison cutoff and the previous days on /overview ([c0cef62](https://github.com/samuelcsantana/pyxis-api/commit/c0cef6299abb5c38d5498d84b6e44e24c6d61ab9))
* **queries:** compare today with the same hours of the previous period ([bf0d389](https://github.com/samuelcsantana/pyxis-api/commit/bf0d389d8deb1a529a1e212d8eb97a20efcd8cb7))
* **queries:** count an event's property values in Postgres ([cc76650](https://github.com/samuelcsantana/pyxis-api/commit/cc76650cf983239491c5f9981b8f56a1f95e0ce8))
* **queries:** count converting visits on the overview ([230ae0a](https://github.com/samuelcsantana/pyxis-api/commit/230ae0aadebe47b70f48ce1c7ae071530297ee32))
* **queries:** count converting visits per device, browser, system and country ([463e9da](https://github.com/samuelcsantana/pyxis-api/commit/463e9daec93905ea992485789500bf01953bc9db))
* **queries:** count converting visits per source ([2338218](https://github.com/samuelcsantana/pyxis-api/commit/23382184a34db7e73470d6caa604469592240792))
* **queries:** let a scope stop its last day at a local time of day ([83d9cc8](https://github.com/samuelcsantana/pyxis-api/commit/83d9cc8ced28aa197d7a8851e525dec586aeb323))
* **queries:** list visits from the raw events with Drizzle ([d1d3158](https://github.com/samuelcsantana/pyxis-api/commit/d1d3158346a5f931da920136390a90144ebebcef))
* **queries:** report failed reads per route with kind=reads ([ff94d8c](https://github.com/samuelcsantana/pyxis-api/commit/ff94d8c047fd05c030aee46f57e4ea10d3fc67fc))
* **queries:** serve the property breakdown on GET /features/properties ([4210f4d](https://github.com/samuelcsantana/pyxis-api/commit/4210f4d49b2fe14ab0371b5a17bfa636fdddaa89))
* **queries:** tell the local time a range that ends today stops at ([0104286](https://github.com/samuelcsantana/pyxis-api/commit/0104286ac8426067a33c29f66d2d30699e06f0c1))


### Bug Fixes

* **mail:** escape the code before it is written into the sign-in email's HTML ([39c96b9](https://github.com/samuelcsantana/pyxis-api/commit/39c96b968fff4e051e83704ca1002059957bad3f))


### Refactoring

* **queries:** define a failed request once, with the other definitions ([daeaad8](https://github.com/samuelcsantana/pyxis-api/commit/daeaad8f0918c6c0a7bb8f3159e86b311532a365))


### Documentation

* **adr:** record the comparison of an unfinished day ([21b6c9c](https://github.com/samuelcsantana/pyxis-api/commit/21b6c9ccce118ecf90cafd516188379e42cbe993))
* **readme:** describe the branded sign-in email ([0c6d51c](https://github.com/samuelcsantana/pyxis-api/commit/0c6d51cf6f8f937a47276b901829cc84aa4660df))
* **readme:** describe the failed reads on /requests ([bddee1e](https://github.com/samuelcsantana/pyxis-api/commit/bddee1efbc6b455f580fbf073d82df3d127e9dc7))
* **readme:** document the visits list ([780f7c2](https://github.com/samuelcsantana/pyxis-api/commit/780f7c20072ecd0a39209fa39ed7bb775de05ff9))
* **readme:** list the property breakdown route ([96c1f15](https://github.com/samuelcsantana/pyxis-api/commit/96c1f15c6cac38dfafd36de60f6121aa08f04c01))
* **readme:** name converting visits next to conversion events ([400bf63](https://github.com/samuelcsantana/pyxis-api/commit/400bf63829e8a2cc5cc99716f17c634bc9dd06ec))
* **readme:** record the load test through CloudFront ([3b565aa](https://github.com/samuelcsantana/pyxis-api/commit/3b565aa0387590e1209f5de6ce91edfa68b3a57a))
* **readme:** say that /v1/me tells when each project's events began and last arrived ([b73f0c0](https://github.com/samuelcsantana/pyxis-api/commit/b73f0c062016990b98335196acf00d9c83478840))

## [0.1.1](https://github.com/samuelcsantana/pyxis-api/compare/v0.1.0...v0.1.1) (2026-10-07)


### Documentation

* **readme:** document the load test script ([ca725ca](https://github.com/samuelcsantana/pyxis-api/commit/ca725caaeca4e2b30460f62d6ee21dc84e1d8599))

## 0.1.0 (2026-10-06)


### Features

* **cli:** add the project and key scripts ([47ed96d](https://github.com/samuelcsantana/pyxis-api/commit/47ed96de10d2c2c669435d392c931afd1a24eff5))
* **cli:** grant an admin access to a project ([5cb439a](https://github.com/samuelcsantana/pyxis-api/commit/5cb439aace36c9c1f8f4b840c66c9e33ec32c5cf))
* **config:** validate the database settings ([4982a10](https://github.com/samuelcsantana/pyxis-api/commit/4982a101de9378a0540a0ed864d06eeca52ec8cf))
* **contract:** add the batch ingestion schemas ([af362e4](https://github.com/samuelcsantana/pyxis-api/commit/af362e4c7d9cf459d1247337aea6ff00a0ee32d4))
* **database:** connect to postgres with drizzle and check the role at boot ([23a3dfb](https://github.com/samuelcsantana/pyxis-api/commit/23a3dfbd98144e5a31de2840a17d5abc4aa78b52))
* **database:** migrate as the owner and grant the app role row access ([cd0d699](https://github.com/samuelcsantana/pyxis-api/commit/cd0d6998adc1786ecfef8ee1090959286fc2bc13))
* delete events past thirteen months and expired sign-in data ([dcb5caf](https://github.com/samuelcsantana/pyxis-api/commit/dcb5cafc65849b0f448a3ffbe80ce9def188f096))
* **docs:** serve swagger and export the openapi 3.1 document ([b01dcf2](https://github.com/samuelcsantana/pyxis-api/commit/b01dcf26a418174f487b27a8b28f4bbfe3e548fe))
* **domain:** add the dashboard sign-in rules and ports ([6b10aa1](https://github.com/samuelcsantana/pyxis-api/commit/6b10aa1b76af02a74fbcfeded8cfa1a12ede1e5e))
* **domain:** add the ingestion errors, ports and event assembly ([24cc790](https://github.com/samuelcsantana/pyxis-api/commit/24cc790dbdf48a21fc8330cedaa559bcaf7a2f63))
* **domain:** add the PII barrier and server-side path templating ([d023512](https://github.com/samuelcsantana/pyxis-api/commit/d02351277868eb576335090f8bb6b534eb8df722))
* **domain:** add the project, key and tracked event entities ([df7bdaa](https://github.com/samuelcsantana/pyxis-api/commit/df7bdaaef3763616ba1420e9f4bbc7cd91072d5c))
* **domain:** date ranges of the dashboard queries ([effabda](https://github.com/samuelcsantana/pyxis-api/commit/effabda3d90c89c3590bc5580df16fb45d16ef38))
* **domain:** derive occurred_at, device, browser, os, channel and country ([d161af3](https://github.com/samuelcsantana/pyxis-api/commit/d161af3c9e73a3afdb522d53c7f6358c05705aa8))
* **domain:** generate project keys and hash secret keys ([876b732](https://github.com/samuelcsantana/pyxis-api/commit/876b732ae75476a1f9ab0f46106e32fa811daac0))
* **domain:** validate incoming events ([06736f4](https://github.com/samuelcsantana/pyxis-api/commit/06736f4935e153e1e8f2357a3e6761ab337fb669))
* **domain:** validate project settings ([6930df4](https://github.com/samuelcsantana/pyxis-api/commit/6930df4ef4e3b480da5e72dfc748cee86a97fda0))
* erase and export the events of a person ([680b277](https://github.com/samuelcsantana/pyxis-api/commit/680b2778fcfc56b4f766680a7a0c58d11e1653a9))
* **http:** add security headers and request ids to every response ([0f0a402](https://github.com/samuelcsantana/pyxis-api/commit/0f0a4027cec08f40c4624c09c7f0aeab4e332173))
* **http:** dashboard sign-in routes with a session cookie ([0ac0c6b](https://github.com/samuelcsantana/pyxis-api/commit/0ac0c6b13bfbcd2893e935bcea420003e8043ecb))
* **http:** log which client address sources arrive ([e4dbf9a](https://github.com/samuelcsantana/pyxis-api/commit/e4dbf9af5c9c6522f8c86fb941af16abd8913960))
* **http:** serve erasure and export to the site's backend ([fb10b28](https://github.com/samuelcsantana/pyxis-api/commit/fb10b2831c1dc3b809028c539866531d7a812a2a))
* **http:** serve POST /v1/batch ([c4be2e8](https://github.com/samuelcsantana/pyxis-api/commit/c4be2e824b57189be0ec420d5fbbb4a7b2648a1a))
* **http:** serve the features and the requests of a project ([d434f38](https://github.com/samuelcsantana/pyxis-api/commit/d434f38ac357743bcb48acec54da2351e874f877))
* **http:** serve the funnel of a project ([a6aa2b5](https://github.com/samuelcsantana/pyxis-api/commit/a6aa2b51c3ffe73daf05b5320b91879c81ff1b93))
* **http:** serve the project overview behind project access ([1a3eedf](https://github.com/samuelcsantana/pyxis-api/commit/1a3eedfb7b93810af61b910b68bee7905100bbd0))
* **http:** serve the timeline of a person or a visit ([12db916](https://github.com/samuelcsantana/pyxis-api/commit/12db916c214a1e02eb66364dfa5eeb8bd4f1f8b1))
* **infra:** alarm by email when the database passes 70% of its limit ([efee15f](https://github.com/samuelcsantana/pyxis-api/commit/efee15fac719da0911614efb444778673ca975b0))
* **infra:** find a project only when the admin was granted it ([6b5a8f6](https://github.com/samuelcsantana/pyxis-api/commit/6b5a8f69fd15298f45afc5a9df682204207e9a34))
* **infra:** send sign-in codes by email ([8ba4bcb](https://github.com/samuelcsantana/pyxis-api/commit/8ba4bcb1a80d42fdb707ba18a548ad6d666d9bf1))
* **infra:** store admins, their sessions and sign-in codes ([0bf5198](https://github.com/samuelcsantana/pyxis-api/commit/0bf5198689831b8c52f3e6d9bab68e7b45b15b8b))
* **infra:** store project settings and keys ([488abcd](https://github.com/samuelcsantana/pyxis-api/commit/488abcde027276f348cd12fd7d6ab7381653da66))
* **infra:** store projects, keys and events in Postgres ([3452bb7](https://github.com/samuelcsantana/pyxis-api/commit/3452bb7a958828c2df867ce65f9dd4a80577bac6))
* **infra:** the features and the requests in SQL ([6d40a67](https://github.com/samuelcsantana/pyxis-api/commit/6d40a673073269d7de2e9f270b61ce859b6d7d7f))
* **infra:** the funnel in SQL ([cafc54f](https://github.com/samuelcsantana/pyxis-api/commit/cafc54faa30a3dff48e918cb1e3e32013f9022d9))
* **infra:** the overview in SQL ([ab3329c](https://github.com/samuelcsantana/pyxis-api/commit/ab3329c5380eca22dc632f21637248b93de2a0fa))
* **infra:** the timeline in SQL ([374d93e](https://github.com/samuelcsantana/pyxis-api/commit/374d93ed6a4e6fb31a60f4326bec7f0551c49218))
* **lambda:** add the HTTP and migration handlers ([cd2b844](https://github.com/samuelcsantana/pyxis-api/commit/cd2b844bf6234fc0807f5e507f818edf78140f3a))
* **lambda:** run the retention from a daily jobs function ([af54952](https://github.com/samuelcsantana/pyxis-api/commit/af5495280a6abf14f957a0852304746195735def))
* **monitoring:** report the database size in the daily job ([64ceaea](https://github.com/samuelcsantana/pyxis-api/commit/64ceaeae847c5c9d6a62266cc5567fa217f10647))
* **usecases:** create projects, manage keys and update settings ([4fd7e75](https://github.com/samuelcsantana/pyxis-api/commit/4fd7e752c6b0c37d93274ebeaddda1c803c63cac))
* **usecases:** ingest a batch of events ([dff1d03](https://github.com/samuelcsantana/pyxis-api/commit/dff1d03d1b8fd476b410fb9231f797a8eae0dde5))
* **usecases:** sign admins in with an emailed code ([69ebe99](https://github.com/samuelcsantana/pyxis-api/commit/69ebe99706e8e3214c217e38a249c3bed855a7cf))
* **usecases:** the features and the requests of a project ([50c41ab](https://github.com/samuelcsantana/pyxis-api/commit/50c41abb0a4b7fa0fd412f10c8b37455860798ee))
* **usecases:** the funnel of a project ([17a34ed](https://github.com/samuelcsantana/pyxis-api/commit/17a34ed4d854cb72087dc008ffb09ae1504f4acb))
* **usecases:** the overview of a project ([bd8cb47](https://github.com/samuelcsantana/pyxis-api/commit/bd8cb4776b2cbfcf919654fe2c270b708391e674))
* **usecases:** the timeline of a person or a visit ([caccc72](https://github.com/samuelcsantana/pyxis-api/commit/caccc726c73221c637a7ba3dd00c5336d775a061))
* visits and conversions by device, browser, system and country ([a28b33e](https://github.com/samuelcsantana/pyxis-api/commit/a28b33e0a02edb8daad4355d356c3ecb03289409))
* visits per day and channel, and the sources that brought them ([8204667](https://github.com/samuelcsantana/pyxis-api/commit/8204667a09d6e75927517618daaaff1d2f6c47b9))


### Bug Fixes

* **auth:** let only one exchange use a sign-in code ([c283c76](https://github.com/samuelcsantana/pyxis-api/commit/c283c762b44bf25f1c9fb091685a74408190fd4c))
* **config:** require server-only settings only to start the server ([43ad81c](https://github.com/samuelcsantana/pyxis-api/commit/43ad81c0da2913eafa74f1771ade46cae38818e5))
* **domain:** give project keys their own pyxis_ prefixes ([ebdb0ac](https://github.com/samuelcsantana/pyxis-api/commit/ebdb0ac5e7a9b03849e9f0647935546e6732bde7))
* **infra:** keep the origin request policy comment within 128 characters ([55e2b56](https://github.com/samuelcsantana/pyxis-api/commit/55e2b56e4e207169bb016cbc20fe95eda3c2f667))


### Refactoring

* **http:** share one rate-limit module with named throttlers ([83a66ee](https://github.com/samuelcsantana/pyxis-api/commit/83a66ee13f1a6bef98147a183316908772ee4313))


### Documentation

* add community health files ([f9cc451](https://github.com/samuelcsantana/pyxis-api/commit/f9cc4519677a8a725deba068e5126f5f09af7efc))
* add the readme, the brand assets and the first adrs ([d60f0fa](https://github.com/samuelcsantana/pyxis-api/commit/d60f0fab3329d52d8d2f09e6c221d7e495343149))
* add the runbook and record ADR 0006 ([e3edd31](https://github.com/samuelcsantana/pyxis-api/commit/e3edd31e192770097f71e7be75dbff8184104d6c))
* describe the domain rules and the PII barrier ([7dec6bc](https://github.com/samuelcsantana/pyxis-api/commit/7dec6bcdd53f6ecd73bb24a5c023a499d0e0ec8c))
* document batch ingestion and record ADR 0005 ([7be22e5](https://github.com/samuelcsantana/pyxis-api/commit/7be22e5b12085865e6ed809d3c211657aa47f200))
* document dashboard sign-in and record ADR 0007 ([55292e0](https://github.com/samuelcsantana/pyxis-api/commit/55292e08982e387b51bb2dc9496db2e81e2ccee2))
* document erasure and export, and record ADR 0009 ([6951b35](https://github.com/samuelcsantana/pyxis-api/commit/6951b35e4ed214dc61a72a2d9452d601848bfd96))
* document the daily retention job ([98451ef](https://github.com/samuelcsantana/pyxis-api/commit/98451ef22a2af145b6f410aea26ad150388c9212))
* document the dashboard queries and record ADR 0008 ([7b3294f](https://github.com/samuelcsantana/pyxis-api/commit/7b3294fcaf703708cc1db795555cd1139d7769f2))
* document the database, the local stack and the coverage policy ([eda72f7](https://github.com/samuelcsantana/pyxis-api/commit/eda72f7c855ca0afa0add21ee93b73714f553374))
* document the features and requests queries ([52fe2be](https://github.com/samuelcsantana/pyxis-api/commit/52fe2be216f0854fa08729aeeba08471e461c7bc))
* document the funnel query ([322e238](https://github.com/samuelcsantana/pyxis-api/commit/322e238d7f43b2eaa654623880dada1d051b593e))
* document the project and key scripts ([cbc6dc9](https://github.com/samuelcsantana/pyxis-api/commit/cbc6dc96eb36da2df8104ac81b733a383ebc9e5f))
* document the timeline query ([deaecaa](https://github.com/samuelcsantana/pyxis-api/commit/deaecaae52b6cab16b1a34032fe83143ce7166be))
* **readme:** link the API reference and bring the status up to date ([2bb6647](https://github.com/samuelcsantana/pyxis-api/commit/2bb6647c5a3230de4ffe226bada5a4bfed22c085))
* **readme:** link the dashboard Storybook and the SDK playground ([f93dd15](https://github.com/samuelcsantana/pyxis-api/commit/f93dd1522216bce67693e2a24834f3d1dbb78de7))
* **readme:** mark the database size alarm on the roadmap ([28fc31d](https://github.com/samuelcsantana/pyxis-api/commit/28fc31dafe3351e4a328d64174d03332b21bbf72))
