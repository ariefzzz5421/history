'use strict';

Object.assign(icons,{
  play:'M7 4 20 12 7 20Z', pause:'M8 5v14m8-14v14',
  reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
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
    layer.replaceChildren();
    caption.textContent=tr('Memuat peta…','Loading map…');
    // Dragging quickly should not start one image request per slider stop.
    demand=setTimeout(()=>{
      const img=new Image();
      img.alt='';
      img.decoding='async';
      img.onload=()=>{
        if(desired!==snapshot)return;
        layer.replaceChildren(img);
        caption.textContent=tr('Peta ≈ ','Map ≈ ')+Math.abs(snapshot)+(snapshot<0?' BC':'');
      };
      img.onerror=()=>{
        if(desired===snapshot){
          caption.textContent=tr('Peta dasar','Base map');
          desired=null;
        }
      };
      img.src='/assets/maps/'+snapshot+'.svg';
    },90);
  };
}

// Geographic coordinates identify a reference location, not political boundaries.
function journey(root,{regional=false,routes=[],onSelect,onOpen}){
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
    <div class="atlas-viewport" tabindex="0" aria-label="${tr('Peta interaktif','Interactive map')}">
      <div class="atlas-sheet ${regional?'regional':'world'}" style="aspect-ratio:${width}/${height}">
        <div class="territories" aria-hidden="true"></div>
        <svg class="itineraries" viewBox="0 0 ${width} ${height}" aria-hidden="true">
        ${routes.map(([color,d])=>`<path d="${d}" stroke="${color}" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`).join('')}
        ${labels.map(([x,y,name])=>`<text x="${x}" y="${y}" text-anchor="middle">${name}</text>`).join('')}
        </svg>
        <div class="sites"></div>
        <button class="beacon" type="button"></button>
      </div>
    </div>
    <div class="magnify">${button('plus',tr('Perbesar','Zoom in'))}${button('minus',tr('Perkecil','Zoom out'))}</div>
    <svg class="north" viewBox="0 0 60 74" aria-hidden="true"><text x="30" y="12" text-anchor="middle">${tr('U','N')}</text>
      <circle cx="30" cy="43" r="21"/><circle cx="30" cy="43" r="18" stroke-dasharray="1 4"/>
      <path d="M30 16 35 38 56 43 35 48 30 70 25 48 4 43 25 38Z"/><path fill="currentColor" d="M30 16V43L25 38ZM56 43H30L35 38ZM30 70V43L35 48ZM4 43H30L25 48Z"/></svg>
    <small class="map-source snapshot"></small>
  </div>
  <div class="time-deck">
    ${button('play',tr('Putar linimasa','Play timeline'))}
    <div class="time-caption"><strong></strong><span></span></div>
    <div class="time-scale"><input type="range" aria-label="${tr('Urutan peristiwa','Event sequence')}" min="0" step="1"><div></div></div>
    ${button('reset',tr('Kembali ke awal','Back to start'))}
  </div>
  <div class="map-key">
    <label><input type="checkbox" class="all-pins"> ${tr('Semua titik waktu','All time markers')}</label>
    <span>${tr('Perkiraan wilayah politik dan budaya','Approximate political and cultural regions')} ·
      <a href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noopener noreferrer">A. Ourednik</a>
      <a href="/assets/maps/LICENSE" target="_blank" rel="noopener noreferrer">GPL-3.0</a> · Natural Earth</span>
  </div>`;
  const showLayer=snapshotLayer(root);
  const view=$('.atlas-viewport',root), sheet=$('.atlas-sheet',root), sites=$('.sites',root);
  const pin=$('.beacon',root), range=$('input',root), play=$('[data-action=play]',root);
  let stops=[], current=0, timer=null, zoom=1, previous;
  const all=$('.all-pins',root);
  function updatePeriod(){
    const year=stops[current].year;
    showLayer(year);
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
    view.scrollTo({left:pin.offsetLeft-view.clientWidth/2,top:pin.offsetTop-view.clientHeight/2,
      behavior:animate && !reduced?'smooth':'instant'});
  }
  function show(index,animate=true){
    current=index;
    const stop=stops[index];
    const before=[pin.offsetLeft,pin.offsetTop];
    position(pin,stop.loc);
    pin.innerHTML=icon(stop.symbol)+'<span>'+stop.place+'</span>';
    pin.setAttribute('aria-label',stop.place+' · '+stop.title);
    pin.style.setProperty('--tint',stop.color||'var(--gold-2)');
    updatePeriod();
    pin.getAnimations().forEach(animation=>animation.cancel());
    adjustLabels();
    if(animate && !reduced && previous && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      pin.animate([{translate:`${before[0]-pin.offsetLeft}px ${before[1]-pin.offsetTop}px`},{translate:'0 0'}],
        {duration:560,easing:'cubic-bezier(.22,.8,.28,1)'});
    }
    previous=stop;
    center(animate);
    range.value=index;
    range.style.setProperty('--played',index/Math.max(1,stops.length-1)*100+'%');
    range.setAttribute('aria-valuetext',stop.date+' · '+stop.title);
    $('.time-caption strong',root).textContent=stop.date;
    $('.time-caption span',root).textContent=stop.title;
    if(index===stops.length-1) pause();
  }
  function adjustLabels(){
    const label=$('span',pin);
    if(!label)return;
    pin.classList.toggle('west',pin.offsetLeft>sheet.clientWidth-165);
    const overlap=label.getBoundingClientRect();
    for(const el of $$('.itineraries text',sheet)){
      const rect=el.getBoundingClientRect();
      const near=Math.abs(el.getAttribute('x')/width*sheet.clientWidth-pin.offsetLeft)<56 &&
        Math.abs(el.getAttribute('y')/height*sheet.clientHeight-pin.offsetTop)<28;
      el.style.visibility=el.textContent===label.textContent || near || (rect.right>overlap.left && rect.left<overlap.right &&
        rect.bottom>overlap.top && rect.top<overlap.bottom)?'hidden':'visible';
    }
  }
  function pause(){
    if(!timer)return;
    clearInterval(timer);
    timer=null;
    play.innerHTML=icon('play');
    play.title=play.ariaLabel=tr('Putar linimasa','Play timeline');
    root.classList.remove('playing');
  }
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
    play.innerHTML=icon('pause');
    play.title=play.ariaLabel=tr('Jeda','Pause');
    root.classList.add('playing');
    timer=setInterval(()=>onSelect(current+1),3000);
  };
  range.oninput=()=>seek(+range.value);
  $('[data-action=reset]',root).onclick=()=>{all.checked=false;scale(1);seek(0);};
  function scale(next){
    zoom=clamp(next,1,3);
    sheet.style.setProperty('--zoom',zoom);
    $('[data-action=minus]',root).disabled=zoom===1;
    $('[data-action=plus]',root).disabled=zoom===3;
    center(false);
    adjustLabels();
  }
  $('[data-action=plus]',root).onclick=()=>scale(zoom+.5);
  $('[data-action=minus]',root).onclick=()=>scale(zoom-.5);
  scale(1);
  new ResizeObserver(()=>{center(false);adjustLabels();}).observe(view);
  new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)pause();}).observe(root);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  $('#menu').addEventListener('click',pause);
  return {populate,show,pause};
}
