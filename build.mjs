import './scripts/check-stories.mjs';
import {cp,readFile,writeFile,mkdir,access,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const html=['index.html','agama/index.html','negara/index.html'];
for(const script of await readdir('assets/js'))execFileSync(process.execPath,['--check','assets/js/'+script]);
const rows=(await readFile('assets/js/nations.js','utf8')).split('`')[1].trim().split(/\r?\n/);
assert.equal(rows.length,195);
assert.equal(new Set(rows.map(row=>row.split(' ')[1])).size,195);
for(const row of rows){
  assert.match(row,/^[0-4] [A-Z]{2} \d{3,4} [IDRUCF] .+\|.+$/);
  await access('assets/flags/'+row.split(' ')[1].toLowerCase()+'.svg');
}
await mkdir('dist',{recursive:true});
await cp('assets','dist/assets',{recursive:true});
await cp('public/assets','dist/assets',{recursive:true});
for(const path of html){
  const source=await readFile(path,'utf8');
  for(const [,asset] of source.matchAll(/(?:src|href)="\/(assets\/[^"?]+)/g))await access('dist/'+asset);
  await mkdir('dist/'+path.slice(0,path.lastIndexOf('/')+1),{recursive:true});
  await writeFile('dist/'+path,source);
}
console.log('History: static build ready in dist, 3 pages and 195 country records checked.');
