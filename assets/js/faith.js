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
1926|3+|H|Nahdlatul_Ulama|demak kudus|Organisasi Islam modern|Ulama mendirikan Nahdlatul Ulama di Surabaya. Jaringan pesantren turut membentuk kehidupan sosial di Jawa Timur.|Modern Muslim associations|Scholars founded Nahdlatul Ulama in Surabaya. Boarding school networks helped shape social life in East Java.`.split('\n').map(row=>{
  const [date,lane,type,key,objects,id,desc,en,english]=row.split('|');
  const century=Math.ceil(parseInt(date.replace('~',''))/100)*(date.endsWith('BC')?-1:1);
  return {date,lane:+lane[0],regional:lane.includes('+'),type,key,items:objects.split(' '),title:tr(id,en),text:tr(desc,english),century};
}).sort((a,b)=>a.century-b.century);

const routes=[
 ['#e6b450','M301 169 Q320 130 357 160',tr('Pembuangan · Yerusalem → Babilonia','Exile · Jerusalem → Babylon')],
 ['#b6cbd5','M301 169 Q243 105 165 109 Q120 95 61 133',tr('Diaspora · Mediterania → Iberia','Diaspora · Mediterranean → Iberia')],
 ['#c99d83','M357 160 Q421 76 494 123 T742 151',tr('Jalur Sutra · Mesopotamia → Asia Timur','Silk Road · Mesopotamia → East Asia')],
 ['#98beab','M329 231 L352 285 Q426 257 545 306 Q607 274 662 330 L717 382 L763 407 L851 378',tr('Rempah · Arab → India → Nusantara','Spices · Arabia → India → Archipelago')]
];
const pins=[
 [301,169,'Levant',-13,29],[357,160,'Mesopotamia',7,22],[329,231,tr('Arab','Arabia'),9,-6],
 [61,133,'Iberia',-30,29],[165,109,tr('Roma','Rome'),-18,-15],[545,306,'India',-30,-32],
 [494,123,'Samarkand',-52,-17],[742,151,'Chang’an',12,0],[662,330,'Pasai',-57,22],
 [763,407,'Kediri',-29,27],[851,378,'Maluku',-21,-19]
];
$('#map').innerHTML=`<h2>${tr('Persebaran & jalur migrasi','Movement & migration')}</h2>
  <p class="map-hint">${tr('Geser peta untuk menjelajahi jalur ke timur →','Swipe to follow the routes east →')}</p>
  <div class="map-scroll" tabindex="0"><svg viewBox="0 0 930 444" role="img" aria-label="${routes.map(r=>r[2]).join(', ')}">
  ${routes.map(([color,path])=>`<path stroke="${color}" stroke-width="2.5" fill="none" d="${path}" pathLength="1"/>`).join('')}
  ${pins.map(([x,y,title,dx,dy])=>`<circle cx="${x}" cy="${y}" r="4" fill="var(--gold-2)"/><text x="${x+dx}" y="${y+dy}">${title}</text>`).join('')}</svg></div>
  <div class="legend">${routes.map(([color,,name])=>`<span style="--accent:${color}">${name}</span>`).join('')}</div>
  <small>${tr('Skema lintas abad. Jalur dagang juga membawa gagasan dan teks.','Schematic across centuries. Trade also carried ideas and texts.')} · Natural Earth</small>`;
function renderLanes(selected) {
  $('#lanes').innerHTML=filters.map((label,i)=>`<button class="tbtn ${selected===i?'on':''}" aria-pressed="${selected===i}" data-filter="${i}">${label}</button>`).join('');
  const visible=records.filter(r=>selected===5?r.regional:!selected||r.lane===selected-1);
  const centuries=[...new Set(visible.map(r=>r.century))];
  $('#parallel').innerHTML=centuries.map(c=>{
    const group=visible.filter(r=>r.century===c);
    const year=c<0?(-c*100)+' – '+(-c*100-99)+' BC':(c*100-99)+' – '+(c*100)+' AD';
    return `<div class="band"><h2 class="eyebrow">${year}</h2><div class="columns">${lanes.map((label,i)=>{
      const cards=group.filter(r=>r.lane===i);
      if (!cards.length) return '';
      return `<div class="lane" style="--accent:${routes[i][0]}"><h3>${label}</h3>${cards.map(r=>`
        <article><small>${r.date} · ${evidence[r.type]}</small>
        <h4>${r.title}</h4><p>${r.text}</p>
        <button data-record="${records.indexOf(r)}">${tr('Artefak & suasana','Artifacts & life')} →</button>
        ${source(r.key)}</article>`).join('')}</div>`;
    }).join('')}</div></div>`;
  }).join('');
}
$('#lanes').onclick=e=>{
  if (!e.target.matches('button')) return;
  renderLanes(+e.target.dataset.filter);
  $('#lanes [aria-pressed=true]').focus({preventScroll:true});
};
$('#parallel').onclick=e=>{
  const r=records[e.target.dataset.record];
  if (!r) return;
  const period= r.century<=-40?'stone':r.century<=-12?'bronze':r.century<=-6?'iron':r.century<=5?'classical':r.century<=15?'medieval':r.century<=18?'early':'modern';
  const [, ,id,en]=periods[period];
  const regionalStory=tr('Di pelabuhan Nusantara, perahu kecil memindahkan muatan ke kapal dagang. Di pedalaman Jawa Timur, sawah dan pasar terhubung oleh jalan dan sungai.','At island ports, small craft ferried cargo to merchant ships. Inland in East Java, roads and rivers linked rice fields to markets.');
  openArchive(r.title,r.date+' · '+evidence[r.type],r.regional?regionalStory:tr(id,en),r.items,r.key,r.text);
};
renderLanes(Number.isInteger(resume.filter) && filters[resume.filter] ? resume.filter : 0);
saveProgress = () => ({filter:+$('#lanes .on').dataset.filter});
