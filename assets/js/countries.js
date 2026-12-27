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
      ${external(article(c.title.replaceAll(' ','_')).url,tr('Sumber','Source')+' · Wikipedia')}</article>`).join(''));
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
      <p class="country-note">${tr('Tahun di atas adalah tonggak pembentukan negara modern yang dipilih untuk kartu ini; belum tentu menandai awal peradaban atau pengakuan internasional.','The year above is the modern-state milestone chosen for this card; it need not mark the origins of a civilization or international recognition.')}</p>
      ${external(article(c.title.replaceAll(' ','_')).url,tr('Sumber','Source')+' · Wikipedia')}
      <a class="country-open" href="/negara/">← ${tr('Semua negara','All countries')}</a>
    </article>`;
  }else{
    document.querySelector('h1').textContent=tr('Negara tidak ditemukan','Country not found');
    out.innerHTML='<p>'+tr('Kode negara tidak ada di daftar 195 negara.','That country code is not in the list of 195 countries.')+' <a class="country-open" href="/negara/">← '+tr('Semua negara','All countries')+'</a></p>';
  }
}else render();
