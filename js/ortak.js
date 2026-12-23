// Bütün sayfalarda kullanılan ortak işlevler: depolama, menü, tema, favoriler, kartlar.

/* ---------- localStorage ---------- */

function depodanOku(anahtar, varsayilan) {
  try {
    const deger = localStorage.getItem('tm-' + anahtar);
    return deger === null ? varsayilan : JSON.parse(deger);
  } catch (hata) {
    return varsayilan;
  }
}

function depoyaYaz(anahtar, deger) {
  try {
    localStorage.setItem('tm-' + anahtar, JSON.stringify(deger));
    return true;
  } catch (hata) {
    return false;
  }
}

/* ---------- DOM yardımcıları ---------- */

// Öğeyi createElement ile üretir, metni textContent ile yazar (innerHTML hiç kullanılmaz).
function ogeOlustur(etiket, sinif, metin) {
  const oge = document.createElement(etiket);
  if (sinif) oge.className = sinif;
  if (metin !== undefined) oge.textContent = metin;
  return oge;
}

function dugmeOlustur(metin, sinif, tiklaninca) {
  const dugme = ogeOlustur('button', sinif, metin);
  dugme.type = 'button';
  dugme.addEventListener('click', tiklaninca);
  return dugme;
}

// Hareketi azaltmayı seçen kullanıcıya GIF yerine sabit resim gösterir.
function gifOlustur(ad, altMetin) {
  const resim = ogeOlustur('picture');
  const sabit = ogeOlustur('source');
  sabit.media = '(prefers-reduced-motion: reduce)';
  sabit.srcset = `img/gif/${ad}-sabit.png`;
  const gif = ogeOlustur('img', 'gif');
  gif.src = `img/gif/${ad}.gif`;
  gif.alt = altMetin;
  gif.width = 360;
  gif.height = 360;
  resim.append(sabit, gif);
  return resim;
}

/* ---------- Yükleniyor, hata ve boş durumları ---------- */

function yukleniyorGoster(kutu, mesaj) {
  const durum = ogeOlustur('div', 'durum');
  durum.append(gifOlustur('pisiyor', 'Kaynayan bakır tencere'), ogeOlustur('p', 'durum-metin', mesaj));
  kutu.replaceChildren(durum);
}

function hataGoster(kutu, mesaj, tekrarDene) {
  const durum = ogeOlustur('div', 'durum');
  durum.setAttribute('role', 'alert');
  durum.append(gifOlustur('yanik-tava', 'Dibi tutmuş, dumanı tüten tava'), ogeOlustur('p', 'durum-metin', mesaj));
  if (tekrarDene) durum.append(dugmeOlustur('Tekrar dene', 'dugme', tekrarDene));
  kutu.replaceChildren(durum);
}

let bildirimSayaci;
function bildirimGoster(mesaj) {
  const kutu = document.getElementById('bildirim');
  kutu.textContent = mesaj;
  kutu.classList.add('acik');
  clearTimeout(bildirimSayaci);
  bildirimSayaci = setTimeout(() => kutu.classList.remove('acik'), 3200);
}

/* ---------- Favoriler ---------- */

function favorileriOku() {
  const liste = depodanOku('favoriler', []);
  return Array.isArray(liste) ? liste : [];
}

function favoriDegistir(tarifId) {
  const favoriler = favorileriOku();
  const favoriydi = favoriler.includes(tarifId);
  const yeniListe = favoriydi ? favoriler.filter((id) => id !== tarifId) : [...favoriler, tarifId];
  depoyaYaz('favoriler', yeniListe);
  return !favoriydi;
}

function favoriDugmesiOlustur(tarif, degisince) {
  const dugme = dugmeOlustur('', 'favori', () => {
    const favoriMi = favoriDegistir(tarif.id);
    dugmeyiGuncelle(favoriMi);
    bildirimGoster(favoriMi ? `${tarif.ad} favorilere eklendi.` : `${tarif.ad} favorilerden çıkarıldı.`);
    if (degisince) degisince();
  });

  function dugmeyiGuncelle(favoriMi) {
    dugme.classList.toggle('secili', favoriMi);
    dugme.setAttribute('aria-pressed', String(favoriMi));
    dugme.textContent = favoriMi ? '♥' : '♡';
  }

  dugme.setAttribute('aria-label', `${tarif.ad} favorim`);
  dugmeyiGuncelle(favorileriOku().includes(tarif.id));
  return dugme;
}

/* ---------- Tarif kartı ---------- */

function tarifKartiOlustur(tarif, favoriDegisince) {
  const kart = ogeOlustur('article', `kart renk-${tarif.renk}`);

  const resimAlani = ogeOlustur('div', 'kart-resim');
  const resim = ogeOlustur('img');
  resim.src = tarif.gorsel;
  resim.alt = `${tarif.ad} çizimi`;
  resim.width = 400;
  resim.height = 400;
  resim.loading = 'lazy';
  resimAlani.append(resim);

  const govde = ogeOlustur('div', 'kart-govde');
  const baslik = ogeOlustur('h3');
  const baglanti = ogeOlustur('a', 'kart-baglanti', tarif.ad);
  baglanti.href = `tarif.html?id=${encodeURIComponent(tarif.id)}`;
  baslik.append(baglanti);

  const etiketler = ogeOlustur('ul', 'etiketler');
  [tarif.ulke, `${tarif.sure} dakika`, tarif.zorluk].forEach((metin) => {
    etiketler.append(ogeOlustur('li', '', metin));
  });

  govde.append(baslik, ogeOlustur('p', '', tarif.aciklama), etiketler);
  kart.append(resimAlani, govde, favoriDugmesiOlustur(tarif, favoriDegisince));
  return kart;
}

/* ---------- Mobil menü ---------- */

function menuyuKur() {
  const dugme = document.getElementById('menuDugme');
  const menu = document.getElementById('anaMenu');

  function menuyuAyarla(acik) {
    menu.classList.toggle('acik', acik);
    dugme.classList.toggle('acik', acik);
    dugme.setAttribute('aria-expanded', String(acik));
  }

  dugme.addEventListener('click', () => menuyuAyarla(!menu.classList.contains('acik')));
  document.addEventListener('keydown', (olay) => {
    if (olay.key === 'Escape' && menu.classList.contains('acik')) {
      menuyuAyarla(false);
      dugme.focus();
    }
  });
  document.addEventListener('click', (olay) => {
    if (!olay.target.closest('.ust')) menuyuAyarla(false);
  });
}

/* ---------- Karanlık mod ---------- */

function temayiKur() {
  const dugme = document.getElementById('temaDugme');
  const kok = document.documentElement;

  function dugmeyiGuncelle() {
    const karanlik = kok.classList.contains('karanlik');
    dugme.textContent = karanlik ? 'Aydınlık mod' : 'Karanlık mod';
  }

  dugme.addEventListener('click', () => {
    const karanlik = kok.classList.toggle('karanlik');
    depoyaYaz('tema', karanlik ? 'karanlik' : 'aydinlik');
    dugmeyiGuncelle();
  });
  dugmeyiGuncelle();
}

menuyuKur();
temayiKur();
