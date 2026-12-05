import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

test('exports clean URL aliases even for a demo slug named assets', async () => {
  const root = await mkdtemp(join(tmpdir(), 'hyperchat-export-'));
  try {
    const script = join(root, 'scripts/copy-donation-preview.mjs');
    const source = join(root, 'prototypes/donation-experience/out');
    await mkdir(join(root, 'scripts'), { recursive: true });
    await copyFile(new URL('./copy-donation-preview.mjs', import.meta.url), script);
    for (const [path, content] of Object.entries({
      'index.html': 'viewer',
      'preview/index.html': 'customizer',
      'demos/index.html': 'workshop',
      'demos/starter/index.html': 'starter',
      'demos/assets/index.html': 'assets demo',
      'demos/assets/preview/index.html': 'assets customizer',
      'assets/cover.webp': 'image bytes',
      '_next/static/chunk.js': 'local javascript',
    })) {
      const target = join(source, path);
      await mkdir(join(target, '..'), { recursive: true });
      await writeFile(target, content);
    }
    await promisify(execFile)(process.execPath, [script]);
    for (const [path, content] of Object.entries({
      'donation-page-priview.html': 'viewer',
      'donation-page-priview/preview.html': 'customizer',
      'donation-page-priview/demos.html': 'workshop',
      'donation-page-priview/demos/starter.html': 'starter',
      'donation-page-priview/demos/assets.html': 'assets demo',
      'donation-page-priview/demos/assets/preview.html': 'assets customizer',
      'donation-page-priview/demos/assets/index.html': 'assets demo',
      'donation-page-priview/assets/cover.webp': 'image bytes',
      'donation-page-priview/_next/static/chunk.js': 'local javascript',
    })) {
      assert.equal(await readFile(join(root, 'dist', path), 'utf8'), content, path);
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
