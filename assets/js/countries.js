'use strict';
document.title=tr('Negara Dunia','World Countries')+' · History';
const names=['id','en'].map(lang=>new Intl.DisplayNames(lang,{type:'region'}));
const regions=ID?['Afrika','Asia','Eropa','Amerika','Oseania']:['Africa','Asia','Europe','Americas','Oceania'];
const eventsByType={
 I:tr('Kemerdekaan','Independence'),D:tr('Deklarasi','Declaration'),
 R:tr('Pemulihan kedaulatan','Restoration'),U:tr('Penyatuan','Union'),
 C:tr('Konstitusi','Constitution'),F:tr('Pembentukan','Formation')
};
const titles={PS:'State of Palestine',VA:'Vatican City',GE:'Georgia (country)',CG:'Republic of the Congo',CD:'Democratic Republic of the Congo',FM:'Federated States of Micronesia',TR:'Turkey',TL:'East Timor',CI:'Ivory Coast',CV:'Cape Verde',CZ:'Czech Republic',US:'United States',GB:'United Kingdom',MM:'Myanmar',BA:'Bosnia and Herzegovina',TT:'Trinidad and Tobago',AG:'Antigua and Barbuda',KN:'Saint Kitts and Nevis',LC:'Saint Lucia',VC:'Saint Vincent and the Grenadines',ST:'São Tomé and Príncipe',BS:'The Bahamas',GM:'The Gambia'};
const FOUNDERS={"ID":["Soekarno","Sukarno"],"MY":["Tunku Abdul Rahman","Tunku_Abdul_Rahman"],"SG":["Lee Kuan Yew","Lee_Kuan_Yew"],"TH":["Rama I","Rama_I"],"PH":["José Rizal","José_Rizal"],"VN":["Ho Chi Minh","Ho_Chi_Minh"],"MM":["Aung San","Aung_San"],"KH":["Norodom Sihanouk","Norodom_Sihanouk"],"LA":["Souphanouvong","Souphanouvong"],"BN":["Omar Ali Saifuddien III","Omar_Ali_Saifuddien_III"],"TL":["Xanana Gusmão","Xanana_Gusmão"],"CN":["Mao Zedong","Mao_Zedong"],"JP":["Emperor Meiji","Emperor_Meiji"],"KR":["Syngman Rhee","Syngman_Rhee"],"KP":["Kim Il Sung","Kim_Il_Sung"],"MN":["Genghis Khan","Genghis_Khan"],"TW":["Sun Yat-sen","Sun_Yat-sen"],"IN":["Mahatma Gandhi","Mahatma_Gandhi"],"PK":["Muhammad Ali Jinnah","Muhammad_Ali_Jinnah"],"BD":["Sheikh Mujibur Rahman","Sheikh_Mujibur_Rahman"],"NP":["Prithvi Narayan Shah","Prithvi_Narayan_Shah"],"LK":["D. S. Senanayake","D._S._Senanayake"],"BT":["Ngawang Namgyal","Ngawang_Namgyal"],"MV":["Muhammad Thakurufaanu","Muhammad_Thakurufaanu_al-Auzam"],"AF":["Ahmad Shah Durrani","Ahmad_Shah_Durrani"],"TR":["Mustafa Kemal Atatürk","Mustafa_Kemal_Atatürk"],"IR":["Cyrus the Great","Cyrus_the_Great"],"IQ":["Faisal I","Faisal_I_of_Iraq"],"SA":["Ibn Saud","Ibn_Saud"],"IL":["David Ben-Gurion","David_Ben-Gurion"],"JO":["Abdullah I","Abdullah_I_of_Jordan"],"LB":["Bechara El Khoury","Bechara_El_Khoury"],"SY":["Shukri al-Quwatli","Shukri_al-Quwatli"],"YE":["Imam Yahya","Yahya_Muhammad_Hamid_ed-Din"],"OM":["Said bin Taimur","Said_bin_Taimur"],"AE":["Zayed bin Sultan Al Nahyan","Zayed_bin_Sultan_Al_Nahyan"],"QA":["Jassim bin Mohammed Al Thani","Jassim_bin_Mohammed_Al_Thani"],"KW":["Abdullah Al-Salim Al-Sabah","Abdullah_Al-Salim_Al-Sabah"],"BH":["Isa bin Salman Al Khalifa","Isa_bin_Salman_Al_Khalifa"],"PS":["Yasser Arafat","Yasser_Arafat"],"CY":["Makarios III","Makarios_III"],"KZ":["Nursultan Nazarbayev","Nursultan_Nazarbayev"],"UZ":["Timur","Timur"],"TM":["Saparmurat Niyazov","Saparmurat_Niyazov"],"KG":["Kurmanjan Datka","Kurmanjan_Datka"],"TJ":["Ismoil Somoni","Ismoil_Somoni"],"GE":["David IV","David_IV_of_Georgia"],"AM":["Aram Manukian","Aram_Manukian"],"AZ":["Mammad Amin Rasulzade","Mammad_Amin_Rasulzade"],"RU":["Peter the Great","Peter_the_Great"],"UA":["Bohdan Khmelnytsky","Bohdan_Khmelnytsky"],"BY":["Pyotr Masherov","Pyotr_Masherov"],"MD":["Stephen the Great","Stephen_the_Great"],"PL":["Józef Piłsudski","Józef_Piłsudski"],"CZ":["Tomáš Masaryk","Tomáš_Masaryk"],"SK":["Milan Rastislav Štefánik","Milan_Rastislav_Štefánik"],"HU":["Stephen I","Stephen_I_of_Hungary"],"RO":["Alexandru Ioan Cuza","Alexandru_Ioan_Cuza"],"BG":["Vasil Levski","Vasil_Levski"],"GR":["Theodoros Kolokotronis","Theodoros_Kolokotronis"],"RS":["Karađorđe","Karađorđe"],"HR":["Franjo Tuđman","Franjo_Tuđman"],"BA":["Alija Izetbegović","Alija_Izetbegović"],"ME":["Nikola I","Nikola_I_of_Montenegro"],"MK":["Goce Delčev","Goce_Delčev"],"AL":["Skanderbeg","Skanderbeg"],"SI":["Primož Trubar","Primož_Trubar"],"LT":["Mindaugas","Mindaugas"],"LV":["Kārlis Ulmanis","Kārlis_Ulmanis"],"EE":["Konstantin Päts","Konstantin_Päts"],"FI":["Carl Gustaf Mannerheim","Carl_Gustaf_Emil_Mannerheim"],"SE":["Gustav Vasa","Gustav_I_of_Sweden"],"NO":["Harald Fairhair","Harald_Fairhair"],"DK":["Gorm the Old","Gorm_the_Old"],"IE":["Michael Collins","Michael_Collins_(Irish_leader)"],"IS":["Jón Sigurðsson","Jón_Sigurðsson"],"GB":["Winston Churchill","Winston_Churchill"],"FR":["Charles de Gaulle","Charles_de_Gaulle"],"DE":["Otto von Bismarck","Otto_von_Bismarck"],"IT":["Giuseppe Garibaldi","Giuseppe_Garibaldi"],"ES":["Isabella I","Isabella_I_of_Castile"],"PT":["Afonso I","Afonso_I_of_Portugal"],"NL":["William of Orange","William_the_Silent"],"BE":["Leopold I","Leopold_I_of_Belgium"],"AT":["Maria Theresa","Maria_Theresa"],"CH":["Henri Dufour","Henri_Dufour"],"MT":["Manwel Dimech","Manwel_Dimech"],"EG":["Muhammad Ali","Muhammad_Ali_of_Egypt"],"NG":["Nnamdi Azikiwe","Nnamdi_Azikiwe"],"GH":["Kwame Nkrumah","Kwame_Nkrumah"],"KE":["Jomo Kenyatta","Jomo_Kenyatta"],"ZA":["Nelson Mandela","Nelson_Mandela"],"ET":["Menelik II","Menelik_II"],"MA":["Mohammed V","Mohammed_V_of_Morocco"],"DZ":["Ahmed Ben Bella","Ahmed_Ben_Bella"],"TN":["Habib Bourguiba","Habib_Bourguiba"],"LY":["Idris I","Idris_of_Libya"],"SD":["Ismail al-Azhari","Ismail_al-Azhari"],"AO":["Agostinho Neto","Agostinho_Neto"],"MZ":["Samora Machel","Samora_Machel"],"TZ":["Julius Nyerere","Julius_Nyerere"],"ZW":["Robert Mugabe","Robert_Mugabe"],"CM":["Ahmadou Ahidjo","Ahmadou_Ahidjo"],"CI":["Félix Houphouët-Boigny","Félix_Houphouët-Boigny"],"SN":["Léopold Sédar Senghor","Léopold_Sédar_Senghor"],"ML":["Modibo Keïta","Modibo_Keïta"],"NE":["Hamani Diori","Hamani_Diori"],"TD":["François Tombalbaye","François_Tombalbaye"],"SO":["Aden Abdullah Osman","Aden_Abdullah_Osman_Daar"],"RW":["Grégoire Kayibanda","Grégoire_Kayibanda"],"BI":["Louis Rwagasore","Louis_Rwagasore"],"MW":["Hastings Banda","Hastings_Banda"],"ZM":["Kenneth Kaunda","Kenneth_Kaunda"],"BW":["Seretse Khama","Seretse_Khama"],"NA":["Sam Nujoma","Sam_Nujoma"],"MG":["Philibert Tsiranana","Philibert_Tsiranana"],"MU":["Seewoosagur Ramgoolam","Seewoosagur_Ramgoolam"],"GM":["Dawda Jawara","Dawda_Jawara"],"SL":["Milton Margai","Milton_Margai"],"LR":["Joseph Jenkins Roberts","Joseph_Jenkins_Roberts"],"TG":["Sylvanus Olympio","Sylvanus_Olympio"],"BJ":["Hubert Maga","Hubert_Maga"],"MR":["Moktar Ould Daddah","Moktar_Ould_Daddah"],"DJ":["Hassan Gouled Aptidon","Hassan_Gouled_Aptidon"],"KM":["Ahmed Abdallah","Ahmed_Abdallah"],"CV":["Aristides Pereira","Aristides_Pereira"],"ST":["Manuel Pinto da Costa","Manuel_Pinto_da_Costa"],"GA":["Léon M’ba","Léon_M%27ba"],"CG":["Fulbert Youlou","Fulbert_Youlou"],"CD":["Patrice Lumumba","Patrice_Lumumba"],"CF":["David Dacko","David_Dacko"],"SS":["John Garang","John_Garang"],"LS":["Moshoeshoe I","Moshoeshoe_I"],"SZ":["Sobhuza II","Sobhuza_II"],"SC":["James Mancham","James_Mancham"],"UG":["Milton Obote","Milton_Obote"],"BF":["Maurice Yaméogo","Maurice_Yaméogo"],"GN":["Ahmed Sékou Touré","Ahmed_Sékou_Touré"],"GW":["Amílcar Cabral","Amílcar_Cabral"],"ER":["Isaias Afwerki","Isaias_Afwerki"],"US":["George Washington","George_Washington"],"CA":["John A. Macdonald","John_A._Macdonald"],"MX":["Miguel Hidalgo","Miguel_Hidalgo_y_Costilla"],"GT":["Justo Rufino Barrios","Justo_Rufino_Barrios"],"BZ":["George Cadle Price","George_Cadle_Price"],"HN":["Francisco Morazán","Francisco_Morazán"],"SV":["José Matías Delgado","José_Matías_Delgado"],"CR":["Juan Rafael Mora","Juan_Rafael_Mora_Porras"],"PA":["Manuel Amador Guerrero","Manuel_Amador_Guerrero"],"CU":["José Martí","José_Martí"],"DO":["Juan Pablo Duarte","Juan_Pablo_Duarte"],"HT":["Toussaint Louverture","Toussaint_Louverture"],"JM":["Alexander Bustamante","Alexander_Bustamante"],"TT":["Eric Williams","Eric_Williams"],"BB":["Errol Barrow","Errol_Barrow"],"BS":["Lynden Pindling","Lynden_Pindling"],"GY":["Cheddi Jagan","Cheddi_Jagan"],"SR":["Johan Ferrier","Johan_Ferrier"],"CO":["Simón Bolívar","Simón_Bolívar"],"VE":["Simón Bolívar","Simón_Bolívar"],"EC":["Eloy Alfaro","Eloy_Alfaro"],"PE":["José de San Martín","José_de_San_Martín"],"BO":["Antonio José de Sucre","Antonio_José_de_Sucre"],"BR":["Pedro I","Pedro_I_of_Brazil"],"PY":["José Gaspar Rodríguez de Francia","José_Gaspar_Rodríguez_de_Francia"],"UY":["José Gervasio Artigas","José_Gervasio_Artigas"],"AR":["José de San Martín","José_de_San_Martín"],"CL":["Bernardo O’Higgins","Bernardo_O%27Higgins"],"AG":["Vere Bird","Vere_Bird"],"DM":["Edward Oliver LeBlanc","Edward_Oliver_LeBlanc"],"GD":["Eric Gairy","Eric_Gairy"],"KN":["Robert Bradshaw","Robert_Llewellyn_Bradshaw"],"LC":["John Compton","John_Compton"],"VC":["Milton Cato","Milton_Cato"],"NI":["José Santos Zelaya","José_Santos_Zelaya"],"AU":["Edmund Barton","Edmund_Barton"],"NZ":["William Hobson","William_Hobson"],"FJ":["Ratu Seru Cakobau","Seru_Epenisa_Cakobau"],"PG":["Michael Somare","Michael_Somare"],"VU":["Walter Lini","Walter_Lini"],"WS":["Malietoa Tanumafili II","Malietoa_Tanumafili_II"],"TO":["George Tupou I","George_Tupou_I"],"KI":["Ieremia Tabai","Ieremia_Tabai"],"FM":["Tosiwo Nakayama","Tosiwo_Nakayama"],"MH":["Amata Kabua","Amata_Kabua"],"PW":["Kuniwo Nakamura","Kuniwo_Nakamura"],"NR":["Hammer DeRoburt","Hammer_DeRoburt"],"TV":["Toaripi Lauti","Toaripi_Lauti"],"SB":["Peter Kenilorea","Peter_Kenilorea"]};
const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const countries=nationRows.split('\n').map(row=>{
  const [region,code,date,type,...rest]=row.split(' ');
  const [id,en]=names.map(n=>n.of(code));
  const name=code==='PS'?tr('Palestina','Palestine'):code==='VA'?tr('Takhta Suci · Vatikan','Holy See · Vatican City'):tr(id,en);
  const story=rest.join(' ').split('|');
  return {region,code,year:+date,type,name,story:tr(...story),title:titles[code]||en,
    match:normalize([code,name,id,en,titles[code],date,...rest.join(' ').matchAll(/\d{4}/g)].join(' '))};
});
const search=$('#find'),region=$('#region'),order=$('#order'),out=$('#countries'),more=$('#more');
region.add(new Option(tr('Semua wilayah','All regions'),''));
regions.forEach((label,i)=>region.add(new Option(label,i)));
search.value=resume.query||'';
region.value=resume.region||'';
order.value=resume.order||'az';
let limit=resume.limit||24;
saveProgress=()=>({query:search.value,region:region.value,order:order.value,limit});
function render(start=0){
  const q=normalize(search.value.trim());
  const rows=countries.filter(c=>(!region.value||c.region===region.value)&&c.match.includes(q));
  rows.sort((a,b)=>(order.value==='az'?0:(a.year-b.year)*(order.value==='new'?-1:1))||a.name.localeCompare(b.name,ID?'id':'en'));
  $('#total').textContent=rows.length+' / 195 '+tr('negara','countries');
  if(!start)out.replaceChildren();
  if(!rows.length)out.textContent=tr('Tidak ada hasil. Coba nama atau tahun lain.','No matches. Try another name or year.');
  out.insertAdjacentHTML('beforeend',rows.slice(start,limit).map(c=>`
    <article class="country">
      <div class="country-head"><img loading="lazy" decoding="async" width="56" height="42" alt="" src="/assets/flags/${c.code.toLowerCase()}.svg">
      <div><h2><a class="country-link" href="/negara/${c.code.toLowerCase()}/">${escapeText(c.name)}</a></h2><small>${regions[c.region]} · ${c.code}</small></div></div>
      <div class="country-year"><strong>${c.year}</strong>${eventsByType[c.type]}</div>
      <p>${escapeText(c.story)}</p>
      <a class="country-open" href="/negara/${c.code.toLowerCase()}/">${tr('Ringkasan berdiri','Founded summary')} →</a>

      <a class="country-map-btn" href="/negara/${c.code.toLowerCase()}/#map"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14"/></svg>${tr('Peta exact','Exact map')}</a>      ${external(article(c.title.replaceAll(' ','_')).url,tr('Sumber','Source')+' · Wikipedia')}</article>`).join(''));
  more.hidden=rows.length<=limit;
}
function resetList(){limit=24;render();}
search.oninput=region.onchange=order.onchange=resetList;
$('#clear').onclick=()=>{search.value=region.value='';order.value='az';resetList();search.focus();};
more.onclick=()=>{limit+=24;render(limit-24);};
$('#notes').innerHTML=tr('Cakupan mengikuti 193 anggota PBB serta dua negara pengamat, Takhta Suci dan Palestina. Tahun yang ditampilkan tidak selalu menandai awal peradaban atau pengakuan internasional.','Includes 193 UN members and two observer states, the Holy See and Palestine. A milestone need not mark the origins of a civilization or international recognition.')+
  ' <a href="https://www.un.org/en/about-us/member-states">UN</a> · <a href="https://www.un.org/en/about-us/non-member-states">'+tr('Pengamat','Observers')+'</a> · <a href="https://thefactbook.org/fields/independence/2024">World Factbook</a> · <a href="/assets/flags/LICENSE">flag-icons · MIT</a>';

// Country endpoint: /negara/<code>/ — founded summary for one country.
const detailCode=(location.pathname.match(/^\/negara\/([a-z]{2})\/?$/)||[])[1];
if(detailCode){
  const c=countries.find(x=>x.code===detailCode.toUpperCase());
  document.querySelector('.gazette').hidden=true;
  document.querySelector('.country-meta').hidden=true;
  more.hidden=true;
  if(c){
    document.title=c.name+' · '+c.year+' · History';
    document.querySelector('h1').textContent=c.name;
    document.querySelector('.eyebrow').textContent=regions[c.region]+' · '+c.code;
    document.querySelector('.lede').textContent=tr('Ringkasan berdiri','Founded summary');
    out.classList.add('country-detail-wrap');
    out.innerHTML=`
    <article class="country country-detail">
      <div class="country-head"><img width="84" height="63" alt="" src="/assets/flags/${c.code.toLowerCase()}.svg">
      <div><h2>${escapeText(c.name)}</h2><small>${regions[c.region]} · ${c.code}</small></div></div>
      <div class="country-year"><strong>${c.year}</strong>${eventsByType[c.type]}</div>
      <p>${escapeText(c.story)}</p>

      <figure class="country-exact-map" id="map"><svg viewBox="0 0 1080 540" role="img" aria-label="${escapeText(c.name)}"><path data-country-shape d=""/></svg><figcaption>${tr('Peta exact','Exact map')} · ${escapeText(c.name)} · Natural Earth</figcaption></figure>
      <div class="country-founder" data-founder hidden></div>
      <p class="country-note">${tr('Tahun di atas adalah tonggak pembentukan negara modern yang dipilih untuk kartu ini; belum tentu menandai awal peradaban atau pengakuan internasional.','The year above is the modern-state milestone chosen for this card; it need not mark the origins of a civilization or international recognition.')}</p>
      ${external(article(c.title.replaceAll(' ','_')).url,tr('Sumber','Source')+' · Wikipedia')}
      <a class="country-open" href="/negara/">← ${tr('Semua negara','All countries')}</a>
    </article>`;
    const mapBase=location.pathname.startsWith('/history/')?'/public/history/assets/js/country-map.js':'/assets/js/country-map.js';
    const mapScript=document.createElement('script');mapScript.src=mapBase;
    mapScript.onload=()=>{const m=typeof COUNTRY_MAP!=='undefined'&&COUNTRY_MAP[c.code];const fig=out.querySelector('.country-exact-map');if(!m){fig.hidden=true;return;}const svg=fig.querySelector('svg');svg.setAttribute('viewBox',m[1]);svg.querySelector('[data-country-shape]').setAttribute('d',m[0]);if(location.hash==='#map')fig.scrollIntoView({block:'center'});};
    mapScript.onerror=()=>{out.querySelector('.country-exact-map').hidden=true;};
    document.head.append(mapScript);
    const founder=FOUNDERS[c.code];
    if(founder){
      const box=out.querySelector('[data-founder]');box.hidden=false;
      box.innerHTML=`<img alt="" width="96" height="96" hidden><div><small>${tr('Tokoh pendiri & figur bangsa','Founder & national figure')}</small><strong>${escapeText(founder[0])}</strong>${external(article(founder[1]).url,tr('Sumber','Source')+' · Wikipedia')}</div>`;
      if(typeof wikiSummary==='function')wikiSummary(founder[1]).then(d=>{const img=box.querySelector('img');if(d&&d.thumb){img.src=d.thumb;img.alt=founder[0];img.hidden=false;}}).catch(()=>{});
    }
  }else{
    document.querySelector('h1').textContent=tr('Negara tidak ditemukan','Country not found');
    out.innerHTML='<p>'+tr('Kode negara tidak ada di daftar 195 negara.','That country code is not in the list of 195 countries.')+' <a class="country-open" href="/negara/">← '+tr('Semua negara','All countries')+'</a></p>';
  }
}else render();
