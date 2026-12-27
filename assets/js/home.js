'use strict';
/* Industrial waves: exact crucial image + key figures per wave.
   Photos/portraits load live from Wikipedia (wikiSummary), never invented. */
const waves = [
  ['I','~1760','Uap & mekanisasi','Steam & mechanisation','Mesin uap menggerakkan alat tenun dan pompa tambang.','Steam engines powered looms and mine pumps.',
   'Watt_steam_engine','Mesin uap Watt','Watt steam engine',
   [['James Watt','James_Watt','1736–1819','Mesin uap efisien','Efficient steam engine'],
    ['Richard Arkwright','Richard_Arkwright','1732–1792','Pabrik tenun modern','Modern textile mill'],
    ['George Stephenson','George_Stephenson','1781–1848','Lokomotif uap','Steam locomotive']]],
  ['II','~1870','Listrik & baja','Electricity & steel','Motor listrik dan lini perakitan mempercepat produksi massal.','Electric motors and assembly lines accelerated mass production.',
   'Bessemer_process','Konverter Bessemer — baja massal','Bessemer converter — mass steel',
   [['Thomas Edison','Thomas_Edison','1847–1931','Lampu & jaringan listrik','Light & power grid'],
    ['Nikola Tesla','Nikola_Tesla','1856–1943','Arus bolak-balik','Alternating current'],
    ['Henry Ford','Henry_Ford','1863–1947','Lini perakitan bergerak','Moving assembly line']]],
  ['III','~1970','Elektronika','Electronics','Chip dan komputer memandu robot di lantai pabrik.','Chips and computers guided robots on factory floors.',
   'Intel_4004','Intel 4004 — mikroprosesor pertama','Intel 4004 — first microprocessor',
   [['Jack Kilby','Jack_Kilby','1923–2005','Sirkuit terpadu','Integrated circuit'],
    ['Robert Noyce','Robert_Noyce','1927–1990','Sirkuit terpadu & Intel','Integrated circuit & Intel'],
    ['Gordon Moore','Gordon_Moore','1929–2023','Hukum Moore','Moore’s law']]],
  ['IV','~2010','Sistem terhubung','Connected systems','Sensor dan AI mendeteksi kerusakan mesin sebelum produksi terhenti.','Sensors and AI flag faults before production stops.',
   'Industrial_robot','Robot industri di pengecoran','Industrial robot in a foundry',
   [['Tim Berners-Lee','Tim_Berners-Lee','1955–','World Wide Web','World Wide Web'],
    ['Geoffrey Hinton','Geoffrey_Hinton','1947–','Pembelajaran mendalam','Deep learning'],
    ['Jensen Huang','Jensen_Huang','1963–','GPU untuk AI','GPUs for AI']]]
];
$('#waves').innerHTML=waves.map(([n,date,id,en,a,b,img,capId,capEn,figs])=>`<article>
  <figure class="wave-photo photo loading"><img alt="${escapeText(tr(capId,capEn))}" loading="lazy"><figcaption class="wave-cap">${tr(capId,capEn)}<span class="wave-credit"></span></figcaption></figure>
  <div class="wave-body"><small>${n} · ${date}</small><h3>${tr(id,en)}</h3><p>${tr(a,b)}</p>
  <div class="wave-figs">${figs.map(([name,wiki,years,roleId,roleEn])=>`<a class="wave-fig" href="https://en.wikipedia.org/wiki/${wiki}" target="_blank" rel="noopener noreferrer" data-wiki="${wiki}"><span class="wave-face"><img alt="${escapeText(name)}" loading="lazy"></span><b>${name}</b><i>${years}</i><span>${tr(roleId,roleEn)}</span></a>`).join('')}</div>
  </div></article>`).join('');
$$('#waves article').forEach((card,i)=>{
  const imgKey=waves[i][6];
  wikiSummary(imgKey).then(d=>{
    const box=card.querySelector('.wave-photo'),img=box.querySelector('img');
    box.classList.remove('loading');
    if(d&&d.thumb){img.src=d.thumb;img.onload=()=>img.classList.add('loaded');credit(d.thumb,box.querySelector('.wave-credit'));}
  }).catch(()=>card.querySelector('.wave-photo')?.classList.remove('loading'));
  card.querySelectorAll('.wave-fig').forEach(el=>{
    wikiSummary(el.dataset.wiki).then(d=>{
      if(d&&d.thumb){const img=el.querySelector('img');img.src=d.thumb;img.onload=()=>img.classList.add('loaded');}
    }).catch(()=>{});
  });
});
if(ID) {
  document.title='History — 12.000 Tahun Sejarah Manusia';
  $('#certName').placeholder='Ketik nama di sini';
  $('#tmSlider').ariaLabel='Pilih tahun';
  $$('.modal-close').forEach(b=>b.ariaLabel='Tutup');
  const eras=['Zaman Batu','Zaman Perunggu','Zaman Besi','Zaman Klasik','Abad Pertengahan','Modern Awal','Zaman Industri','Era Modern','Era Digital'];
  HISTORY.eras.forEach((era,i)=>{era.name=eras[i];era.blurb=periods[era.id][2];});
  const events = {
    "Göbekli_Tepe": ["Pilar Göbekli Tepe","Komunitas di Anatolia mendirikan pilar batu berbentuk T, ribuan tahun sebelum piramida."],
    "Neolithic_Revolution": ["Awal pertanian","Di Bulan Sabit Subur, orang mulai membudidayakan gandum dan jelai."],
    "Çatalhöyük": ["Çatalhöyük","Ribuan penghuni memasuki rumah yang saling berdempetan melalui atap."],
    "History_of_writing": ["Lahirnya tulisan","Juru tulis Uruk mencatat pembagian bahan pangan pada tablet tanah liat."],
    "Narmer": ["Penyatuan Mesir","Palet Narmer menggambarkan kekuasaan atas Mesir Hulu dan Hilir."],
    "Great_Pyramid_of_Giza": ["Piramida Agung Giza","Sekitar 2,3 juta balok membentuk makam Khufu yang menjulang selama ribuan tahun."],
    "Akkadian_Empire": ["Kekaisaran Akkad","Sargon menaklukkan kota-kota Sumeria dan memerintah berbagai bangsa."],
    "Code_of_Hammurabi": ["Hukum Hammurabi","Pada masa Hammurabi, ratusan ketentuan hukum Babilonia dipahat pada batu."],
    "Battle_of_Kadesh": ["Pertempuran Kadesh","Pasukan kereta perang Ramses II berhadapan dengan Het. Kedua pihak kelak mengikat perjanjian damai."],
    "Late_Bronze_Age_collapse": ["Keruntuhan Zaman Perunggu","Pusat kekuasaan Mykenai dan Het runtuh di tengah krisis Mediterania timur."],
    "Ancient_Olympic_Games": ["Olimpiade kuno","Catatan tradisional menempatkan awal pertandingan di Olympia pada tahun ini."],
    "Founding_of_Rome": ["Pendirian Roma","Tradisi Romawi menempatkan pendirian kota di tepian Tiber pada tahun ini."],
    "The_Buddha": ["Kelahiran Buddha","Penanggalan kelahiran Siddhartha Gautama berbeda menurut tradisi dan kajian sejarah."],
    "Achaemenid_Empire": ["Koresh mendirikan Persia","Wilayah Akhemeniyah kelak menaungi sekitar 44% populasi dunia menurut taksiran yang dipakai di sini."],
    "Athenian_democracy": ["Demokrasi Athena","Reformasi Kleisthenes memperluas peran warga laki-laki dalam pemerintahan."],
    "Battle_of_Salamis": ["Thermopylae dan Salamis","Armada Yunani membendung gerak Persia di Selat Salamis."],
    "Battle_of_Gaugamela": ["Aleksander menaklukkan Persia","Kemenangan Makedonia di Gaugamela mematahkan kekuasaan Darius III."],
    "Ashoka": ["Asoka dan Kalingga","Setelah perang Kalingga, Asoka mengungkapkan penyesalan dalam maklumat batu."],
    "Qin's_wars_of_unification": ["Penyatuan Tiongkok","Qin Shi Huang menyeragamkan aksara, mata uang, dan ukuran."],
    "Hannibal's_crossing_of_the_Alps": ["Hannibal melintasi Alpen","Pasukan Kartago memasuki Italia bersama gajah perang."],
    "Assassination_of_Julius_Caesar": ["Pembunuhan Caesar","Perang saudara menyusul kematiannya. Augustus kelak membentuk kekaisaran."],
    "Crucifixion_of_Jesus": ["Penyaliban Yesus","Eksekusi di Yudea Romawi menjadi peristiwa sentral dalam tradisi Kristen."],
    "History_of_paper": ["Pembuatan kertas","Tradisi Han mengaitkan Cai Lun dengan penyempurnaan teknik pembuatan kertas."],
    "Trajan": ["Puncak wilayah Romawi","Di bawah Trajan, wilayah Roma mencapai sekitar lima juta km²."],
    "Edict_of_Milan": ["Maklumat Milan","Konstantinus dan Licinius menegaskan kebebasan beribadah bagi umat Kristen dan kelompok lain."],
    "Fall_of_the_Western_Roman_Empire": ["Runtuhnya Romawi Barat","Romulus Augustulus dilengserkan. Romawi Timur bertahan hampir seribu tahun lagi."],
    "Hijrah": ["Hijrah","Perpindahan Muhammad ke Madinah menjadi titik awal kalender Hijriah."],
    "Battle_of_Talas": ["Pertempuran Talas","Pasukan Abbasiyah dan Tang bertemu di Asia Tengah."],
    "Charlemagne": ["Penobatan Charlemagne","Paus menobatkan raja Franka sebagai kaisar di Roma."],
    "House_of_Wisdom": ["Baitul Hikmah","Baghdad menjadi pusat penerjemahan, matematika, dan kedokteran."],
    "Norman_Conquest": ["Penaklukan Inggris oleh Norman","Kemenangan di Hastings mengubah bahasa dan susunan bangsawan Inggris."],
    "Genghis_Khan": ["Jenghis Khan","Temüjin menyatukan kelompok pengembara stepa dan memulai ekspansi Mongol."],
    "Magna_Carta": ["Magna Carta","Para baron menuntut Raja John menyetujui pembatasan kekuasaan."],
    "Siege_of_Baghdad_(1258)": ["Penjarahan Baghdad","Serangan Mongol mengakhiri pemerintahan Abbasiyah di Baghdad."],
    "Mansa_Musa": ["Haji Mansa Musa","Rombongan penguasa Mali membawa emas dalam jumlah besar melalui Kairo."],
    "Black_Death": ["Wabah Maut Hitam","Wabah pes menewaskan sekitar sepertiga hingga setengah penduduk Eropa."],
    "Ming_treasure_voyages": ["Pelayaran Zheng He","Armada Ming memulai rangkaian pelayaran yang kelak mencapai Afrika Timur."],
    "Printing_press": ["Percetakan Gutenberg","Huruf logam lepas mempercepat penggandaan buku di Eropa."],
    "Fall_of_Constantinople": ["Jatuhnya Konstantinopel","Pasukan Utsmaniyah menembus tembok kota dan mengakhiri Romawi Timur."],
    "Voyages_of_Christopher_Columbus": ["Kolumbus tiba di Amerika","Pertukaran tanaman, hewan, dan penyakit mengubah kehidupan di kedua sisi Atlantik."],
    "Reformation": ["Reformasi","Percetakan membantu menyebarkan kritik Martin Luther terhadap praktik indulgensi."],
    "Copernican_Revolution": ["Tata surya Kopernikus","Kopernikus menerbitkan model yang menempatkan Bumi mengitari Matahari."],
    "Philosophiæ_Naturalis_Principia_Mathematica": ["Principia Newton","Hukum gerak dan gravitasi menjelaskan jatuhnya benda serta orbit bulan."],
    "United_States_Declaration_of_Independence": ["Kemerdekaan Amerika Serikat","Tiga belas koloni menyatakan merdeka dari Britania."],
    "French_Revolution": ["Revolusi Prancis","Tuntutan kebebasan dan kesetaraan mengguncang monarki."],
    "Haitian_Revolution": ["Kemerdekaan Haiti","Pemberontakan orang yang diperbudak melahirkan negara merdeka."],
    "Stockton_and_Darlington_Railway": ["Zaman kereta api","Jalur Stockton–Darlington membuka babak baru angkutan darat."],
    "On_the_Origin_of_Species": ["Asal Usul Spesies","Darwin menguraikan evolusi melalui seleksi alam."],
    "Suez_Canal": ["Terusan Suez dan tabel periodik","Suez dibuka pada tahun Mendeleev menerbitkan tabel unsur."],
    "Incandescent_light_bulb": ["Lampu listrik","Lampu pijar yang lebih tahan lama mengubah penerangan kota."],
    "Wright_Flyer": ["Penerbangan bermesin","Pesawat Wright mengudara selama 12 detik di Kitty Hawk."],
    "World_War_I": ["Perang Dunia I","Perang mengguncang kekaisaran Jerman, Austria-Hungaria, Rusia, dan Utsmaniyah."],
    "Russian_Revolution": ["Revolusi Rusia","Bolshevik merebut kekuasaan dan merintis negara Soviet."],
    "Penicillin": ["Penisilin","Fleming mengamati jamur yang menghambat pertumbuhan bakteri."],
    "World_War_II": ["Perang Dunia II","Puluhan juta orang tewas, termasuk enam juta orang Yahudi yang dibunuh dalam Holocaust."],
    "Atomic_bombings_of_Hiroshima_and_Nagasaki": ["Hiroshima dan PBB","Bom atom menghancurkan Hiroshima pada tahun berdirinya Perserikatan Bangsa-Bangsa."],
    "Indian_independence_movement": ["Kemerdekaan India","Berakhirnya pemerintahan Britania disertai pemisahan India dan Pakistan."],
    "DNA": ["Struktur DNA","Data difraksi sinar-X dari tim Franklin membantu mengungkap struktur heliks ganda."],
    "Apollo_11": ["Apollo 11","Ratusan juta orang menyaksikan manusia berjalan di Bulan."],
    "Fall_of_the_Berlin_Wall": ["Runtuhnya Tembok Berlin","Pembukaan perbatasan menjadi lambang perubahan politik di Eropa Timur."],
    "History_of_the_World_Wide_Web": ["Uni Soviet bubar dan web dibuka","Tim Berners-Lee memperkenalkan web kepada publik pada tahun bubarnya Uni Soviet."],
    "Smartphone": ["Telepon pintar","Peluncuran iPhone memperluas penggunaan layar sentuh untuk menjelajah internet."],
    "COVID-19_pandemic": ["Pandemi COVID-19","Pembatasan perjalanan dan pengembangan vaksin mengubah kehidupan sehari-hari."],
    "World_population": ["Delapan miliar manusia dan AI","Populasi dunia melampaui delapan miliar saat AI generatif mulai digunakan luas."]
  };
  HISTORY.events.forEach(ev=>{ if (events[ev.source]) [ev.t,ev.d]=events[ev.source]; });
  const powers = {
    "neolithic": ["Desa Neolitikum","Bulan Sabit Subur","Pilar Göbekli Tepe berdiri ribuan tahun sebelum piramida."],
    "sumer": ["Sumeria","Mesopotamia","Tablet Uruk mencatat pembagian jelai dan bahan pangan."],
    "akkad": ["Akkad","Mesopotamia","Sargon menyatukan berbagai kota di bawah satu kekuasaan."],
    "egypt-old": ["Kerajaan Lama Mesir","Lembah Nil","Piramida Agung menjadi bangunan tertinggi selama sekitar 3.800 tahun."],
    "babylon-old": ["Babilonia Lama","Mesopotamia","Stela Hammurabi memuat sekitar 282 ketentuan hukum."],
    "egypt-new": ["Kerajaan Baru Mesir","Nil dan Levant","Naskah perjanjian Mesir dan Het bertahan dalam dua bahasa."],
    "assyria": ["Asyur","Timur Dekat","Tentara tetap dan jalan pos menopang perluasan kerajaan."],
    "babylon-neo": ["Babilonia Baru","Mesopotamia","Nebukadnezar II membangun Gerbang Ishtar berlapis bata biru."],
    "persia": ["Persia Akhemeniyah","Iran hingga Mesir dan Indus","Sekitar 480 BC, penduduknya diperkirakan mencakup 44% umat manusia."],
    "macedon": ["Makedonia","Yunani hingga India","Aleksander menaklukkan Persia dan wafat pada usia 32 tahun."],
    "maurya": ["Maurya","Anak benua India","Maklumat batu Asoka mencatat penyesalan setelah perang Kalingga."],
    "han": ["Dinasti Han","Asia Timur","Perdagangan sutra dan teknik pembuatan kertas berkembang pada masa Han."],
    "rome": ["Kekaisaran Romawi","Mediterania","Jaringan jalan menghubungkan provinsi dari Britania hingga Asia Barat."],
    "byzantine": ["Bizantium","Mediterania Timur","Romawi Timur bertahan hingga Konstantinopel jatuh pada 1453."],
    "sasanian": ["Persia Sasaniyah","Iran dan Mesopotamia","Persaingan dengan Roma berlangsung selama empat abad."],
    "umayyad": ["Umayyah","Spanyol hingga Asia Tengah","Wilayah kekhalifahan mencapai sekitar 11,1 juta km²."],
    "abbasid": ["Abbasiyah","Baghdad dan dunia Islam","Penerjemah Baghdad mengolah karya ilmiah dari berbagai bahasa."],
    "tang": ["Dinasti Tang","Asia Timur","Chang’an menjadi pusat perdagangan dan pertemuan budaya."],
    "mongol": ["Kekaisaran Mongol","Eurasia","Wilayah darat yang bersambung mencapai 24 juta km²."],
    "mali": ["Mali","Afrika Barat","Mansa Musa membawa emas melintasi Mesir dalam perjalanan haji tahun 1324."],
    "ottoman": ["Utsmaniyah","Anatolia, Balkan dan Levant","Penaklukan Konstantinopel pada 1453 mengakhiri Bizantium."],
    "ming": ["Dinasti Ming","Asia Timur","Armada Zheng He melintasi Samudra Hindia hingga Afrika Timur."],
    "inca": ["Inka","Andes","Tali bersimpul atau quipu membantu pencatatan di sepanjang jaringan jalan."],
    "spain": ["Kekaisaran Spanyol","Global","Perak Potosí beredar hingga Tiongkok pada masa Ming."],
    "mughal": ["Mughal","Anak benua India","Masa Mughal mewariskan Taj Mahal di Agra."],
    "qing": ["Dinasti Qing","Asia Timur","Lebih dari sepertiga penduduk dunia hidup di wilayah Qing sekitar 1820."],
    "russia": ["Kekaisaran Rusia","Eurasia","Wilayahnya pernah membentang hingga Alaska."],
    "france-nap": ["Prancis Napoleon","Eropa","Kitab hukum perdata Napoleon memengaruhi banyak negara."],
    "britain": ["Imperium Britania","Global","Pada 1920 luasnya mencapai sekitar 35,5 juta km²."],
    "usa-ussr": ["AS dan Uni Soviet","Global","Persaingan Perang Dingin mendorong perlombaan senjata nuklir."],
    "usa": ["Amerika Serikat","Global","Setelah 1991 AS menjadi kekuatan ekonomi dan militer utama."]
  };
  HISTORY.powers.forEach(p=>{ if (powers[p.id]) { [p.name,p.seat,p.fact]=powers[p.id]; p.short=p.name; } });
  const labels = {
    "Architect & physician": "Arsitek dan tabib",
    "Pharaoh": "Firaun",
    "Emperor": "Kaisar",
    "King": "Raja",
    "Philosopher": "Filsuf",
    "Teacher": "Guru",
    "Conqueror": "Penakluk",
    "General": "Jenderal",
    "Dictator": "Diktator",
    "Preacher": "Pengkhotbah",
    "Khagan": "Khagan",
    "Prophet": "Nabi",
    "Empress": "Maharani",
    "Caliph": "Khalifah",
    "Mathematician": "Matematikawan",
    "Physician": "Tabib",
    "Sultan": "Sultan",
    "Merchant": "Pedagang",
    "Explorer": "Penjelajah",
    "Admiral": "Laksamana",
    "Printer": "Pencetak",
    "Commander": "Panglima",
    "Navigator": "Navigator",
    "Polymath": "Cendekiawan",
    "Astronomer": "Astronom",
    "Artist": "Seniman",
    "Reformer": "Reformator",
    "Queen": "Ratu",
    "Playwright": "Dramawan",
    "Physicist": "Fisikawan",
    "Tsar": "Tsar",
    "Economist": "Ekonom",
    "President": "Presiden",
    "Liberator": "Pembebas",
    "Naturalist": "Naturalis",
    "Chancellor": "Kanselir",
    "Queen-Empress": "Ratu dan Maharani",
    "Inventor": "Penemu",
    "Engineer": "Insinyur",
    "Leader": "Pemimpin",
    "PM": "Perdana Menteri",
    "Chairman": "Ketua",
    "Activist": "Aktivis",
    "Astronaut": "Astronaut",
    "Computer scientist": "Ilmuwan komputer"
  };
  const places={Egypt:'Mesir',Babylon:'Babilonia',Assyria:'Asyur',China:'Tiongkok',Athens:'Athena',Greece:'Yunani',Macedon:'Makedonia',Carthage:'Kartago',Rome:'Roma',Judea:'Yudea',Byzantium:'Bizantium',Arabia:'Arab',Syria:'Suriah',Venice:'Venesia',Morocco:'Maroko',France:'Prancis',Ottoman:'Utsmaniyah',Spain:'Spanyol',Poland:'Polandia',Germany:'Jerman',England:'Inggris',Italy:'Italia',Russia:'Rusia',Scotland:'Skotlandia',USA:'AS','S. America':'Amerika Selatan',Britain:'Britania','South Africa':'Afrika Selatan'};
  const why = {
    "Imhotep": "Merancang piramida bertingkat Saqqara.",
    "Khufu": "Memerintahkan pembangunan Piramida Agung Giza.",
    "Sargon_of_Akkad": "Membangun kekaisaran Akkad.",
    "Hammurabi": "Menghimpun hukum Babilonia pada stela.",
    "Hatshepsut": "Memerintah Mesir sebagai firaun perempuan.",
    "Ramesses_II": "Memerintah selama 66 tahun dan berdamai dengan Het.",
    "Ashurbanipal": "Mengumpulkan ribuan tablet di perpustakaan Niniwe.",
    "Nebuchadnezzar_II": "Membangun kembali Babilonia.",
    "Laozi": "Tradisi mengaitkannya dengan kitab dasar Taoisme.",
    "Cyrus_the_Great": "Mendirikan Kekaisaran Akhemeniyah.",
    "Gautama_Buddha": "Ajarannya menjadi dasar agama Buddha.",
    "Confucius": "Pemikirannya membentuk etika keluarga dan pemerintahan Tiongkok.",
    "Darius_the_Great": "Mengatur provinsi Persia melalui satrap dan jaringan jalan.",
    "Socrates": "Mengembangkan penyelidikan filsafat melalui tanya jawab.",
    "Plato": "Mendirikan Akademi di Athena.",
    "Aristotle": "Menyusun kajian logika, biologi, dan fisika.",
    "Alexander_the_Great": "Menaklukkan wilayah dari Yunani hingga perbatasan India.",
    "Chandragupta_Maurya": "Menyatukan sebagian besar anak benua India.",
    "Ashoka": "Mendukung penyebaran agama Buddha setelah perang Kalingga.",
    "Qin_Shi_Huang": "Menyatukan Tiongkok dan menyeragamkan aksara.",
    "Hannibal": "Memimpin pasukan Kartago melintasi Alpen.",
    "Julius_Caesar": "Menaklukkan Galia dan menjadi diktator Roma.",
    "Cleopatra": "Mempertahankan kedudukan Mesir di tengah perang saudara Roma.",
    "Augustus": "Menjadi kaisar pertama Roma.",
    "Jesus": "Tokoh sentral dalam Kekristenan.",
    "Trajan": "Memperluas Roma hingga puncak wilayahnya.",
    "Marcus_Aurelius": "Menulis renungan filsafat Stoa saat memerintah Roma.",
    "Constantine_the_Great": "Mendirikan Konstantinopel dan mendukung Kekristenan.",
    "Attila": "Memimpin bangsa Hun menghadapi kedua wilayah Roma.",
    "Justinian_I": "Membukukan hukum Romawi.",
    "Muhammad": "Nabi dalam Islam dan pemimpin komunitas Madinah.",
    "Wu_Zetian": "Memerintah Tiongkok atas namanya sendiri.",
    "Charlemagne": "Menyatukan wilayah Franka dan mendukung pendidikan.",
    "Harun_al-Rashid": "Memimpin Abbasiyah saat Baghdad berkembang pesat.",
    "Al-Khwarizmi": "Karyanya membentuk aljabar dan namanya menjadi asal kata algoritma.",
    "Avicenna": "Menulis rujukan kedokteran Al-Qanun.",
    "Saladin": "Merebut kembali Yerusalem pada 1187.",
    "Genghis_Khan": "Menyatukan kelompok Mongol di stepa.",
    "Kublai_Khan": "Menuntaskan penaklukan Tiongkok dan mendirikan Yuan.",
    "Marco_Polo": "Kisah perjalanannya memperkenalkan Asia kepada pembaca Eropa.",
    "Mansa_Musa": "Kekayaan emas Mali dikenal luas melalui perjalanan hajinya.",
    "Ibn_Battuta": "Menjelajahi Afrika, Asia, dan Eropa.",
    "Timur": "Menjadikan Samarkand pusat kekuasaan.",
    "Zheng_He": "Memimpin armada Ming hingga Afrika Timur.",
    "Johannes_Gutenberg": "Mengembangkan cetak huruf lepas di Eropa.",
    "Joan_of_Arc": "Memimpin pasukan Prancis dalam Perang Seratus Tahun.",
    "Mehmed_the_Conqueror": "Menaklukkan Konstantinopel pada usia 21 tahun.",
    "Christopher_Columbus": "Pelayarannya membuka jalan bagi kolonisasi Eropa di Amerika.",
    "Leonardo_da_Vinci": "Mengkaji anatomi dan mesin di samping melukis.",
    "Nicolaus_Copernicus": "Mengembangkan model tata surya heliosentris.",
    "Michelangelo": "Memahat David dan melukis langit-langit Kapel Sistina.",
    "Martin_Luther": "Mendorong Reformasi Protestan.",
    "Suleiman_the_Magnificent": "Memimpin perluasan Utsmaniyah dan pembaruan hukum.",
    "Elizabeth_I": "Memerintah Inggris pada masa berkembangnya kekuatan maritim.",
    "Akbar": "Menghapus jizyah pada masa pemerintahannya.",
    "William_Shakespeare": "Dramanya terus dipentaskan di seluruh dunia.",
    "Galileo_Galilei": "Menggunakan teleskop untuk mengamati langit.",
    "Isaac_Newton": "Merumuskan hukum gerak dan gravitasi.",
    "Kangxi_Emperor": "Memerintah Dinasti Qing selama 61 tahun.",
    "Peter_the_Great": "Mendirikan Sankt Peterburg.",
    "Adam_Smith": "Menulis The Wealth of Nations.",
    "George_Washington": "Memimpin pasukan revolusi dan menjadi presiden pertama AS.",
    "Napoleon": "Mewariskan kitab hukum perdata Prancis.",
    "Sim%C3%B3n_Bol%C3%ADvar": "Memimpin perjuangan kemerdekaan di Amerika Selatan.",
    "Charles_Darwin": "Merumuskan evolusi melalui seleksi alam.",
    "Abraham_Lincoln": "Memimpin Uni dalam Perang Saudara Amerika dan mendorong penghapusan perbudakan.",
    "Otto_von_Bismarck": "Memimpin penyatuan Jerman.",
    "Karl_Marx": "Kritiknya terhadap kapitalisme memengaruhi gerakan politik global.",
    "Queen_Victoria": "Memerintah pada masa perluasan Imperium Britania.",
    "Thomas_Edison": "Mengembangkan lampu pijar dan perekam suara.",
    "Nikola_Tesla": "Mengembangkan sistem arus bolak-balik.",
    "Marie_Curie": "Meraih Nobel fisika dan kimia.",
    "Mahatma_Gandhi": "Memimpin perlawanan tanpa kekerasan terhadap penjajahan Britania.",
    "Winston_Churchill": "Memimpin Britania selama Perang Dunia II.",
    "Albert_Einstein": "Mengembangkan teori relativitas.",
    "Adolf_Hitler": "Memimpin rezim Nazi yang memulai perang di Eropa dan melakukan Holocaust.",
    "Mao_Zedong": "Mendirikan Republik Rakyat Tiongkok. Kebijakannya turut menyebabkan kelaparan besar.",
    "Alan_Turing": "Meletakkan dasar teori komputasi modern.",
    "Nelson_Mandela": "Menempuh jalan rekonsiliasi setelah 27 tahun di penjara.",
    "Martin_Luther_King_Jr.": "Memimpin gerakan hak sipil melawan segregasi rasial.",
    "Neil_Armstrong": "Manusia pertama yang menginjak Bulan.",
    "Tim_Berners-Lee": "Menciptakan World Wide Web."
  };
  HISTORY.figures.forEach(f=>{
    f.why=why[f.wiki] || f.why; f.role=labels[f.role] || f.role;
    f.pl=f.pl.split('/').map(p=>places[p]||p.replace('China','Tiongkok')).join('/');
  });
}

function localQuiz(pool) {
  const quiz=`Kekaisaran mana yang menguasai pangsa penduduk dunia terbesar?|Britania;Persia Akhemeniyah;Mongol;Roma|Sekitar 480 BC, pangsanya diperkirakan mencapai 44%.
Kekaisaran mana yang terluas?|Mongol;Rusia;Britania;Spanyol|Luasnya mencapai 35,5 juta km² pada 1920.
Kekaisaran mana yang memiliki wilayah darat bersambung terluas?|Mongol;Britania;Qing;Umayyah|Wilayahnya mencapai sekitar 24 juta km².
Kapan pilar awal Göbekli Tepe dibangun?||Sekitar 9600 BC, jauh sebelum Piramida Giza.
Apa isi banyak tablet awal Uruk?|Puisi;Hukum;Doa;Catatan pembukuan|Juru tulis mencatat pembagian jelai dan bir.
Kekaisaran apa yang dibangun Sargon?|Mesir;Akkad;Asyur;Babilonia|Sargon menyatukan berbagai kota Sumeria.
Berapa lama Piramida Agung menjadi bangunan tertinggi?|400 tahun;1.200 tahun;3.800 tahun;900 tahun|Sekitar 3.800 tahun, hingga abad XIV.
Siapa kaisar saat Roma mencapai luas maksimum?||Pada 117 AD wilayah Trajan mencapai lima juta km².
Kapan Romawi Timur jatuh?||Utsmaniyah menaklukkan Konstantinopel pada 1453.
Siapa penguasa Mali yang dikenal karena kekayaan emasnya?||Mansa Musa membagikan emas saat berhaji pada 1324.
Berapa tahun sebelum pelayaran Kolumbus armada Zheng He mulai berlayar?|12 tahun;87 tahun;200 tahun;Tidak pernah|Selisih antara 1405 dan 1492 adalah 87 tahun.
Berapa bagian penduduk Eropa yang tewas akibat Maut Hitam?||Perkiraannya sekitar sepertiga hingga setengah.
Berapa populasi dunia sekitar 10 000 BC?|4 juta;80 juta;400.000;50 juta|Taksiran dalam seri ini sekitar empat juta jiwa.
Peristiwa apa yang sama-sama terjadi pada 1991?|Pendaratan Bulan dan PC;Uni Soviet bubar dan web dibuka;Perang Dunia II berakhir dan PBB berdiri;Penisilin dan radar|Tim Berners-Lee memperkenalkan web kepada publik pada tahun bubarnya Uni Soviet.`.split('\n');
  pool.forEach((q,i)=>{const [question,options,explanation]=quiz[i].split('|');q.q=question;q.e=explanation;if(options)q.o=options.split(';');});
}
