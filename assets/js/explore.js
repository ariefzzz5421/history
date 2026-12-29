'use strict';

// Shared selection state survives the same language switch as the quiz.
const exploreState = {};
const saveHome = saveProgress;
saveProgress = () => ({...saveHome(),...exploreState});

(function overview(){
  const {eras,events}=HISTORY;
  const track=$('#eraTrack'), markers=$('#milestones'), detail=$('#moment');
  const steps=[
    {y:eras[0].start,tag:'stone',t:eras[0].name,d:eras[0].blurb},
    ...events,
    {y:eras.at(-1).end,tag:'digital',t:tr('Sekarang','Today'),d:eras.at(-1).blurb}
  ];
  track.innerHTML=eras.map(era=>`<button data-era="${era.id}">
    <i>${icon(era.id)}</i><b>${era.name}</b><small>${fmtYear(era.start)}</small>
    </button>`).join('');
  // Representative sites, including launch or publication sites. Global events use a globe marker.
  const locations={
    "-10000":[39,36,tr("Asia Barat","West Asia")],
    "-9600":[38.92,37.22,"Göbekli Tepe"],
    "-9500":[35,32,"Levant"],
    "-7400":[32.8,37.7,"Çatalhöyük"],
    "-3300":[45.6,31.3,"Uruk"],
    "-3100":[31,26,tr("Mesir","Egypt")],
    "-2560":[31.13,29.98,"Giza"],
    "-2334":[44,33,"Mesopotamia"],
    "-1792":[44.4,32.5,tr("Babilonia","Babylon")],
    "-1274":[36.5,34.6,"Kadesh"],
    "-1177":[28,35,tr("Mediterania","Mediterranean")],
    "-776":[21.6,37.6,"Olympia"],
    "-753":[12.5,41.9,tr("Roma","Rome")],
    "-563":[83.3,27.5,"Lumbini"],
    "-550":[53,30,"Persia"],
    "-508":[23.7,38,tr("Athena","Athens")],
    "-480":[23.5,37.9,"Salamis"],
    "-331":[43,36,"Gaugamela"],
    "-261":[85.8,20.2,tr("Kalingga","Kalinga")],
    "-221":[108.7,34.3,"Qin"],
    "-218":[7,45,tr("Alpen","Alps")],
    "-44":[12.5,41.9,tr("Roma","Rome")],
    "30":[35.2,31.8,tr("Yerusalem","Jerusalem")],
    "105":[112.5,34.6,"Luoyang"],
    "117":[12.5,41.9,tr("Roma","Rome")],
    "313":[9.2,45.5,"Milan"],
    "476":[12.2,44.4,"Ravenna"],
    "622":[39.6,24.5,tr("Madinah","Medina")],
    "751":[71.4,42.9,"Talas"],
    "800":[12.5,41.9,tr("Roma","Rome")],
    "830":[44.4,33.3,"Baghdad"],
    "1066":[0.5,50.9,"Hastings"],
    "1206":[110,48,"Mongolia"],
    "1215":[-0.56,51.44,"Runnymede"],
    "1258":[44.4,33.3,"Baghdad"],
    "1324":[31.2,30,tr("Kairo","Cairo")],
    "1347":[15.5,38,"Messina"],
    "1405":[118.8,32,"Nanjing"],
    "1440":[8.3,50,"Mainz"],
    "1453":[28.98,41,tr("Konstantinopel","Constantinople")],
    "1492":[-74.5,24,tr("Bahama","Bahamas")],
    "1517":[12.6,51.9,"Wittenberg"],
    "1543":[11.1,49.45,"Nürnberg"],
    "1687":[-0.1,51.5,"London"],
    "1776":[-75.16,39.95,"Philadelphia"],
    "1789":[2.35,48.86,"Paris"],
    "1804":[-72.7,19.45,"Gonaïves"],
    "1825":[-1.5,54.5,"Darlington"],
    "1859":[-0.1,51.5,"London"],
    "1869":[32.5,30,"Suez"],
    "1879":[-74.34,40.56,"Menlo Park"],
    "1903":[-75.7,36,"Kitty Hawk"],
    "1914":[18.4,43.9,"Sarajevo"],
    "1917":[30.3,59.9,"Petrograd"],
    "1928":[-0.1,51.5,"London"],
    "1939":[21,52,tr("Polandia","Poland")],
    "1945":[132.45,34.4,"Hiroshima"],
    "1947":[77.2,28.6,"Delhi"],
    "1953":[0.12,52.2,"Cambridge"],
    "1969":[-80.65,28.57,"Florida"],
    "1989":[13.4,52.5,"Berlin"],
    "1991":[6.05,46.23,"CERN"],
    "2007":[-122.4,37.8,"San Francisco"],
    "2020":[-140,-12,"Global"],
    "2022":[-140,-12,"Global"],
    "2026":[-140,-12,"Global"]
  };
  const player=journey($('#worldJourney'),{
    layoutBanners:placeBanners,
    onSelect:select,
    onOpen:i=>steps[i].source?$('#tl [data-event="'+(i-1)+'"]').click():TM.goto(steps[i].y)
  });
  player.populate(steps.map(step=>{
    const loc=locations[step.y], story=atlasStories[step.y];
    return {loc,year:step.y,place:loc[2],region:loc[2],date:fmtYear(step.y),title:step.t,era:eras.find(e=>e.id===step.tag)?.name,subtitle:step.subtitle||step.t,summary:tr(story.id,story.en),image:story.image,source:step.source,clip:String(step.y),symbol:loc[2]==='Global'?'modern':step.tag};
  }));
  const activePowers=document.createElement('div');
  activePowers.className='period-powers';
  $('#worldJourney').append(activePowers);
  function periodFlag(power,era){
    const flag={...power.flag};
    // Substitute an era mark for system-dependent emoji glyphs.
    if(flag.glyph && /[\u{10000}-\u{10FFFF}]/u.test(flag.glyph)){
      flag.emblem=icons[era.id];
      delete flag.glyph;
    }
    return flagSVG(flag,120,80);
  }
  // Approximate reference points, not claims about capitals or borders.
  const seats={
    neolithic:[39,36],sumer:[45.6,31.3],akkad:[44,33],'egypt-old':[31,30],
    'babylon-old':[44.4,32.5],'egypt-new':[32.6,25.7],assyria:[43,36],
    'babylon-neo':[44.4,32.5],persia:[53,30],macedon:[22.5,40.8],
    maurya:[85,25.6],han:[109,34],rome:[12.5,42],byzantine:[29,41],
    sasanian:[44.6,33],umayyad:[36,33.5],abbasid:[44.4,33.3],tang:[109,34],
    mongol:[103,47],mali:[-8,13],ottoman:[29,40],ming:[118.8,32],
    inca:[-72,-13.5],spain:[-3.7,40],mughal:[78,27],qing:[116,40],
    russia:[30,60],'france-nap':[2,49],britain:[0,51.5],'usa-ussr':[37.6,55.8],usa:[-77,39]
  };
  const sheet=$('.atlas-sheet',activePowers.parentElement);
  const banners=document.createElement('div');
  banners.className='kingdoms';
  sheet.append(banners);
  // In portrait use the space under the map as a wrapping flag key. In
  // landscape, place callouts only where the complete label will fit.
  function placeBanners(full,portrait){
    const frame=sheet.closest('.atlas-window');
    if(full && portrait){
      if(banners.parentNode!==frame)frame.insertBefore(banners,$('.cinema-dock',frame));
      return;
    }
    if(banners.parentNode!==sheet)sheet.append(banners);
    const rect=sheet.getBoundingClientRect(), w=sheet.clientWidth, h=sheet.clientHeight;
    const scale=rect.width/w;
    if(!w || !scale)return;
    // Convert all measurements to untransformed sheet pixels. The flyover
    // scales screen rectangles but not offsetWidth or the leader lengths.
    const local=r=>[(r.left-rect.left)/scale,(r.top-rect.top)/scale,
                    (r.right-rect.left)/scale,(r.bottom-rect.top)/scale];
    let left=8,top=10,right=w-8,bottom=h-10;
    if(full){
      const [x,y,u]=local(frame.getBoundingClientRect());
      const dock=$('.cinema-dock',frame);
      const captionTop=y+(dock.offsetTop+$('.cinema-subtitle',dock).offsetTop)/scale;
      const inset=Math.max(16,frame.clientWidth*.022);
      left=Math.max(left,x+inset);
      right=Math.min(right,u-inset);
      top=Math.max(top,y+$('.cinema-exit',frame).offsetTop+46);
      bottom=Math.min(bottom,captionTop-12);
    }
    const obstacles=full || sheet.closest('.playing')?'.beacon,.beacon span':
      '.era-scene:not(.retiring) .landmark:not(.halo-only),.beacon,.beacon span,.atlas-pin:not([hidden])';
    const blocked=$$(obstacles,sheet).map(el=>local(el.getBoundingClientRect()));
    const photo=$('.story-photo.ready:not(.obscured)',frame);
    if(full && photo){
      const [l,t,r,b]=local(photo.getBoundingClientRect());
      blocked.push([l-12,t-8,r+12,b+8]);
    }
    const sizes=Array.from(banners.children,el=>[el,el.offsetWidth,el.offsetHeight]);
    for(const [el,bw,bh] of sizes){
      const [lon,lat]=seats[el.dataset.power];
      const x=(lon+180)*w/360,y=(84-lat)*h/144;
      let best=Infinity, bx,by;
      if(right-left>=bw && bottom-top>=bh){
        const cx=clamp(x-bw/2,left,right-bw), cy=clamp(y-bh/2,top,bottom-bh);
        // Try the nearest edges of each obstacle as well as the anchor.
        const xs=[cx,left,right-bw],ys=[cy,top,bottom-bh];
        for(const [a,b,c,d] of blocked){
          xs.push(a-bw-7,c+7);
          ys.push(b-bh-7,d+7);
        }
        for(const l of xs){
          if(l<left || l+bw>right)continue;
          for(const t of ys){
            if(t<top || t+bh>bottom)continue;
            const cost=Math.hypot(l+bw/2-x,t+bh/2-y);
            if(cost>=best)continue;
            if(blocked.some(([a,b,c,d])=>l<c+6 && l+bw>a-6 && t<d+6 && t+bh>b-6))continue;
            best=cost;bx=l;by=t;
          }
        }
      }
      el.style.visibility=bx===undefined?'hidden':'';
      if(bx===undefined)continue;
      blocked.push([bx,by,bx+bw,by+bh]);
      el.style.left=bx+'px';
      el.style.top=by+'px';
      const dx=x-bx-bw/2,dy=y-by-bh/2;
      el.style.setProperty('--length',Math.hypot(dx,dy)+'px');
      el.style.setProperty('--angle',Math.atan2(dy,dx)+'rad');
    }
  }
  activePowers.onclick=e=>{
    const button=e.target.closest('button');
    if(!button)return;
    player.pause();
    const target=banners.children[button.dataset.number];
    target.scrollIntoView({block:'center',inline:'center',behavior:reduced?'instant':'smooth'});
    if(!reduced)target.animate([{opacity:.35},{opacity:1}],{duration:450,iterations:2});
  };
  let index=0;
  function select(next){
    index=clamp(next,0,steps.length-1);
    exploreState.moment=index;
    const step=steps[index], power=TM.powerAt(step.y);
    const era=eras.find(e=>e.id===step.tag);
    const live=HISTORY.powers.filter(p=>step.y>=p.start && step.y<=p.end);
    activePowers.innerHTML='<small>'+tr('Panji ilustratif','Illustrative banners')+' · '+fmtYear(step.y)+'</small>'+
      live.map((p,i)=>`<button type="button" data-number="${i}">${periodFlag(p,era)}${p.name}</button>`).join('');
    banners.innerHTML=live.map(p=>`<div data-power="${p.id}"><i></i><span>${periodFlag(p,era)}${p.name}</span></div>`).join('');
    player.show(index);
    for(const button of track.children) button.setAttribute('aria-pressed',button.dataset.era===step.tag);
    if(markers.dataset.group!==step.tag){
      markers.dataset.group=step.tag;
      markers.innerHTML=steps.map((s,i)=>s.tag!==step.tag?'':`
        <button data-step="${i}" title="${escapeText(s.t)}" aria-label="${fmtYear(s.y)} · ${escapeText(s.t)}">
          ${s.source?eventIcon(s):icon(s.tag)}${fmtYear(s.y)}</button>`).join('');
    }
    for(const b of markers.children)b.setAttribute('aria-pressed',+b.dataset.step===index);
    const active=$('[aria-pressed=true]',markers);
    markers.scrollLeft=active.offsetLeft-(markers.clientWidth-active.offsetWidth)/2;
    detail.innerHTML=`<div class="moment-controls">
      <button class="tbtn" data-move="-1" aria-label="${tr('Sebelumnya','Previous')}" ${index===0?'disabled':''}>←</button>
      <strong>${fmtYear(step.y)}</strong>
      <button class="tbtn" data-move="1" aria-label="${tr('Berikutnya','Next')}" ${index===steps.length-1?'disabled':''}>→</button>
    </div>
    <div class="moment-info" aria-live="polite"><h3>${step.t}</h3><p>${step.d}</p>
      <button class="tbtn" data-jump>${tr('Mesin Waktu','Time Machine')} →</button>
      ${step.source?`<button class="tbtn" data-archive>${tr('Buka arsip','Open archive')} ↗</button>`:''}
    </div>
    <div class="era-power">${periodFlag(power,era)}
      <div><small>${era.name} · ${tr('Panji ilustratif','Illustrative banner')}</small>
      <b>${power.name}</b><span>≈ ${fmtPop(interpPop(step.y))} · ${tr('Populasi dunia','World population')}</span></div>
    </div>`;
  }
  $('#locateTime').onclick=()=>{
    goToSection('overview');
  };
  track.onclick=e=>{
    player.pause();
    const button=e.target.closest('button');
    if(button)select(steps.findIndex(s=>s.tag===button.dataset.era));
  };
  markers.onclick=e=>{
    player.pause();
    const button=e.target.closest('button');
    if(button) select(+button.dataset.step);
  };
  detail.onclick=e=>{
    player.pause();
    const b=e.target.closest('button');
    if(!b)return;
    if(b.hasAttribute('data-jump')) TM.goto(steps[index].y);
    else if(b.hasAttribute('data-archive')) $('#tl [data-event="'+(index-1)+'"]').click();
    else {
      select(index+Number(b.dataset.move));
      const next=$('[data-move="'+b.dataset.move+'"]',detail);
      (next.disabled?$('[data-move]:enabled',detail):next).focus({preventScroll:true});
    }
  };
  select(Number.isInteger(resume.moment)?resume.moment:0);
})();

(function population(){
  const root=$('#plot');
  const points=[...HISTORY.population.filter(([y])=>y>=1800),[2050,9.7e9],[2085,10.3e9],[2100,10.2e9]];
  const cutoff=2026;
  const number=new Intl.NumberFormat(tr('id-ID','en-US'),{minimumFractionDigits:1,maximumFractionDigits:1});
  const value=n=>number.format(n/1e9);
  const ranges=[[1800,2100],[1800,2026],[2000,2100]];
  root.insertAdjacentHTML('beforebegin',`<div class="pop-odometer" aria-label="${tr('Populasi dunia saat ini','World population right now')}">
    <div class="odo-label">${tr('Populasi dunia sekarang','World population now')}</div>
    <div class="odo-digits" id="odoDigits" aria-hidden="true"></div>
    </div>`);
  root.innerHTML=`<div class="plot-top">
    <div><span id="periodLabel"></span><div class="population-value"><strong id="popValue"></strong> ${tr('miliar jiwa','billion people')}</div>
    <small id="change"></small></div>
    <div class="range-options">${ranges.map(([a,b],i)=>`<button data-range="${i}">${i===0?tr('Semua','All'):a+'–'+b}</button>`).join('')}</div>
    </div>
    <div id="graph" role="slider" tabindex="0" aria-label="${tr('Populasi per tahun','Population by year')}"></div>
    <div class="legend-pop"><span>${tr('Historis','Historical')}</span><span>${tr('Proyeksi PBB','UN forecast')}</span>
    <small>${tr('Geser atau gunakan tombol ← →','Drag or use ← →')}</small></div>`;
  (function odometer(){
    const el=$('#odoDigits'); if(!el) return;
    const A=8266245291, B=8335111500, T0=Date.UTC(2026,0,1), T1=Date.UTC(2027,0,1);
    const fmt=n=>Math.floor(n).toLocaleString('en-US');
    let cols=[];
    function build(str){
      el.innerHTML=''; cols=[];
      for(const ch of str){
        if(ch===','){const s=document.createElement('span');s.className='odo-sep';s.textContent=',';el.appendChild(s);cols.push(null);continue;}
        const d=document.createElement('span');d.className='odo-digit';
        d.innerHTML='<span class="col">'+'0123456789'.split('').map(n=>`<span>${n}</span>`).join('')+'</span>';
        el.appendChild(d); cols.push(d.firstChild);
      }
    }
    let last='';
    function tick(){
      const now=Date.now();
      const t=Math.min(1,Math.max(0,(now-T0)/(T1-T0)));
      const str=fmt(A+(B-A)*t);
      if(str!==last){
        if(str.length!==last.length) build(str);
        [...str].forEach((ch,i)=>{ if(cols[i]) cols[i].style.transform=`translateY(-${ch}em)`; });
        el.parentElement.setAttribute('aria-label', str+' '+tr('jiwa','people'));
        last=str;
      }
      if(!document.hidden) setTimeout(()=>requestAnimationFrame(tick),120);
      else setTimeout(tick,1000);
    }
    tick();
  })();
  const graph=$('#graph');
  let range=Number.isInteger(resume.range) && ranges[resume.range]?resume.range:0;
  let selected=Number.isFinite(resume.populationYear)?resume.populationYear:cutoff;
  let series, x, y, w, h;
  function choose(year,force=false){
    const point=series.reduce((best,p)=>Math.abs(p[0]-year)<Math.abs(best[0]-year)?p:best);
    if(!force && selected===point[0]) return;
    const [date,count]=point;
    selected=date;
    exploreState.populationYear=date;
    exploreState.range=range;
    const type=date>cutoff?tr('Proyeksi PBB','UN projection'):'';
    $('#periodLabel').textContent=type?date+' · '+type:String(date);
    $('#popValue').textContent=value(count);
    const [start,base]=series[0];
    $('#change').textContent='+'+number.format((count/base-1)*100)+'% '+tr('sejak ','since ')+start;
    graph.setAttribute('aria-valuenow',date);
    graph.setAttribute('aria-valuetext',date+' · '+value(count)+tr(' miliar',' billion')+(type?' · '+type:''));
    $('#hair').setAttribute('transform',`translate(${x(date)},0)`);
    $('#dot').setAttribute('transform',`translate(0,${y(count)})`);
    $('#popTag').setAttribute('transform',`translate(${clamp(x(date),72,w-54)-x(date)},${y(count)<110?20:y(count)-34})`);
    $('#popTag text').textContent=date+' · '+value(count);
  }
  function draw(){
    const [a,b]=ranges[range];
    series=points.filter(([date])=>date>=a && date<=b);
    w=graph.clientWidth;
    h=w<550?240:295;
    if(w<120)return;
    x=date=>32+(date-a)/(b-a)*(w-54);
    y=n=>h-(h-54)*n/11e9;
    const actual=series.filter(([date])=>date<=cutoff);
    const future=series.filter(([date])=>date>=cutoff);
    const line=list=>list.map(([date,n])=>x(date)+','+y(n)).join(' ');
    const ticks=series.filter(([date],i)=>!i||date===b||
      (x(b)-x(date)>54 && (date-a)%(w>650 || b-a<=100?50:100)===0));
    graph.setAttribute('aria-valuemin',a);
    graph.setAttribute('aria-valuemax',b);
    $$('.range-options button').forEach((button,i)=>button.setAttribute('aria-pressed',i===range));
    $('.legend-pop span:nth-child(2)').hidden=b===cutoff;
    graph.innerHTML=`<svg width="100%" height="${h+35}" aria-hidden="true">
      <defs><linearGradient id="popFill" x2="0" y2="1">
        <stop stop-color="#e6b450" stop-opacity=".28"/><stop offset="1" stop-color="#e6b450" stop-opacity=".01"/>
      </linearGradient></defs>
      ${[0,2,4,6,8,10].map(n=>`<text x="4" y="${y(n*1e9)+4}">${n}</text><path d="M32 ${y(n*1e9)}H${w-22}" stroke="var(--line)"/>`).join('')}
      ${ticks.map(([date])=>`<text x="${x(date)}" y="${h+25}" text-anchor="middle">${date}</text>`).join('')}
      <polygon fill="url(#popFill)" points="32,${h} ${line(actual)} ${x(cutoff)},${h}"/>
      <polyline points="${line(actual)}" stroke="var(--gold)" fill="none" stroke-linejoin="round" stroke-width="3"/>
      ${future.length>1?`<rect x="${x(cutoff)}" y="46" width="${x(b)-x(cutoff)}" height="${h-46}" fill="#9dd6cd09"/>
      <polyline points="${line(future)}" fill="none" stroke="#9dd6cd" stroke-width="2.5" stroke-dasharray="6 5"/>`:''}
      ${series.map(([date,n])=>`<circle cx="${x(date)}" cy="${y(n)}" r="4" stroke="${date>cutoff?'#9dd6cd':'var(--gold-2)'}" stroke-width="2" fill="#151415"/>`).join('')}
      <g id="hair"><path d="M0 42V${h}" stroke="#e8c58488" stroke-dasharray="3 4"/>
        <g id="dot"><circle r="14" fill="#e6b45030"/><circle r="6" fill="#ffe4a3" stroke="#171515" stroke-width="2"/></g>
        <g id="popTag"><rect x="-52" y="-14" width="104" height="28" rx="7" fill="#f5d78e"/>
        <text y="4" fill="#1b160d" text-anchor="middle"></text></g>
      </g>
    </svg>`;
    choose(selected,true);
  }
  $('.range-options').onclick=e=>{
    if(e.target.dataset.range===undefined)return;
    range=Number(e.target.dataset.range);
    draw();
  };
  function pointAt(e){
    const [a,b]=ranges[range];
    choose(a+(b-a)*(e.clientX-graph.getBoundingClientRect().left-32)/(w-54));
  }
  graph.onpointerdown=e=>{graph.setPointerCapture(e.pointerId);pointAt(e);};
  graph.onpointermove=pointAt;
  graph.onkeydown=e=>{
    const i=series.findIndex(([date])=>date===selected);
    const keys={ArrowLeft:i-1,ArrowRight:i+1,ArrowDown:i-1,ArrowUp:i+1,Home:0,End:series.length-1};
    if(!Object.hasOwn(keys,e.key))return;
    e.preventDefault();
    choose(series[clamp(keys[e.key],0,series.length-1)][0]);
  };
  new ResizeObserver(()=>{if(graph.clientWidth!==w)draw();}).observe(graph);
  draw();
})();

// Section URLs share this document so navigation preserves the quiz and slider state.
function goToSection(id, push=true){
  const target=document.getElementById(id);
  if(!target)return;
  const path=id==='hero'?'/':'/'+id+'/';
  if(push && location.pathname!==path)history.pushState(null,'',path);
  target.scrollIntoView({block:'start',behavior:push && !reduced?'smooth':'instant'});
}

(function sectionRoutes(){
  const ids=new Set($$('main > section, #hero').map(node=>node.id));
  const routeId=()=>location.pathname.split('/')[1] || 'hero';
  history.scrollRestoration='manual';
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if(!link || event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || link.target || link.origin!==location.origin)return;
    const id=link.pathname.split('/')[1] || 'hero';
    if(!ids.has(id) || link.pathname!==(id==='hero'?'/':'/'+id+'/'))return;
    event.preventDefault();
    goToSection(id);
  });
  function restore(){
    const legacy=location.hash.slice(1);
    if(ids.has(legacy)){
      history.replaceState(null,'',(legacy==='hero'?'/':'/'+legacy+'/')+location.search);
    }
    goToSection(routeId(),false);
  }
  addEventListener('popstate',restore);
  if(location.hash || routeId()!=='hero'){
    restore();
    const initial=location.href;
    const at=scrollY;
    document.fonts.ready.then(()=>{
      if(location.href===initial && Math.abs(scrollY-at)<3)restore();
    });
  }
})();
