// Tarifler sayfası: arama, filtreleme ve sıralama. Filtreler adres çubuğunda da tutulur.

const filtreFormu = document.getElementById('filtreFormu');
const tarifListesi = document.getElementById('tarifListesi');
const listeDurumu = document.getElementById('listeDurumu');
const sonucSayisi = document.getElementById('sonucSayisi');
const temizleDugme = document.getElementById('temizleDugme');

const ZORLUK_SIRASI = { Kolay: 1, Orta: 2, Zor: 3 };
let tumTarifler = [];

// "PATLICAN", "patlıcan" ve "patlican" aynı sonucu versin diye harfleri sadeleştirir.
function sadelestir(metin) {
  return metin
    .toLocaleLowerCase('tr')
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function filtreleriOku() {
  return Object.fromEntries(new FormData(filtreFormu));
}

function tarifUygunMu(tarif, filtre, favoriler) {
  const aranan = sadelestir(filtre.arama.trim());
  const metin = sadelestir([tarif.ad, tarif.ulke, tarif.kategori, ...tarif.malzemeler.map((m) => m.ad)].join(' '));
  return (
    metin.includes(aranan) &&
    (!filtre.mutfak || tarif.mutfak === filtre.mutfak) &&
    (!filtre.kategori || tarif.kategori === filtre.kategori) &&
    (!filtre.sure || tarif.sure <= Number(filtre.sure)) &&
    (!filtre.vejetaryen || tarif.vejetaryen) &&
    (!filtre.favori || favoriler.includes(tarif.id))
  );
}

function sirala(tarifler, olcut) {
  const adaGore = (a, b) => a.ad.localeCompare(b.ad, 'tr');
  const karsilastir = {
    ad: adaGore,
    sure: (a, b) => a.sure - b.sure || adaGore(a, b),
    zorluk: (a, b) => ZORLUK_SIRASI[a.zorluk] - ZORLUK_SIRASI[b.zorluk] || adaGore(a, b),
  };
  return [...tarifler].sort(karsilastir[olcut] || adaGore);
}

function bosDurumGoster(filtre) {
  const durum = ogeOlustur('div', 'durum');
  const favoriYok = filtre.favori && favorileriOku().length === 0;
  const mesaj = favoriYok
    ? 'Henüz favorin yok. Beğendiğin tarifin kalbine dokun, burada listelensin.'
    : 'Bu filtrelere uyan tarif yok. Aramayı kısalt ya da filtreleri temizle.';
  durum.append(gifOlustur('yanik-tava', 'Dibi tutmuş, dumanı tüten tava'), ogeOlustur('p', 'durum-metin', mesaj));
  listeDurumu.replaceChildren(durum);
}

function adresiGuncelle(filtre) {
  const parametreler = new URLSearchParams();
  Object.entries(filtre).forEach(([ad, deger]) => {
    if (deger && !(ad === 'siralama' && deger === 'ad')) parametreler.set(ad, deger);
  });
  const sorgu = parametreler.toString();
  try {
    history.replaceState(null, '', sorgu ? `?${sorgu}` : location.pathname);
  } catch (hata) {
    // Bazı tarayıcılar file:// adresinde buna izin vermez, filtreleme yine çalışır.
  }
  temizleDugme.hidden = sorgu === '';
}

function listeyiCiz() {
  const filtre = filtreleriOku();
  const favoriler = favorileriOku();
  const bulunanlar = sirala(tumTarifler.filter((tarif) => tarifUygunMu(tarif, filtre, favoriler)), filtre.siralama);

  adresiGuncelle(filtre);
  sonucSayisi.textContent = `${bulunanlar.length} tarif`;
  // Favoriler listesindeyken kalp kaldırılırsa liste de yenilenir.
  const favoriDegisince = filtre.favori ? listeyiCiz : undefined;
  tarifListesi.replaceChildren(...bulunanlar.map((tarif) => tarifKartiOlustur(tarif, favoriDegisince)));
  if (bulunanlar.length === 0) bosDurumGoster(filtre);
  else listeDurumu.replaceChildren();
}

// Ana sayfadan gelen ?mutfak=turk gibi bağlantıları forma işler.
function adrestenFiltreAl() {
  new URLSearchParams(location.search).forEach((deger, ad) => {
    const alan = filtreFormu.elements.namedItem(ad);
    if (!alan) return;
    if (alan.type === 'checkbox') alan.checked = deger === '1';
    else alan.value = deger;
    if (alan.tagName === 'SELECT' && alan.selectedIndex === -1) alan.selectedIndex = 0;
  });
}

async function sayfayiBaslat() {
  yukleniyorGoster(listeDurumu, 'Tarifler yükleniyor…');
  try {
    tumTarifler = await tarifleriGetir();
    listeyiCiz();
  } catch (hata) {
    hataGoster(listeDurumu, 'Tarifler yüklenemedi. İnternet bağlantını kontrol edip tekrar dene.', sayfayiBaslat);
  }
}

filtreFormu.addEventListener('input', () => {
  if (tumTarifler.length > 0) listeyiCiz();
});
filtreFormu.addEventListener('submit', (olay) => olay.preventDefault());
temizleDugme.addEventListener('click', () => {
  filtreFormu.reset();
  listeyiCiz();
  document.getElementById('arama').focus();
});

adrestenFiltreAl();
sayfayiBaslat();
