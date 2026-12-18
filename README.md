# Öömaja

[**Ava hotellide broneerimise prototüüp**](https://oskarpadu.github.io/hotell-projekt/) · [Figma kavand](https://www.figma.com/design/7W12k4ttDYTDA15faHrUyI/Hotell-project?node-id=0-1)

Tartu Rakendusliku Kolledži ITA24 õppeprojekt, 7.–18. detsember 2026. Rakendust saab ka oma arvutis käivitada. Laadi projekt ZIP-failina alla, paki lahti ja ava `index.html`. Hoia pildid ja teised failid samas kaustastruktuuris.

## Proovi mõlemat rolli

1. Vali **Hotelliomanikule** ja logi sisse eeltäidetud Mari Tamme kontoga. Vali **Lisa hotell**.
2. Sisesta hotelli nimi, linn ja aadress. Lisa soovi korral teenused, lähedal asuvad kohad ja fotod. Sisesta toa number. Korruse määrad iga toa juures. Salvesta hotell.
3. Logi välja. Otsi oma hotelli, vali kuupäevad ja külaliste arv, ava hotell ning vajuta **Broneeri**.
4. Sisesta broneerija ja kõigi külaliste nimed ning märgi lapsed. Kinnita ja kirjuta number üles.
5. Otsi broneeringut vaates **Minu broneering** numbri ja e-postiga. Pärast tühistamist on tuba jälle saadaval. Omaniku vaates jääb tühistatud kirje alles.

## Näidiskontod

Kõigi näidiskontode parool on `parool123`.

| E-post | Õigused |
| --- | --- |
| mari.tamm@example.com | Merepõik Hotellid OÜ administraator |
| jaan.kask@example.com | Merepõik Hotellid OÜ tavakasutaja |
| liisa.magi@example.com | Merepõik Hotellid OÜ tavakasutaja ja Peeter Saar FIE administraator |
| peeter.saar@example.com | Peeter Saar FIE administraator |
| andres.pold@example.com | Saare Puhkemajad OÜ administraator |
| kati.kuusk@example.com | Platvormi haldur |

## Tehniline kirjeldus

- `index.html` ja `style.css` määravad paigutuse. `andmed.js` sisaldab 3 omanikku, 4 hotelli, 21 tuba ja 5 broneeringut. `script.js` juhib vaateid ja kontrollib vorme.
- Sama e-postiga isikule saab anda mitme omaniku juures eri rollid. Omanikule peab jääma vähemalt üks administraator.
- Klient valib toatüübi. Programm seob broneeringu ühe sobiva toaga kogu peatumise ajaks. Lahkumispäeval saab järgmine klient sisse kolida.
- **Kasuta ainult väljamõeldud andmeid ja testparoole.** Andmed paiknevad selle brauseri kohalikus mälus. GitHub Pagesi ja kohaliku faili andmed on eraldi. Rollid on näitlikud, puuduvad serveripoolne ligipääsukontroll, ühine andmebaas, maksed ja e-kirjad. Jaluses saab algandmed taastada.
- ER-diagramm, MySQL-i skript ja dokumentatsioon kuuluvad eraldi esituspaketti. SQL-skript ei käivitu brauseris.

## Meeskond

Oskar Padu koostas kasutajalood, ER-diagrammi, SQL-skripti ja prototüübi. Karl Padu vaatas üle kasutajalood ning koostas Trello tööplaani, Lean Canvase, persoonad, Figma kavandi ja dokumentatsiooni põhiosa.

## Näidisfotod

Fotod on illustratiivsed. [Unsplashi litsents](https://unsplash.com/license).

- [taust.jpg](https://images.unsplash.com/photo-1445019980597-93fa8acb246c)
- [merepoik_1.jpg](https://images.unsplash.com/photo-1566665797739-1674de7a421a)
- [merepoik_2.jpg](https://images.unsplash.com/photo-1611892440504-42a792e24d32)
- [parnu_1.jpg](https://images.unsplash.com/photo-1566073771259-6a8506099945)
- [parnu_2.jpg](https://images.unsplash.com/photo-1571896349842-33c89424de2d)
- [emajoe_1.jpg](https://images.unsplash.com/photo-1540518614846-7eded433c457)
- [saaremaa_1.jpg](https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8)
- [tuba.jpg](https://images.unsplash.com/photo-1618773928121-c32242e63f39)
