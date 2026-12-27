'use strict';

const LANG = (() => {
  try {
    const saved = localStorage.getItem('history.lang');
    return ['id','en','zh','ja','ko','es','fr','de','pt','ar'].includes(saved) ? saved : 'id';
  } catch { return 'id'; }
})();
const ID = LANG === 'id';
const tr = (id, en) => ID ? id : en;
document.documentElement.lang = LANG;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const exactTitles = {
  Ashurbanipal: 'Ashurbanipal', Julius_Caesar: 'Julius_Caesar',
  Gautama_Buddha: 'The_Buddha', 'Sim%C3%B3n_Bol%C3%ADvar': 'Simón_Bolívar',
  'Al-Khwarizmi': 'Al-Khwarizmi'
};
function article(key) {
  const lang = key.startsWith('id:') ? 'id' : 'en';
  const title = exactTitles[key] || key.replace(/^id:/,'');
  const host = 'https://' + lang + '.wikipedia.org';
  return {host, title, url: host + '/wiki/' + encodeURIComponent(title)};
}
const external = (url,label) => `<a class="source" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const documents = {
  Code_of_Hammurabi:['Yale · Hammurabi','https://avalon.law.yale.edu/ancient/hamcode.asp'],
  Magna_Carta:['Yale · Magna Carta','https://avalon.law.yale.edu/medieval/magna.asp'],
  United_States_Declaration_of_Independence:['US National Archives','https://www.archives.gov/founding-docs/declaration-transcript'],
  Patriarchal_age:['Sefaria · Genesis 46','https://www.sefaria.org/Genesis.46'],
  Second_Vatican_Council:['Vatican · Nostra aetate','https://press.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651028_nostra-aetate_en.html'],
  Dead_Sea_Scrolls:['Israel Museum · Isaiah','https://www.imj.org.il/en/exhibitions/voice-desert']
};
const source = key => external(article(key).url, tr('Sumber','Source')+' · Wikipedia') +
  (documents[key] ? external(documents[key][1],tr('Dokumen','Document')+' · '+documents[key][0]) : '');

// Both routes share one pool, including Commons attribution requests.
const pending = new Map(), queue = [];
let active = 0, pauseUntil = 0;
function pump() {
  if (!queue.length || active >= 4) return;
  if (pauseUntil > Date.now()) return void setTimeout(pump,pauseUntil-Date.now());
  active++;
  queue.shift()().finally(() => { active--; pump(); });
}
function cached(key, task) {
  key = 'history.v2.' + key;
  if (pending.has(key)) return pending.get(key);
  try {
    const hit = JSON.parse(localStorage.getItem(key));
    if (hit?.until > Date.now()) return Promise.resolve(hit.value);
  } catch {}
  const work = new Promise(resolve => {
    queue.push(async () => {
      let value = null;
      try {
        value = await task();
        if (value) localStorage.setItem(key,JSON.stringify({value, until:Date.now()+604800000}));
      } catch { /* transient failures are retried on the next visit */ }
      resolve(value);
    });
    pump();
  });
  pending.set(key,work);
  work.finally(() => pending.delete(key));
  return work;
}
async function json(url) {
  if (pauseUntil > Date.now()) return null;
  try {
    const r = await fetch(url,{signal:AbortSignal.timeout(8500)});
    if (r.status === 429) pauseUntil = Date.now()+1000*(Number(r.headers.get('Retry-After')) || 10);
    return r.ok ? await r.json() : null;
  } catch { return null; }
}
async function page(host,params) {
  const query = new URLSearchParams({action:'query',format:'json',formatversion:2,origin:'*',redirects:1,...params});
  return (await json(host+'/w/api.php?'+query))?.query?.pages?.[0];
}
function safeImage(src) {
  return /^https:\/\/(upload|thumb)\.wikimedia\.org\/wikipedia\/(commons|en|id)\//.test(src) ? src : '';
}
const commonsFiles = {
  Great_Isaiah_Scroll:'Great Isaiah Scroll.jpg',
  Attila:'Attila (Képes krónika).jpg',
  Laozi:'Laozi 002.jpg'
};
function wikiSummary(key, retry=false) {
  const {title,host,url} = article(key);
  return cached((retry?'image:':'wiki:')+key,async () => {
    const summary = retry ? null : await json(host+'/api/rest_v1/page/summary/'+encodeURIComponent(title));
    let thumb = safeImage(summary?.thumbnail?.source);
    if (!thumb || /\.svg(?:\.png|\?|$)/i.test(thumb)) {
      const data = await page(host,{titles:title,prop:'pageimages',pithumbsize:600,pilicense:'free'});
      thumb = safeImage(data?.thumbnail?.source) || thumb;
    }
    if (commonsFiles[key] && !retry) {
      const item = await page('https://commons.wikimedia.org',{
        titles:'File:'+commonsFiles[key],prop:'imageinfo',iiprop:'url',iiurlwidth:600
      });
      thumb = safeImage(item?.imageinfo?.[0]?.thumburl) || thumb;
    }
    if (!thumb && !summary?.extract) return null;
    return {thumb,extract:summary?.extract || '',url};
  });
}
function credit(src,holder) {
  const common = src.includes('/commons/');
  const host = common ? 'https://commons.wikimedia.org' : src.includes('/id/') ? 'https://id.wikipedia.org' : 'https://en.wikipedia.org';
  const file = 'File:'+decodeURIComponent(src.split('?')[0].split('/').at(src.includes('/thumb/')?-2:-1));
  const url = host+'/wiki/'+encodeURIComponent(file);
  holder.innerHTML = external(url,tr('Kredit & lisensi','Credit & license'));
  cached(file,async () => {
    const info = await page(host,{titles:file,prop:'imageinfo',iiprop:'extmetadata',iiextmetadatafilter:'Artist|LicenseShortName'});
    const meta = info?.imageinfo?.[0]?.extmetadata;
    if (!meta?.LicenseShortName) return null;
    const author = (meta.Artist?.value || '').replace(/<[^>]*>/g,'').trim();
    return [author,meta.LicenseShortName.value].filter(Boolean).join(' · ');
  }).then(label=>{ if(label) holder.innerHTML = external(url,escapeText(label)); });
}
async function loadPicture(box,key,alt,credits,retry=false) {
  const result = await wikiSummary(key,retry);
  if (!box.isConnected) return;
  const src = safeImage(result?.thumb);
  if (!src) { box.classList.remove('loading'); return; }
  const img = new Image();
  img.alt = alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.onload = () => {
    box.classList.remove('loading');
    img.classList.add('loaded');
    if (credits) credit(src,credits);
  };
  img.onerror = () => {
    img.remove();
    if (!retry) loadPicture(box,key,alt,credits,true);
    else box.classList.remove('loading');
  };
  box.append(img);
  img.src = src;
}

const galleryIO = new IntersectionObserver(entries => {
  for (const {target,isIntersecting} of entries) if (isIntersecting) {
    galleryIO.unobserve(target);
    loadPicture(target,target.dataset.photo,target.getAttribute('aria-label') || target.closest('figure').querySelector('b').textContent,
      target.closest('figure').querySelector('.credit'));
  }
},{rootMargin:'240px'});
function gallery(keys,strip=false) {
  return '<div class="gallery '+(strip?'rail':'')+'">'+keys.map(k=>{
    const [key,date,kind,id,en] = objects[k];
    const title = escapeText(tr(id,en));
    return `<figure>
      <div class="photo loading" data-photo="${escapeText(key)}"><span>${tr('ARSIP','ARCHIVE')}</span></div>
      <figcaption><b>${title}</b><small>${tr(...types[kind])} · ${date}</small>
        <span class="credit"></span>${external(article(key).url,tr('Lihat di Sumber Asli','View original source'))}
      </figcaption></figure>`;
  }).join('')+'</div>';
}
function observeGallery(root) {
  root.querySelectorAll('[data-photo]').forEach(box=>galleryIO.observe(box));
}
const drawer = document.createElement('dialog');
drawer.id='archive';
drawer.setAttribute('aria-labelledby','archiveTitle');
document.body.append(drawer);
drawer.onclick=e=>{ if(e.target===drawer || e.target.closest('button')) drawer.close(); };
drawer.onclose=()=>drawer.querySelectorAll('[data-photo]').forEach(box=>galleryIO.unobserve(box));
function openArchive(title,date,story,keys,key,notes='') {
  drawer.innerHTML=`<div class="sheet">
    <button class="modal-close" aria-label="${tr('Tutup','Close')}">×</button>
    <p class="eyebrow">${tr('Suasana, Artefak & Sumber','Life, artifacts & sources')}</p>
    <small>${date}</small><h2 id="archiveTitle" class="title">${title}</h2>
    <p>${notes}</p><p class="atmosphere">${story}</p>${source(key)}
    <h3 class="collection-title">${tr('Koleksi terkait','Related collection')}</h3>
    <small>${tr('Perhatikan tanggal tiap benda. Koleksi juga mencakup pembanding dari masa lain.','Check each object’s date. The collection includes comparisons from other periods.')}</small>
    ${gallery(keys)}</div>`;
  drawer.showModal();
  drawer.scrollTop=0;
  observeGallery(drawer);
}
