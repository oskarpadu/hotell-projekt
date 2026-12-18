'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const key='oomaja.v1', uid=()=>crypto.randomUUID();
const day=(add=0,from=new Date())=>{
  const d=new Date(from);
  d.setDate(d.getDate()+add);
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
};
const fmt=v=>v.split('-').reverse().join('.');
const nights=()=>Math.round((Date.parse(q.b)-Date.parse(q.a))/86400000);
const people=n=>n+(n===1?' külaline':' külalist');
const stay=()=>nights()+(nights()===1?' öö':' ööd');
const defaults=()=>({city:'',a:day(1),b:day(3),count:1,stars:[],services:[]});
let db, q=defaults(), userId, owner, booking, draft, filter={}, busy=false;
try{q=JSON.parse(sessionStorage.getItem('oomaja.otsing'))||q}catch{}
function read(){
  db=JSON.parse(localStorage.getItem(key)||'null')||structuredClone(SEED);
  db.saved??=[];
  db.closed??=[];
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(db))}
  catch(e){read();throw Error('Salvestamine ebaõnnestus. Kontrolli vaba ruumi või eemalda mõni foto.')}
}
const person=id=>db.p.find(p=>p.id===id);
const me=()=>person(userId);
const links=()=>me()?.own?.filter(([o])=>!db.closed.includes(o))||[];
const role=()=>links().find(([o])=>o===owner);
const hotel=id=>db.h.find(h=>h.id===id);
const publicHotel=h=>h&&!db.closed.includes(h.o);
const own=()=>db.h.filter(h=>h.o===owner);
const rooms=h=>h.k.flatMap(f=>f.toad);
const capacity=r=>r.v+r.l;
const guests=b=>b.g.map(([a,c,k])=>esc(a+' '+c)+(k?' (laps)':'')).join(', ');
const check=(ok,message='Selleks toiminguks puudub õigus.')=>{if(!ok)throw Error(message)};
function free(h){
  return rooms(h).filter(r=>capacity(r)>=q.count&&!db.br.some(b=>
    b.h===h.id && b.room===r.id && b.s==='aktiivne' && b.a<q.b && b.b>q.a));
}
function message(text){
  const n=$('#notice');
  n.textContent=text;n.hidden=false;
  clearTimeout(message.timer);message.timer=setTimeout(()=>n.hidden=true,5500);
}
const paths={
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  date:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4',
  users:'M15 21v-2a6 6 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 3 0 7m1 3q5 1 4 7',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  heart:'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z',
  building:'M5 21V3h14v18M2 21h20M9 7h1m4 0h1m-6 4h1m4 0h1m-5 10v-5h4v5',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  tick:'M4 12l5 5L20 6'
};
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const btn=(a,t,id='',cls='outline')=>`<button type="button" class="${cls}" data-do="${a}" data-id="${esc(id)}">${t}</button>`;
const link=(url,title,cls='')=>`<a href="#${url}" class="${cls}">${title}</a>`;
const field=(label,name,value='',type='text',attrs='required maxlength="50"')=>`<label>${label}<input type="${type}" name="${name}" value="${esc(value)}" ${attrs}></label>`;
const select=(label,name,opts,v)=>`<label>${label}<select name="${name}">${opts.map(([id,text])=>`<option value="${esc(id)}" ${id===v?'selected':''}>${esc(text)}</option>`).join('')}</select></label>`;
const checks=(name,list,values)=>`<div class="row">${list.map(t=>`<label class="check"><input type="checkbox" name="${name}" value="${t}" ${values.includes(t)?'checked':''}>${t}</label>`).join('')}</div>`;
const stars=h=>`<span class="stars" aria-label="${h.tarnid} tärni">${'★'.repeat(h.tarnid)}</span>`;
const tags=h=>`<div class="tags">${h.teen.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
const photo=h=>h.photos[0]||'pildid/tuba.jpg';
const empty=t=>`<div class="panel">${t}</div>`;
const dates=(a,b)=>`${fmt(a)} – ${fmt(b)}`;
function search(detail=false){
  const item=(i,l,html)=>`<label>${icon(i)}<span>${l}</span>${html}</label>`;
  return `<form class="search" id="search">
    ${detail?'':item('pin','Sihtkoht',`<input name="city" placeholder="Linn või hotell" list="cities" value="${esc(q.city)}" maxlength="100"><datalist id="cities">${[...new Set(db.h.filter(publicHotel).map(h=>h.linn))].map(t=>`<option value="${esc(t)}"></option>`).join('')}</datalist>`)}
    ${item('date','Saabumine',`<input required type="date" name="a" min="${day()}" value="${q.a}">`)}
    ${item('date','Lahkumine',`<input required type="date" name="b" min="${day(1,q.a+'T12:00')}" value="${q.b}">`)}
    ${item('users','Külalised',`<select name="count">${Array.from({length:Math.max(20,q.count,...db.h.filter(publicHotel).flatMap(h=>rooms(h).map(capacity)))},(_,i)=>`<option value="${i+1}" ${i+1===q.count?'selected':''}>${people(i+1)}</option>`).join('')}</select>`)}
    <button>${icon('search')}${detail?'Kontrolli':'Otsi'}</button>
  </form>`;
}
function card(h,results=false){
  const saved=db.saved.includes(h.id);
  return `<article class="card">
   <a href="#hotell/${h.id}"><img src="${esc(photo(h))}" alt="${esc(h.nimi)}">
    <div><small>${icon('pin')}${esc(h.linn)} ${stars(h)}</small>
    <h3>${esc(h.nimi)}</h3><span>${results?free(h).length+' vaba tuba':esc(h.teen.slice(0,3).join(' · ')||h.aadr)}</span>
    <strong>Vaata hotelli ${icon('arrow')}</strong></div></a>
    ${btn('like',icon('heart')+`<span class="sr">${saved?'Eemalda lemmikutest':'Lisa lemmikutesse'}</span>`,h.id,'like '+(saved?'liked':''))}
  </article>`;
}
function home(){
  return `<section class="hero"><h1>Kuhu jääd ööseks?</h1><p>Leia endale sobiv hotell Eestis.</p></section>
  ${search()}<div class="bar"><h2>Soovitatud hotellid</h2>${link('otsing','Kõik hotellid '+icon('arrow'),'link')}</div>
  <div class="grid">${db.h.filter(publicHotel).slice(-4).map(h=>card(h)).join('')||empty('Hotelle pole veel lisatud.')}</div>`;
}
function results(){
  const list=db.h.filter(h=>publicHotel(h)&&[h.nimi,h.linn,h.aadr].some(t=>t.toLowerCase().includes(q.city.toLowerCase()))
    &&(!q.stars.length||q.stars.includes(String(h.tarnid)))&&q.services.every(t=>h.teen.includes(t))&&free(h).length);
  return `${search()}<div class="results"><aside class="panel"><div class="bar"><h3>Filtrid</h3>${btn('clear','Tühjenda','','link')}</div>
    <h4>Tärnid</h4>${checks('stars',['5','4','3','2','1'],q.stars)}<h4>Teenused</h4>${checks('services',TE,q.services)}</aside>
    <section><h2>${list.length} ${list.length===1?'hotell':'hotelli'}${q.city?' – '+esc(q.city):''}</h2>
    ${list.length?`<div class="grid">${list.map(h=>card(h,true)).join('')}</div>`:empty('Sobivaid tube ei leitud. Muuda kuupäevi, külaliste arvu või filtreid. '+btn('all','Näita kõiki hotelle','','link'))}</section></div>`;
}
function detail(h){
  const groups=new Map();
  for(const r of free(h)){
    const k=JSON.stringify([r.t,r.v,r.l,r.m]);
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(r);
  }
  return `${link('otsing','← Kõik hotellid','link')}
  <div class="bar"><h1>${esc(h.nimi)} ${stars(h)}</h1><span>${esc(h.aadr+', '+h.linn)}</span></div>
  <div class="gallery"><img id="large" src="${esc(photo(h))}" alt="${esc(h.nimi)}">
  ${h.photos.length>1?`<div>${h.photos.map((p,i)=>btn('photo',`<img alt="Foto ${i+1}" src="${esc(p)}">`,i,'thumb')).join('')}</div>`:''}</div>
  <div class="cols"><section><p>${esc(h.kirj)}</p>${tags(h)}${!h.photos.length?'<p>Näidispilt</p>':''}</section>
  <aside>${h.lah.length?'<h3>Läheduses</h3>'+h.lah.map(([name,m])=>`<div class="bar">${esc(name)} <b>${m} m</b></div>`).join(''):''}</aside></div>
  <h2>Vabad toad</h2>${search(true)}
  <p>${dates(q.a,q.b)} · ${stay()} · ${people(q.count)}</p>
  ${[...groups.values()].map(rs=>{const r=rs[0];return `<div class="panel bar"><div><h3>${TU[r.t]}</h3>
  Voodikohti ${r.v}, lisavoodeid ${r.l} · ${r.m.map(esc).join(', ')}</div><div class="row">${rs.length} vaba ${link('broneeri/'+h.id+'/'+r.id,'Broneeri','button')}</div></div>`}).join('')||empty('Selleks ajaks sobivat tuba ei ole. Proovi teisi kuupäevi või külaliste arvu.')}`;
}
function guestFields(i){
  return `<div class="guest">
    <div class="bar"><b class="guest-number"></b>${btn('dropGuest','Eemalda','','danger')}</div>
    <div class="row guest-fields">
      ${field('Eesnimi','first'+i)}${field('Perenimi','last'+i)}
      <label class="check"><input type="checkbox" name="child${i}">Laps</label>
    </div>
    <div class="self-guest" hidden>${icon('tick')} <span></span></div>
  </div>`;
}
function guestSummary(){
  const children=all('.guest input[type=checkbox]:enabled:checked').length;
  const adults=q.count-children;
  return `${adults} ${adults===1?'täiskasvanu':'täiskasvanut'}`+
    (children?` ja ${children} ${children===1?'laps':'last'}`:'');
}
function showGuestName(){
  const form=$('#reserve');
  const name=[form.elements.first.value,form.elements.last.value].join(' ').trim();
  $('.self-guest span').textContent=name||'Kasutame broneerija nime.';
}
function updateGuests(){
  const rows=all('.guest'), max=+$('#guests').dataset.limit;
  q.count=rows.length;
  sessionStorage.setItem('oomaja.otsing',JSON.stringify(q));
  rows.forEach((row,i)=>{
    const self=i===0&&$('#self').checked;
    row.querySelector('.guest-number').textContent=`${i+1}. külaline`;
    const remove=row.querySelector('button');
    remove.hidden=rows.length===1;
    remove.setAttribute('aria-label',`Eemalda ${i+1}. külaline`);
    row.querySelector('.guest-fields').hidden=self;
    row.querySelector('.self-guest').hidden=!self;
    row.querySelectorAll('input').forEach((input,j)=>{
      input.name=['first','last','child'][j]+i;
      input.disabled=self;
    });
  });
  showGuestName();
  $('#guestTotal').textContent=guestSummary();
  $('#guestCount').textContent=people(q.count);
  $('#addGuest').disabled=q.count>=max;
  $('#limit').textContent=max===1?'See tuba on ühele inimesele.':`Tuppa mahub kuni ${max} inimest.`;
  $('#addGuest').hidden=max===1;
}
function reserve(h,r){
  if(!r)return empty('See tuba ei ole enam vaba. '+link('hotell/'+h.id,'Vali teine tuba','link'));
  return `${link('hotell/'+h.id,'← Tagasi hotelli juurde','link')}<h1>Broneeringu andmed</h1>
   <form id="reserve" class="cols"><section class="panel"><h3>Broneerija</h3><p>Kasuta proovimiseks väljamõeldud andmeid.</p>
   <div class="row">${field('Eesnimi','first')}${field('Perenimi','last')}</div>${field('E-post','email','','email','required maxlength="100" placeholder="nimi@example.com"')}
   <label class="check"><input id="self" name="self" type="checkbox" checked>Majutun ise</label>
   <div class="bar guest-header"><h3>Külalised</h3><strong id="guestCount" aria-live="polite"></strong></div>
   <div id="guests" data-limit="${capacity(r)}">${Array.from({length:q.count},(_,i)=>guestFields(i)).join('')}</div>
   <div class="row"><button id="addGuest" type="button" class="outline" data-do="addGuest">+ Lisa külaline</button><span id="limit"></span></div>
   <p>Vähemalt üks külaline peab olema täiskasvanu.</p></section>
   <aside class="panel summary"><img src="${esc(photo(h))}" alt=""><h3>${esc(h.nimi)}</h3><p>${TU[r.t]}<br>${dates(q.a,q.b)} · ${stay()}<br><b id="guestTotal" aria-live="polite"></b></p><button>Kinnita broneering ${icon('arrow')}</button></aside></form>`;
}
const lookup=()=>`<form class="panel narrow" id="lookup"><h1>Minu broneering</h1><p>Sisesta broneerimisel kasutatud e-post ja kinnituses näidatud number.</p>${field('Broneeringu number','nr')}${field('E-post','email','','email','required maxlength="100"')}<button>Leia broneering</button></form>`;
function receipt(b){
  if(!b)return lookup();
  const active=b.s==='aktiivne';
  return `<section class="panel narrow"><h1>Broneering on ${active?'kinnitatud':'tühistatud'}</h1>
  <h2>${b.nr}</h2><p>${esc(hotel(b.h).nimi)} · ${TU[b.t]}<br>${dates(b.a,b.b)}</p><h3>${people(b.g.length)}</h3>${guests(b)}
  <p>Hoia number alles. Broneeringu leiad selles brauseris numbri ja e-posti järgi.</p><div class="row">${link('avaleht','Avalehele','button')}${active?btn('cancel','Tühista broneering','','danger'):''}</div></section>`;
}


const emailField=(value='')=>field('E-post','email',value,'email','required maxlength="100"');
const passField=(v='',attrs='required')=>field('Parool','pass',v,'password',attrs+' minlength="8" maxlength="128"');
const identity=()=>`<div class="row">${field('Eesnimi','first')}${field('Perenimi','last')}</div>${emailField()}`;
const warning='<p>Kasuta ainult väljamõeldud andmeid ja testparooli.</p>';
function login(){
  return `<form class="panel narrow" id="login"><h1>Logi sisse</h1>${warning}
  ${emailField('mari.tamm@example.com')}${passField('parool123')}<button>Logi sisse</button>
  <h4>Proovi näidiskontot</h4><div class="row">${[[1,'Administraator'],[2,'Töötaja'],[3,'Kaks omanikku'],[6,'Platvormi haldur']].map(([i,t])=>btn('demo',t,i)).join('')}</div>
  <p>Näidiskontode parool on <b>parool123</b>.</p>${link('registreeri','Registreeri ettevõte või FIE →','link')}</form>`;
}
function register(){
  return `<form class="panel narrow" id="register"><h1>Registreeri omanik</h1>${warning}${field('Omaniku nimi','name','','text','required maxlength="100"')}
  <div class="row">${select('Tüüp','type',[['ettevote','Ettevõte'],['FIE','FIE']])}${field('Registrikood','code','','text','required maxlength="20"')}</div>
  <h3>Esimene administraator</h3>${identity()}${passField()}<p>Vali vähemalt 8 märki. Olemasoleva konto puhul kasuta oma praegust parooli.</p>
  <button>Registreeri</button></form>`;
}
const choose=()=>`<div class="panel narrow"><h1>Vali omanik</h1>${links().map(([o,a])=>btn('owner',`${esc(db.o[o])} · ${a?'administraator':'tavakasutaja'}`,o)).join('')}${me()?.manager?link('haldur','Platvormi haldur','button'):''}</div>`;
function bookings(list){
  return `${list.map(b=>`<div class="panel"><div class="bar"><h3>${esc(hotel(b.h).nimi)} · ${TU[b.t]}</h3><b>${b.s==='aktiivne'?'Aktiivne':'Tühistatud'}</b></div>
  ${dates(b.a,b.b)} · ${b.nr}<p>${guests(b)}</p></div>`).join('')||empty('Broneeringuid ei leitud.')}`;
}
function staff(admin){
  return `<h2>Kasutajad</h2>${db.p.filter(p=>p.own?.some(([o])=>o===owner)).map(p=>{
    const a=p.own.find(([o])=>o===owner)[1];
    return `<div class="panel bar"><div><b>${esc(p.en+' '+p.pn)}</b> · ${a?'Administraator':'Tavakasutaja'}<br>${esc(p.em)}</div>
    ${admin?`<div class="row">${btn('role',a?'Tee tavakasutajaks':'Tee administraatoriks',p.id)}${btn('unlink','Eemalda',p.id,'danger')}</div>`:''}</div>`;
  }).join('')}
  ${admin?`<form class="panel" id="staff"><h3>Lisa kasutaja</h3><p>Olemasoleva konto sidumiseks piisab e-postist. Uue konto jaoks sisesta ka nimi ja vähemalt 8 märgiga testparool.</p>
  ${emailField()}<div class="row">${field('Eesnimi','first','','text','maxlength="50"')}${field('Perenimi','last','','text','maxlength="50"')}${passField('','')}</div>
  <label class="check"><input name="admin" type="checkbox">Administraator</label><button>Lisa kasutaja</button></form>`:''}`;
}
function dashboard(page){
  const admin=role()[1];
  let body=`<div class="bar"><h2>Minu hotellid</h2>${admin?link('lisa','+ Lisa hotell','button'):''}</div>`;
  body+=own().map(h=>`<div class="panel bar"><div><h3>${esc(h.nimi)} ${stars(h)}</h3>${esc(h.linn)} · ${rooms(h).length} tuba · ${db.br.filter(b=>b.h===h.id&&b.s==='aktiivne').length} aktiivset broneeringut</div>
  <div class="row">${link('hotell/'+h.id,'Vaata','link')}${admin?link('muuda/'+h.id,'Muuda','outline')+btn('delete','Kustuta',h.id,'danger'):''}</div></div>`).join('')||empty('Sellel omanikul pole veel hotelle.');
  if(page==='kasutajad')body=staff(admin);
  if(page==='broneeringud')body='<h2>Broneeringud</h2>'+bookings(db.br.filter(b=>hotel(b.h).o===owner));
  return `<h1>${esc(db.o[owner])}</h1><p>${esc(me().en+' '+me().pn)} · ${admin?'Administraator':'Tavakasutaja'}</p>
  <div class="row">${[['haldus','Hotellid'],['broneeringud','Broneeringud'],['kasutajad','Kasutajad']].map(([p,t])=>link(p,t,page===p?'button':'outline')).join('')}${links().length>1||me().manager?link('vali','Vaheta rolli','link'):''}</div>${body}`;
}
function manager(){
  return `<h1>Platvormi ülevaade</h1>${links().length?link('vali','Vaheta rolli','link'):''}
  ${Object.keys(db.o).map(Number).map(o=>`<div class="panel bar"><div><h3>${esc(db.o[o])}</h3>
    ${db.p.filter(p=>p.own?.some(([id])=>id===o)).length} kasutajat · ${db.h.filter(h=>h.o===o).map(h=>esc(h.nimi)).join(', ')||'Hotelle pole'}</div>
    ${btn('close',db.closed.includes(o)?'Ava omanik':'Sulge omanik',o)}</div>`).join('')}
  <h2>Broneeringud</h2><form class="row" id="filter">${select('Hotell','hotel',[['','Kõik hotellid'],...db.h.map(h=>[String(h.id),h.nimi])],filter.hotel)}${field('Majutuse kuupäev','date',filter.date,'date','')}<button>Filtreeri</button></form>
  ${bookings(db.br.filter(b=>(!filter.hotel||b.h===+filter.hotel)&&(!filter.date||b.a<=filter.date&&filter.date<b.b)))}`;
}
function roomFields(r){
  return `<fieldset data-room="${r.id}"><div class="row">
    ${field('Korrus','floor',r.floor,'number','required min="-10" max="200"')}
    ${field('Toa nr','nr',r.nr,'text','required maxlength="10"')}
    ${select('Toatüüp','type',TU.map((t,i)=>[i,t]),r.t)}
    ${field('Voodikohti','beds',r.v,'number','required min="1" max="20"')}
    ${field('Lisavoodeid','extra',r.l,'number','required min="0" max="10"')}
    ${btn('remove','Eemalda tuba','','danger')}</div>${checks('amenity',MU,r.m)}</fieldset>`;
}
const near=([name='',dist='']=[])=>`<div class="row near">${field('Koht või teenus','place',name,'text','maxlength="100" placeholder="Bussipeatus"')}${field('Kaugus meetrites','distance',dist,'number','min="0" max="1000000"')}${btn('remove','Eemalda','','link')}</div>`;
const thumbnails=()=>draft.photos.map((p,i)=>`<div><img src="${esc(p)}" alt="Foto ${i+1}">${btn('removePhoto','Eemalda foto',i,'link')}</div>`).join('');
function editor(h){
  draft=h?structuredClone(h):{o:owner,teen:[],lah:[],photos:[],k:[],tarnid:3};
  return `${link('haldus','← Minu hotellid','link')}<h1>${h?'Muuda hotelli':'Lisa hotell'}</h1>
   <form id="edit"><section class="panel"><div class="row">${field('Hotelli nimi','name',h?.nimi,'text','required maxlength="100"')}${field('Linn','city',h?.linn)}
   ${field('Aadress','address',h?.aadr,'text','required maxlength="140"')}${select('Tärnid','stars',[1,2,3,4,5].map(i=>[i,'★'.repeat(i)]),draft.tarnid)}</div>
   <label>Kirjeldus<textarea name="info" maxlength="2000">${esc(h?.kirj)}</textarea></label>
   <h3>Hotelli teenused</h3>${checks('service',TE,draft.teen)}
   <h3>Fotod</h3><div class="row" id="photos">${thumbnails()}</div><label>Lisa kuni 5 fotot (JPG, PNG, WebP)<input type="file" multiple accept="image/jpeg,image/png,image/webp" id="files"></label>
   <h3>Läheduses</h3><div id="near">${draft.lah.length?draft.lah.map(near).join(''):near()}</div>${btn('near','+ Lisa koht')}</section>
   <section class="panel"><h2>Korrused ja toad</h2><p>Sama korruse numbriga toad kuuluvad kokku. Igal korrusel peab toa number olema kordumatu.</p>
   <div id="rooms">${draft.k.flatMap(k=>k.toad.map(r=>roomFields({...r,floor:k.nr}))).join('')||newRoom()}</div>
   ${btn('room','+ Lisa tuba')}</section><div class="row"><button>Salvesta hotell</button>${link('haldus','Loobu','link')}</div></form>`;
}
const newRoom=()=>roomFields({id:uid(),floor:1,t:1,v:2,l:0,m:['WC','Dušš']});
async function shrink(file){
  check(file.size<=12000000&&['image/jpeg','image/webp','image/png'].includes(file.type),'Vali kuni 12 MB suurune JPG-, PNG- või WebP-fail.');
  const img=await createImageBitmap(file);
  const c=document.createElement('canvas'),s=Math.min(1,1050/Math.max(img.width,img.height));
  c.width=img.width*s;c.height=img.height*s;
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close();
  return c.toDataURL('image/jpeg',.76);
}
function saveHotel(f){
  check(role()?.[1]&&draft.o===owner&&(!draft.id||hotel(draft.id)?.o===owner));
  const k=[],lah=[];
  for(const el of all('[data-room]')){
    const value=n=>el.querySelector(`[name="${n}"]`).value.trim();
    const nr=value('nr'),floor=+value('floor');
    let level=k.find(l=>l.nr===floor);
    if(!level){level={nr:floor,toad:[]};k.push(level)}
    check(nr&&!level.toad.some(r=>r.nr.toLowerCase()===nr.toLowerCase()),'Kontrolli toa numbrit. Samal korrusel ei tohi see korduda.');
    level.toad.push({id:el.dataset.room,nr,t:+value('type'),v:+value('beds'),l:+value('extra'),m:[...el.querySelectorAll(':checked')].map(i=>i.value)});
  }
  check(k.length,'Lisa vähemalt üks tuba.');
  for(const el of all('.near')){
    const [n,d]=[...el.querySelectorAll('input')].map(i=>i.value.trim());
    if(n||d){check(n&&d,'Lisa nii koha nimi kui ka kaugus.');lah.push([n,+d])}
  }
  for(const b of db.br.filter(b=>b.h===draft.id&&b.s==='aktiivne')){
    const r=rooms({k}).find(r=>r.id===b.room);
    check(r&&r.t===b.t&&capacity(r)>=b.g.length,'Aktiivse broneeringuga tuba peab alles jääma ning säilitama toatüübi ja piisava mahutavuse.');
  }
  const h={...draft,id:draft.id||Math.max(0,...db.h.map(h=>h.id))+1,nimi:f.name,linn:f.city,aadr:f.address,tarnid:+f.stars,kirj:f.info,teen:all('[name=service]:checked').map(i=>i.value),lah,k};
  if(draft.id)Object.assign(hotel(h.id),h);else db.h.push(h);
  save();go('haldus');
}


const route=()=>location.hash.slice(1).split('/');
function go(path){
  if(location.hash==='#'+path)render();
  else location.hash=path;
}
function view(page,id,room){
  const h=hotel(+id);
  switch(page){
    case 'otsing':return results();
    case 'lemmikud':return `<h1>Lemmikud</h1>${db.saved.some(i=>publicHotel(hotel(i)))?`<div class="grid">${db.h.filter(t=>publicHotel(t)&&db.saved.includes(t.id)).map(t=>card(t)).join('')}</div>`:empty('Salvesta hotell südamega, et see siit hiljem üles leida. '+link('otsing','Vaata hotelle','link'))}`;
    case 'hotell':return publicHotel(h)?detail(h):empty('Hotell ei ole saadaval.');
    case 'broneeri':return publicHotel(h)?reserve(h,free(h).find(r=>r.id===room)):empty('Hotell ei ole saadaval.');
    case 'otsi-broneeringut':return lookup();
    case 'kinnitus':return receipt(db.br.find(b=>b.nr===booking));
    case 'registreeri':return register();
    case 'login':return login();
    case 'vali':return me()?choose():login();
    case 'haldur':return me()?.manager?manager():login();
    case 'lisa':case 'muuda':
      if(role()?.[1]&&(page==='lisa'||h?.o===owner))return editor(page==='lisa'?null:h);
      return empty('Hotelli lisamiseks või muutmiseks logi sisse selle omaniku administraatorina. '+link('login','Logi sisse','link'));
    case 'haldus':case 'broneeringud':case 'kasutajad':return role()?dashboard(page):login();
    default:return home();
  }
}
function render(top=true){
  if(q.a<day()){q.a=day();q.b=day(1)}
  sessionStorage.setItem('oomaja.otsing',JSON.stringify(q));const [page,id,r]=route();
  $('nav').innerHTML=link('avaleht','Hotellid',(!page||page==='avaleht'||page==='otsing')?'current':'')+
    link('lemmikud',icon('heart')+'Lemmikud',page==='lemmikud'?'current':'')+
    link('otsi-broneeringut','Minu broneering',page==='otsi-broneeringut'?'current':'')+
    (me()?link(owner?'haldus':'haldur',icon('building')+'Haldus','outline')+btn('logout','Logi välja','','link'):link('login',icon('building')+'Hotelliomanikule','outline'));
  $('main').className='wrap';
  $('main').innerHTML=view(page,id,r);
  if($('#reserve'))updateGuests();
  $('#notice').hidden=true;
  if(top)scrollTo(0,0);
}
function logout(){owner=userId=booking=draft=undefined;filter={};go('avaleht')}
function toggle(list,item){
  if(list.includes(item))list.splice(list.indexOf(item),1);
  else list.push(item);
}
function click(button){
  const id=+button.dataset.id;
  switch(button.dataset.do){
    case 'reset':
      if(confirm('Kustutada selles brauseris lisatud andmed ja taastada näidisandmed?')){
        localStorage.removeItem(key);read();q=defaults();logout();
      }break;
    case 'all':q=defaults();render();break;
    case 'clear':q.stars=[];q.services=[];render(false);break;
    case 'like':toggle(db.saved,id);save();render(false);break;
    case 'photo':$('#large').src=button.querySelector('img').src;break;
    case 'addGuest':
      if(q.count<+$('#guests').dataset.limit){
        $('#guests').insertAdjacentHTML('beforeend',guestFields(q.count));
        updateGuests();
        $('#guests .guest:last-child input').focus();
      }break;
    case 'dropGuest':{
      if(q.count<=1)break;
      const row=button.closest('.guest');
      if(row===$('.guest'))$('#self').checked=false;
      row.remove();
      updateGuests();
      break;
    }
    case 'cancel':
      if(confirm('Kas tühistada broneering '+booking+'?')){
        db.br.find(b=>b.nr===booking).s='tuhistatud';save();render();
      }break;
    case 'demo':$('[name=email]').value=person(id).em;$('[name=pass]').value='parool123';break;
    case 'logout':logout();break;
    case 'owner':check(links().some(([o])=>o===id));owner=id;go('haldus');break;
    case 'near':$('#near').insertAdjacentHTML('beforeend',near());break;
    case 'room':$('#rooms').insertAdjacentHTML('beforeend',newRoom());break;
    case 'remove':button.closest('fieldset,.near').remove();break;
    case 'removePhoto':draft.photos.splice(id,1);$('#photos').innerHTML=thumbnails();break;
    case 'delete':
      check(role()?.[1]&&hotel(id)?.o===owner);
      check(!db.br.some(b=>b.h===id),'Broneeringute ajalooga hotelli ei saa kustutada.');
      if(confirm('Kas kustutada hotell koos kõigi tubadega?')){
        db.h=db.h.filter(h=>h.id!==id);db.saved=db.saved.filter(i=>i!==id);save();render();
      }break;
    case 'role':case 'unlink':{
      const p=person(id),rel=p.own.find(([o])=>o===owner);
      check(role()?.[1]&&rel);
      check(!rel[1]||db.p.some(t=>t!==p&&t.own?.some(([o,a])=>o===owner&&a)),'Viimast administraatorit ei saa eemaldada ega tavakasutajaks muuta.');
      if(button.dataset.do==='role')rel[1]=+!rel[1];
      else if(confirm('Kas eemaldada kasutaja selle omaniku juurest?'))p.own=p.own.filter(t=>t!==rel);
      save();if(!role())logout();else render(false);break;
    }
    case 'close':
      check(me()?.manager);
      if(confirm('Muuta omaniku ligipääsu? Suletud omaniku hotellid peidetakse ja töötajad ei pääse tema haldusse.')){
        toggle(db.closed,id);save();if(!role())owner=undefined;render(false);
      }break;
  }
}
async function derive(pass,salt){
  const encode=s=>new TextEncoder().encode(s);
  const k=await crypto.subtle.importKey('raw',encode(pass),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:encode(salt),iterations:600000,hash:'SHA-256'},k,256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
async function account(f,existing,staff=false){
  if(existing?.hash||existing?.id<=6){
    if(!staff)check(await valid(existing,f.pass),'Selle konto parool ei sobi.');
    return existing;
  }
  check((existing||f.first&&f.last)&&f.pass.length>=8,'Uuele kasutajale sisesta nimi ja vähemalt 8 märgiga parool.');
  const p=existing||newPerson(f);
  p.salt=uid();p.hash=await derive(f.pass,p.salt);
  return p;
}
const valid=async(p,pass)=>p?.hash?p.hash===await derive(pass,p.salt):p?.id<=6&&pass==='parool123';
function newPerson(f){
  const p={id:Math.max(...db.p.map(p=>p.id))+1,en:f.first,pn:f.last,em:f.email};
  db.p.push(p);return p;
}
function enter(p){
  userId=p.id;owner=undefined;
  const roles=links();
  if(roles.length+Number(!!p.manager)>1)go('vali');
  else if(p.manager)go('haldur');
  else{owner=roles[0][0];go('haldus')}
}
async function submit(form){
  const f=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,k==='pass'?v:String(v).trim()]));
  check(![...form.querySelectorAll('input[required]:enabled')].some(i=>!i.value.trim()),'Täida kõik kohustuslikud väljad.');
  if(f.email)f.email=f.email.toLowerCase();
  const p=db.p.find(p=>p.em===f.email);
  const [page,id,rid]=route();
  switch(form.id){
    case 'search':
      check(f.a>=day()&&f.b>f.a,'Lahkumine peab olema pärast saabumist.');
      Object.assign(q,{a:f.a,b:f.b,count:+f.count});
      sessionStorage.setItem('oomaja.otsing',JSON.stringify(q));if(page==='hotell'){render(false);$('#search').scrollIntoView({block:'center'})}
      else{q.city=f.city;if(page!=='otsing'){q.stars=[];q.services=[]}go('otsing')}break;
    case 'reserve':{
      const h=hotel(+id);
      check(publicHotel(h)&&q.a>=day()&&q.b>q.a,'Kontrolli hotelli ja kuupäevi.');
      const r=free(h).find(r=>r.id===rid);
      check(r,'Tuba ei ole enam vaba. Vali uus tuba.');
      const g=all('.guest').map((row,i)=>i===0&&f.self
        ? [f.first,f.last,0]
        : [f['first'+i],f['last'+i],+!!f['child'+i]]);
      check(g.length>=1&&g.length<=capacity(r),'Kontrolli külaliste arvu ja toa mahutavust.');
      check(g.some(t=>!t[2]),'Vähemalt üks külaline peab olema täiskasvanu.');
      const client=p||newPerson(f);
      booking='BR-'+new Date().getFullYear()+'-'+uid().slice(0,8).toUpperCase();
      db.br.unshift({nr:booking,k:client.id,h:h.id,t:r.t,room:r.id,g,a:q.a,b:q.b,s:'aktiivne'});
      save();go('kinnitus');break;
    }
    case 'lookup':
      check(p&&db.br.some(b=>b.nr===f.nr.toUpperCase()&&b.k===p.id),'Broneeringut ei leitud. Kontrolli numbrit ja e-posti.');
      booking=f.nr.toUpperCase();go('kinnitus');break;
    case 'login':
      check(await valid(p,f.pass),'Vale e-post või parool.');
      check(p.manager||p.own?.some(([o])=>!db.closed.includes(o)),'Kontol puudub aktiivne omaniku seos.');
      enter(p);break;
    case 'register':{
      const code=f.code.toUpperCase();
      check(!Object.values(db.rk).includes(code),'Registrikood on juba kasutusel.');
      const admin=await account(f,p);
      const o=Math.max(...Object.keys(db.o))+1;
      db.o[o]=f.name;db.rk[o]=code;db.ot[o]=f.type;
      (admin.own??=[]).push([o,1]);save();userId=admin.id;owner=o;go('haldus');break;
    }
    case 'staff':{
      check(role()?.[1]);
      check(!p?.own?.some(([o])=>o===owner),'See inimene on juba kasutaja.');
      const worker=await account(f,p,true);
      (worker.own??=[]).push([owner,+!!f.admin]);save();render();break;
    }
    case 'filter':filter=f;render(false);break;
    case 'edit':saveHotel(f);break;
  }
}
async function change(el){
  if(el.closest('#reserve')&&el.type==='checkbox')updateGuests();
  if(el.name==='a'&&el.value){
    const end=$('[name=b]');end.min=day(1,el.value+'T12:00');
    if(end.value<end.min)end.value=end.min;
  }
  if(el.name==='count'){
    q.count=+el.value;
    sessionStorage.setItem('oomaja.otsing',JSON.stringify(q));
    if(['hotell','otsing'].includes(route()[0])&&el.form.checkValidity()){
      syncSearch(el.form);
      render(false);
      $('[name=count]').focus({preventScroll:true});
    }
  }
  if(el.closest('.results')&&el.type==='checkbox'){
    toggle(q[el.name],el.value);render(false);
  }
  if(el.id==='files'){
    const files=[...el.files];el.value='';
    check(files.length+draft.photos.length<=5,'Ühe hotelli kohta saab lisada kuni 5 fotot.');
    const photos=await Promise.all(files.map(shrink));
    draft.photos.push(...photos);$('#photos').innerHTML=thumbnails();
  }
}
async function run(action){
  if(busy)return message('Oota, kuni eelmine toiming lõpeb.');
  busy=true;
  try{await action()}catch(e){message(e.message)}finally{busy=false}
}
function syncSearch(form){
  const {a,b,count,city}=form.elements;
  Object.assign(q,{a:a.value,b:b.value,count:+count.value});
  if(city)q.city=city.value.trim();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');
  if(b){e.preventDefault();run(()=>click(b))}
  const a=e.target.closest('a');
  const form=$('#search');
  if(form&&a&&/^#(hotell\/|broneeri\/|otsing$)/.test(a.hash)){
    if(!form.reportValidity()){e.preventDefault();return}
    syncSearch(form);
    if(a.hash.startsWith('#broneeri/')&&!free(hotel(+route()[1])).some(r=>r.id===a.hash.split('/')[2])){
      e.preventDefault();render(false);message('Valitud ajaks pole see tuba vaba. Vali uus tuba.');return;
    }
  }
  if(a&&a.hash===location.hash){e.preventDefault();render()}
});
document.addEventListener('submit',e=>{e.preventDefault();run(()=>submit(e.target))});
document.addEventListener('input',e=>{
  if(e.target.matches('#reserve [name=first],#reserve [name=last]'))showGuestName();
});
document.addEventListener('change',e=>run(()=>change(e.target)));
window.addEventListener('hashchange',()=>render());
window.addEventListener('storage',e=>{
  if(e.key===key){read();if(owner&&!role())logout();else render(false);message('Andmed muutusid teisel vahelehel. Vaade uuendati.')}
});
try{read();render()}catch(e){message('Rakendus ei käivitunud. Luba brauseris kohalik salvestus või taasta algandmed.')}

