// Ana sayfa: tencere oyunu, günün tarifi ve hızlı tarifler.

const EN_FAZLA_MALZEME = 4;
const PISME_SURESI = 1500; // milisaniye

const tencere = document.getElementById('tencere');
const tencereIci = document.getElementById('tencereIci');
const balon = document.getElementById('balon');
const malzemeAlani = document.getElementById('malzemeler');
const pisirDugme = document.getElementById('pisirDugme');
const bosaltDugme = document.getElementById('bosaltDugme');
const sonucAlani = document.getElementById('sonuc');
const secimAlani = sonucAlani.parentElement;

let tumTarifler = [];
let secilenler = [];
let oneriler = [];
let oneriSirasi = 0;

function malzemeAdi(anahtar) {
  return malzemeAlani.querySelector(`[data-malzeme="${anahtar}"] span`).textContent;
}

// Seçilen malzemeleri tencerenin ağzında gösterir.
function tencereyiCiz() {
  const SVG = 'http://www.w3.org/2000/svg';
  tencereIci.replaceChildren();
  const aralik = 64;
  const baslangic = 240 - ((secilenler.length - 1) * aralik) / 2 - 47;
  secilenler.forEach((anahtar, sira) => {
    const resim = document.createElementNS(SVG, 'image');
    resim.setAttribute('href', `img/malzemeler/${anahtar}.svg`);
    resim.setAttribute('x', baslangic + sira * aralik);
    resim.setAttribute('y', sira % 2 ? 148 : 158);
    resim.setAttribute('width', 94);
    resim.setAttribute('height', 94);
    if (sira === secilenler.length - 1) resim.classList.add('yeni-malzeme');
    tencereIci.append(resim);
  });
  tencere.classList.toggle('acik', secilenler.length > 0);
  pisirDugme.disabled = secilenler.length === 0 || tumTarifler.length === 0;
  bosaltDugme.disabled = secilenler.length === 0;
}

function secimiYaz() {
  if (secilenler.length === 0) balon.textContent = 'Henüz malzeme seçmedin.';
  else balon.textContent = `Seçilen: ${secilenler.map(malzemeAdi).join(', ')}`;
}

// Malzemenin resmini raftan tencereye doğru bir yay çizerek uçurur.
function tencereyeUcur(dugme) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const kaynak = dugme.querySelector('img');
  const cikis = kaynak.getBoundingClientRect();
  const varis = tencere.getBoundingClientRect();
  const yatay = varis.left + varis.width / 2 - (cikis.left + cikis.width / 2);
  const dikey = varis.top + varis.height * 0.4 - (cikis.top + cikis.height / 2);
  const ucan = kaynak.cloneNode();
  ucan.className = 'ucan-malzeme';
  ucan.style.left = `${cikis.left}px`;
  ucan.style.top = `${cikis.top}px`;
  ucan.style.width = `${cikis.width}px`;
  document.body.append(ucan);
  const ucus = ucan.animate([
    { transform: 'none', easing: 'ease-out' },
    { transform: `translate(${yatay * 0.55}px, ${Math.min(dikey, 0) - 110}px) rotate(160deg) scale(1.25)`, easing: 'ease-in' },
    { transform: `translate(${yatay}px, ${dikey}px) rotate(330deg) scale(0.9)`, opacity: 0.9 },
  ], { duration: 620 });
  ucus.addEventListener('finish', () => ucan.remove());
}

function malzemeSec(dugme) {
  const anahtar = dugme.dataset.malzeme;
  const cikariliyor = secilenler.includes(anahtar);
  if (!cikariliyor && secilenler.length === EN_FAZLA_MALZEME) {
    balon.textContent = `En fazla ${EN_FAZLA_MALZEME} malzeme seçebilirsin. Birini çıkarıp yenisini ekle.`;
    return;
  }
  if (cikariliyor) {
    secilenler = secilenler.filter((malzeme) => malzeme !== anahtar);
  } else {
    secilenler.push(anahtar);
    tencereyeUcur(dugme);
  }
  dugme.classList.toggle('secili', !cikariliyor);
  dugme.setAttribute('aria-pressed', String(!cikariliyor));
  secimiYaz();
  tencereyiCiz();
}

function tencereyiBosalt() {
  secilenler = [];
  malzemeAlani.querySelectorAll('.secili').forEach((dugme) => {
    dugme.classList.remove('secili');
    dugme.setAttribute('aria-pressed', 'false');
  });
  secimiYaz();
  tencereyiCiz();
}

// Önce en çok malzemesi tutan, eşitlikte en az eksiği olan tarif gelir.
function uygunTarifleriBul() {
  return tumTarifler
    .map((tarif) => {
      const tutan = tarif.anahtarMalzemeler.filter((malzeme) => secilenler.includes(malzeme));
      const eksik = tarif.anahtarMalzemeler.filter((malzeme) => !secilenler.includes(malzeme));
      return { tarif, tutan, eksik };
    })
    .filter((oneri) => oneri.tutan.length > 0)
    .sort((a, b) => b.tutan.length - a.tutan.length || a.eksik.length - b.eksik.length);
}

function sonucuKapat() {
  secimAlani.classList.remove('sonuc-var');
  sonucAlani.replaceChildren();
}

function oneriGoster() {
  const { tarif, tutan, eksik } = oneriler[oneriSirasi];
  balon.textContent = `Önerilen tarif: ${tarif.ad}`;

  const kart = ogeOlustur('article', 'sonuc');
  const resim = ogeOlustur('img');
  resim.src = tarif.gorsel;
  resim.alt = `${tarif.ad} çizimi`;
  resim.width = 400;
  resim.height = 400;

  const yazi = ogeOlustur('div');
  let aciklama = `Seçtiklerinden kullanılan: ${tutan.map(malzemeAdi).join(', ')}.`;
  if (eksik.length > 0) aciklama += ` Ayrıca gerekli: ${eksik.map(malzemeAdi).join(', ')}.`;
  const dugmeler = ogeOlustur('div', 'dugme-sira');
  const git = ogeOlustur('a', 'dugme', 'Tarife git');
  git.href = `tarif.html?id=${encodeURIComponent(tarif.id)}`;
  dugmeler.append(git);
  if (oneriler.length > 1) {
    dugmeler.append(dugmeOlustur('Başka öner', 'dugme dugme-ikincil', () => {
      oneriSirasi = (oneriSirasi + 1) % oneriler.length;
      oneriGoster();
      // Kart yeniden çizildiği için klavye odağını yeni düğmeye taşı.
      sonucAlani.querySelector('button').focus();
    }));
  }
  dugmeler.append(dugmeOlustur('Malzemeleri değiştir', 'metin-dugme', () => {
    sonucuKapat();
    secimiYaz();
    pisirDugme.focus();
  }));
  yazi.append(ogeOlustur('h2', '', tarif.ad), ogeOlustur('p', '', aciklama), dugmeler);
  kart.append(resim, yazi);
  sonucAlani.replaceChildren(kart);
  secimAlani.classList.add('sonuc-var');
}

function pisir() {
  oneriler = uygunTarifleriBul();
  oneriSirasi = 0;
  balon.textContent = 'Sana uygun tarif aranıyor…';
  tencere.classList.add('pisiyor');
  pisirDugme.disabled = true;
  bosaltDugme.disabled = true;
  malzemeAlani.classList.add('kilitli');
  malzemeAlani.querySelectorAll('button').forEach((dugme) => { dugme.disabled = true; });

  setTimeout(() => {
    tencere.classList.remove('pisiyor');
    malzemeAlani.classList.remove('kilitli');
    malzemeAlani.querySelectorAll('button').forEach((dugme) => { dugme.disabled = false; });
    tencereyiCiz();
    oneriGoster();
    sonucAlani.querySelector('a').focus({ preventScroll: true });
    sonucAlani.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, PISME_SURESI);
}

// Aynı gün herkes aynı tarifi görür: gün numarası tarif sayısına bölünür, kalan kullanılır.
function gununTarifiniGoster() {
  const simdi = new Date();
  const gunNumarasi = Math.floor(Date.UTC(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()) / 86400000);
  const tarif = tumTarifler[gunNumarasi % tumTarifler.length];

  const kart = ogeOlustur('article', 'gunun-kart');
  const resim = ogeOlustur('img');
  resim.src = tarif.gorsel;
  resim.alt = `${tarif.ad} çizimi`;
  resim.width = 400;
  resim.height = 400;
  const yazi = ogeOlustur('div');
  const git = ogeOlustur('a', 'dugme', 'Tarife git');
  git.href = `tarif.html?id=${encodeURIComponent(tarif.id)}`;
  yazi.append(
    ogeOlustur('h3', '', tarif.ad),
    ogeOlustur('p', '', tarif.aciklama),
    ogeOlustur('p', 'gunun-bilgi', `${tarif.sure} dakika, ${tarif.porsiyon} kişilik, ${tarif.zorluk.toLocaleLowerCase('tr')}`),
    git,
  );
  kart.append(resim, yazi);
  document.getElementById('gununTarifi').replaceChildren(kart);
}

async function sayfayiBaslat() {
  const gunun = document.getElementById('gununTarifi');
  const hizli = document.getElementById('hizliTarifler');
  yukleniyorGoster(gunun, 'Tarifler yükleniyor…');
  try {
    tumTarifler = await tarifleriGetir();
    gununTarifiniGoster();
    const hizliTarifler = tumTarifler.filter((tarif) => tarif.sure <= 25).slice(0, 4);
    hizli.replaceChildren(...hizliTarifler.map((tarif) => tarifKartiOlustur(tarif)));
    tencereyiCiz();
  } catch (hata) {
    hataGoster(gunun, 'Tarifler yüklenemedi. İnternet bağlantını kontrol edip tekrar dene.', sayfayiBaslat);
  }
}

malzemeAlani.addEventListener('click', (olay) => {
  const dugme = olay.target.closest('.malzeme');
  if (dugme) malzemeSec(dugme);
});
pisirDugme.addEventListener('click', pisir);
bosaltDugme.addEventListener('click', tencereyiBosalt);
sayfayiBaslat();
