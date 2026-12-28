'use strict';

Object.assign(icons,{
  voice:'M3 9h4l5-4v14l-5-4H3ZM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
  silent:'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5',
  play:'M7 4 20 12 7 20Z', pause:'M8 5v14m8-14v14',
  reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  expand:'M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5',
  shrink:'M4 9h5V4m6 5h5V4m0 11h-5v5M9 15H4v5',
  full:'M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5',
  close:'M5 5l14 14M19 5L5 19',
  plus:'M5 12h14m-7-7v14', minus:'M5 12h14',
  menorah:'M12 3v17M7 21h10M3 4v5a9 7 0 0 0 18 0V4M6 4v5a6 4 0 0 0 12 0V4M9 4v5a3 2 0 0 0 6 0V4',
  cross:'M10 2h4v6h6v4h-6v10h-4V12H4V8h6Z',
  crescent:'M21 15A10 10 0 1 1 10 2a9 9 0 0 0 11 13ZM17 3v6m-3-3h6',
  shrine:'M2 21h20M4 18h16M6 15h12M8 12h8L12 3ZM9 15v3m6-3v3'
});

// Only request the closest available snapshot at or before the selected year.
const mapYears=[-10000, -8000, -5000, -4000, -3000, -2000, -1500, -1000, -700, -500, -400, -323, -300, -200, -100, -1, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1279, 1300, 1400, 1492, 1500, 1530, 1600, 1650, 1700, 1715, 1783, 1800, 1815, 1878, 1900, 1914, 1920, 1938, 1945, 1960, 1994, 2000, 2010, 2012];
function snapshotLayer(root){
  const layer=$('.territories',root), caption=$('.snapshot',root);
  let desired, demand;
  return year=>{
    const snapshot=mapYears.findLast(y=>y<=year) ?? mapYears[0];
    if(desired===snapshot)return;
    desired=snapshot;
    clearTimeout(demand);
    if(layer.lastElementChild?.getAttribute('src')==='/assets/maps/'+snapshot+'.svg'){
      caption.textContent=tr('Peta ≈ ','Map ≈ ')+Math.abs(snapshot)+(snapshot<0?' BC':'');
      return;
    }
    caption.textContent=tr('Memuat peta…','Loading map…');
    // Dragging quickly should not start one image request per slider stop.
    demand=setTimeout(()=>{
      const img=new Image();
      img.alt='';
      img.decoding='async';
      img.onload=()=>{
        if(desired!==snapshot)return;
        const old=layer.lastElementChild;
        layer.replaceChildren(...(old?[old,img]:[img]));
        if(old){
          if(reduced)old.remove();
          else old.animate([{opacity:.67},{opacity:0}],420).finished.then(()=>old.remove());
        }
        caption.textContent=tr('Peta ≈ ','Map ≈ ')+Math.abs(snapshot)+(snapshot<0?' BC':'');
      };
      img.onerror=()=>{
        if(desired===snapshot){
          layer.replaceChildren();
          caption.textContent=tr('Peta dasar','Base map');
          desired=null;
        }
      };
      img.src='/assets/maps/'+snapshot+'.svg';
    },90);
  };
}

// Narrate the same text as the subtitle. Story content currently uses tr(id,en),
// even when another language is selected for the navigation.
function storyNarration(button){
  const synth=window.speechSynthesis;
  const available=!!synth && !!window.SpeechSynthesisUtterance;
  const lang=tr('id-ID','en-GB');
  const music=document.querySelector('[data-music-audio]');
  let enabled=available, active=null, watchdog, restoreMusic;
  try{enabled=available && localStorage.getItem('history.narration')!=='off';}catch{}
  function render(unavailable=false){
    button.disabled=!available;
    button.setAttribute('aria-pressed',String(enabled && !unavailable));
    button.title=button.ariaLabel=unavailable||!available
      ?tr('Suara narasi tidak tersedia','Narration unavailable')
      :tr('Narasi cerita','Story narration');
    button.innerHTML=icon(enabled && !unavailable?'voice':'silent');
  }
  function chooseVoice(){
    const voices=synth.getVoices().filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang.slice(0,2));
    const score=v=>(/premium|enhanced|natural|neural/i.test(v.name)?8:0)
      +(v.localService?4:0)+(v.lang===lang?2:0)+(v.default?1:0);
    return voices.sort((a,b)=>score(b)-score(a))[0];
  }
  function stop(cancel=true){
    if(!active)return;
    active=null;
    clearTimeout(watchdog);
    if(cancel)synth.cancel();
    restoreMusic?.();
    restoreMusic=null;
  }
  function read(text,speed){
    stop();
    if(!enabled || !text)return;
    const voice=chooseVoice();
    if(!voice && synth.getVoices().length){render(true);return;}
    const line=new SpeechSynthesisUtterance(text);
    line.lang=voice?.lang || lang;
    if(voice)line.voice=voice;
    line.rate=.94*Math.sqrt(speed);
    line.pitch=.96;
    active=line;
    render();
    line.onstart=()=>{
      if(active!==line || !music)return;
      const volume=music.volume, muted=music.muted;
      music.volume=volume*.25;
      // iOS may leave volume under hardware control.
      if(music.volume===volume)music.muted=true;
      restoreMusic=()=>{music.volume=volume;music.muted=muted;};
    };
    function finish(failed){
      if(active!==line)return;
      stop(failed);
      if(failed)render(true);
    }
    line.onend=()=>finish(false);
    line.onerror=()=>finish(true);
    // A missing speech service must never stall the timeline.
    watchdog=setTimeout(()=>finish(true),Math.max(12000,text.length*150/line.rate));
    try{synth.speak(line);}catch{finish(true);}
  }
  function toggle(){
    enabled=!enabled;
    try{localStorage.setItem('history.narration',enabled?'on':'off');}catch{}
    if(!enabled)stop();
    render();
    return enabled;
  }
  render();
  if(available)synth.getVoices();
  return {read,stop,toggle,get busy(){return !!active;}};
}

// Geographic coordinates identify a reference location, not political boundaries.
function journey(root,{regional=false,routes=[],onSelect,onOpen,layoutBanners}){
  const width=regional?930:1080, height=regional?444:432;
  const project=([lon,lat])=>regional?[(lon+15)*6,(60-lat)*6]:[(lon+180)*3,(84-lat)*3];
  const button=(key,label)=>`<button type="button" data-action="${key}" aria-label="${label}" title="${label}">${icon(key)}</button>`;
  const labels=regional ? [
    [56,166,'Iberia',70],[147,140,tr('Roma','Rome'),-753],[252,171,'Levant'],[428,196,'Mesopotamia'],
    [296,261,tr('Arab','Arabia')],[538,261,'India'],[495,104,'Samarkand',-150],[745,133,'Chang’an',-150],
    [650,363,'Pasai',1297],[762,436,'Kadiri',1082],[864,329,'Maluku',1025]
  ] : [
    [237,83,tr('AMERIKA UTARA','NORTH AMERICA')],[353,296,tr('AMERIKA SELATAN','SOUTH AMERICA')],
    [547,73,tr('EROPA','EUROPE')],[596,247,tr('AFRIKA','AFRICA')],[820,89,'ASIA'],[943,344,'AUSTRALIA'],
    [457,212,tr('ATLANTIK','ATLANTIC')],[775,295,tr('SAMUDRA HINDIA','INDIAN OCEAN')]
  ];
  root.innerHTML=`<div class="atlas-window">
    <div class="gilt" aria-hidden="true">${'<i></i>'.repeat(4)}</div>
    <div class="atlas-viewport" tabindex="0" aria-label="${tr('Peta interaktif','Interactive map')}">
      <div class="atlas-sheet ${regional?'regional':'world'}" style="aspect-ratio:${width}/${height}">
        <div class="territories" aria-hidden="true"></div>
        <svg class="itineraries" viewBox="0 0 ${width} ${height}" aria-hidden="true">
        ${routes.map(([color,d])=>`<path d="${d}" stroke="${color}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`).join('')}
        ${labels.map(([x,y,name])=>`<text x="${x}" y="${y}" text-anchor="middle">${name}</text>`).join('')}
        </svg>
        <div class="sites"></div>
        <div class="flight" aria-hidden="true"></div>
        <button class="beacon" type="button"></button>
      </div>
    </div>
    <svg class="north" viewBox="0 0 60 74" aria-hidden="true"><text x="30" y="12" text-anchor="middle">${tr('U','N')}</text>
      <circle cx="30" cy="43" r="21"/><circle cx="30" cy="43" r="18" stroke-dasharray="1 4"/>
      <path d="M30 16 35 38 56 43 35 48 30 70 25 48 4 43 25 38Z"/><path fill="currentColor" d="M30 16V43L25 38ZM56 43H30L35 38ZM30 70V43L35 48ZM4 43H30L25 48Z"/></svg>
    <small class="map-source snapshot"></small>
    <div class="cinema-vignette" aria-hidden="true"></div>
    <div class="cinema-topbar" aria-hidden="true"><span class="cinema-eyebrow"></span></div>
    <button type="button" class="cinema-exit" data-action="exit" aria-label="${tr('Keluar layar penuh','Exit full view')}" title="${tr('Keluar layar penuh','Exit full view')}">${icon('close')}</button>
    <button type="button" data-action="voice" class="cinema-voice"></button>
    <div class="cinema-dock" aria-live="polite">
      <div class="cinema-meta"></div>
      <div class="cinema-subtitle"></div>
      <div class="cinema-year"></div>
      <div class="cinema-summary"></div>
    </div>
    <div class="cinema-progress" aria-hidden="true"><i></i></div>
  </div>
  <div class="time-deck">
    ${button('play',tr('Putar linimasa','Play timeline'))}
    <div class="time-caption"><strong></strong><span></span></div>
    <div class="time-scale"><input type="range" aria-label="${tr('Urutan peristiwa','Event sequence')}" min="0" step="1"><div></div></div>
    ${button('reset',tr('Kembali ke awal','Back to start'))}
    <button type="button" class="deck-speed" data-action="speed" aria-label="${tr('Kecepatan putar','Playback speed')}" title="${tr('Kecepatan putar','Playback speed')}">1×</button>
    ${button('full',tr('Layar penuh','Full view'))}
  </div>
  <div class="rotate-hint" role="dialog" aria-label="${tr('Putar HP untuk peta sinematik penuh','Rotate your phone for the full cinematic map')}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M3.5 9a9 9 0 0 1 3-3.2M20.5 15a9 9 0 0 1-3 3.2"/></svg>
    <span>${tr('Putar HP untuk peta sinematik penuh','Rotate your phone for the full cinematic map')}</span>
    <button type="button" data-action="portrait">${tr('Lanjut potret','Continue in portrait')}</button>
  </div>
  <div class="map-key">
    <label><input type="checkbox" class="all-pins"> ${tr('Semua titik waktu','All time markers')}</label>
  </div>`;
  const voiceButton=$('.cinema-voice',root);
  const narration=storyNarration(voiceButton);
  const isFull=()=>root.classList.contains('map-full');
  const portrait=matchMedia('(orientation:portrait)');
  function narrate(){
    if(timer && isFull())narration.read(stops[current].summary,speed);
  }
  voiceButton.onclick=()=>{
    if(narration.toggle())narrate();
    wakeHud();
  };
  const showLayer=snapshotLayer(root);
  const view=$('.atlas-viewport',root), sheet=$('.atlas-sheet',root), sites=$('.sites',root);
  const pin=$('.beacon',root), range=$('input',root), play=$('[data-action=play]',root);
  const relief=regional?null:reliefMap(sheet,project);
  let focus;
  let stops=[], current=0, timer=null, zoom=1, previous;
  let speed=1, raf=null, startedAt=0, elapsedBefore=0, kenBurns=null, hudTimer=null;
  const all=$('.all-pins',root);
  const flight=$('.flight',sheet);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  function fly([x,y]){
    const endX=pin.offsetLeft,endY=pin.offsetTop;
    const distance=Math.hypot(endX-x,endY-y);
    if(distance<32){
      pin.animate([{opacity:.25},{opacity:1}],350);
      return;
    }
    const lift=Math.min(distance*.33,110,(y+endY)*.45);
    const curve='M'+x+' '+y+' Q'+(x+endX)/2+' '+((y+endY)/2-lift)+' '+endX+' '+endY;
    flight.innerHTML='<svg width="100%" height="100%"><path d="'+curve+'" pathLength="1"/></svg><i></i>';
    flight.lastChild.style.offsetPath='path("'+curve+'")';
    pin.animate([{opacity:0},{opacity:0,offset:.6},{opacity:1}],1050);
    flight.animate([{opacity:1},{opacity:1,offset:.65},{opacity:0}],1600)
      .finished.then(()=>flight.replaceChildren(),()=>{});
  }
  function cancelFlight(){
    sheet.getAnimations().forEach(a=>a.cancel());
    flight.getAnimations().forEach(a=>a.cancel());
    flight.replaceChildren();
    pin.getAnimations().forEach(a=>a.cancel());
  }
  function updatePeriod(){
    const year=stops[current].year;
    showLayer(year);
    focus=relief?.activate(year).cameraFocus;
    for(const mark of sites.children){
      const stop=stops[mark.dataset.index];
      mark.hidden=(!all.checked && stop.year>year) || stop===stops[current];
    }
    $$('.itineraries path',sheet).forEach((path,i)=>{
      const show=all.checked || year>=routes[i][3];
      path.style.display=show?'':'none';
      const key=$$('.legend span',root.parentElement)[i];
      if(key)key.hidden=!show;
    });
    $$('.itineraries text',sheet).forEach((text,i)=>{
      text.style.display=!all.checked && year<(labels[i][3]??-Infinity)?'none':'';
    });
  }
  all.onchange=()=>{updatePeriod();adjustLabels();};
  function position(el,loc){
    const [x,y]=project(loc);
    el.style.left=x/width*100+'%';
    el.style.top=y/height*100+'%';
  }
  function center(animate){
    // Leave the active pin between the top controls and the caption.
    let targetY=view.clientHeight/2;
    if(isFull() && !portrait.matches){
      const caption=$('.cinema-subtitle',root);
      const safeTop=$('.cinema-exit',root).offsetTop+72;
      const safeBottom=caption.offsetParent.offsetTop+caption.offsetTop-36;
      targetY=clamp(pin.offsetTop,safeTop,safeBottom);
      const space=Math.max(0,targetY-pin.offsetTop,
        pin.offsetTop-targetY+view.clientHeight-sheet.clientHeight);
      view.style.setProperty('--camera-space',Math.ceil(space)+'px');
    }
    const top=sheet.offsetTop+pin.offsetTop-targetY;
    if(isFull())view.scrollTop=top;
    view.scrollTo({left:sheet.offsetLeft+pin.offsetLeft-view.clientWidth/2,top,
      behavior:animate && !reduced?'smooth':'instant'});
  }
  let lastChange=-Infinity;
  function show(index,animate=true){
    const now=performance.now();
    animate=animate && now-lastChange>120;
    lastChange=now;
    current=index;
    const stop=stops[index];
    const before=[pin.offsetLeft,pin.offsetTop];
    position(pin,stop.loc);
    pin.innerHTML=icon(stop.symbol)+'<span>'+stop.place+'</span>';
    pin.setAttribute('aria-label',stop.place+' · '+stop.title);
    pin.style.setProperty('--tint',stop.color||'var(--gold-2)');
    updatePeriod();
    cancelFlight();
    if(animate && !motion.matches && previous && previous!==stop)fly(before);
    previous=stop;
    const cinematic=!isFull() && animate && !motion.matches && timer && focus && zoom===1;
    if(cinematic && view.clientWidth>760){
      const [fx,fy]=project([focus.lon,focus.lat]);
      sheet.style.transformOrigin=fx/width*100+'% '+fy/height*100+'%';
      sheet.animate([{transform:'scale(1)'},{transform:'scale('+focus.zoom+')'},{transform:'scale(1)'}],
        {duration:2300,easing:'ease-in-out'});
    }
    range.value=index;
    range.style.setProperty('--played',index/Math.max(1,stops.length-1)*100+'%');
    range.setAttribute('aria-valuetext',stop.date+' · '+stop.title);
    $('.time-caption strong',root).textContent=stop.date;
    $('.time-caption span',root).textContent=stop.title;
    const dock=$('.cinema-dock',root);
    $('.cinema-meta',dock).textContent=[stop.date,stop.era,stop.region||stop.place].filter(Boolean).join(' · ');
    // Exact year sits under the title in the dock, so the top eyebrow
    // only carries era · region (no duplicated date).
    $('.cinema-eyebrow',root).textContent=[stop.era,stop.region||stop.place].filter(Boolean).join(' · ');
    $('.cinema-subtitle',dock).textContent=stop.subtitle||stop.title;
    $('.cinema-year',dock).textContent=stop.date;
    $('.cinema-summary',dock).textContent=stop.summary||'';
    dock.classList.remove('dock-in'); void dock.offsetWidth; dock.classList.add('dock-in');
    // Moving the portrait key into its own row changes the viewport height.
    if(isFull() && portrait.matches)layoutBanners?.(true,true);
    center(animate && !motion.matches);
    adjustLabels();
    progressFill.style.width='0%';
    if(timer){startedAt=performance.now();elapsedBefore=0;narrate();}
    kenBurns?.cancel(); kenBurns=null;
    if(timer && isFull() && !motion.matches){
      // A single gentle push keeps the pin fixed and the labels in the same
      // coordinate system throughout the shot, including the last frame.
      sheet.style.transformOrigin=pin.offsetLeft+'px '+pin.offsetTop+'px';
      kenBurns=sheet.animate([{transform:'scale(1)'},{transform:'scale(1.035)'}],
        {duration:momentMs(),easing:'ease-out',fill:'forwards'});
    }
    if(index===stops.length-1 && !isFull())pause();
  }
  function adjustLabels(){
    const label=$('span',pin);
    if(!label)return;
    const room=view.getBoundingClientRect().right-pin.getBoundingClientRect().right;
    pin.classList.toggle('west',isFull()?room<label.offsetWidth+18:pin.offsetLeft>sheet.clientWidth-165);
    relief?.layout();
    layoutBanners?.(isFull(),portrait.matches);
    const badges=$$(".kingdoms span,.era-scene:not(.retiring) .landmark:not(.halo-only)",sheet).map(el=>el.getBoundingClientRect());
    const overlap=label.getBoundingClientRect();
    for(const el of $$('.itineraries text',sheet)){
      const rect=el.getBoundingClientRect();
      const near=Math.abs(el.getAttribute('x')/width*sheet.clientWidth-pin.offsetLeft)<56 &&
        Math.abs(el.getAttribute('y')/height*sheet.clientHeight-pin.offsetTop)<28;
      const covered=badges.some(b=>rect.right>b.left && rect.left<b.right && rect.bottom>b.top && rect.top<b.bottom);
      el.style.visibility=covered || el.textContent===label.textContent || near || (rect.right>overlap.left && rect.left<overlap.right &&
        rect.bottom>overlap.top && rect.top<overlap.bottom)?'hidden':'visible';
    }
  }
  const progressFill=$('.cinema-progress i',root);
  function momentMs(){return (root.classList.contains('map-full')?7000:3000)/speed;}
  function tick(now){
    if(!timer)return;
    const p=(elapsedBefore+now-startedAt)/momentMs();
    progressFill.style.width=Math.min(p,1)*100+'%';
    if(p>=1 && !narration.busy){
      if(current===stops.length-1)return pause();
      elapsedBefore=0; startedAt=now;
      onSelect(current+1);
      if(!timer)return;
    }
    raf=requestAnimationFrame(tick);
  }
  function pause(){
    narration.stop();
    if(!timer)return;
    elapsedBefore+=performance.now()-startedAt;
    cancelAnimationFrame(raf); raf=null;
    timer=null;
    kenBurns?.pause();
    play.innerHTML=icon('play');
    play.title=play.ariaLabel=tr('Putar linimasa','Play timeline');
    root.classList.remove('playing');
    wakeHud();
  }
  function startPlayback(){
    play.innerHTML=icon('pause');
    play.title=play.ariaLabel=tr('Jeda','Pause');
    root.classList.add('playing');
    timer=true; startedAt=performance.now(); elapsedBefore=0;
    progressFill.style.width='0%';
    if(kenBurns?.playState==='paused')kenBurns.play();
    narrate();
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(tick);
    wakeHud();
  }
  function wakeHud(){
    root.classList.remove('hud-hidden');
    clearTimeout(hudTimer);
    if(timer && isFull())
      hudTimer=setTimeout(()=>root.classList.add('hud-hidden'),3000);
  }
  root.addEventListener('pointermove',wakeHud);
  root.addEventListener('pointerdown',wakeHud);
  function seek(i){
    pause();
    onSelect(i);
  }
  function populate(list){
    pause();
    stops=list;
    previous=null;
    range.max=list.length-1;
    const seen=[];
    sites.replaceChildren();
    list.forEach((stop,i)=>{
      const [x,y]=project(stop.loc);
      if(seen.some(([u,v])=>Math.hypot(x-u,y-v)<(regional?40:28)))return;
      seen.push([x,y]);
      const mark=document.createElement('button');
      mark.className='atlas-pin';
      mark.dataset.index=i;
      mark.title=stop.place+' · '+stop.date;
      mark.setAttribute('aria-label',mark.title+' · '+stop.title);
      mark.innerHTML=icon(stop.symbol);
      mark.style.setProperty('--tint',stop.color||'var(--gold-2)');
      position(mark,stop.loc);
      mark.onclick=()=>seek(i);
      sites.append(mark);
    });
    const ticks=[0,Math.floor((list.length-1)/2),list.length-1];
    $('.time-scale div',root).innerHTML=ticks.map(i=>'<span>'+list[i].date+'</span>').join('');
  }
  // Mouse drag complements native touch scrolling and keyboard panning.
  let drag;
  view.onpointerdown=e=>{
    if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button'))return;
    pause();
    drag=[e.clientX+view.scrollLeft,e.clientY+view.scrollTop];
    view.setPointerCapture(e.pointerId);
  };
  view.onpointermove=e=>{
    if(!drag)return;
    view.scrollLeft=drag[0]-e.clientX;
    view.scrollTop=drag[1]-e.clientY;
  };
  view.onlostpointercapture=()=>{drag=null;};
  pin.onclick=()=>{pause();onOpen(current);};
  play.onclick=()=>{
    if(timer)return pause();
    if(current===stops.length-1)onSelect(0);
    startPlayback();
  };
  const speedBtn=$('[data-action=speed]',root);
  speedBtn.onclick=()=>{
    speed=speed===1?1.5:speed===1.5?2:1;
    speedBtn.textContent=speed+'×';
    if(timer){
      elapsedBefore=0;startedAt=performance.now();progressFill.style.width='0%';
      narrate();
    }
  };
  let frame;
  range.oninput=()=>{
    pause();
    const next=+range.value;
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>onSelect(next));
  };
  $('[data-action=reset]',root).onclick=()=>{all.checked=false;scale(1);seek(0);};
  const full=$('[data-action=full]',root);
  full.setAttribute('aria-expanded','false');
  let fullHome=null;
  async function setFull(on){
    if(on===root.classList.contains('map-full'))return;
    if(on&&!fullHome){fullHome=document.createComment('map-home');root.after(fullHome);document.body.append(root);}
    root.classList.toggle('map-full',on);
    layoutBanners?.(on,portrait.matches);
    root.classList.remove('rotate-dismissed','hud-hidden');
    document.documentElement.style.overflow=on?'hidden':'';
    document.body.style.overflow=on?'hidden':'';
    full.innerHTML=icon(on?'shrink':'expand');
    full.title=full.ariaLabel=on?tr('Kecilkan','Minimize'):tr('Layar penuh','Full view');
    full.setAttribute('aria-expanded',String(on));
    if(on){
      narrate();
      // Native fullscreen where supported; the fixed CSS overlay above is
      // the rock-solid fallback (iOS Safari blocks element fullscreen).
      try{await root.requestFullscreen?.();}catch(e){}
      $('[data-action=exit]',root).focus({preventScroll:true});
    }else{
      pause();
      view.style.removeProperty('--camera-space');
      if(document.fullscreenElement){try{await document.exitFullscreen();}catch(e){}}
      kenBurns?.cancel(); kenBurns=null;
      if(fullHome){fullHome.after(root);fullHome.remove();fullHome=null;}
      center(false);
    }
    if(timer){elapsedBefore=0;startedAt=performance.now();}
    wakeHud();
    requestAnimationFrame(()=>{center(false);adjustLabels();});
  }
  full.onclick=()=>setFull(!root.classList.contains('map-full'));
  $('[data-action=exit]',root).onclick=()=>setFull(false);
  $('[data-action=portrait]',root).onclick=()=>root.classList.add('rotate-dismissed');
  document.addEventListener('fullscreenchange',()=>{
    if(!document.fullscreenElement && root.classList.contains('map-full') && root.dataset.nativeFs) setFull(false);
    root.dataset.nativeFs=document.fullscreenElement?'1':'';
  });
  addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('map-full'))setFull(false);});
  function scale(next,point){
    cancelFlight();
    // Pinch around the touch midpoint even when the sheet is letterboxed.
    const x=point && (view.scrollLeft+point[0]-sheet.offsetLeft)/sheet.offsetWidth;
    const y=point && (view.scrollTop+point[1]-sheet.offsetTop)/sheet.offsetHeight;
    zoom=clamp(next,1,4);
    sheet.style.setProperty('--zoom',zoom);
    if(point){
      view.scrollLeft=sheet.offsetLeft+x*sheet.offsetWidth-point[0];
      view.scrollTop=sheet.offsetTop+y*sheet.offsetHeight-point[1];
    }else center(false);
    adjustLabels();
  }
  view.onkeydown=e=>{
    if(!['+','=','-','0'].includes(e.key)||e.ctrlKey||e.metaKey)return;
    e.preventDefault();
    scale(e.key==='0'?1:zoom+(e.key==='-'?-.5:.5));
  };
  /* No zoom buttons: pinch directly on the map (two fingers), one finger
     or mouse drag pans. iOS page-zoom gestures are blocked so the pinch
     drives the map zoom instead. */
  view.addEventListener('gesturestart',e=>e.preventDefault());
  view.addEventListener('gesturechange',e=>e.preventDefault());
  const pointers=new Map(); let pinchStart=null, panStart=null;
  view.addEventListener('pointerdown',e=>{
    if(e.target.closest('button'))return;
    pointers.set(e.pointerId,[e.clientX,e.clientY]);
    try{view.setPointerCapture?.(e.pointerId);}catch{}
    if(pointers.size===2){
      const [a,b]=[...pointers.values()];
      pinchStart={dist:Math.hypot(a[0]-b[0],a[1]-b[1])||1,zoom};
      sheet.style.transition='none';
      panStart=null;
    }else if(pointers.size===1){
      panStart={x:e.clientX,y:e.clientY,left:view.scrollLeft,top:view.scrollTop,moved:false};
    }
  });
  view.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,[e.clientX,e.clientY]);
    if(pointers.size===2&&pinchStart){
      const [a,b]=[...pointers.values()];
      const r=view.getBoundingClientRect();
      const mid=[(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top];
      scale(pinchStart.zoom*Math.hypot(a[0]-b[0],a[1]-b[1])/pinchStart.dist,mid);
    }else if(pointers.size===1&&panStart){
      const dx=e.clientX-panStart.x, dy=e.clientY-panStart.y;
      if(Math.abs(dx)+Math.abs(dy)>3)panStart.moved=true;
      if(panStart.moved){view.scrollLeft=panStart.left-dx;view.scrollTop=panStart.top-dy;}
    }
  });
  const endPointer=e=>{
    pointers.delete(e.pointerId);
    if(pointers.size<2){pinchStart=null;sheet.style.transition='';}
    if(pointers.size===1){const [p]=[...pointers.values()];panStart={x:p[0],y:p[1],left:view.scrollLeft,top:view.scrollTop,moved:true};}
    else if(pointers.size===0)panStart=null;
  };
  view.addEventListener('pointerup',endPointer);
  view.addEventListener('pointercancel',endPointer);
  view.ondblclick=e=>{
    if(e.target.closest('button'))return;
    const r=view.getBoundingClientRect();
    scale(zoom===4?1:zoom+.5,[e.clientX-r.left,e.clientY-r.top]);
  };
  let wheelTime=-Infinity;
  view.addEventListener('wheel',e=>{
    /* Trackpad pinch arrives as ctrl+wheel; shift+wheel kept too. */
    if((!e.shiftKey&&!e.ctrlKey)||!e.deltaY)return;
    e.preventDefault();
    if(e.timeStamp-wheelTime<50)return;
    wheelTime=e.timeStamp;
    const r=view.getBoundingClientRect();
    scale(zoom*(e.ctrlKey?Math.exp(-e.deltaY*.01):1-Math.sign(e.deltaY)*.125),[e.clientX-r.left,e.clientY-r.top]);
  },{passive:false});
  scale(1);
  let scrollFrame;
  view.addEventListener('scroll',()=>{
    if(!isFull() || scrollFrame)return;
    scrollFrame=requestAnimationFrame(()=>{scrollFrame=null;adjustLabels();});
  });
  document.fonts?.ready.then(adjustLabels);
  portrait.addEventListener('change',()=>{
    if(!isFull())return;
    layoutBanners?.(true,portrait.matches);
    center(false);
    adjustLabels();
  });
  new ResizeObserver(()=>{
    cancelFlight();center(false);adjustLabels();
  }).observe($('.atlas-window',root));
  new IntersectionObserver(([entry])=>{
    entry.target.classList.toggle('in-view',entry.isIntersecting);
    relief?.sync();
    if(!entry.isIntersecting)pause();
  }).observe($('.atlas-window',root));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  $('#menu').addEventListener('click',pause);
  return {populate,show,pause};
}
