// No model or network is needed to check a normal site build.
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
const source = name => readFile('assets/js/'+name+'.js','utf8');
const stories = runInNewContext(await source('stories')+'\natlasStories');
const years = runInNewContext(await source('data')+
  '\n[HISTORY.eras[0].start,...HISTORY.events.map(event=>event.y),HISTORY.eras.at(-1).end]');
assert.equal(Object.keys(stories).length, years.length);
const faith = (await source('faith')).split('const records=`')[1].split('`')[0].split('\n');
for(const year of years){
  for(const field of ['id','en','image'])assert.ok(stories[year]?.[field],year+' missing '+field);
}
const names = [...years,...faith.map((_,index)=>'faith-'+index)];
for(const name of names){
  for(const lang of ['en','id']){
    const file='assets/narration/'+name+'-'+lang+'.mp3';
    assert.ok((await stat(file)).size>10000,'Missing or short clip '+file);
  }
}
const {storyStills:stills,stillFor}=runInNewContext((await source('cinema'))+'\n({storyStills,stillFor})',{tr:id=>id});
for(const name of names)assert.ok(stills[stillFor(String(name))], 'Missing illustration '+name);
for(const year of Object.keys(stills)){

  await stat('assets/stills/'+year+'.jpg');
}
console.log('Checked',names.length*2,'narrations and',Object.keys(stills).length,'stills.');
