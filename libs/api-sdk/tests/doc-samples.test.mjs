import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const spec = YAML.parse(
  await readFile(new URL('../../../apps/api/openapi.yaml', import.meta.url), 'utf8'),
);

// Inside the package so `@p4/api-sdk/*` resolves to this build through its own exports.
const dir = new URL(`../.doc-samples-${process.pid}/`, import.meta.url);

test('every SDK code sample in the API docs compiles against the built SDK', async () => {
  const samples = Object.values(spec.paths).flatMap((item) =>
    Object.values(item)
      .filter((op) => op?.['x-codeSamples']?.[0]?.source)
      .map((op) => [op.operationId, op['x-codeSamples'][0].source]),
  );

  assert.ok(samples.length > 250);

  await mkdir(dir, { recursive: true });

  try {
    await Promise.all(
      samples.map(([id, source]) => writeFile(new URL(`${id}.tsx`, dir), `${source}\n`)),
    );
    await writeFile(
      new URL('tsconfig.json', dir),
      JSON.stringify({ extends: '../tsconfig.json', include: ['*.tsx'] }),
    );

    const result = spawnSync(
      'pnpm',
      ['exec', 'tsc', '--noEmit', '-p', fileURLToPath(new URL('tsconfig.json', dir))],
      { encoding: 'utf8', shell: process.platform === 'win32' },
    );

    assert.equal(result.status, 0, result.stdout || result.stderr);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
