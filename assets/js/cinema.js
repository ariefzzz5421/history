'use strict';

// Reuse one element so that a Play tap unlocks subsequent clips in Safari.
// No speech API, third-party calls, or model downloads during playback.
function storyNarration(button){
  const track=new Audio();
  track.preload='auto';
  track.preservesPitch=true;
  const music=document.querySelector('[data-music-audio]');
  let enabled=true, current, session=0, watchdog, restoreMusic, active=false, completed=false;
  try{enabled=localStorage.getItem('history.narration')!=='off';}catch{}
  function render(failed=false){
    button.setAttribute('aria-pressed',String(enabled && !failed));
    button.title=button.ariaLabel=failed
      ?tr('Audio gagal dimuat. Coba lagi','Audio unavailable. Retry')
      :tr('Narasi AI','AI narration');
    button.innerHTML=icon(enabled && !failed?'voice':'silent');
    button.classList.toggle('retry-audio',failed);
  }
  function stop(reset=false){
    session++;
    clearTimeout(watchdog);
    active=false;
    track.onplaying=track.onended=track.onerror=track.onwaiting=null;
    track.pause();
    if(reset){current=null;completed=false;}
    restoreMusic?.();
    restoreMusic=null;
  }
  function read(key,speed){
    stop();
    if(!enabled)return;
    completed=false;
    const token=session;
    if(current!==key || track.ended){
      current=key;
      track.src='/assets/narration/'+key+'-'+tr('id','en')+'.mp3';
    }
    active=true;
    render();
    track.playbackRate=speed;
    const fail=()=>{
      if(token!==session)return;
      stop(true);
      render(true);
    };
    track.onwaiting=()=>{
      clearTimeout(watchdog);
      watchdog=setTimeout(fail,7000);
    };
    track.onplaying=()=>{
      clearTimeout(watchdog);
      watchdog=setTimeout(fail,55000);
      if(!music || restoreMusic)return;
      const volume=music.volume, muted=music.muted;
      music.volume=volume*.22;
      if(music.volume===volume)music.muted=true;
      restoreMusic=()=>{music.volume=volume;music.muted=muted;};
    };
    track.onerror=fail;
    track.onended=()=>{stop(true);completed=true;};
    track.onwaiting();
    track.play().catch(fail);
  }
  function toggle(){
    enabled=button.classList.contains('retry-audio') || !enabled;
    try{localStorage.setItem('history.narration',enabled?'on':'off');}catch{}
    if(!enabled)stop(true);
    render();
    return enabled;
  }
  render();
  return {read,stop,toggle,setSpeed(rate){track.playbackRate=rate;},
    get busy(){return active;},
    get completed(){return completed;},
    get fraction(){return active && track.duration ? track.currentTime/track.duration : 0;}};
}

// Repository stills are unmodified Wikimedia Commons previews. Keep site
// photographs distinct from period records and identify the date of the image.
const storyStills={
  1066:['Bayeux_Tapestry_scene57_Harold_death.jpg',tr('Sulaman Bayeux · 2013','Bayeux Tapestry · 2013'),'Myrabella'],
  1206:['YuanEmperorAlbumGenghisPortrait.jpg',tr('Jenghis Khan · abad ke-14','Genghis Khan · 14th century'),tr('Pelukis tidak diketahui','Unknown artist')],
  1543:['De_revolutionibus_orbium_coelestium.jpg','De revolutionibus','Nicolaus Copernicus'],
  1789:['Prise_de_la_Bastille.jpg','Bastille · 1789','Jean-Pierre Houël'],
  1804:['Toussaint_Louverture_par_Pierre-Charles_Baquoy.jpg','Toussaint Louverture · 1802','Pierre-Charles Baquoy'],
  1859:['Origin_of_Species_1859_title_page.jpg','On the Origin of Species · 1859',tr('Pembuat tidak diketahui','Unknown creator')],
  1869:['Opening_of_the_Suez_Canal,_Port_Said,_1869.jpg','Port Said · 1869',tr('Fotografer tidak diketahui','Unknown photographer')],
  1879:['Edison_Carbon_Bulb.jpg',tr('Lampu Edison · 2008','Edison bulb · 2008'),'Terren','by/2.0'],
  1914:['SoldiersWWI.jpg','Somme · 1916','Royal Engineers No 1 Printing Company'],
  1917:['Guardias_Rojos_junto_al_palacio_de_invierno,_otoño_de_1917.jpg','Petrograd · 1917','Albert Rhys Williams'],
  1928:['Alexander_Fleming_1945.jpg','Alexander Fleming · 1945','Nobel Foundation'],
  1945:['Hiroshima_peace_dome.jpg','Hiroshima · 2023','Ian G Shingler','by-sa/4.0'],
  1947:['Gandhi_in_Mirzapur,_June_9,_1925.jpg','Gandhi · 1925',tr('Fotografer tidak diketahui','Unknown photographer')],
  1953:['20251019_Replica_DNA_double_helix_model_Berlin_01.jpg',tr('Replika DNA · 2025','DNA replica · 2025'),'Flocci Nivis','by/4.0'],
  2020:['Empty_Cannon_Street_London_lockdown.jpg','London · 2020','Matt01273','by-sa/4.0'],
  medina:["Green_Dome_at_the_Prophet's_Mosque,_Medina.jpg",tr('Masjid Nabawi · 2016','Prophet’s Mosque · 2016'),'Haseeb Malik 07','by-sa/4.0'],
  mecca:['Masjid_al-Haram_panorama.JPG',tr('Masjidil Haram · 2007','Great Mosque of Mecca · 2007'),'Bluemangoa2z','by/3.0'],
  wall:['Jerusalem_Western_Wall_Plaza_June_2010.jpg',tr('Tembok Barat · 2010','Western Wall · 2010'),'Miłośnik Podróży','by-sa/4.0'],
  church:['Facade_of_the_Holy_Sepulchre_P1190319.JPG',tr('Gereja Makam Kudus · 2012','Holy Sepulchre · 2012'),'Deror_avi','by-sa/3.0'],
  demak:['Masjid_Agung_Demak.jpg',tr('Masjid Agung Demak · 2016','Great Mosque of Demak · 2016'),'Hastosuprayogo','by-sa/4.0'],
  isaiah:['Great_Isaiah_Scroll.jpg',tr('Gulungan Yesaya','Great Isaiah Scroll'),'Ardon Bar Hama'],
  books:['Maqamat_hariri.jpg',tr('Perpustakaan · abad ke-13','Library · 13th century'),'Maqamat al-Hariri / Zereshk'],
  rome:['Carrying_off_the_Menorah_from_the_Temple_in_Jerusalem_depicted_on_a_frieze_on_the_Arch_of_Titus_in_the_Forum_Romanum.JPG',tr('Relief Gapura Titus · 2010','Arch of Titus relief · 2010'),'Laurel Lodged'],
  cordoba:['Interior_Mezquita_Cordoba_Spain.jpg',tr('Masjid Córdoba · 2007','Mosque of Córdoba · 2007'),'Jialiang Gao / www.peace-on-earth.org','by-sa/2.5'],
  vatican:["St._Peter's_Basilica_-_view_from_St._Peter's_Square.jpg",tr('Basilika Santo Petrus · 2019','St Peter’s Basilica · 2019'),'Agawis','by-sa/4.0'],
  aus:['Auschwitz_II_Birkenau_-_gate,_tracks.jpg','Auschwitz-Birkenau · 2019','Ingo Mehling','by-sa/4.0'],
  egypt:['The_Great_Pyramids_of_Giza_in_Egypt.jpg',tr('Piramida Giza · 2021','Pyramids of Giza · 2021'),'3del s3d','by-sa/4.0'],
  china:['Terracotta_Army_-_Pit_1_20240806_09.jpg',tr('Pasukan terakota · 2024','Terracotta Army · 2024'),'沈澄心'],
  java:['Borobudur_Sunrise.jpg','Borobudur · 2016','Christopher Michel','by-sa/4.0'],
  bible:['Gutenberg_Bible_Mainz_Copy.jpg',tr('Alkitab Gutenberg · 2007','Gutenberg Bible · 2007'),'Antonio Zugaldia','by/2.0'],
  iraq:['Ishtar_Gate_in_the_Pergamon_Museum_-.jpg',tr('Gerbang Ishtar · 2019','Ishtar Gate · 2019'),'Kurt Kaiser'],
  india:['The_great_sanchi_stupa_in_Madhya_Pradesh,_India.jpg','Sanchi · 2022','Yashashri Tulshiram Pattekar','by-sa/4.0'],
  steam:['Locomotion_No.1,_Darlington.jpg','Locomotion No. 1 · 2015','Kim Traynor','by-sa/4.0'],
  berlin:['BerlinWall-BrandenburgGate.jpg',tr('Tembok Berlin · 1989','Berlin Wall · 1989'),'Sue Ream','by/3.0'],
  screen:['First_Web_Server.jpg',tr('Server web pertama · 2005','First web server · 2005'),'Coolcaesar','by-sa/3.0'],
  pasai:['Makam_Sultan_Malik_As-Shalih_(Malikussaleh).jpg',tr('Makam Malik al-Salih · 2019','Tomb of Malik al-Salih · 2019'),'Iqbalhafidh','by-sa/4.0'],
  byz:['Istanbul.Hagia_Sophia025.jpg','Hagia Sophia · 2007','Georges Jansoone (JoJan)','by-sa/3.0'],
  '-10000':['Stone_Mortars_from_Eynan,_Natufian_period.jpg',tr('Lesung batu Eynan · 2018','Eynan stone mortars · 2018'),'Gary Todd'],
  '-9600':['Göbeklitepe_Building_D_5388.jpg','Göbekli Tepe · 2019','Dosseman','by-sa/4.0'],
  '-7400':['Çatalhöyük_view2.jpg','Çatalhöyük · 2008','Verity Cridland','by/2.0'],
  '-3300':['Pictographs_Recording_the_Allocation_of_Beer_(London,_England).jpg',tr('Tablet Uruk · 2008','Uruk tablet · 2008'),'Jim Kuhn','by/2.0'],
  '-9500':['Tell_es-sultan.jpg','Tell es-Sultan · 2008','Fullo88'],
  '-1792':['F0182_Louvre_Code_Hammourabi_Bas-relief_Sb8_rwk.jpg',tr('Relief Hammurabi · 2016','Hammurabi relief · 2016'),'Mbzt','by/3.0'],
  '-1177':['MycenaeLionGate.jpg',tr('Gerbang Singa · 2005','Lion Gate · 2005'),'Andreas Tille','by-sa/3.0'],
  '-776':['Stadion_Olympia,_Greece1.jpg','Olympia · 2010','John Karakatsanis','by-sa/2.0'],
  '117':['Rome_Colosseum_exterior_1.jpg',tr('Koloseum · 2019','Colosseum · 2019'),'Nicholas Hartmann','by-sa/4.0'],
  '1215':['Magna_Carta_(British_Library_Cotton_MS_Augustus_II.106).jpg','Magna Carta · 1215','British Library'],
  '1776':['US-original-Declaration-1776.jpg',tr('Deklarasi · 1776','Declaration · 1776'),'Continental Congress'],
  '1903':['First_flight2.jpg','Wright Flyer · 1903','John T. Daniels'],
  '1969':['Buzz_Aldrin_Apollo_Spacesuit.jpg','Buzz Aldrin · 1969','Neil Armstrong / NASA'],
  '2026':['ISS056-E-49686_-_View_of_Earth.jpg',tr('Bumi dari orbit · 2018','Earth from orbit · 2018'),'NASA Johnson Space Center']
};
function stillCredit(item,holder){
  const [name,,author,license]=item;
  const file='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name);
  const terms=license?external('https://creativecommons.org/licenses/'+license+'/', 'CC '+license.replace('/',' ').toUpperCase()):tr('Domain publik','Public domain');
  holder.innerHTML=external(file,author)+' · '+terms;
}

// Each record has a bundled contextual illustration even when Wikimedia is
// unreachable. Faith records keep their original row IDs through filtering.
const faithStills=[
  '-9600','-9500','-3300','egypt','-3300','egypt','egypt','egypt','wall','wall',
  'iraq','isaiah','wall','isaiah','church','church','117','rome','byz','wall',
  'iraq','mecca','mecca','medina','medina','cordoba','books','cordoba','cordoba','java',
  'byz','java','java','cordoba','pasai','demak','demak','bible','vatican','aus',
  'vatican','demak'
];
const worldStills={
  '-3100':'egypt','-2560':'egypt','-2334':'-3300','-1274':'egypt','-753':'117',
  '-563':'india','-550':'iraq','-508':'-776','-480':'-776','-331':'iraq',
  '-261':'india','-221':'china','-218':'117','-44':'117',
  30:'church',105:'china',313:'117',476:'117',622:'medina',751:'books',
  800:'vatican',830:'books',1258:'books',1324:'mecca',
  1347:'1215',1405:'java',1440:'bible',1453:'byz',1492:'bible',1517:'bible',
  1687:'bible',1825:'steam',1939:'aus',1989:'berlin',
  1991:'screen',2007:'screen',2022:'2026'
};
const pngStills=new Set(['1206', '1543', '1789', '1804', '1859', '1879', '1928', '2026', 'java', 'mecca', 'vatican']);
function stillPath(key){
  return 'assets/stills/'+key+(pngStills.has(String(key))?'.png':'.jpg');
}
function stillFor(clip){
  return clip.startsWith('faith-') ? faithStills[Number(clip.slice(6))] :
    storyStills[clip] ? clip : worldStills[clip];
}
function storyPhotos(root,pause,relayout){
  const card=$('.story-photo',root), dialog=$('.story-detail',root);
  let version=0, demand;
  function clear(){
    version++;
    clearTimeout(demand);
    if(dialog.open)dialog.close();
    card.classList.remove('ready','planned');
    card.disabled=true;
    card.onclick=null;
  }
  async function present(stop,request,src,item,label){
    if(request!==version)return;
    const photo=new Image();
    photo.alt=label;
    photo.referrerPolicy='no-referrer';
    photo.src=src;
    try{await photo.decode();}catch{return;}
    if(request!==version || dialog.open)return;
    const caption=document.createElement('span');
    caption.textContent=label;
    card.replaceChildren(photo,caption);
    card.classList.add('ready');
    card.disabled=false;
    card.onclick=()=>{
      pause();
      const holder=document.createElement('div');
      holder.className='story-credit';
      const legend=document.createElement('strong');
      legend.textContent=label;
      $('.story-content',dialog).replaceChildren(photo.cloneNode(),legend,holder);
      $('.story-heading',dialog).textContent=stop.title;
      $('.story-period',dialog).textContent=[stop.era,stop.date,stop.evidence].filter(Boolean).join(' · ');
      $('.story-copy',dialog).textContent=stop.summary;
      $('.story-topic',dialog).textContent=tr('Baca sumber','Read source')+' ↗';
      $('.story-topic',dialog).href=article(stop.source||stop.image).url;
      if(item)stillCredit(item,holder);
      else credit(src,holder);
      dialog.showModal();
    };
    relayout();
  }
  async function load(stop,request){
    const key=stillFor(stop.clip);
    // Use the curated still for the exact event or religious context. For
    // remaining world events, prefer a closer match from the archive.
    if(!storyStills[stop.clip] && (!stop.evidence || ['faith-31','faith-32','faith-38','faith-41'].includes(stop.clip))){
      const result=await Promise.race([wikiSummary(stop.image),new Promise(r=>setTimeout(r,1500))]);
      if(request!==version)return;
      const src=safeImage(result?.thumb);
      if(src && src.includes('/commons/') && !/\.svg|\.gif|logo|flag_of_/i.test(src)){
        await present(stop,request,src,null,tr('Arsip','Archive')+' · '+stop.image.replaceAll('_',' '));
        if(request!==version || !card.disabled)return;
      }
    }
    const item=storyStills[key];
    const label=(key===stop.clip?'':tr('Konteks · ','Context · '))+item[1];
    await present(stop,request,'/'+stillPath(key),item,label);
  }
  function show(stop){
    clear();
    if(!stop || !root.classList.contains('map-full'))return;
    const request=version;
    card.classList.add('planned');
    demand=setTimeout(()=>load(stop,request),120);
  }
  $('button',dialog).onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
  return {show,clear};
}
