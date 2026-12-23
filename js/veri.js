// Tarifleri data.json dosyasından getirir.

// Site çift tıklanarak (file://) açılınca tarayıcı fetch'i engeller.
// O durumda aynı verinin bulunduğu js/yedek-veri.js dosyası yüklenir.
function yedekVeriyiYukle() {
  return new Promise((basarili, basarisiz) => {
    const betik = document.createElement('script');
    betik.src = 'js/yedek-veri.js';
    betik.addEventListener('load', () => basarili(window.YEDEK_VERI));
    betik.addEventListener('error', () => basarisiz(new Error('Yedek veri yüklenemedi')));
    document.head.append(betik);
  });
}

async function tarifleriGetir() {
  if (location.protocol === 'file:') {
    const yedek = await yedekVeriyiYukle();
    return yedek.tarifler;
  }
  const yanit = await fetch('data.json');
  if (!yanit.ok) throw new Error(`Sunucu ${yanit.status} döndürdü`);
  const veri = await yanit.json();
  return veri.tarifler;
}
