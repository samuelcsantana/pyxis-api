import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { METHOD_METADATA, PATH_METADATA } from '@nestjs/common/constants';
import { MetadataScanner, ModulesContainer } from '@nestjs/core';
import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import { z } from 'zod';
import { createTestApp } from './create-test-app';

const EDGE_PATHS_FILE = join(__dirname, '..', '..', 'infra', 'edge-paths.json');
const WILDCARD = '*';

const edgePathsSchema = z.strictObject({
  mcp: z.string(),
  connectorMetadata: z.string(),
  connectorAuthorization: z.string(),
  api: z.array(z.string()),
});

function readEdgePatterns(): readonly string[] {
  const edgePaths = edgePathsSchema.parse(JSON.parse(readFileSync(EDGE_PATHS_FILE, 'utf8')));
  return [
    edgePaths.mcp,
    edgePaths.connectorMetadata,
    edgePaths.connectorAuthorization,
    ...edgePaths.api,
  ];
}

function reachesTheFunction(path: string, patterns: readonly string[]): boolean {
  return patterns.some((pattern) =>
    pattern.endsWith(WILDCARD) ? path.startsWith(pattern.slice(0, -1)) : path === pattern,
  );
}

function pathsOf(target: object): readonly string[] {
  const declared: unknown = Reflect.getMetadata(PATH_METADATA, target);
  const paths = z.union([z.string(), z.array(z.string())]).parse(declared ?? '');
  return typeof paths === 'string' ? [paths] : paths;
}

function joinPath(prefix: string, suffix: string): string {
  const segments = [...prefix.split('/'), ...suffix.split('/')].filter(
    (segment) => segment.length > 0,
  );
  return `/${segments.join('/')}`;
}

function servedPaths(app: NestFastifyApplication): readonly string[] {
  const scanner = new MetadataScanner();
  return [...app.get(ModulesContainer).values()]
    .flatMap((module) => [...module.controllers.values()])
    .flatMap((controller) => {
      const prototype = Object.getPrototypeOf(controller.instance) as Record<string, object>;
      const handlers = scanner
        .getAllMethodNames(prototype)
        .map((name) => prototype[name])
        .filter(
          (handler): handler is object =>
            handler !== undefined && Reflect.hasMetadata(METHOD_METADATA, handler),
        );
      return pathsOf(controller.metatype as object).flatMap((prefix) =>
        handlers.flatMap((handler) => pathsOf(handler).map((suffix) => joinPath(prefix, suffix))),
      );
    });
}

describe('the paths CloudFront forwards to the function', () => {
  let app: NestFastifyApplication;

  beforeAll(async () => {
    app = await createTestApp();
  });

  afterAll(async () => {
    await app.close();
  });

  it('cover every route the API serves', () => {
    const patterns = readEdgePatterns();
    const served = servedPaths(app);

    expect(served).toEqual(expect.arrayContaining(['/health', '/v1/batch', '/mcp']));
    expect(served.filter((path) => !reachesTheFunction(path, patterns))).toEqual([]);
  });

  it('leave out the paths a scanner asks for', () => {
    const patterns = readEdgePatterns();

    expect(reachesTheFunction('/', patterns)).toBe(false);
    expect(reachesTheFunction('/xmlrpc.php', patterns)).toBe(false);
    expect(reachesTheFunction('/wp-content/backup.sql', patterns)).toBe(false);
    expect(reachesTheFunction('/mcp/.well-known/oauth-protected-resource', patterns)).toBe(false);
    expect(reachesTheFunction('/.well-known/openid-configuration', patterns)).toBe(false);
  });
});
