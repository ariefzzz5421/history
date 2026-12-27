const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const LOGO_SVG = `
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="History">
  <defs>
    <linearGradient id="lgGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f5d78e"/><stop offset="1" stop-color="#c9992e"/>
    </linearGradient>
  </defs>
  <circle cx="32" cy="32" r="28" fill="none" stroke="url(#lgGold)" stroke-width="2.4"
          stroke-dasharray="3 7" stroke-linecap="round" opacity=".6"/>
  <circle cx="32" cy="32" r="21" fill="none" stroke="url(#lgGold)" stroke-width="2.4"/>
  <g class="lg-sand">
    <path d="M23 19h18l-9 13z" fill="url(#lgGold)"/>
    <path d="M23 45h18l-9-13z" fill="url(#lgGold)" opacity=".5"/>
    <path d="M22 19h20M22 45h20" stroke="url(#lgGold)" stroke-width="3.4" stroke-linecap="round"/>
  </g>
  <circle class="lg-now" cx="60" cy="32" r="3.6" fill="#4cc9f0"/>
</svg>`;

const logoMount = $('#logoMount');
if (logoMount) logoMount.innerHTML = LOGO_SVG;

/* ------------------------------------------------------------------
   Starfield — slow drifting particles behind everything
   ------------------------------------------------------------------ */
(function starfield() {
  const cv = $('#stars');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let w, h, last=0, stars = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() {
    last=0;
    w = cv.width = innerWidth * devicePixelRatio;
    h = cv.height = innerHeight * devicePixelRatio;
    cv.style.width = innerWidth + 'px';
    cv.style.height = innerHeight + 'px';
    const n = Math.round((innerWidth * innerHeight) / 9000);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: (Math.random() * 1.3 + .2) * devicePixelRatio,
      a: Math.random() * .6 + .15,
      s: (Math.random() * .16 + .02) * devicePixelRatio,
      tw: Math.random() * Math.PI * 2
    }));
  }
  size();
  addEventListener('resize', size);

  function draw(now=0) {
    requestAnimationFrame(draw);
    if(now-last<40 || document.querySelector('.atlas-window.in-view') && last)return;
    last=now;
    ctx.clearRect(0, 0, w, h);
    for (const st of stars) {
      st.tw += .014;
      const alpha = st.a * (.55 + .45 * Math.sin(st.tw));
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, 6.284);
      ctx.fillStyle = `rgba(220,232,255,${alpha})`;
      ctx.fill();
      st.y -= st.s;
      if (st.y < -4) { st.y = h + 4; st.x = Math.random() * w; }
    }
  }
  if (reduce) {
    for (const st of stars) { ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 6.284); ctx.fillStyle = `rgba(220,232,255,${st.a})`; ctx.fill(); }
  } else draw();
})();

/* ------------------------------------------------------------------
   Scroll progress + nav
   ------------------------------------------------------------------ */
addEventListener('scroll', () => {
  const max = document.body.scrollHeight - innerHeight;
  $('#progress').style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  $('#nav').classList.toggle('scrolled', scrollY > 30);
}, { passive: true });


function eventIcon(ev) {
  const paths = {
    monument:'M2 9 12 3l10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
    book:'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
    shield:'M12 2 3 6v6q1 7 9 10 8-3 9-10V6ZM12 3v18',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1'
  };
  const key = /Battle|War|Conquest|Siege|Fall|wars|bomb|Hannibal/.test(ev.source)?'shield':
    /Code|writing|press|paper|Magna|Declaration|Principia|Origin|Edict/.test(ev.source)?'book':
    /voyage|Voyage|population|Web|global|pandemic|Canal/.test(ev.source)?'globe':
    ev.y>1500?'sun':'monument';
  return `<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`;
}
document.addEventListener('keydown',e=>{
  if (e.target.matches('[role=button]') && ['Enter',' '].includes(e.key)) {
    e.preventDefault(); e.target.click();
  }
});
const icons = {
  menu:'M3 6h18M3 12h18M3 18h18',
  overview:'M3 5h7v6H3zM14 5h7v14h-7zM3 15h7v4H3z',
  machine:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2',
  powers:'M4 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',
  timeline:'M5 3v18M10 5h11M10 12h7M10 19h11M3 5h4m-4 7h4m-4 7h4',
  industry:'M3 21V10l6-4v5l6-4v5l3-1V3h3v18zM7 16h1m4 0h1m4 0h1',
  population:'M3 3v18h18M6 15l5-6 4 3 6-8m-5 0h5v5',
  figures:'M16 21v-2a6 5 0 0 0-12 0v2M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 4q5 3 0 7m1 4q4 1 3 6',
  quiz:'M8 3h8v6a4 5 0 0 1-8 0zM8 5H3q0 7 6 7m7-7h5q0 7-6 7m-3 2v6m-5 1h10',
  negara:'M3 22V3q4-2 9 0t9 0v11q-4 2-9 0t-9 0',
  agama:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  stone:'M3 20h18M7 20 8 8H5V4h14v4h-3l1 12M8 8h8M12 12v4',
  bronze:'M2 20 12 3l10 17zM12 3l2 17M6 13h7m-9 4h10',
  iron:'M5 19 18 6m-1 0 4-3-1 5-11 9M4 13l7 7m-6-3-3 3 2 2 3-3',
  classical:'M2 9 12 3l10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
  medieval:'M3 21V5h3v3h3V4h6v4h3V5h3v16H3Zm6 0v-5a3 3 0 1 1 6 0v5M12 4V1h4',
  early:'M2 17h20l-4 4H6zM12 17V2L4 13h8m3-8 5 8h-5',
  industrial:'M3 16v-5h3V5H4V3h6v2H8v6h5V6h7v10H3Zm6 2a2 2 0 1 1-4 0 2 2 0 1 1 4 0m10 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 9h1',
  modern:'M12 2v20M2 12h20M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2q-10 10 0 20 10-10 0-20',
  digital:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'
};
function icon(key){
  return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.55"><path d="${icons[key]}"/></svg>`;
}

(function navigation(){
  const menu=$('#menu'), home=!!$('#hero');
  const panel=document.createElement('dialog');
  panel.id='sections';
  panel.setAttribute('aria-label','Menu');
  panel.innerHTML=`<div class="drawer-body">
    <div class="menu-top"><b>History</b><button aria-label="${tr('Tutup','Close')}" autofocus>×</button></div>
    <div class="navlinks">
    <a href="/overview/" data-id="Peta historis">Historical map</a>
    <a href="/machine/" data-id="Mesin Waktu">Time Machine</a>
    <a href="/powers/" data-id="Kekuatan Dominan">Dominant Powers</a>
    <a href="/timeline/" data-id="Linimasa">Timeline</a>
    <a href="/industry/" data-id="Revolusi Industri">Industrial revolutions</a>
    <a href="/population/" data-id="Populasi Dunia">World population</a>
    <a href="/figures/" data-id="Tokoh">Figures</a>
    <a href="/quiz/" data-id="Kuis">Quiz</a>
    <a class="route" href="/agama/" data-id="Agama &amp; Bangsa">Faith &amp; Peoples</a>
    <a class="route" href="/negara/" data-id="Negara Dunia">World Countries</a>
    </div>
    <div class="lang-block">
      <h3>${tr('Pilih bahasa','Choose language')}</h3>
      <div class="languages"></div>
    </div>
  </div>`;
  document.body.append(panel);
  menu.innerHTML=icon('menu');
  const links=$$('a',panel);
  for(const a of links){
    const id=a.pathname.split("/")[1];
    const label=ID?a.dataset.id:a.textContent;
    a.removeAttribute('data-id');
    a.innerHTML=icon(id||'agama')+'<span>'+label+'</span>';
    if(!home && a.pathname===location.pathname) a.setAttribute('aria-current','page');
  }
  menu.onclick=()=>{
    if(home){
      const section=$$('main>section').find(s=>s.getBoundingClientRect().bottom>100 && s.getBoundingClientRect().top<=100);
      for(const link of links){
        if(section && link.pathname==='/'+section.id+'/') link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    }
    menu.setAttribute('aria-expanded','true');
    panel.showModal();
    panel.scrollTop=0;
  };
  panel.onclick=e=>{
    if(e.target===panel || e.target.closest('.menu-top button,a')) panel.close();
  };
  panel.onclose=()=>menu.setAttribute('aria-expanded','false');
})();
$$('[data-id]').forEach(el=>{ if (ID) el.textContent=el.dataset.id; });
const LANGS=[
  {code:'id',flag:'id',name:'Bahasa<br>Indonesia'},
  {code:'en',flag:'gb',name:'English'}
];
$('.languages').innerHTML=LANGS.map(({code,flag,name})=>
  `<button type="button" lang="${code}" aria-pressed="${code===document.documentElement.lang}"><img src="/assets/flags/${flag}.svg" alt="" width="34" height="26"><span>${name}</span></button>`
).join('');

/* ------------------------------------------------------------------
   Light / dark theme — pill in the nav, Circle Reveal on switch.
   The pre-paint script in each page head sets data-theme before CSS
   paints, so a saved light theme never flashes dark first.
   ------------------------------------------------------------------ */
(function theme(){
  const btn=document.createElement('button');
  btn.id='themeToggle'; btn.type='button';
  const moon='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z"/></svg>';
  const sun='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>';
  const isLight=()=>document.documentElement.dataset.theme==='light';
  function render(){
    const light=isLight();
    btn.innerHTML=(light?sun:moon)+'<span>'+(light?tr('TERANG','LIGHT'):tr('GELAP','DARK'))+'</span>';
    btn.setAttribute('aria-pressed',light);
    btn.setAttribute('aria-label',light?tr('Ganti ke tema gelap','Switch to dark theme'):tr('Ganti ke tema terang','Switch to light theme'));
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta) meta.content=light?'#F4EEE1':'#0B0B0D';
  }
  function apply(next){
    document.documentElement.dataset.theme=next;
    try{ localStorage.setItem('history.theme',next); }catch{}
    render();
  }
  btn.onclick=()=>{
    const next=isLight()?'dark':'light';
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!document.startViewTransition || reduce){ apply(next); return; }
    const r=btn.getBoundingClientRect();
    const x=r.left+r.width/2, y=r.top+r.height/2;
    const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    const transition=document.startViewTransition(()=>apply(next));
    transition.ready.then(()=>{
      document.documentElement.animate(
        {clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${radius}px at ${x}px ${y}px)`]},
        {duration:650,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'}
      );
    }).catch(()=>{});
  };
  render();
  $('#nav').insertBefore(btn,$('#menu'));
})();
// Transfer current controls once on a language switch in this tab.
let saveProgress=()=>({});
const resume=(()=>{
  try {
    const value=JSON.parse(sessionStorage.getItem('history.switch'));
    sessionStorage.removeItem('history.switch');
    return value?.path===location.pathname ? value : {};
  } catch { return {}; }
})();
$('.languages').onclick=e=>{
  const code=e.target.closest('button')?.lang;
  if (!code || code===document.documentElement.lang) return;
  try {
    localStorage.setItem('history.lang',code);
    sessionStorage.setItem('history.switch',JSON.stringify({path:location.pathname,...saveProgress()}));
    location.reload();
  }
  catch { $('.languages').textContent=tr('Penyimpanan diblokir','Storage blocked'); }
};
const sound=$('#sound');
let audio;
sound.title=tr('Audio latar','Ambient audio');
sound.setAttribute('aria-label',sound.title);
sound.onclick=async()=>{
  try {
    if (!audio) {
      audio=new AudioContext();
      for (const frequency of [110,164.81,220.3,329.63]) {
        const tone=audio.createOscillator(), gain=audio.createGain();
        const wave=audio.createOscillator(), amount=audio.createGain();
        tone.frequency.value=frequency;
        wave.frequency.value=frequency/2600;
        gain.gain.value=.015;
        amount.gain.value=.013;
        wave.connect(amount).connect(gain.gain);
        tone.connect(gain).connect(audio.destination);
        wave.start(); tone.start();
      }
      await audio.resume();
    } else if(audio.state==='running') await audio.suspend();
    else await audio.resume();
    sound.setAttribute('aria-pressed',audio.state==='running');
  } catch { sound.textContent=tr('Audio gagal','Audio error'); }
};
