// İletişim formu: doğrulama, taslak saklama ve kaydedilen mesajlar.

const form = document.getElementById('iletisimFormu');
const formSonucu = document.getElementById('formSonucu');
const mesajSayac = document.getElementById('mesajSayac');
const taslakBilgi = document.getElementById('taslakBilgi');
const mesajBolumu = document.getElementById('mesajBolumu');
const mesajListesi = document.getElementById('mesajListesi');

const ALANLAR = ['ad', 'eposta', 'konu', 'mesaj'];
const EPOSTA_KALIBI = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Tarayıcının kendi uyarı balonu yerine hatalar alanın altında gösterilir.
// JavaScript kapalıysa HTML'deki required, minlength ve type="email" yine çalışır.
form.noValidate = true;

/* ---------- Doğrulama ---------- */

function hataMesajiBul(alan) {
  const deger = alan.value.trim();
  switch (alan.name) {
    case 'ad':
      if (deger === '') return 'Adını yaz.';
      if (deger.length < alan.minLength) return `Adın en az ${alan.minLength} harf olmalı.`;
      return '';
    case 'eposta':
      if (deger === '') return 'E-posta adresini yaz.';
      if (!EPOSTA_KALIBI.test(deger)) return 'E-posta adresi ornek@eposta.com biçiminde olmalı.';
      return '';
    case 'konu':
      return deger === '' ? 'Bir konu seç.' : '';
    case 'mesaj':
      if (deger === '') return 'Mesajını yaz.';
      if (deger.length < alan.minLength) return `Mesajın en az ${alan.minLength} karakter olmalı. ${alan.minLength - deger.length} karakter daha yaz.`;
      return '';
    default:
      return '';
  }
}

function alaniDogrula(alan) {
  const mesaj = hataMesajiBul(alan);
  document.getElementById(`${alan.name}Hata`).textContent = mesaj;
  alan.classList.toggle('hatali', mesaj !== '');
  alan.setAttribute('aria-invalid', String(mesaj !== ''));
  return mesaj === '';
}

/* ---------- Taslak ---------- */

function formuOku() {
  return Object.fromEntries(ALANLAR.map((ad) => [ad, form.elements[ad].value]));
}

function sayaciGuncelle() {
  const alan = form.elements.mesaj;
  mesajSayac.textContent = `${alan.value.length} / ${alan.maxLength}`;
}

function taslagiYukle() {
  const taslak = depodanOku('form-taslagi', null);
  if (!taslak) return;
  ALANLAR.forEach((ad) => {
    if (typeof taslak[ad] === 'string') form.elements[ad].value = taslak[ad];
  });
  if (ALANLAR.some((ad) => form.elements[ad].value !== '')) taslakBilgi.textContent = 'Kaldığın yerden devam ediyorsun.';
}

/* ---------- Kaydedilen mesajlar ---------- */

// Kullanıcının yazdığı her şey textContent ile eklenir. <script> yazılsa bile düz metin olarak görünür.
function mesajKartiOlustur(kayit) {
  const kart = ogeOlustur('article', 'mesaj-kart');
  const tarih = new Date(kayit.tarih).toLocaleString('tr-TR', { dateStyle: 'long', timeStyle: 'short' });
  kart.append(
    ogeOlustur('h3', '', kayit.konu),
    ogeOlustur('p', 'mesaj-bilgi', `${kayit.ad}, ${tarih}`),
    ogeOlustur('p', 'mesaj-metin', kayit.mesaj),
    dugmeOlustur('Mesajı sil', 'metin-dugme', () => {
      depoyaYaz('mesajlar', depodanOku('mesajlar', []).filter((mesaj) => mesaj.tarih !== kayit.tarih));
      mesajlariCiz();
      bildirimGoster('Mesaj silindi.');
    }),
  );
  return kart;
}

function mesajlariCiz() {
  const mesajlar = depodanOku('mesajlar', []);
  mesajBolumu.hidden = mesajlar.length === 0;
  mesajListesi.replaceChildren(...mesajlar.map(mesajKartiOlustur));
}

function basariGoster(ad) {
  const kutu = ogeOlustur('div', 'basari');
  const baslik = ogeOlustur('h2', '', `Teşekkürler, ${ad}!`);
  baslik.tabIndex = -1;
  kutu.append(
    gifOlustur('servis', 'Kapağı açılınca dumanı tüten bir tabak'),
    baslik,
    ogeOlustur('p', '', 'Mesajın kaydedildi. Aşağıdaki listede görebilirsin.'),
    dugmeOlustur('Yeni mesaj yaz', 'dugme', () => {
      formSonucu.replaceChildren();
      form.hidden = false;
      form.elements.ad.focus();
    }),
  );
  form.hidden = true;
  formSonucu.replaceChildren(kutu);
  baslik.focus();
}

/* ---------- Olaylar ---------- */

form.addEventListener('submit', (olay) => {
  olay.preventDefault();
  const hataliAlanlar = ALANLAR.map((ad) => form.elements[ad]).filter((alan) => !alaniDogrula(alan));
  if (hataliAlanlar.length > 0) {
    hataliAlanlar[0].focus();
    return;
  }
  const kayit = formuOku();
  ALANLAR.forEach((ad) => { kayit[ad] = kayit[ad].trim(); });
  kayit.tarih = Date.now();
  if (!depoyaYaz('mesajlar', [kayit, ...depodanOku('mesajlar', [])])) {
    bildirimGoster('Mesaj kaydedilemedi. Tarayıcın depolamaya izin vermiyor.');
    return;
  }
  depoyaYaz('form-taslagi', null);
  form.reset();
  sayaciGuncelle();
  taslakBilgi.textContent = '';
  mesajlariCiz();
  basariGoster(kayit.ad);
});

form.addEventListener('input', (olay) => {
  sayaciGuncelle();
  taslakBilgi.textContent = depoyaYaz('form-taslagi', formuOku()) ? 'Taslağın kaydedildi.' : '';
  // Hatalı alan düzeltilirken uyarı anında güncellenir.
  if (olay.target.classList.contains('hatali')) alaniDogrula(olay.target);
});

form.addEventListener('focusout', (olay) => {
  const alan = olay.target;
  if (ALANLAR.includes(alan.name) && alan.value.trim() !== '') alaniDogrula(alan);
});

taslagiYukle();
sayaciGuncelle();
mesajlariCiz();
