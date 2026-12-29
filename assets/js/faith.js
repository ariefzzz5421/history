'use strict';
document.title=tr('Agama & Bangsa','Faith & Peoples')+' · History';
const lanes=[tr('Akar 10.000 BC','Roots 10,000 BC'),tr('Yahudi','Judaism'),tr('Kristen','Christianity'),'Islam'];
const filters=[tr('Semua','All'),...lanes,tr('Nusantara & Kediri','Archipelago & Kediri')];
const evidence={A:tr('Arkeologi','Archaeology'),H:tr('Sejarah','History'),T:tr('Tradisi','Tradition'),D:tr('Teks','Text')};

// Date | lane (+ for regional context) | evidence | source | contextual objects | ID | EN
const records=`~9600 BC|0|A|Göbekli_Tepe|pillars tower|Göbekli Tepe|Komunitas Anatolia mengukir pilar berbentuk T. Bangunan komunal ini tidak mengungkap nama dewa yang dipuja.|Göbekli Tepe|Anatolian communities carved T-shaped pillars. The communal buildings do not tell us the names of any deities.
~8000 BC|0|A|Tower_of_Jericho|tower town|Yerikho|Menara batu dan tembok di Tell es-Sultan menunjukkan kerja bersama. Fungsi menara masih diperdebatkan.|Jericho|A stone tower and walls at Tell es-Sultan show organised labour. The tower’s function remains debated.
~3300 BC|0|A|Sumer|clay ur|Sumeria di Mesopotamia|Kuil dan gudang mengelola hasil ladang. Tablet Uruk mencatat jatah pangan. Bahasa Sumeria berbeda dari bahasa-bahasa Semit.|Sumer in Mesopotamia|Temples and storehouses managed crops. Uruk tablets recorded rations. Sumerian was distinct from Semitic languages.
~3100 BC|0|A|Ancient_Egypt|narmer giza|Mesir Kuno|Lembah Nil menyatukan pusat kekuasaan dengan kultus lokal yang beragam. Makam kerajaan menyimpan catatan ritual.|Ancient Egypt|Nile settlements brought varied local cults under royal authority. Royal tombs preserve traces of ritual.
~2300 BC|0|D|Akkadian_language|clay ur|Bahasa Akkadia|Juru tulis memakai aksara paku untuk bahasa Akkadia. Semit adalah kelompok bahasa, bukan satu bangsa atau agama.|Akkadian|Scribes adapted cuneiform to Akkadian. Semitic denotes a language family, not a single people or religion.
~1800 BC|1|T|Patriarchal_age|law narmer|Kanaan dan Mesir|Kejadian mengisahkan para leluhur dan perpindahan keluarga Yakub ke Mesir. Tanggal ini perkiraan tradisional, tanpa konfirmasi biografis sezaman.|Canaan and Egypt|Genesis recounts the patriarchs and Jacob’s family moving to Egypt. This traditional dating lacks contemporary biographical confirmation.
~1350 BC|0|H|Atenism|giza kadesh|Pemujaan Aten|Akhenaten memusatkan pemujaan pada Aten. Statusnya sebagai monoteisme dan hubungan dengan Israel kuno masih diperdebatkan.|Aten worship|Akhenaten privileged Aten. Its classification as monotheism and links to ancient Israel are debated.
~1208 BC|1|A|Merneptah_Stele|israel kadesh|Israel dalam prasasti Mesir|Stela Merneptah menyebut Israel di Kanaan. Teks itu tidak menetapkan tanggal kisah Keluaran.|Israel in Egyptian records|The Merneptah Stele mentions Israel in Canaan. It does not date the Exodus narrative.
~960 BC|1|T|Solomon's_Temple|dan israel|Bait Suci Pertama|Kitab Raja-raja mengaitkan pembangunan bait di Yerusalem dengan Salomo. Rincian arsitektur berasal dari teks.|First Temple|Kings attributes the Jerusalem temple to Solomon. The architectural description comes from the text.
~850 BC|1|A|History_of_ancient_Israel_and_Judah|dan lion|Israel dan Yehuda|Prasasti regional dan catatan Asyur membantu membedakan kerajaan utara dari Yehuda di selatan.|Israel and Judah|Regional inscriptions and Assyrian accounts distinguish the northern kingdom from Judah in the south.
586 BC|1|H|Babylonian_captivity|gate cyrus|Pembuangan Babilonia|Babilonia menghancurkan Yerusalem dan baitnya. Sebagian penduduk Yehuda dibuang dalam beberapa gelombang.|Babylonian exile|Babylon destroyed Jerusalem and its temple. Deportations from Judah took place in waves.
~540 BC|1|D|Deutero-Isaiah|cyrus gate|Bahasa monoteisme|Bagian dari Kitab Yesaya yang sering dikaitkan dengan masa pembuangan menegaskan keesaan Tuhan. Praktik masyarakat berubah secara bertahap.|Monotheistic language|Passages of Isaiah often associated with the exile affirm one God. Community practices changed gradually.
~516 BC|1|H|Second_Temple|cyrus wall isaiah|Bait Suci Kedua|Pada masa Persia, komunitas di Yerusalem membangun kembali bait. Komunitas lain tetap berkembang di Babilonia.|Second Temple|Under Persian rule, Jerusalem’s community rebuilt the temple. Other communities flourished in Babylonia.
~150 BC|1|A|Dead_Sea_Scrolls|isaiah wall|Gulungan Laut Mati|Naskah dari sekitar Qumran memuat teks Alkitab dan aturan komunitas. Perpustakaan ini menggambarkan keragaman Yudaisme masa Bait Kedua.|Dead Sea Scrolls|Manuscripts from around Qumran include biblical texts and community rules. They illustrate diversity in Second Temple Judaism.
~4 BC|2|T|Nativity_of_Jesus|pilate wall|Kelahiran Yesus|Injil Matius dan Lukas memuat kisah kelahiran berbeda dalam konteks kekuasaan Roma. Tahun tepatnya tidak diketahui.|Birth of Jesus|Matthew and Luke give different birth narratives under Roman rule. The exact year is unknown.
~30|2|H|Historical_Jesus|pilate wall|Yudea Romawi|Yesus mengajar dalam lingkungan Yahudi dan disalibkan di bawah Pontius Pilatus. Kebangkitan merupakan pokok iman Kristen.|Roman Judaea|Jesus taught in a Jewish setting and was crucified under Pontius Pilate. Resurrection is a Christian belief.
~50|2|D|Pauline_epistles|codex pilate|Gerakan para rasul|Surat Paulus mencatat jemaat berbahasa Yunani di kota pelabuhan dan perdebatan tentang penerimaan umat non-Yahudi.|Apostolic movement|Paul’s letters document Greek-speaking congregations in port cities and debates about admitting Gentiles.
70|1|H|Siege_of_Jerusalem_(70_CE)|titus wall|Roma dan diaspora|Tentara Roma menghancurkan Bait Kedua. Diaspora Yahudi sudah ada sebelum 70 dan berkembang sesudahnya.|Rome and diaspora|Roman forces destroyed the Second Temple. Jewish diaspora communities predated 70 and continued to grow.
325|2|H|First_Council_of_Nicaea|codex sophia|Konsili Nicea|Uskup yang berkumpul atas undangan Konstantinus merumuskan pengakuan iman mengenai hubungan Putra dan Bapa.|Council of Nicaea|Bishops convened by Constantine formulated a creed on the relationship of Son and Father.
~400|1|D|Jerusalem_Talmud|wall aleppo|Talmud Yerusalem|Pusat pembelajaran di Galilea menghimpun pembahasan para rabi tentang hukum dan kehidupan harian.|Jerusalem Talmud|Galilean schools compiled rabbinic discussions of law and daily life.
~550|1|D|Talmud|aleppo syn|Talmud Babilonia|Generasi pengajar di Mesopotamia memperdebatkan Misnah. Penyuntingan berlanjut selama berabad-abad.|Babylonian Talmud|Generations of Mesopotamian teachers debated the Mishnah. Editing continued over centuries.
~570|3|H|Pre-Islamic_Arabia|kaaba medina|Arab pra-Islam|Jalur kafilah dan oasis menghubungkan komunitas Yahudi, Kristen, dan penganut kultus setempat.|Pre-Islamic Arabia|Caravan routes and oases connected Jewish, Christian and local religious communities.
~610|3|T|Muhammad's_first_revelation|kaaba quran|Makkah|Dalam tradisi Islam, Muhammad menerima wahyu pertama di Gua Hira. Penanggalan mengikuti riwayat keagamaan.|Mecca|In Islamic tradition, Muhammad received the first revelation at Hira. The date follows religious accounts.
622|3|D|Constitution_of_Medina|medina quran|Hijrah dan Piagam Madinah|Setelah hijrah, kesepakatan mengatur hubungan kelompok di Yatsrib. Teks bertahan dalam riwayat kemudian dan tahapan penyusunannya diperdebatkan.|Hijra and the Medina charter|After migration, agreements regulated relations in Yathrib. Later accounts preserve the text and its stages of composition are debated.
632–661|3|H|Rashidun_Caliphate|quran medina|Khulafaur Rasyidin|Empat khalifah pertama dalam urutan Sunni memimpin ekspansi ke Suriah, Mesir, dan Persia. Suksesi diperselisihkan.|Rashidun caliphs|The first four caliphs in the Sunni account led expansion into Syria, Egypt and Persia. Succession was contested.
661–750|3|H|Umayyad_Caliphate|gold cordoba|Umayyah|Dari Damaskus, penguasa mengembangkan administrasi berbahasa Arab dan mata uang baru. Pasukan memasuki Iberia pada 711.|Umayyads|Rulers in Damascus expanded Arabic administration and reformed coinage. Armies entered Iberia in 711.
~830|3|H|House_of_Wisdom|astro samarra|Abbasiyah dan Baitul Hikmah|Baghdad menampung penerjemah dan ilmuwan. Cakupan kegiatan yang dapat dikaitkan langsung dengan perpustakaan khalifah belum pasti.|Abbasids and the House of Wisdom|Baghdad hosted scholars and translators. How much of their work took place in the caliphal library remains uncertain.
~950|3|H|Caliphate_of_Córdoba|cordoba gold|Al-Andalus|Córdoba menjadi ibu kota kekhalifahan Umayyah di Iberia. Istana mendukung penyalinan dan pengumpulan buku.|Al-Andalus|Córdoba became the Iberian Umayyad capital. Court patrons sponsored copying and collecting books.
~970|1|H|Golden_age_of_Jewish_culture_in_Spain|aleppo syn|Era keemasan Iberia|Puisi Ibrani dan filsafat berkembang di al-Andalus. Kedudukan komunitas Yahudi berubah menurut tempat dan penguasa.|Jewish culture in Iberia|Hebrew poetry and philosophy flourished in al-Andalus. Jewish communities’ status varied by place and ruler.
~1025|3+|H|Indian_Ocean_trade|java astro|Samudra Hindia|Angin muson mengatur pelayaran antara Arab, India, dan Sumatra. Kehadiran pedagang Muslim mendahului banyak kesultanan pesisir.|Indian Ocean|Monsoons timed voyages between Arabia, India and Sumatra. Muslim traders preceded many coastal sultanates.
1054|2|H|East–West_Schism|sophia peter|Skisma Besar|Ekskomunikasi di Konstantinopel menjadi penanda dalam proses panjang perpecahan gereja Latin dan Yunani.|Great Schism|Excommunications in Constantinople mark one stage in a long separation of Latin and Greek churches.
1082|3+|A|id:Fatimah_binti_Maimun|leran hantang|Leran, Jawa Timur|Nisan beraksara Arab mencatat Fatimah binti Maimun di Gresik. Temuan ini tidak menentukan agama istana Kadiri.|Leran, East Java|An Arabic epitaph records Fatimah binti Maimun in Gresik. It does not establish the Kadiri court’s religion.
1135|3+|A|id:Prasasti_Hantang|hantang leran|Kediri atau Kadiri · XI–XIII|Prasasti Hantang mencatat pemerintahan Jayabaya di Jawa Timur. Kadiri hingga 1222 ditampilkan sebagai pembanding regional.|Kediri or Kadiri · XI–XIII|The Hantang inscription documents Jayabaya’s rule in East Java. Kadiri, lasting until 1222, is a regional comparison.
~1180|1|D|Maimonides|syn aleppo|Maimonides|Cendekiawan kelahiran Córdoba ini menyusun Mishneh Torah di Mesir, menghubungkan tradisi belajar Iberia dan Kairo.|Maimonides|Born in Córdoba, this scholar compiled the Mishneh Torah in Egypt, connecting Iberian and Cairene learning.
1297|3+|A|Samudera_Pasai_Sultanate|pasai leran|Samudra Pasai|Nisan Malik al-Salih di Aceh menandai kekuasaan seorang sultan di simpul dagang Selat Malaka.|Samudra Pasai|Malik al-Salih’s tombstone in Aceh records a sultan at a trading hub on the Strait of Malacca.
~1500|3+|H|Demak_Sultanate|demak kudus|Demak|Pusat kekuasaan Muslim di pesisir utara Jawa bertumpu pada jaringan pelabuhan dan perdagangan antarpulau.|Demak|A Muslim polity on Java’s north coast drew on port networks and inter-island trade.
~1510|3+|T|Wali_Sanga|demak kudus|Wali Songo|Babad dan tradisi lokal mengisahkan sembilan wali. Daftar nama serta masa kegiatan berbeda antarversi.|Wali Songo|Javanese chronicles and local traditions describe nine saints. Names and dates vary across accounts.
1517|2|H|Reformation|wit bible|Reformasi Protestan|Kritik Luther terhadap indulgensi beredar lewat percetakan. Reformasi mengambil bentuk berbeda di tiap wilayah.|Protestant Reformation|Print spread Luther’s criticism of indulgences. Reforms varied by region.
~1546|2+|H|Christianity_in_Indonesia|melaka fort|Jalur maritim ke Maluku|Pelayaran dari Melaka membawa misionaris Katolik ke Maluku. Komunitas setempat kemudian juga berjumpa dengan gereja Protestan Belanda.|Maritime routes to Maluku|Voyages from Melaka brought Catholic missionaries to Maluku. Local communities later encountered Dutch Protestant churches.
1933–1945|1|H|The_Holocaust|aus syn|Holocaust dan diaspora modern|Nazi dan kolaboratornya membunuh sekitar enam juta orang Yahudi. Penyintas membangun kembali kehidupan di berbagai negara.|Holocaust and modern diaspora|The Nazis and collaborators murdered about six million Jews. Survivors rebuilt lives across many countries.
1962–1965|2|D|Second_Vatican_Council|peter melaka|Konsili Vatikan II|Gereja Katolik membahas pembaruan liturgi dan hubungan dengan agama lain dalam dunia modern.|Second Vatican Council|The Catholic Church addressed liturgical renewal and relations with other religions in the modern world.
1926|3+|H|Nahdlatul_Ulama|demak kudus|Organisasi Islam modern|Ulama mendirikan Nahdlatul Ulama di Surabaya. Jaringan pesantren turut membentuk kehidupan sosial di Jawa Timur.|Modern Muslim associations|Scholars founded Nahdlatul Ulama in Surabaya. Boarding school networks helped shape social life in East Java.`.split('\n').map((row,index)=>{
  const [date,lane,type,key,objects,id,desc,en,english]=row.split('|');
  const century=Math.ceil(parseInt(date.replace('~',''))/100)*(date.endsWith('BC')?-1:1);
  return {clip:'faith-'+index,date,year:parseInt(date.replace('~',''))*(date.endsWith('BC')?-1:1),lane:+lane[0],regional:lane.includes('+'),type,key,items:objects.split(' '),title:tr(id,en),text:tr(desc,english),century};
}).sort((a,b)=>a.year-b.year);

const routes=[
 ['#e6b450','M301 169 Q320 130 357 160',tr('Pembuangan · Yerusalem → Babilonia','Exile · Jerusalem → Babylon'),-586],
 ['#b6cbd5','M301 169 Q243 105 165 109 Q120 95 61 133',tr('Diaspora · Mediterania → Iberia','Diaspora · Mediterranean → Iberia'),70],
 ['#c99d83','M357 160 Q421 76 494 123 T742 151',tr('Jalur Sutra · Mesopotamia → Asia Timur','Silk Road · Mesopotamia → East Asia'),-150],
 ['#98beab','M329 231 L352 285 Q426 257 545 306 Q607 274 662 330 L717 382 L763 407 L851 378',tr('Rempah · Arab → India → Nusantara','Spices · Arabia → India → Archipelago'),1025]
];
const locations={
    "Göbekli_Tepe":[38.9,37.2,"Göbekli Tepe"],
    "Tower_of_Jericho":[35.45,31.86,tr("Yerikho","Jericho")],
    "Sumer":[45.6,31.3,tr("Sumeria","Sumer")],
    "Ancient_Egypt":[31,26,tr("Mesir","Egypt")],
    "Akkadian_language":[44,33,"Akkad"],
    "Patriarchal_age":[35,32,tr("Kanaan","Canaan")],
    "Atenism":[30.9,27.6,"Amarna"],
    "Merneptah_Stele":[32.6,25.7,"Thebes"],
    "Solomon's_Temple":[35.2,31.8,tr("Yerusalem","Jerusalem")],
    "History_of_ancient_Israel_and_Judah":[35.2,32.3,"Samaria"],
    "Babylonian_captivity":[44.4,32.5,tr("Babilonia","Babylon")],
    "Deutero-Isaiah":[44.4,32.5,tr("Babilonia","Babylon")],
    "Second_Temple":[35.2,31.8,tr("Yerusalem","Jerusalem")],
    "Dead_Sea_Scrolls":[35.46,31.74,"Qumran"],
    "Nativity_of_Jesus":[35.2,31.7,tr("Betlehem","Bethlehem")],
    "Historical_Jesus":[35.2,31.8,tr("Yerusalem","Jerusalem")],
    "Pauline_epistles":[22.93,37.94,tr("Korintus","Corinth")],
    "Siege_of_Jerusalem_(70_CE)":[35.2,31.8,tr("Yerusalem","Jerusalem")],
    "First_Council_of_Nicaea":[29.72,40.43,tr("Nicea","Nicaea")],
    "Jerusalem_Talmud":[35.5,32.8,tr("Galilea","Galilee")],
    "Talmud":[44.4,32,tr("Babilonia","Babylon")],
    "Pre-Islamic_Arabia":[40,23,tr("Arab","Arabia")],
    "Muhammad's_first_revelation":[39.8,21.4,tr("Makkah","Mecca")],
    "Constitution_of_Medina":[39.6,24.5,tr("Madinah","Medina")],
    "Rashidun_Caliphate":[39.6,24.5,tr("Madinah","Medina")],
    "Umayyad_Caliphate":[36.3,33.5,tr("Damaskus","Damascus")],
    "House_of_Wisdom":[44.4,33.3,"Baghdad"],
    "Caliphate_of_Córdoba":[-4.78,37.88,"Córdoba"],
    "Golden_age_of_Jewish_culture_in_Spain":[-4.78,37.88,"Córdoba"],
    "Indian_Ocean_trade":[76,10,tr("Pesisir India","Indian coast")],
    "East–West_Schism":[29,41,tr("Konstantinopel","Constantinople")],
    "id:Fatimah_binti_Maimun":[112.6,-7.1,"Leran"],
    "id:Prasasti_Hantang":[112,-7.8,"Kadiri"],
    "Maimonides":[31.2,30,tr("Kairo","Cairo")],
    "Samudera_Pasai_Sultanate":[97.2,5.1,"Pasai"],
    "Demak_Sultanate":[110.6,-6.9,"Demak"],
    "Wali_Sanga":[110.8,-6.8,tr("Jawa","Java")],
    "Reformation":[12.6,51.9,"Wittenberg"],
    "Christianity_in_Indonesia":[127.4,0.8,"Maluku"],
    "The_Holocaust":[19.2,50,tr("Eropa Tengah","Central Europe")],
    "Second_Vatican_Council":[12.45,41.9,tr("Vatikan","Vatican")],
    "Nahdlatul_Ulama":[112.75,-7.26,"Surabaya"]
  };
const emblems=['classical','menorah','cross','crescent'];
$('#map').innerHTML=`<h2>${tr('Persebaran & jalur migrasi','Movement & migration')}</h2>
  <div id="faithJourney"></div>
  <div class="faith-focus"></div>
  <div class="legend">${routes.map(([color,,name])=>`<span style="--accent:${color}">${name}</span>`).join('')}</div>
  <small>${tr('Jalur skematis ditampilkan bertahap sebagai konteks lintas abad, bukan rute pasti pada tahun pilihan. Ikon menunjukkan tema peristiwa, bukan agama seluruh wilayah.','Schematic routes accumulate across centuries and do not represent exact journeys in the selected year. Icons identify event themes, not the faith of entire regions.')}</small>`;
let visible=[];
const player=journey($('#faithJourney'),{regional:true,routes,onSelect:focusRecord,onOpen:i=>openRecord(visible[i])});
let focusIndex=0;
function focusRecord(i){
  focusIndex=i;
  const r=visible[i];
  player.show(i);
  const context=r.key==='id:Prasasti_Hantang'?tr('Konteks Jawa Timur','East Java context'):lanes[r.lane];
  $('.faith-focus').innerHTML=`<small>${context} · ${evidence[r.type]}</small><p>${r.text}</p>
    <button class="tbtn" data-play-story>${tr('Putar cerita','Play story')} ▷</button>
    <button class="tbtn" data-open-record>${tr('Artefak & sumber','Artifacts & sources')} ↗</button>`;
  $('.faith-focus [data-open-record]').onclick=()=>openRecord(r);
  $('.faith-focus [data-play-story]').onclick=()=>player.watch(i);
}
function renderLanes(selected,focus=0) {
  $('#lanes').innerHTML=filters.map((label,i)=>`<button class="tbtn ${selected===i?'on':''}" aria-pressed="${selected===i}" data-filter="${i}">${i?icon(i===5?'shrine':emblems[i-1]):''}${label}</button>`).join('');
  visible=records.filter(r=>selected===5?r.regional:!selected||r.lane===selected-1);
  player.populate(visible.map(r=>{
    const loc=locations[r.key];
    return {loc,year:r.year,place:loc[2],region:loc[2],date:r.date,title:r.title,era:lanes[r.lane],subtitle:r.subtitle||r.title,summary:r.text,clip:r.clip,image:r.key,source:r.key,evidence:evidence[r.type],color:routes[r.lane][0],
      symbol:r.key==='id:Prasasti_Hantang'?'shrine':emblems[r.lane]};
  }));
  focusRecord(Number.isInteger(focus) && visible[focus]?focus:0);
  const centuries=[...new Set(visible.map(r=>r.century))];
  $$('#parallel [data-photo]').forEach(el=>galleryIO.unobserve(el));
  $('#parallel').innerHTML=centuries.map(c=>{
    const group=visible.filter(r=>r.century===c);
    const year=c<0?(-c*100)+' – '+(-c*100-99)+' BC':(c*100-99)+' – '+(c*100)+' AD';
    return `<div class="band"><h2 class="eyebrow">${year}</h2><div class="columns">${lanes.map((label,i)=>{
      const cards=group.filter(r=>r.lane===i);
      if (!cards.length) return '';
      return `<div class="lane" style="--accent:${routes[i][0]}"><h3>${icon(emblems[i])}${label}</h3>${cards.map(r=>`
        <article>
        <figure class="faith-preview">
          <a class="photo loading" data-photo="${escapeText(r.key)}" href="${article(r.key).url}" target="_blank" rel="noopener noreferrer" aria-label="Wikipedia · ${escapeText(r.title)}"></a>
          <figcaption class="credit"></figcaption>
        </figure>
        <div><small>${r.date} · ${evidence[r.type]}</small>
        <h4>${r.title}</h4><p>${r.text}</p>
        <button data-story="${visible.indexOf(r)}">${tr('Putar cerita','Play story')} ▷</button>
        <button data-record="${records.indexOf(r)}">${tr('Artefak & suasana','Artifacts & life')} →</button>
        ${source(r.key)}</div></article>`).join('')}</div>`;
    }).join('')}</div></div>`;
  }).join('');
  observeGallery($('#parallel'));
}
$('#lanes').onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  renderLanes(+b.dataset.filter);
  $('#lanes [aria-pressed=true]').focus({preventScroll:true});
};
$('#parallel').onclick=e=>{
  const button=e.target.closest('[data-story]');
  if(button)return player.watch(Number(button.dataset.story));
  openRecord(records[e.target.dataset.record]);
};
function openRecord(r){
  if (!r) return;
  player.pause();
  const period= r.century<=-40?'stone':r.century<=-12?'bronze':r.century<=-6?'iron':r.century<=5?'classical':r.century<=15?'medieval':r.century<=18?'early':'modern';
  const [, ,id,en]=periods[period];
  const regionalStory=tr('Di pelabuhan Nusantara, perahu kecil memindahkan muatan ke kapal dagang. Di pedalaman Jawa Timur, sawah dan pasar terhubung oleh jalan dan sungai.','At island ports, small craft ferried cargo to merchant ships. Inland in East Java, roads and rivers linked rice fields to markets.');
  openArchive(r.title,r.date+' · '+evidence[r.type],r.regional?regionalStory:tr(id,en),r.items,r.key,r.text);
};
renderLanes(Number.isInteger(resume.filter) && filters[resume.filter] ? resume.filter : 0,resume.faithIndex);
saveProgress = () => ({filter:+$('#lanes .on').dataset.filter,faithIndex:focusIndex});
