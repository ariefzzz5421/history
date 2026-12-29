const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  const errors=[];
  fs.mkdirSync('screenshots',{recursive:true});
  try{
    async function check(lang,faith){
      const p=await browser.newPage({viewport:{width:393,height:696},hasTouch:true,isMobile:true,reducedMotion:lang==='id'?'no-preference':'reduce'});
      p.on('pageerror',e=>{console.error(e);errors.push(String(e))});
      await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:5173/')?r.continue():r.abort());
      await p.addInitScript(lang=>{
        localStorage.setItem('history.lang',lang);
        sessionStorage.setItem('history.intro-seen','1');
        Element.prototype.requestFullscreen=undefined;
        window.Audio=class extends Audio{constructor(){super();window.track=this;}};
      },lang);
      await p.goto('http://127.0.0.1:5173/'+(faith?'agama/':'overview/'));
      console.log('Start',lang,faith?'faith':'world',errors);
      if(faith){
        await p.locator('[data-filter="3"]').tap();
        await p.locator('[data-play-story]').tap();
        await p.waitForFunction(()=>track.currentTime>0);
        assert.equal(await p.evaluate(()=>track.src.endsWith(visible[0].clip+'-'+LANG+'.mp3')),true);
        await p.locator('[data-action=exit]').tap();
        await p.locator('[data-filter="0"]').tap();
        await p.locator('[data-story="0"]').tap();
      }else{
        await p.locator('[data-action=full]').tap();
        await p.locator('[data-action=portrait]').tap();
        await p.locator('[data-action=play]').first().tap();
      }
      await p.waitForFunction(()=>track.currentTime>.1&&!track.paused);
      await p.locator('.story-photo.ready').tap();
      assert.ok(await p.evaluate(()=>track.paused&&document.querySelector('dialog.story-detail').open));
      await p.screenshot({path:'screenshots/'+lang+'-'+faith+'-detail.png'});
      await p.locator('.story-detail button').tap();
      await p.locator('.map-full [data-action=play]').tap();
      await p.locator('.map-full [data-action=speed]').tap();
      await p.waitForFunction(()=>track.playbackRate===1.5&&!track.paused);
      await p.waitForFunction(()=>document.querySelector('.time-scale input').value==='1'&&track.currentTime>.1,{},{timeout:30000});
      // Wake the controls that fade away after three seconds.
      await p.touchscreen.tap(8,8);
      await p.locator('.map-full [data-action=play]').tap();
      await p.emulateMedia({reducedMotion:'reduce'});
      const count=faith?42:66;
      for(const [width,height] of [[393,696],[734,310]]){
        await p.setViewportSize({width,height});
        await p.waitForTimeout(150);
        const report=await p.evaluate(async count=>{
          const get=s=>document.querySelector(s);
          const wait=ms=>new Promise(r=>setTimeout(r,ms));
          const slider=get('.time-scale input');
          const bad=[];
          if(get('.map-full').getBoundingClientRect().bottom>innerHeight+1)bad.push('controls below viewport');
          for(let i=0;i<count;i++){
            slider.value=i;
            slider.dispatchEvent(new Event('input'));
            await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            for(let n=0;n<100&&!get('.story-photo.ready');n++)await wait(25);
            if(!get('.story-photo.ready img')?.naturalWidth){bad.push([i,'no image']);continue;}
            const photo=get('.story-photo').getBoundingClientRect();
            if(getComputedStyle(get('.story-photo')).visibility!=='visible')bad.push([i,'hidden photo']);
            const markers=[...document.querySelectorAll('.beacon,.beacon span,.kingdoms span')].filter(n=>getComputedStyle(n).visibility==='visible');
            for(const [j,node] of markers.entries()){
              const a=node.getBoundingClientRect();
              for(const other of markers.slice(0,j)){
                const b=other.getBoundingClientRect();
                if(a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1)bad.push([i,'marker overlap',node.textContent,other.textContent]);
              }
            }
            for(const node of document.querySelectorAll('.beacon,.beacon span,.kingdoms span,.cinema-subtitle,.cinema-summary,.cinema-year,.deck-speed,.cinema-voice,.cinema-exit')){
              if(getComputedStyle(node).visibility==='hidden')continue;
              const a=node.getBoundingClientRect();
              if(a.left<photo.right-1&&a.right>photo.left+1&&a.top<photo.bottom-1&&a.bottom>photo.top+1)bad.push([i,'overlap',node.textContent]);
            }
            get('.story-photo').click();
            if(!get('.story-detail').open||get('.story-copy').textContent!==get('.cinema-summary').textContent||!get('.story-credit a'))bad.push([i,'popup']);
            get('.story-detail button').click();
          }
          return bad;
        },count);
        console.log(lang,faith?'faith':'world',width,count,JSON.stringify(report));
        errors.push(...report);
        await p.screenshot({path:'screenshots/'+lang+'-'+faith+'-'+width+'.png'});
        if(!faith && lang==='id'){
          for(const y of [-1792,1903]){
            await p.evaluate(y=>{
              const slider=document.querySelector('.time-scale input');
              slider.value=HISTORY.events.findIndex(e=>e.y===y)+1;
              slider.dispatchEvent(new Event('input'));
            },y);
            await p.waitForTimeout(500);
            await p.screenshot({path:'screenshots/'+y+'-'+width+'.png'});
          }
        }
      }
      await p.close();
    }
    for(const lang of ['id','en'])await Promise.all([check(lang,true),check(lang,false)]);
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
