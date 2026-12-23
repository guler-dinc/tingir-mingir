// Kayıtlı temayı sayfa çizilmeden önce uygular. Böylece karanlık modda beyaz parlama olmaz.
// Bu yüzden <head> içinde ve "defer" olmadan yüklenir.
(function () {
  let kayitliTema = null;
  try {
    kayitliTema = localStorage.getItem('tm-tema');
  } catch (hata) {
    // Tarayıcı depolamaya izin vermiyorsa açık tema ile devam edilir.
  }
  const sistemKaranlik = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (kayitliTema === '"karanlik"' || (kayitliTema === null && sistemKaranlik)) {
    document.documentElement.classList.add('karanlik');
  }
})();
