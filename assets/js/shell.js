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
  <circle class="lg-ring-outer" cx="32" cy="32" r="28" fill="none" stroke="url(#lgGold)" stroke-width="2.4"
          stroke-dasharray="3 7" stroke-linecap="round" opacity=".6"/>
  <circle class="lg-ring-inner" cx="32" cy="32" r="21" fill="none" stroke="url(#lgGold)" stroke-width="2.4"/>
  <g class="lg-sand">
    <path class="lg-sand-top" d="M23 19h18l-9 13z" fill="url(#lgGold)"/>
    <path class="lg-sand-bottom" d="M23 45h18l-9-13z" fill="url(#lgGold)" opacity=".5"/>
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


const LANGS=[
  {code:'id',flag:'id',name:'Bahasa Indonesia'},
  {code:'en',flag:'gb',name:'English'},
  {code:'zh',flag:'cn',name:'中文'},
  {code:'ja',flag:'jp',name:'日本語'},
  {code:'ko',flag:'kr',name:'한국어'},
  {code:'es',flag:'es',name:'Español'},
  {code:'fr',flag:'fr',name:'Français'},
  {code:'de',flag:'de',name:'Deutsch'},
  {code:'pt',flag:'br',name:'Português'},
  {code:'ar',flag:'sa',name:'العربية'}
];
const UI={
  id:{choose:'Pilih bahasa',theme:'Tema',dark:'Gelap',light:'Terang',cancel:'Batal',change:'Ganti',confirm:n=>`Ganti bahasa ke ${n}?`,nav:['Peta historis','Mesin Waktu','Kekuatan Dominan','Linimasa','Revolusi Industri','Populasi Dunia','Tokoh','Kuis','Agama & Bangsa','Negara Dunia']},
  en:{choose:'Choose language',theme:'Theme',dark:'Dark',light:'Light',cancel:'Cancel',change:'Change',confirm:n=>`Change language to ${n}?`,nav:['Historical map','Time Machine','Dominant Powers','Timeline','Industrial revolutions','World population','Figures','Quiz','Faith & Peoples','World Countries']},
  zh:{choose:'选择语言',theme:'主题',dark:'深色',light:'浅色',cancel:'取消',change:'切换',confirm:n=>`切换语言为 ${n}？`,nav:['历史地图','时光机','主导力量','时间线','工业革命','世界人口','历史人物','测验','信仰与民族','世界国家']},
  ja:{choose:'言語を選択',theme:'テーマ',dark:'ダーク',light:'ライト',cancel:'キャンセル',change:'変更',confirm:n=>`${n}に言語を変更しますか？`,nav:['歴史地図','タイムマシン','支配勢力','年表','産業革命','世界人口','人物','クイズ','信仰と民族','世界の国々']},
  ko:{choose:'언어 선택',theme:'테마',dark:'다크',light:'라이트',cancel:'취소',change:'변경',confirm:n=>`언어를 ${n}(으)로 변경할까요?`,nav:['역사 지도','타임머신','지배 세력','연표','산업혁명','세계 인구','인물','퀴즈','신앙과 민족','세계 국가']},
  es:{choose:'Elegir idioma',theme:'Tema',dark:'Oscuro',light:'Claro',cancel:'Cancelar',change:'Cambiar',confirm:n=>`¿Cambiar el idioma a ${n}?`,nav:['Mapa histórico','Máquina del tiempo','Potencias dominantes','Cronología','Revoluciones industriales','Población mundial','Figuras','Cuestionario','Fe y pueblos','Países del mundo']},
  fr:{choose:'Choisir la langue',theme:'Thème',dark:'Sombre',light:'Clair',cancel:'Annuler',change:'Changer',confirm:n=>`Changer la langue en ${n} ?`,nav:['Carte historique','Machine à remonter le temps','Puissances dominantes','Chronologie','Révolutions industrielles','Population mondiale','Figures','Quiz','Foi et peuples','Pays du monde']},
  de:{choose:'Sprache wählen',theme:'Design',dark:'Dunkel',light:'Hell',cancel:'Abbrechen',change:'Wechseln',confirm:n=>`Sprache zu ${n} wechseln?`,nav:['Historische Karte','Zeitmaschine','Dominante Mächte','Zeitleiste','Industrielle Revolutionen','Weltbevölkerung','Persönlichkeiten','Quiz','Glaube & Völker','Länder der Welt']},
  pt:{choose:'Escolher idioma',theme:'Tema',dark:'Escuro',light:'Claro',cancel:'Cancelar',change:'Mudar',confirm:n=>`Mudar o idioma para ${n}?`,nav:['Mapa histórico','Máquina do tempo','Potências dominantes','Linha do tempo','Revoluções industriais','População mundial','Figuras','Quiz','Fé e povos','Países do mundo']},
  ar:{choose:'اختر اللغة',theme:'المظهر',dark:'داكن',light:'فاتح',cancel:'إلغاء',change:'تغيير',confirm:n=>`تغيير اللغة إلى ${n}؟`,nav:['الخريطة التاريخية','آلة الزمن','القوى المهيمنة','الخط الزمني','الثورات الصناعية','سكان العالم','الشخصيات','الاختبار','الإيمان والشعوب','دول العالم']}
};
const ui=UI[document.documentElement.lang]||UI.id;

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
    <div class="drawer-controls">
      <span class="drawer-music"></span>
      <button type="button" class="theme-toggle" aria-label="${ui.theme}"></button>
      <button type="button" class="lang-current" aria-haspopup="dialog" aria-label="${ui.choose}"></button>
    </div>
  </div>`;
  document.body.append(panel);
  /* Music lives in the sidebar, above the light/dark theme button. */
  const musicAside=document.querySelector('.experience-controls');
  if(musicAside){
    const btn=musicAside.querySelector('[data-music-toggle]');
    if(btn && !btn.querySelector('.drawer-music-label')){
      const label=document.createElement('span');
      label.className='drawer-music-label';
      label.textContent=tr('Musik','Music');
      btn.append(label);
    }
    $('.drawer-music',panel).append(musicAside);
    /* Portal the popup out of the modal drawer: inside the dialog it was
       clipped by the drawer and clicking anything else closed the drawer
       while the panel stayed open-but-invisible (stuck). As a body child it
       floats over the page; opening Musik closes the drawer, and clicking
       anywhere outside the popup closes it cleanly. */
    const musicPanel=musicAside.querySelector('.music-panel');
    const musicBackdrop=musicAside.querySelector('.music-panel-backdrop');
    if(musicBackdrop) document.body.append(musicBackdrop);
    if(musicPanel) document.body.append(musicPanel);
    if(btn) btn.addEventListener('click',()=>{ if(panel.open) panel.close(); });
    document.addEventListener('click',e=>{
      if(!musicPanel || musicPanel.hidden) return;
      if(e.target.closest('.music-panel,[data-music-toggle]')) return;
      musicPanel.querySelector('[data-music-close]')?.click();
    });
  }
  menu.innerHTML=icon('menu');
  const links=$$('a',panel);
  links.forEach((a,i)=>{
    const id=a.pathname.split("/")[1];
    const label=ui.nav[i]||a.textContent;
    a.removeAttribute('data-id');
    a.innerHTML=icon(id||'agama')+'<span>'+label+'</span>';
    if(!home && a.pathname===location.pathname) a.setAttribute('aria-current','page');
  });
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
/* One centered language button in the drawer; the full list lives in a popup. */
const langList=document.createElement('dialog');
langList.id='langList';
langList.setAttribute('aria-label',ui.choose);
langList.innerHTML=`<div class="lang-list-card"><div class="languages">${
  LANGS.map(({code,flag,name})=>
    `<button type="button" lang="${code}" aria-pressed="${code===document.documentElement.lang}"><img src="/assets/flags/${flag}.svg" alt="" width="24" height="18"><span>${name}</span></button>`
  ).join('')
}</div></div>`;
document.body.append(langList);
/* Anchor a popup to the language button so it grows out of the
   button itself: centered on the button, sitting just above it,
   transform-origin at the button's center. */
function anchorPopup(dialog,width){
  const r=$('.lang-current').getBoundingClientRect();
  const w=Math.min(width,innerWidth-24), cx=r.left+r.width/2;
  const left=Math.max(12,Math.min(cx-w/2,innerWidth-w-12));
  dialog.style.left=left+'px';
  dialog.style.right='auto'; dialog.style.top='auto';
  dialog.style.bottom=Math.max(12,innerHeight-r.top+8)+'px';
  dialog.style.transformOrigin=(cx-left)+'px 100%';
}
(function langCurrent(){
  const cur=LANGS.find(l=>l.code===document.documentElement.lang)||LANGS[0];
  $('.lang-current').innerHTML=`<img src="/assets/flags/${cur.flag}.svg" alt="" width="24" height="18"><span>${cur.name}</span>`;
  const btn=$('.lang-current');
  btn.setAttribute('aria-expanded','false');
  btn.onclick=()=>{ anchorPopup(langList,264); langList.showModal(); btn.setAttribute('aria-expanded','true'); };
  langList.onclick=e=>{ if(e.target===langList) langList.close(); };
  langList.onclose=()=>btn.setAttribute('aria-expanded','false');
})();

/* ------------------------------------------------------------------
   Light / dark theme — one centered toggle in the sidebar; tapping it
   switches theme with a Circle Reveal from the toggle. The pre-paint
   script in each page head sets data-theme before CSS paints, so a
   saved light theme never flashes dark first.
   ------------------------------------------------------------------ */
(function theme(){
  const moon='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z"/></svg>';
  const sun='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>';
  const btn=$('.theme-toggle');
  const isLight=()=>document.documentElement.dataset.theme==='light';
  function render(){
    btn.innerHTML=(isLight()?sun:moon)+`<span>${isLight()?ui.light:ui.dark}</span>`;
    btn.setAttribute('aria-pressed',String(isLight()));
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta) meta.content=isLight()?'#F4EEE1':'#0B0B0D';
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
const langConfirm=document.createElement('dialog');
langConfirm.id='langConfirm';
langConfirm.innerHTML=`<div class="confirm-card">
  <img alt="" width="44" height="33">
  <h3></h3>
  <div class="confirm-actions">
    <button type="button" class="confirm-cancel"></button>
    <button type="button" class="confirm-ok"></button>
  </div>
</div>`;
document.body.append(langConfirm);
let pendingLang=null;
$('.languages').onclick=e=>{
  const code=e.target.closest('button')?.lang;
  if (!code) return;
  langList.close();
  if (code===document.documentElement.lang) return;
  const target=LANGS.find(l=>l.code===code), t=UI[code]||UI.en;
  pendingLang=code;
  langConfirm.querySelector('img').src=`/assets/flags/${target.flag}.svg`;
  langConfirm.querySelector('h3').textContent=t.confirm(target.name);
  langConfirm.querySelector('.confirm-cancel').textContent=t.cancel;
  langConfirm.querySelector('.confirm-ok').textContent=t.change;
  anchorPopup(langConfirm,300);
  langConfirm.showModal();
};
langConfirm.onclick=e=>{
  if(e.target===langConfirm || e.target.closest('.confirm-cancel')){ pendingLang=null; langConfirm.close(); return; }
  if(!e.target.closest('.confirm-ok') || !pendingLang) return;
  try {
    localStorage.setItem('history.lang',pendingLang);
    sessionStorage.setItem('history.switch',JSON.stringify({path:location.pathname,...saveProgress()}));
    location.reload();
  }
  catch { langConfirm.close(); $('.languages').textContent=tr('Penyimpanan diblokir','Storage blocked'); }
};

/* Hourglass intro: once per session, finishes by itself (no Skip/click/Escape).
   Route loader is separate: shown only while navigating between pages. */
(function hourglassIntroLoader() {
  const HG = `<svg class="hg" viewBox="0 0 64 64" aria-hidden="true">
    <circle class="ring" cx="32" cy="32" r="28" fill="none" stroke="#e6b450" stroke-width="2.2"/>
    <path class="frame" d="M22 17h20M24 17c0 8 8 10 8 15s-8 7-8 15M40 17c0 8-8 10-8 15s8 7 8 15M22 47h20" fill="none" stroke="#e6b450" stroke-width="2.6" stroke-linecap="round"/>
    <path class="sand" d="M26 21h12l-6 8z" fill="#e6b450"/>
    <path class="sand" d="M26 43h12l-6-8z" fill="#c9992e" opacity=".65"/>
  </svg>`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false;
  try { seen = sessionStorage.getItem('history.intro-seen') === '1'; } catch {}
  if (!seen && !reduced) {
    const intro = document.createElement('div');
    intro.id = 'historyIntro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = HG + '<div class="word">History</div>';
    document.body.appendChild(intro);
    const finish = () => {
      try { sessionStorage.setItem('history.intro-seen', '1'); } catch {}
      document.documentElement.classList.remove('intro-pending');
      intro.classList.add('done');
      setTimeout(() => intro.remove(), 500);
    };
    setTimeout(finish, 1550);
    setTimeout(() => { if (intro.isConnected) finish(); }, 3200); // failsafe
  } else {
    document.documentElement.classList.remove('intro-pending');
    try { sessionStorage.setItem('history.intro-seen', '1'); } catch {}
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname && url.hash) return;
    if (a.target && a.target !== '_self') return;
    if (document.getElementById('historyLoader')) return;
    const loader = document.createElement('div');
    loader.id = 'historyLoader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-label', 'History');
    /* Official History logo (same LOGO_SVG as header/footer), unique gradient id.
       Loader only: blue "now" dot removed, no progress bar — whole mark spins (CSS). */
    loader.innerHTML = '<div class="loader-mark">' + LOGO_SVG.replaceAll('lgGold', 'lgGoldLoader').replace(/<circle class="lg-now"[^>]*\/>/, '') + '</div>';
    document.body.appendChild(loader);
    setTimeout(() => loader.remove(), 4000); // failsafe if navigation stalls
  });
  addEventListener('pageshow', () => document.getElementById('historyLoader')?.remove());
})();
