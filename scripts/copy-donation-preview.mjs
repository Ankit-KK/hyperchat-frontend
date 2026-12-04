import { cp, copyFile, access } from 'node:fs/promises';
const source = new URL('../prototypes/donation-experience/out/', import.meta.url);
await access(new URL('index.html', source));
await access(new URL('preview/index.html', source));
await cp(source, new URL('../dist/donation-page-priview/', import.meta.url), { recursive: true });
// Flat HTML aliases support the existing host's cleanUrls / no-trailing-slash policy.
await copyFile(new URL('index.html', source), new URL('../dist/donation-page-priview.html', import.meta.url));
await copyFile(new URL('preview/index.html', source), new URL('../dist/donation-page-priview/preview.html', import.meta.url));
console.log('Standalone donation preview exported to /donation-page-priview/');
