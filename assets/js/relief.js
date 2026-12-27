'use strict';
// Arcs indicate thematic connections, not measured trade routes or troop movements.
const eraMapLayers=(()=>{
  const gold='#ffd579',rust='#ef996a',red='#f76b59';
  const site=(id,lon,lat,label,animationType='pulse',glowRadius=44,spriteSrc)=>
    ({id,lon,lat,label,animationType,glowRadius,spriteSrc});
  const arc=(id,from,to,arcHeight,color,label)=>({id,from,to,arcHeight,color,label});
  const layer=(start,end,tint,hotspots,routes,cameraFocus)=>({start,end,tint,hotspots,routes,cameraFocus});
  return {
    coldWar:layer(1960,1991,'#c75137',[
      site('us',-77,39,tr('Amerika Serikat','United States'),'radar',58),
      site('ussr',37.6,55.8,tr('Moskwa · Uni Soviet','Moscow · USSR'),'radar',58),
      site('cern',6.05,46.23,'CERN','pulse',48),
      site('atlantic',-39,29,tr('Atlantik','Atlantic'),'bob',34,'/assets/sprites/ship.png'),
      site('space',80,58,tr('Era antariksa','Space age'),'orbit',36,'/assets/sprites/satellite.png')
    ],[arc('rivalry',[-77,39],[37.6,55.8],112,red,'Washington – Moscow'),
       arc('research',[-71,42],[6.05,46.23],55,gold,'Cambridge – CERN'),
       arc('orbit',[37.6,55.8],[110,43],66,gold,'Space age')],{lon:-13,lat:47,zoom:1.12}),
    stone:layer(-10000,-3301,'#b78338',[site('levant',35,32,'Levant','pulse',53)],
      [arc('crescent',[32.8,37.7],[45.6,31.3],24,'#dfb16b')]),
    bronze:layer(-3300,-1201,'#d88745',[site('uruk',45.6,31.3,'Uruk')],
      [arc('rivers',[31,30],[45.6,31.3],30,rust)]),
    iron:layer(-1200,-551,'#a87345',[site('tyre',35.2,33.3,tr('Tirus','Tyre'))],
      [arc('phoenicia',[35.2,33.3],[10.3,36.8],-25,rust)]),
    classical:layer(-550,475,'#d47242',[site('rome',12.5,42,tr('Roma','Rome')),site('india',73,19,'India')],
      [arc('sea',[12.5,42],[29.9,31],-18,rust),arc('indian',[39,21],[73,19],-40,rust)]),
    medieval:layer(476,1452,'#ca653e',[site('baghdad',44,33,'Baghdad'),site('strait',101,3,tr('Selat Malaka','Malacca Strait'))],
      [arc('silk',[44,33],[109,34],70,gold),arc('spice',[45,13],[101,3],-50,rust)]),
    early:layer(1453,1788,'#cc793c',[site('iberia',-9,38.7,'Lisboa'),site('goa',74,15,'Goa')],
      [arc('atlantic',[-9,38.7],[-38,-13],-35,rust),arc('ocean',[18,-34],[74,15],-58,gold)]),
    industrial:layer(1789,1913,'#c38e4f',[site('port',-40,42,tr('Atlantik','Atlantic'),'bob',40,'/assets/sprites/ship.png')],
      [arc('steam',[-74,40],[-3,53],26,gold),arc('suez',[32,30],[73,19],-50,rust)]),
    modern:layer(1914,1959,'#ac553c',[site('london',0,51.5,'London'),site('tokyo',139,36,'Tokyo')],
      [arc('atlantic',[-77,39],[0,51.5],65,gold),arc('asia',[37,55],[139,36],85,red)]),
    digital:layer(1992,2026,'#d39242',[site('web',6,46,'CERN','radar'),site('bay',-122,37,'California'),site('east',103.8,1.3,tr('Singapura','Singapore'))],
      [arc('net',[-122,37],[6,46],95,gold),arc('data',[6,46],[103.8,1.3],65,red),arc('east',[103.8,1.3],[139,36],-38,gold)])
  };
})();

function MapLandmarkSprite(site,project,category){
  const node=document.createElement('div');
  const [x,y]=project([site.lon,site.lat]);
  node.className='landmark '+site.animationType;
  node.style.cssText='left:'+x/10.8+'%;top:'+y/4.32+'%;--radius:'+site.glowRadius+'px';
  node.dataset.site=site.id;
  node.title=site.label;
  const fallback=()=>{node.innerHTML=icon(category);};
  if(site.spriteSrc){
    const img=new Image();
    img.alt=site.label;
    img.decoding='async';
    img.onerror=fallback;
    node.append(img);
    img.src=site.spriteSrc;
  }else fallback();
  return node;
}

function reliefMap(sheet,project){
  const base=document.createElement('div');
  base.className='relief';
  base.innerHTML=`<svg viewBox="0 0 1080 432" aria-hidden="true">
    <defs>
      <pattern id="gridWorld" width="90" height="45" y="27" patternUnits="userSpaceOnUse">
        <path d="M90 0H0V45" fill="none" stroke="#f5cf90" stroke-width="1.2"/>
      </pattern>
      <filter id="grainWorld" x="0" y="0" width="100%" height="100%" filterRes="720 288">
        <feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
    </defs>
    <rect width="1080" height="432" fill="url(#gridWorld)" opacity=".11"/>
    <g class="currents"><path d="M30 165Q115 130 202 173T305 182M376 170Q415 190 468 149T519 132M660 310Q740 351 817 293M131 361Q190 324 267 350"/></g>
  </svg><div class="topography"><svg width="100%" height="100%"><rect width="100%" height="100%" filter="url(#grainWorld)"/></svg></div>`;
  const texture=new Image();
  texture.alt='';
  texture.decoding='async';
  const terrain=$('.topography',base);
  texture.onload=()=>terrain.replaceChildren(texture);
  texture.onerror=()=>base.classList.add('patina');
  texture.src='/assets/map-relief.webp';
  $('.territories',sheet).after(terrain,base);
  let active,scene;
  function activate(year){
    const [key,layer]=Object.entries(eraMapLayers).find(([,l])=>year>=l.start && year<=l.end);
    if(key===active)return layer;
    active=key;
    const old=scene;
    scene=document.createElement('div');
    scene.className='era-scene';
    scene.dataset.era=key;
    scene.style.setProperty('--aura',layer.tint);
    scene.style.setProperty('--tempo',key==='stone'?'7s':'3.8s');
    const glow='glow-'+key;
    scene.innerHTML=`<svg class="arcs" viewBox="0 0 1080 432" aria-hidden="true">
      <defs><filter id="${glow}" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="2.4"/></filter></defs>
      ${layer.routes.map(route=>{
        const [x,y]=project(route.from),[u,v]=project(route.to);
        const d='M'+x+' '+y+' Q'+(x+u)/2+' '+((y+v)/2-route.arcHeight)+' '+u+' '+v;
        return `<g stroke="${route.color}"><title>${route.label||route.id}</title>
          <path d="${d}" stroke-width="3" opacity=".6" filter="url(#${glow})"/>
          <path class="ink" d="${d}" pathLength="1"/>
          </g>`;
      }).join('')}</svg>`;
    // Keep moving lights independent of the filtered SVG. Percentage transforms
    // follow the sheet as it scales, without measuring a path on each frame.
    for(const route of layer.routes){
      const [x,y]=project(route.from),[u,v]=project(route.to);
      const light=document.createElement('div');
      light.className='arc-light';
      scene.append(light);
      const frames=Array.from({length:41},(_,i)=>{
        const t=i/40;
        return {transform:'translate('+((x+(u-x)*t)/10.8)+'%,'+
          ((y+(v-y)*t-2*route.arcHeight*t*(1-t))/4.32)+'%)'};
      });
      const animation=light.animate(frames,{duration:5200,iterations:Infinity});
      if(!sheet.closest('.in-view')||motion.matches)animation.pause();
    }
    for(const site of layer.hotspots)scene.append(MapLandmarkSprite(site,project,key==='coldWar'?'modern':key));
    if(old){
      $('.retiring',sheet)?.remove();
      old.classList.add('retiring');
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)old.remove();
      else old.animate([{opacity:1},{opacity:0}],430).finished.then(()=>old.remove());
    }
    base.after(scene);
    return layer;
  }
  function layout(){
    if(!scene)return;
    const obstacles=$$('.beacon,.beacon span,.atlas-pin:not([hidden]),.north,.magnify,.snapshot',sheet.closest('.atlas-window')).map(n=>n.getBoundingClientRect());
    const marks=$$('.landmark',scene).map(n=>[n,n.getBoundingClientRect()]);
    for(const [n,r] of marks){
      n.classList.toggle('halo-only',obstacles.some(b=>r.left<b.right+6&&r.right>b.left-6&&r.top<b.bottom+6&&r.bottom>b.top-6));
      if(!n.classList.contains('halo-only'))obstacles.push(r);
    }
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  function sync(){
    for(const el of $$('.arc-light',sheet)){
      for(const a of el.getAnimations()){
        if(motion.matches||!sheet.closest('.in-view'))a.pause();
        else a.play();
      }
    }
  }
  motion.addEventListener('change',sync);
  return {activate,layout,sync};
}
