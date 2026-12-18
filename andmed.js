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
SEED.p.push({id:6,en:'Kati',pn:'Kuusk',em:'kati.kuusk@example.com',manager:true});
const photos = [['merepoik_1','merepoik_2'],['parnu_1','parnu_2'],['emajoe_1'],['saaremaa_1']];
SEED.h.forEach((h,i)=>{
  h.photos = photos[i].map(name=>'pildid/'+name+'.jpg');
  h.k.forEach(f=>f.toad.forEach(r=>r.id=h.id+'-'+f.nr+'-'+r.nr));
});
SEED.br.forEach((b,i)=>b.room=['1-1-102','2-2-201','3-1-2','4-1-101','1-2-201'][i]);
