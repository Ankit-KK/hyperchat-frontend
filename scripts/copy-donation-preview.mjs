import { cp, copyFile, access, readdir } from 'node:fs/promises';
const source = new URL('../prototypes/donation-experience/out/', import.meta.url);
await access(new URL('index.html', source));
await access(new URL('preview/index.html', source));
await cp(source, new URL('../dist/donation-page-priview/', import.meta.url), { recursive: true });
// Flat HTML aliases support the existing host's cleanUrls / no-trailing-slash policy.
await copyFile(new URL('index.html', source), new URL('../dist/donation-page-priview.html', import.meta.url));
async function aliases(relative='') {
 for(const entry of await readdir(new URL(relative,source),{withFileTypes:true})) {
  if(entry.isDirectory()&&!(relative===''&&['_next','assets'].includes(entry.name)))await aliases(`${relative}${entry.name}/`);
  if(entry.isFile()&&entry.name==='index.html'&&relative)await copyFile(new URL(`${relative}index.html`,source),new URL(`../dist/donation-page-priview/${relative.slice(0,-1)}.html`,import.meta.url));
 }
}
await aliases();
console.log('Standalone donation preview exported to /donation-page-priview/');
