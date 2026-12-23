// Dünya turu: TheMealDB API'sinden ülkelere göre yemek getirir.
// API ücretsizdir. Adresteki "1" gizli bir anahtar değil, herkese açık deneme anahtarıdır.

const API_ADRESI = 'https://www.themealdb.com/api/json/v1/1/';
const SAYFA_BOYU = 12;
const ZAMAN_ASIMI = 12000; // milisaniye

const ULKELER = [
  { ad: 'Türkiye', api: 'Turkish' },
  { ad: 'İtalya', api: 'Italian' },
  { ad: 'Japonya', api: 'Japanese' },
  { ad: 'Meksika', api: 'Mexican' },
  { ad: 'Hindistan', api: 'Indian' },
  { ad: 'Fransa', api: 'French' },
  { ad: 'Yunanistan', api: 'Greek' },
  { ad: 'İspanya', api: 'Spanish' },
  { ad: 'Tayland', api: 'Thai' },
  { ad: 'Çin', api: 'Chinese' },
  { ad: 'Fas', api: 'Moroccan' },
  { ad: 'Vietnam', api: 'Vietnamese' },
];

const ulkeAlani = document.getElementById('ulkeler');
const ulkeBaslik = document.getElementById('ulkeBaslik');
const dunyaDurumu = document.getElementById('dunyaDurumu');
const yemekAlani = document.getElementById('yemekler');
const dahaDugme = document.getElementById('dahaDugme');
const pencere = document.getElementById('yemekPenceresi');
const pencereIcerik = document.getElementById('pencereIcerik');

let gelenYemekler = [];
let gosterilen = 0;
let sonListeIstegi = 0;
let sonDetayIstegi = 0;

/* ---------- API ---------- */

async function apiCagir(yol) {
  const iptal = new AbortController();
  const sayac = setTimeout(() => iptal.abort(), ZAMAN_ASIMI);
  try {
    const yanit = await fetch(API_ADRESI + yol, { signal: iptal.signal });
    if (!yanit.ok) throw new Error(`API ${yanit.status} döndürdü`);
    const veri = await yanit.json();
    return Array.isArray(veri.meals) ? veri.meals : [];
  } finally {
    clearTimeout(sayac);
  }
}

// Dışarıdan gelen adresler yalnızca https ise kullanılır.
function guvenliAdres(adres) {
  try {
    const url = new URL(adres);
    return url.protocol === 'https:' ? url.href : '';
  } catch (hata) {
    return '';
  }
}

/* ---------- Yemek listesi ---------- */

function yemekKartiOlustur(yemek) {
  const kart = ogeOlustur('article', 'foto-kart');
  const dugme = dugmeOlustur('', 'foto-dugme', () => yemekDetayiniAc(yemek.idMeal));
  const resim = ogeOlustur('img');
  resim.src = guvenliAdres(yemek.strMealThumb);
  resim.alt = `${yemek.strMeal} fotoğrafı`;
  resim.width = 350;
  resim.height = 350;
  resim.loading = 'lazy';
  const ad = ogeOlustur('span', 'foto-ad', yemek.strMeal);
  ad.lang = 'en';
  dugme.append(resim, ad);
  kart.append(dugme);
  return kart;
}

function sonrakiYemekleriGoster() {
  const dilim = gelenYemekler.slice(gosterilen, gosterilen + SAYFA_BOYU);
  yemekAlani.append(...dilim.map(yemekKartiOlustur));
  gosterilen += dilim.length;
  dahaDugme.hidden = gosterilen >= gelenYemekler.length;
}

async function ulkeyiGetir(ulke) {
  const istekNo = ++sonListeIstegi;
  depoyaYaz('son-ulke', ulke.api);
  ulkeAlani.querySelectorAll('button').forEach((dugme) => {
    const secili = dugme.dataset.ulke === ulke.api;
    dugme.classList.toggle('secili', secili);
    dugme.setAttribute('aria-pressed', String(secili));
  });
  ulkeBaslik.textContent = ulke.ad;
  yemekAlani.replaceChildren();
  dahaDugme.hidden = true;
  yukleniyorGoster(dunyaDurumu, `${ulke.ad} mutfağı yükleniyor…`);

  try {
    const yemekler = await apiCagir(`filter.php?a=${encodeURIComponent(ulke.api)}`);
    if (istekNo !== sonListeIstegi) return; // Kullanıcı bu arada başka ülke seçti.
    gelenYemekler = yemekler;
    gosterilen = 0;
    if (yemekler.length === 0) {
      dunyaDurumu.replaceChildren(ogeOlustur('p', 'durum-metin', 'Bu ülke için kayıtlı yemek yok. Başka bir ülke seç.'));
      return;
    }
    dunyaDurumu.replaceChildren();
    sonrakiYemekleriGoster();
  } catch (hata) {
    if (istekNo !== sonListeIstegi) return;
    hataGoster(dunyaDurumu, 'Yemekler gelmedi. İnternet bağlantını kontrol edip tekrar dene.', () => ulkeyiGetir(ulke));
  }
}

/* ---------- Yemek ayrıntısı ---------- */

// API malzemeleri strIngredient1…20 ve strMeasure1…20 alanlarında ayrı ayrı verir.
function malzemeleriTopla(yemek) {
  const malzemeler = [];
  for (let sira = 1; sira <= 20; sira += 1) {
    const ad = (yemek[`strIngredient${sira}`] || '').trim();
    const olcu = (yemek[`strMeasure${sira}`] || '').trim();
    if (ad) malzemeler.push(`${olcu} ${ad}`.trim());
  }
  return malzemeler;
}

function detayiCiz(yemek) {
  const makale = ogeOlustur('article', 'yemek-detay');
  const resim = ogeOlustur('img');
  resim.src = guvenliAdres(yemek.strMealThumb);
  resim.alt = `${yemek.strMeal} fotoğrafı`;

  const baslik = ogeOlustur('h2', '', yemek.strMeal);
  baslik.lang = 'en';
  const liste = ogeOlustur('ul');
  liste.lang = 'en';
  malzemeleriTopla(yemek).forEach((malzeme) => liste.append(ogeOlustur('li', '', malzeme)));

  const yapilis = ogeOlustur('div');
  yapilis.lang = 'en';
  (yemek.strInstructions || '')
    .split(/\r?\n/)
    .map((satir) => satir.trim())
    .filter((satir) => satir !== '' && !/^(step\s*)?\d+[.):]?$/i.test(satir))
    .forEach((satir) => yapilis.append(ogeOlustur('p', '', satir)));

  makale.append(resim, baslik, ogeOlustur('h3', '', 'Malzemeler'), liste, ogeOlustur('h3', '', 'Yapılışı'), yapilis);

  const video = guvenliAdres(yemek.strYoutube);
  if (video) {
    const baglanti = ogeOlustur('a', 'dugme', 'Videosunu izle');
    baglanti.href = video;
    baglanti.target = '_blank';
    baglanti.rel = 'noopener noreferrer';
    makale.append(baglanti);
  }
  pencereIcerik.replaceChildren(makale);
  pencere.scrollTop = 0;
}

async function detayGoster(yol) {
  const istekNo = ++sonDetayIstegi;
  if (!pencere.open) pencere.showModal();
  yukleniyorGoster(pencereIcerik, 'Tarif yükleniyor…');
  try {
    const [yemek] = await apiCagir(yol);
    if (istekNo !== sonDetayIstegi) return;
    if (!yemek) throw new Error('Yemek bulunamadı');
    detayiCiz(yemek);
  } catch (hata) {
    if (istekNo !== sonDetayIstegi) return;
    hataGoster(pencereIcerik, 'Tarif gelmedi. İnternet bağlantını kontrol edip tekrar dene.', () => detayGoster(yol));
  }
}

function yemekDetayiniAc(yemekId) {
  detayGoster(`lookup.php?i=${encodeURIComponent(yemekId)}`);
}

/* ---------- Başlangıç ---------- */

ULKELER.forEach((ulke) => {
  const dugme = dugmeOlustur(ulke.ad, 'ulke', () => ulkeyiGetir(ulke));
  dugme.dataset.ulke = ulke.api;
  ulkeAlani.append(dugme);
});
document.getElementById('sansDugme').addEventListener('click', () => detayGoster('random.php'));
document.getElementById('pencereKapat').addEventListener('click', () => pencere.close());
pencere.addEventListener('click', (olay) => {
  if (olay.target === pencere) pencere.close(); // Pencerenin dışına tıklandı.
});
dahaDugme.addEventListener('click', sonrakiYemekleriGoster);

const sonUlke = depodanOku('son-ulke', 'Turkish');
ulkeyiGetir(ULKELER.find((ulke) => ulke.api === sonUlke) || ULKELER[0]);
