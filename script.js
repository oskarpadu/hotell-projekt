const TU=['Üheinimesetuba','Kaheinimesetuba','Kaks eraldi voodit','Sviit','Presidendisviit'],
TE=['Wifi','Bassein','Saun','Pesupesemine','Kingapuhastus','Hommikusöök'],
MU=['WC','Dušš','Vann','Televiisor','Kliimaseade','Minibaar'];
const rm=(nr,t,v,l)=>({nr,t,v,l,m:t>2?[...MU]:['WC','Dušš','Televiisor']});
const SEED={o:{1:'Merepõik Hotellid OÜ',2:'Peeter Saar FIE',3:'Saare Puhkemajad OÜ'},rk:{1:'12345678',2:'11223344',3:'33445566'},ot:{1:'ettevote',2:'FIE',3:'ettevote'},
p:[{id:1,en:'Mari',pn:'Tamm',em:'mari.tamm@example.com',own:[[1,1]]},
{id:2,en:'Jaan',pn:'Kask',em:'jaan.kask@example.com',own:[[1,0]]},
{id:3,en:'Liisa',pn:'Mägi',em:'liisa.magi@example.com',own:[[1,0],[2,1]]},
{id:4,en:'Peeter',pn:'Saar',em:'peeter.saar@example.com',own:[[2,1]]},
{id:5,en:'Andres',pn:'Põld',em:'andres.pold@example.com',own:[[3,1]]},
{id:7,en:'Kristiina',pn:'Lepik',em:'kristiina.lepik@example.com'},
{id:8,en:'Toomas',pn:'Rebane',em:'toomas.rebane@example.com'},
{id:9,en:'Helen',pn:'Sepp',em:'helen.sepp@example.com'}],
h:[{id:1,o:1,nimi:'Hotell Merepõik',linn:'Tallinn',aadr:'Sadama 12',tarnid:4,kirj:'Kaasaegne hotell sadama lähedal.',teen:['Wifi','Pesupesemine','Hommikusöök'],lah:[['Tallinna sadamaterminal',300],['Vanalinn',800]],
k:[{nr:1,toad:[rm('101',0,1,0),rm('102',1,2,1),rm('103',2,2,1)]},{nr:2,toad:[rm('201',1,2,1),rm('202',2,2,1),rm('203',3,2,2)]},{nr:3,toad:[rm('301',3,2,2),rm('302',4,4,2)]}]},
{id:2,o:1,nimi:'Pärnu Rannahotell',linn:'Pärnu',aadr:'Ranna puiestee 5',tarnid:5,kirj:'Luksuslik hotell otse rannas.',teen:['Wifi','Bassein','Saun','Kingapuhastus','Hommikusöök'],lah:[['Pärnu rand',100],['Spaa-keskus',250]],
k:[{nr:1,toad:[rm('101',1,2,1),rm('102',1,2,1),rm('103',0,1,0)]},{nr:2,toad:[rm('201',3,2,2),rm('202',4,4,2)]}]},
{id:3,o:2,nimi:'Emajõe Külalistemaja',linn:'Tartu',aadr:'Jõe 3',tarnid:3,kirj:'Hubane külalistemaja kesklinnas.',teen:['Wifi','Hommikusöök'],lah:[['Tartu Ülikool',500],['Bussijaam',700]],
k:[{nr:1,toad:[rm('1',0,1,0),rm('2',2,2,1)]},{nr:2,toad:[rm('11',1,2,1),rm('12',2,2,1)]}]},
{id:4,o:3,nimi:'Saaremaa Puhkemaja',linn:'Kuressaare',aadr:'Lossi 7',tarnid:4,kirj:'Rahulik puhkemaja linnuse lähedal.',teen:['Wifi','Bassein','Saun'],lah:[['Kuressaare linnus',400]],
k:[{nr:1,toad:[rm('101',1,2,1),rm('102',2,2,1)]},{nr:2,toad:[rm('201',3,2,2),rm('202',0,1,0)]}]}],
br:[{nr:'BR-2026-0001',k:7,h:1,t:1,a:'2026-12-20',b:'2026-12-23',s:'aktiivne',g:[['Kristiina','Lepik',0],['Mart','Lepik',0],['Kärt','Lepik',1]]},
{nr:'BR-2026-0002',k:8,h:2,t:3,a:'2026-12-28',b:'2027-01-02',s:'aktiivne',g:[['Toomas','Rebane',0],['Eva','Rebane',0],['Siim','Rebane',1],['Mari','Rebane',1]]},
{nr:'BR-2026-0003',k:9,h:3,t:2,a:'2027-01-10',b:'2027-01-12',s:'aktiivne',g:[['Helen','Sepp',0],['Karl','Sepp',0]]},
{nr:'BR-2026-0004',k:7,h:4,t:1,a:'2027-02-05',b:'2027-02-08',s:'tuhistatud',g:[['Kristiina','Lepik',0],['Mart','Lepik',0]]},
{nr:'BR-2026-0005',k:8,h:1,t:1,a:'2026-12-21',b:'2026-12-24',s:'aktiivne',g:[['Toomas','Rebane',0],['Eva','Rebane',0]]}]};
let D;try{D=JSON.parse(localStorage.getItem('hv2'))}catch(e){}
if(!D)D=JSON.parse(JSON.stringify(SEED));
const save=()=>{try{localStorage.setItem('hv2',JSON.stringify(D))}catch(e){}};
const $=s=>document.querySelector(s),val=id=>($('#'+id)||{}).value||'',E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hid=id=>D.h.find(h=>h.id===id),rooms=h=>h.k.flatMap(k=>k.toad),stars=n=>'★'.repeat(n)+'☆'.repeat(5-n),fmt=d=>d.split('-').reverse().join('.'),
nights=(a,b)=>Math.round((new Date(b)-new Date(a))/864e5),types=h=>[...new Set(rooms(h).map(r=>r.t))].sort(),
cap=(h,t)=>Math.max(...rooms(h).filter(r=>r.t===t).map(r=>r.v+r.l)),
free=(h,t,a,b)=>rooms(h).filter(r=>r.t===t).length-D.br.filter(x=>x.h===h.id&&x.t===t&&x.s==='aktiivne'&&x.a<b&&x.b>a).length,
avail=(h,q)=>types(h).filter(t=>free(h,t,q.a,q.b)>0&&cap(h,t)>=q.n),
inp=(id,l,v='',t='text',x='')=>`<label>${l}<input id="${id}" type="${t}" value="${E(v)}" ${x}></label>`,
chips=a=>a.map(t=>`<span class="chip">${E(t)}</span>`).join('');
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),
plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)},TODAY=iso(new Date());
let S={v:'home',rg:{},q:{linn:'',a:plus(1),b:plus(3),n:2,star:0,te:[]},msg:'',user:null,own:null};
const err=()=>S.msg?`<p class="bad">${S.msg}</p>`:'';
const V={};
V.home=()=>{const q=S.q;const hs=S.msg?[]:D.h.filter(h=>(!q.linn||(h.linn+' '+h.nimi).toLowerCase().includes(q.linn.toLowerCase()))&&h.tarnid>=q.star&&q.te.every(t=>h.teen.includes(t))).map(h=>({h,ty:avail(h,q)})).filter(x=>x.ty.length);
return `<h1>Leia endale sobiv hotell</h1><div class="c"><div class="row f">${inp('q_linn','Linn või hotell',q.linn)}${inp('q_a','Saabumine',q.a,'date',`min="${TODAY}"`)}${inp('q_b','Lahkumine',q.b,'date')}${inp('q_n','Külalisi',q.n,'number','min="1" max="10"')}<label>Tärne vähemalt<select id="q_s">${[0,1,2,3,4,5].map(i=>`<option value="${i}"${i==q.star?' selected':''}>${i||'Kõik'}</option>`).join('')}</select></label><button data-act="search">Otsi</button></div><div class="row"><span class="mu">Teenused:</span>${TE.map(t=>`<label class="chk"><input type="checkbox" class="qt" value="${t}"${q.te.includes(t)?' checked':''}> ${t}</label>`).join('')}</div></div>${err()}${S.msg?'':`<h2>Leitud ${hs.length} hotelli · ${fmt(q.a)} – ${fmt(q.b)}</h2>`}${hs.map(({h,ty})=>`<div class="c hot"><div class="ph">Pilt</div><div><h3>${E(h.nimi)}</h3><div class="mu">${stars(h.tarnid)} · ${E(h.linn)}, ${E(h.aadr)}</div><div>${chips(h.teen)}</div><div class="mu">Vabu toatüüpe: ${ty.length}</div></div><button data-act="open" data-id="${h.id}">Vaata</button></div>`).join('')}${!S.msg&&!hs.length?'<p>Sobivaid hotelle ei leitud.</p>':''}`};
V.hotel=()=>{const h=hid(S.hid),q=S.q;return `<p><a href="#" data-act="home">← Tagasi otsingusse</a></p><div class="c"><div class="ph big">Pildid</div><h1>${E(h.nimi)}</h1><div class="mu">${stars(h.tarnid)} · ${E(h.aadr)}, ${E(h.linn)}</div><p>${E(h.kirj)}</p><h3>Hotelli teenused</h3>${chips(h.teen)}<h3>Läheduses</h3>${h.lah.map(l=>`<div>${E(l[0])}: ${l[1]} m</div>`).join('')}</div><div class="c"><h2>Vabad toatüübid</h2><div class="row f">${inp('h_a','Saabumine',q.a,'date')}${inp('h_b','Lahkumine',q.b,'date')}${inp('h_n','Külalisi',q.n,'number','min="1" max="10"')}<button data-act="check">Kontrolli</button></div>${err()}${S.msg?'':`<div class="sc"><table><tr><th>Toatüüp</th><th>Voodikohti</th><th>Lisavoodeid</th><th>Mugavused</th><th>Mahutab</th><th>Vabu</th><th></th></tr>${types(h).map(t=>{const rs=rooms(h).filter(r=>r.t===t),f=free(h,t,q.a,q.b);return `<tr><td>${TU[t]}</td><td>${Math.max(...rs.map(r=>r.v))}</td><td>${Math.max(...rs.map(r=>r.l))}</td><td>${[...new Set(rs.flatMap(r=>r.m))].join(', ')}</td><td>${cap(h,t)}</td><td>${Math.max(f,0)}</td><td><button data-act="pick" data-t="${t}"${f<1||cap(h,t)<q.n?' disabled':''}>Vali</button></td></tr>`}).join('')}</table></div>`}</div>`};
V.book=()=>{const b=S.bk,h=hid(b.h);return `<p><a href="#" data-act="back">← Tagasi</a></p><h1>Broneeringu andmed</h1><div class="two"><div class="c"><h3>Broneerija</h3><div class="row f">${inp('b_en','Eesnimi',b.en)}${inp('b_pn','Perenimi',b.pn)}${inp('b_em','E-post',b.em,'email')}</div><h3>Külalised (${b.g.length}/${cap(h,b.t)})</h3>${b.g.map((g,i)=>`<div class="row f">${inp('g_en'+i,'Eesnimi',g.en)}${inp('g_pn'+i,'Perenimi',g.pn)}<label class="chk"><input type="checkbox" id="g_l${i}"${g.laps?' checked':''}> Laps</label><button class="sec" data-act="delg" data-i="${i}"${b.g.length<2?' disabled title="Vähemalt üks külaline peab jääma"':''}>Eemalda</button></div>`).join('')}<button class="sec" data-act="addg"${b.g.length>=cap(h,b.t)?' disabled':''}>+ Lisa külaline</button><p class="mu">Toas mahub kuni ${cap(h,b.t)} külalist (voodikohad ja lisavoodid kokku).</p></div><div class="c"><h3>Kokkuvõte</h3><p>${E(h.nimi)}<br>${TU[b.t]}<br>${fmt(b.a)} – ${fmt(b.b)} (${nights(b.a,b.b)} ööd)<br>Külalisi: ${b.g.length}</p>${err()}<button data-act="confirm">Kinnita broneering</button></div></div>`};
V.done=()=>{const b=D.br.find(x=>x.nr===S.last),h=hid(b.h),ok=b.s==='aktiivne';return `<div class="c nar"><h1>${ok?'Broneering on tehtud!':'Broneering on tühistatud'}</h1><p>Broneeringu number: <b>${b.nr}</b></p><p>${E(h.nimi)}, ${E(h.linn)}<br>${TU[b.t]}<br>${fmt(b.a)} – ${fmt(b.b)} (${nights(b.a,b.b)} ööd)<br>Külalised: ${b.g.map(g=>E(g[0]+' '+g[1])+(g[2]?' (laps)':'')).join(', ')}</p><button data-act="home">Avalehele</button> ${ok?'<button class="sec" data-act="cancel">Tühista broneering</button>':''}</div>`};
V.login=()=>`<div class="c nar"><h1>Logi sisse</h1><p class="mu">Hotelli omaniku kasutajale</p>${err()}${inp('l_em','E-post','mari.tamm@example.com')}${inp('l_pw','Parool','parool123','password')}<button data-act="dologin">Logi sisse</button> <button class="sec" data-act="reg">Registreeri omanik</button><p class="mu">Näidiskasutajad: mari.tamm (administraator), jaan.kask (tavakasutaja), liisa.magi (kaks omanikku), peeter.saar, andres.pold. Parool: parool123</p></div>`;
V.pick=()=>`<div class="c nar"><h1>Vali omanik</h1>${S.user.own.map((o,i)=>`<p><button class="sec" data-act="own" data-i="${i}">${E(D.o[o[0]])} · ${o[1]?'administraator':'tavakasutaja'}</button></p>`).join('')}</div>`;
V.reg=()=>{const r=S.rg||{};return `<div class="c nar"><h1>Registreeri omanik</h1>${err()}<label>Tüüp<select id="r_t"><option value="ettevote"${r.t==='ettevote'?' selected':''}>Ettevõte</option><option value="FIE"${r.t==='FIE'?' selected':''}>Füüsilisest isikust ettevõtja</option></select></label>${inp('r_n','Omaniku nimi',r.n)}${inp('r_k','Registrikood',r.k)}<h3>Esimene administraator</h3>${inp('r_en','Eesnimi',r.en)}${inp('r_pn','Perenimi',r.pn)}${inp('r_em','E-post',r.em,'email')}${inp('r_pw','Parool (vähemalt 6 märki)','','password')}<button data-act="doreg">Registreeri</button> <button class="sec" data-act="login">Tagasi</button></div>`};
const users=oid=>`<h2>Omaniku kasutajad</h2><div class="c sc"><table><tr><th>Nimi</th><th>E-post</th><th>Roll</th></tr>${D.p.filter(x=>x.own&&x.own.some(o=>o[0]===oid)).map(x=>`<tr><td>${E(x.en+' '+x.pn)}</td><td>${E(x.em)}</td><td>${x.own.find(o=>o[0]===oid)[1]?'administraator':'tavakasutaja'}</td></tr>`).join('')}</table></div><div class="c"><h3>Lisa kasutaja</h3>${err()}<div class="row f">${inp('u_en','Eesnimi')}${inp('u_pn','Perenimi')}${inp('u_em','E-post','','email')}${inp('u_pw','Parool (uuele inimesele)','','password')}</div><label class="chk"><input type="checkbox" id="u_a"> Administraator</label><button data-act="adduser">Lisa kasutaja</button><p class="mu">Kui inimene on platvormil juba olemas (sama e-post), kasutatakse tema olemasolevaid andmeid.</p></div>`;
V.mine=()=>{if(!S.own)return V.login();const [oid,adm]=S.own,hs=D.h.filter(h=>h.o===oid),ids=hs.map(h=>h.id),bs=D.br.filter(b=>ids.includes(b.h));return `<h1>Minu hotellid</h1><p class="mu">${E(D.o[oid])} · roll: ${adm?'administraator':'tavakasutaja'}</p>${adm?'<button data-act="add">+ Lisa hotell</button>':'<p class="mu">Hotellide lisamiseks on vaja administraatori õigust.</p>'}<div class="c sc"><table><tr><th>Nimi</th><th>Linn</th><th>Tärnid</th><th>Tube</th><th>Aktiivseid broneeringuid</th></tr>${hs.map(h=>`<tr><td>${E(h.nimi)}</td><td>${E(h.linn)}</td><td>${h.tarnid}</td><td>${rooms(h).length}</td><td>${bs.filter(b=>b.h===h.id&&b.s==='aktiivne').length}</td></tr>`).join('')}</table></div><h2>Broneeringud</h2><div class="c sc"><table><tr><th>Number</th><th>Hotell</th><th>Toatüüp</th><th>Kuupäevad</th><th>Külalised</th><th>Staatus</th></tr>${bs.map(b=>`<tr><td>${b.nr}</td><td>${E(hid(b.h).nimi)}</td><td>${TU[b.t]}</td><td>${fmt(b.a)} – ${fmt(b.b)}</td><td>${b.g.map(g=>E(g[0]+' '+g[1])+(g[2]?' (laps)':'')).join(', ')}</td><td>${b.s}</td></tr>`).join('')||'<tr><td colspan="6">Broneeringuid pole.</td></tr>'}</table></div>${adm?users(oid):''}`};
V.add=()=>{const n=S.nh;return `<p><a href="#" data-act="mine">← Tagasi</a></p><h1>Lisa hotell</h1>${err()}<div class="c"><div class="row f">${inp('f_nimi','Hotelli nimi',n.nimi)}${inp('f_linn','Linn',n.linn)}${inp('f_adr','Aadress',n.aadr)}${inp('f_tar','Tärnid (1–5)',n.tarnid,'number','min="1" max="5"')}</div><label>Kirjeldus<textarea id="f_kir">${E(n.kirj)}</textarea></label><h3>Hotelli teenused</h3><div class="row">${TE.map(t=>`<label class="chk"><input type="checkbox" class="tc" value="${t}"${n.teen.includes(t)?' checked':''}> ${t}</label>`).join('')}</div><h3>Läheduses asuvad teenused</h3>${n.lah.map((l,i)=>`<div class="row f">${inp('l_n'+i,'Nimi',l[0])}${inp('l_m'+i,'Kaugus (m)',l[1],'number','min="0"')}</div>`).join('')}<button class="sec" data-act="addlah">+ Lisa</button></div><div class="c"><h3>Korrused ja toad</h3>${n.k.map((k,i)=>`<div class="fl"><b>Korrus ${k.nr}</b> · ${k.toad.length} tuba ${n.k.length>1?`<a href="#" data-act="delkor" data-i="${i}">Eemalda korrus</a>`:''} ${k.toad.map((r,j)=>`<span class="chip">${E(r.nr)} ${TU[r.t]}, ${r.v}+${r.l} <a href="#" data-act="delroom" data-i="${i}" data-j="${j}">×</a></span>`).join('')}<div class="row f">${inp('rn'+i,'Toa number')}<label>Tüüp<select id="rt${i}">${TU.map((t,j)=>`<option value="${j}">${t}</option>`).join('')}</select></label>${inp('rv'+i,'Voodikohti','2','number','min="1"')}${inp('rl'+i,'Lisavoodeid','0','number','min="0"')}</div><div class="row">${MU.map((m,j)=>`<label class="chk"><input type="checkbox" class="rm${i}" value="${m}"${[0,1,3].includes(j)?' checked':''}> ${m}</label>`).join('')}</div><button class="sec" data-act="addroom" data-i="${i}">+ Lisa tuba</button></div>`).join('')}<p><button class="sec" data-act="addkor">+ Lisa korrus</button></p></div><button data-act="savehotel">Salvesta hotell</button> <button class="sec" data-act="mine">Tühista</button>`};
function render(){const u=S.user;$('#nav').innerHTML='<a href="#" data-act="home">Hotellid</a>'+(u?`<a href="#" data-act="mine">Minu hotellid</a><span class="mu">${E(u.en)} ${E(u.pn)}</span><a href="#" data-act="logout">Logi välja</a>`:'<a href="#" data-act="login">Hotellide: logi sisse</a>');$('#app').innerHTML=V[S.v]()}
const go=(v,m)=>{S.v=v;S.msg=m||'';render();scrollTo(0,0)};
const syncBk=()=>{const b=S.bk;b.en=val('b_en');b.pn=val('b_pn');b.em=val('b_em');b.g.forEach((g,i)=>{g.en=val('g_en'+i);g.pn=val('g_pn'+i);g.laps=$('#g_l'+i).checked?1:0})};
const syncNh=()=>{const n=S.nh;n.nimi=val('f_nimi');n.linn=val('f_linn');n.aadr=val('f_adr');n.tarnid=+val('f_tar')||0;n.kirj=val('f_kir');n.teen=[...document.querySelectorAll('.tc:checked')].map(x=>x.value);n.lah=n.lah.map((_,i)=>[val('l_n'+i),val('l_m'+i)])};
const A={home:()=>go('home'),login:()=>go('login'),mine:()=>go('mine'),back:()=>go('hotel'),
reset(){D=JSON.parse(JSON.stringify(SEED));save();S.user=S.own=null;go('home')},
search(){const a=val('q_a'),b=val('q_b');S.q={linn:val('q_linn'),a,b,n:Math.max(1,+val('q_n')||1),star:+val('q_s'),te:[...document.querySelectorAll('.qt:checked')].map(x=>x.value)};S.msg=(!a||!b||b<=a)?'Lahkumine peab olema pärast saabumist.':a<TODAY?'Saabumine ei saa olla minevikus.':'';render()},
open(d){S.hid=+d.id;go('hotel')},
check(){S.q.a=val('h_a');S.q.b=val('h_b');S.q.n=Math.max(1,+val('h_n')||1);S.msg=(!S.q.a||S.q.b<=S.q.a)?'Lahkumine peab olema pärast saabumist.':S.q.a<TODAY?'Saabumine ei saa olla minevikus.':'';render()},
pick(d){S.bk={h:S.hid,t:+d.t,a:S.q.a,b:S.q.b,en:'',pn:'',em:'',g:Array.from({length:Math.max(1,S.q.n)},()=>({en:'',pn:'',laps:0}))};go('book')},
addg(){syncBk();if(S.bk.g.length<cap(hid(S.bk.h),S.bk.t))S.bk.g.push({en:'',pn:'',laps:0});S.msg='';render();const e=$('#g_en'+(S.bk.g.length-1));if(e)e.focus()},
delg(d){syncBk();if(S.bk.g.length>1)S.bk.g.splice(+d.i,1);S.msg='';render()},
confirm(){syncBk();const b=S.bk,h=hid(b.h),c=cap(h,b.t);let m='';
if(!b.en.trim()||!b.pn.trim()||!/.+@.+\..+/.test(b.em))m='Sisesta broneerija ees- ja perenimi ning e-post.';
else if(b.g.some(g=>!g.en.trim()||!g.pn.trim()))m='Iga külalise ees- ja perenimi on kohustuslik.';
else if(b.g.every(g=>g.laps))m='Vähemalt üks külalistest peab olema täiskasvanu.';
else if(b.g.length>c)m='Selles toas mahub kuni '+c+' külalist.';
else if(free(h,b.t,b.a,b.b)<1)m='Selle toatüübi vabad toad said vahepeal otsa.';
if(m){S.msg=m;return render()}
let p=D.p.find(x=>x.em.toLowerCase()===b.em.trim().toLowerCase());
if(!p){p={id:Math.max(...D.p.map(x=>x.id))+1,en:b.en.trim(),pn:b.pn.trim(),em:b.em.trim()};D.p.push(p)}
const nr='BR-2026-'+String(D.br.length+1).padStart(4,'0');
D.br.push({nr,k:p.id,h:h.id,t:b.t,a:b.a,b:b.b,s:'aktiivne',g:b.g.map(g=>[g.en.trim(),g.pn.trim(),g.laps])});save();S.last=nr;go('done')},
cancel(){D.br.find(x=>x.nr===S.last).s='tuhistatud';save();render()},
dologin(){const u=D.p.find(x=>x.own&&x.em.toLowerCase()===val('l_em').trim().toLowerCase());
if(!u||val('l_pw')!==(u.pw||'parool123'))return go('login','Vale e-post või parool.');
S.user=u;if(u.own.length>1)go('pick');else{S.own=u.own[0];go('mine')}},
own(d){S.own=S.user.own[+d.i];go('mine')},
logout(){S.user=S.own=null;go('home')},
reg(){S.rg={};go('reg')},
doreg(){const t=val('r_t'),n=val('r_n').trim(),k=val('r_k').trim(),en=val('r_en').trim(),pn=val('r_pn').trim(),em=val('r_em').trim(),pw=val('r_pw');S.rg={t,n,k,en,pn,em};let m='';
if(!n||!k||!en||!pn)m='Täida kõik väljad.';else if(!/.+@.+\..+/.test(em))m='Sisesta korrektne e-post.';else if(pw.length<6)m='Parool peab olema vähemalt 6 märki.';else if(Object.values(D.rk).includes(k))m='Selle registrikoodiga omanik on juba registreeritud.';
let p=D.p.find(x=>x.em.toLowerCase()===em.toLowerCase());if(!m&&p&&p.own)m='See e-post on juba kasutusel, logi sisse.';
if(m)return go2(m);
const id=Math.max(...Object.keys(D.o).map(Number))+1;D.o[id]=n;D.rk[id]=k;D.ot[id]=t;
if(!p){p={id:Math.max(...D.p.map(x=>x.id))+1,en,pn,em};D.p.push(p)}
p.own=[[id,1]];p.pw=pw;save();S.rg={};S.user=p;S.own=p.own[0];go('mine')},
adduser(){const en=val('u_en').trim(),pn=val('u_pn').trim(),em=val('u_em').trim(),pw=val('u_pw'),adm=$('#u_a').checked?1:0,oid=S.own[0];let m='';
let p=D.p.find(x=>x.em.toLowerCase()===em.toLowerCase());
if(!/.+@.+\..+/.test(em))m='Sisesta korrektne e-post.';else if(p&&p.own&&p.own.some(o=>o[0]===oid))m='See inimene on juba selle omaniku kasutaja.';else if(!p&&(!en||!pn))m='Uue inimese ees- ja perenimi on kohustuslik.';else if(!p&&pw.length<6)m='Uuele inimesele lisa parool (vähemalt 6 märki).';
if(m)return go2(m,0);
if(!p){p={id:Math.max(...D.p.map(x=>x.id))+1,en,pn,em,pw};D.p.push(p)}
p.own=(p.own||[]).concat([[oid,adm]]);save();go('mine')},
add(){if(!S.own||!S.own[1])return;S.nh={nimi:'',linn:'',aadr:'',tarnid:3,kirj:'',teen:[],lah:[['','']],k:[{nr:1,toad:[]}]};go('add')},
addlah(){syncNh();S.nh.lah.push(['','']);render()},
addkor(){syncNh();const k=S.nh.k;k.push({nr:k[k.length-1].nr+1,toad:[]});render()},
delroom(d){syncNh();S.nh.k[+d.i].toad.splice(+d.j,1);render()},
delkor(d){syncNh();S.nh.k.splice(+d.i,1);render()},
addroom(d){syncNh();const i=+d.i,k=S.nh.k[i],nr=val('rn'+i).trim(),v=+val('rv'+i),l=+val('rl'+i);
if(!nr||!(v>=1)||!(l>=0)||k.toad.some(r=>r.nr===nr))return go2('Sisesta toa number (see ei tohi korduda korrusel) ja voodikohtade arv.');
k.toad.push({nr,t:+val('rt'+i),v,l,m:[...document.querySelectorAll('.rm'+i+':checked')].map(x=>x.value)});S.msg='';render()},
savehotel(){syncNh();const n=S.nh;let m='';
if(!n.nimi.trim()||!n.linn.trim()||!n.aadr.trim())m='Hotelli nimi, linn ja aadress on kohustuslikud.';
else if(n.tarnid<1||n.tarnid>5)m='Tärne peab olema 1 kuni 5.';
else if(n.k.some(k=>!k.toad.length))m='Igal korrusel peab olema vähemalt üks tuba.';
if(m)return go2(m);
D.h.push({id:Math.max(...D.h.map(h=>h.id))+1,o:S.own[0],nimi:n.nimi.trim(),linn:n.linn.trim(),aadr:n.aadr.trim(),tarnid:n.tarnid,kirj:n.kirj.trim(),teen:n.teen,lah:n.lah.filter(l=>l[0].trim()).map(l=>[l[0].trim(),+l[1]||0]),k:n.k});save();go('mine')}};
const go2=(m,s=1)=>{S.msg=m;render();if(s)scrollTo(0,0)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;e.preventDefault();if(A[a.dataset.act])A[a.dataset.act](a.dataset)});
render();
