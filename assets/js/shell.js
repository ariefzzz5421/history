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
  let w, h, stars = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() {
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

  function draw() {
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
    requestAnimationFrame(draw);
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
$$('[data-id]').forEach(el=>{ if (ID) el.textContent=el.dataset.id; });
$('.languages').innerHTML=['id','en'].map(code=>`<button lang="${code}" aria-pressed="${code===document.documentElement.lang}">${code.toUpperCase()}</button>`).join(' | ');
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
  const code=e.target.lang;
  if (!code || code===document.documentElement.lang) return;
  try {
    localStorage.setItem('history.lang',code);
    sessionStorage.setItem('history.switch',JSON.stringify({path:location.pathname,...saveProgress()}));
    location.reload();
  }
  catch { $('.languages').textContent=tr('Penyimpanan diblokir','Storage blocked'); }
};
const menu=$('#menu');
if(menu) {
  menu.onclick=()=>menu.setAttribute('aria-expanded',$('.navlinks').classList.toggle('open'));
  $('.navlinks').onclick=()=>{ menu.setAttribute('aria-expanded','false'); $('.navlinks').classList.remove('open'); };
}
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
