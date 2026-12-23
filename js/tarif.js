// Tarif detayı: porsiyon hesaplama, malzeme listesi, pişirme modu ve zamanlayıcı.

const tarifAlani = document.getElementById('tarifAlani');
const pisirmeModu = document.getElementById('pisirmeModu');
const pisirmeGovde = document.getElementById('pisirmeGovde');
const pisirmeIlerleme = document.getElementById('pisirmeIlerleme');
const oncekiDugme = document.getElementById('pisirmeOnceki');
const sonrakiDugme = document.getElementById('pisirmeSonraki');
const zamanlayici = document.getElementById('zamanlayici');
const zamanlayiciSure = document.getElementById('zamanlayiciSure');

let tarif = null;
let porsiyon = 1;
let aktifAdim = 0;

/* ---------- Porsiyon ve malzemeler ---------- */

// 0.5 yerine ½ gibi mutfakta kullanılan yazımı üretir.
function miktariYaz(sayi) {
  const KESIRLER = [[0.25, '¼'], [0.33, '⅓'], [0.5, '½'], [0.67, '⅔'], [0.75, '¾']];
  if (sayi >= 20) return String(Math.round(sayi));
  let tam = Math.floor(sayi);
  const kalan = sayi - tam;
  if (kalan < 0.1 && tam > 0) return String(tam);
  if (kalan > 0.9) {
    tam += 1;
    return String(tam);
  }
  const [, isaret] = KESIRLER.reduce((enYakin, aday) =>
    Math.abs(aday[0] - kalan) < Math.abs(enYakin[0] - kalan) ? aday : enYakin);
  return tam > 0 ? `${tam} ${isaret}` : isaret;
}

function malzemeleriCiz(liste) {
  const isaretliler = new Set([...liste.querySelectorAll('input:checked')].map((kutu) => kutu.value));
  liste.replaceChildren(...tarif.malzemeler.map((malzeme, sira) => {
    const satir = ogeOlustur('li');
    const etiket = ogeOlustur('label');
    const kutu = ogeOlustur('input');
    kutu.type = 'checkbox';
    kutu.value = String(sira);
    kutu.checked = isaretliler.has(kutu.value);
    const miktar = miktariYaz((malzeme.miktar * porsiyon) / tarif.porsiyon);
    etiket.append(kutu, ogeOlustur('span', 'miktar', `${miktar} ${malzeme.birim}`), ogeOlustur('span', '', malzeme.ad));
    satir.append(etiket);
    return satir;
  }));
}

function malzemeBolumuOlustur() {
  const bolum = ogeOlustur('section', 'malzeme-bolumu');
  const liste = ogeOlustur('ul', 'malzeme-listesi');
  const sayac = ogeOlustur('div', 'porsiyon');
  const yazi = ogeOlustur('output');

  function porsiyonAyarla(yeni) {
    porsiyon = Math.min(20, Math.max(1, yeni));
    yazi.textContent = `${porsiyon} kişilik`;
    azalt.disabled = porsiyon === 1;
    arttir.disabled = porsiyon === 20;
    malzemeleriCiz(liste);
  }

  const azalt = dugmeOlustur('−', 'yuvarlak', () => porsiyonAyarla(porsiyon - 1));
  const arttir = dugmeOlustur('+', 'yuvarlak', () => porsiyonAyarla(porsiyon + 1));
  azalt.setAttribute('aria-label', 'Bir kişi azalt');
  arttir.setAttribute('aria-label', 'Bir kişi artır');
  sayac.append(azalt, yazi, arttir);
  bolum.append(ogeOlustur('h2', '', 'Malzemeler'), sayac, liste);
  porsiyonAyarla(tarif.porsiyon);
  return bolum;
}

/* ---------- Zamanlayıcı ---------- */

let zamanlayiciId = null;

function zilCal() {
  try {
    const ses = new AudioContext();
    [0, 0.35, 0.7].forEach((gecikme) => {
      const nota = ses.createOscillator();
      const seviye = ses.createGain();
      nota.frequency.value = 880;
      seviye.gain.setValueAtTime(0.2, ses.currentTime + gecikme);
      seviye.gain.exponentialRampToValueAtTime(0.001, ses.currentTime + gecikme + 0.3);
      nota.connect(seviye).connect(ses.destination);
      nota.start(ses.currentTime + gecikme);
      nota.stop(ses.currentTime + gecikme + 0.3);
    });
  } catch (hata) {
    // Ses desteklenmiyorsa ekrandaki bildirim yeterlidir.
  }
}

function zamanlayiciyiDurdur() {
  clearInterval(zamanlayiciId);
  zamanlayici.hidden = true;
}

function zamanlayiciBaslat(dakika) {
  clearInterval(zamanlayiciId);
  // Bitiş anı saklanır. Sekme arka planda yavaşlasa bile süre kaymaz.
  const bitis = Date.now() + dakika * 60000;

  function guncelle() {
    const kalan = Math.max(0, Math.round((bitis - Date.now()) / 1000));
    const dk = String(Math.floor(kalan / 60)).padStart(2, '0');
    const sn = String(kalan % 60).padStart(2, '0');
    zamanlayiciSure.textContent = `${dk}:${sn}`;
    if (kalan === 0) {
      zamanlayiciyiDurdur();
      zilCal();
      bildirimGoster('Süre doldu! Ocağa bak.');
    }
  }

  // Açık dialog sayfanın üstünü kapladığı için zamanlayıcı onun içine taşınır.
  (pisirmeModu.open ? pisirmeModu : document.body).append(zamanlayici);
  zamanlayici.hidden = false;
  guncelle();
  zamanlayiciId = setInterval(guncelle, 500);
}

function sureDugmesiOlustur(dakika) {
  return dugmeOlustur(`${dakika} dakika kur`, 'sure-dugme', () => zamanlayiciBaslat(dakika));
}

/* ---------- Adımlar ve pişirme modu ---------- */

function adimlarBolumuOlustur() {
  const bolum = ogeOlustur('section', 'adim-bolumu');
  const liste = ogeOlustur('ol', 'adimlar');
  tarif.adimlar.forEach((adim) => {
    const satir = ogeOlustur('li');
    satir.append(ogeOlustur('p', '', adim.metin));
    if (adim.dakika) satir.append(sureDugmesiOlustur(adim.dakika));
    liste.append(satir);
  });
  const ipucu = ogeOlustur('aside', 'puf');
  ipucu.append(ogeOlustur('h3', '', 'Püf noktası'), ogeOlustur('p', '', tarif.ipucu));
  bolum.append(ogeOlustur('h2', '', 'Yapılışı'), liste, ipucu);
  return bolum;
}

function pisirmeAdiminiCiz() {
  const toplam = tarif.adimlar.length;
  pisirmeIlerleme.max = toplam;
  pisirmeIlerleme.value = aktifAdim;
  oncekiDugme.disabled = aktifAdim === 0;

  if (aktifAdim === toplam) {
    pisirmeGovde.replaceChildren(
      gifOlustur('servis', 'Kapağı açılınca dumanı tüten bir tabak'),
      ogeOlustur('p', 'pisirme-metin', `${tarif.ad} hazır. Afiyet olsun!`),
    );
    sonrakiDugme.textContent = 'Bitir';
    return;
  }
  const adim = tarif.adimlar[aktifAdim];
  pisirmeGovde.replaceChildren(
    ogeOlustur('p', 'pisirme-sira', `Adım ${aktifAdim + 1} / ${toplam}`),
    ogeOlustur('p', 'pisirme-metin', adim.metin),
  );
  if (adim.dakika) pisirmeGovde.append(sureDugmesiOlustur(adim.dakika));
  sonrakiDugme.textContent = aktifAdim === toplam - 1 ? 'Tamamladım' : 'Sonraki adım';
}

function adimDegistir(yon) {
  if (yon > 0 && aktifAdim === tarif.adimlar.length) {
    pisirmeModu.close();
    return;
  }
  aktifAdim = Math.max(0, aktifAdim + yon);
  pisirmeAdiminiCiz();
}

function pisirmeyeBasla() {
  aktifAdim = 0;
  pisirmeAdiminiCiz();
  pisirmeModu.showModal();
  sonrakiDugme.focus();
}

/* ---------- Sayfa ---------- */

async function tarifiPaylas() {
  const paylasim = { title: tarif.ad, text: `${tarif.ad} tarifi`, url: location.href };
  try {
    if (navigator.share) {
      await navigator.share(paylasim);
    } else {
      await navigator.clipboard.writeText(location.href);
      bildirimGoster('Tarifin bağlantısı kopyalandı.');
    }
  } catch (hata) {
    if (hata.name !== 'AbortError') bildirimGoster('Bağlantı kopyalanamadı. Adres çubuğundan kopyalayabilirsin.');
  }
}

function ustBolumOlustur() {
  const ust = ogeOlustur('header', `tarif-ust renk-${tarif.renk}`);
  const ic = ogeOlustur('div', 'kap tarif-ust-ic');
  const resim = ogeOlustur('img', 'tarif-resim');
  resim.src = tarif.gorsel;
  resim.alt = `${tarif.ad} çizimi`;
  resim.width = 400;
  resim.height = 400;

  const bilgiler = ogeOlustur('dl', 'bilgiler');
  [['Mutfak', tarif.ulke], ['Tür', tarif.kategori], ['Süre', `${tarif.sure} dakika`], ['Zorluk', tarif.zorluk]]
    .forEach(([ad, deger]) => {
      const kutu = ogeOlustur('div');
      kutu.append(ogeOlustur('dt', '', ad), ogeOlustur('dd', '', deger));
      bilgiler.append(kutu);
    });

  const dugmeler = ogeOlustur('div', 'dugme-sira');
  dugmeler.append(
    dugmeOlustur('Pişirmeye başla', 'dugme', pisirmeyeBasla),
    dugmeOlustur('Paylaş', 'dugme dugme-ikincil', tarifiPaylas),
    dugmeOlustur('Yazdır', 'dugme dugme-ikincil', () => window.print()),
    favoriDugmesiOlustur(tarif),
  );

  const yazi = ogeOlustur('div');
  yazi.append(ogeOlustur('h1', '', tarif.ad), ogeOlustur('p', 'giris', tarif.aciklama), bilgiler, dugmeler);
  ic.append(yazi, resim);
  ust.append(ic);
  return ust;
}

function tarifiCiz() {
  document.title = `${tarif.ad} | Tıngır Mıngır`;
  const makale = ogeOlustur('article');
  const govde = ogeOlustur('div', 'kap tarif-govde');
  govde.append(malzemeBolumuOlustur(), adimlarBolumuOlustur());
  makale.append(ustBolumOlustur(), govde);
  tarifAlani.replaceChildren(makale);
}

function bulunamadiGoster() {
  hataGoster(tarifAlani, 'Bu tarif bulunamadı. Adres yanlış yazılmış olabilir.');
  const baglanti = ogeOlustur('a', 'dugme', 'Bütün tarifleri gör');
  baglanti.href = 'tarifler.html';
  tarifAlani.firstElementChild.append(baglanti);
}

async function sayfayiBaslat() {
  yukleniyorGoster(tarifAlani, 'Tarif yükleniyor…');
  try {
    const arananId = new URLSearchParams(location.search).get('id');
    const tarifler = await tarifleriGetir();
    tarif = tarifler.find((aday) => aday.id === arananId);
    if (tarif) tarifiCiz();
    else bulunamadiGoster();
  } catch (hata) {
    hataGoster(tarifAlani, 'Tarif yüklenemedi. İnternet bağlantını kontrol edip tekrar dene.', sayfayiBaslat);
  }
}

oncekiDugme.addEventListener('click', () => adimDegistir(-1));
sonrakiDugme.addEventListener('click', () => adimDegistir(1));
document.getElementById('pisirmeKapat').addEventListener('click', () => pisirmeModu.close());
document.getElementById('zamanlayiciDurdur').addEventListener('click', zamanlayiciyiDurdur);
document.addEventListener('keydown', (olay) => {
  if (!pisirmeModu.open) return;
  if (olay.key === 'ArrowRight') adimDegistir(1);
  if (olay.key === 'ArrowLeft') adimDegistir(-1);
});
// Pişirme modu kapanınca çalışan zamanlayıcı sayfada görünmeye devam eder.
pisirmeModu.addEventListener('close', () => document.body.append(zamanlayici));
sayfayiBaslat();
