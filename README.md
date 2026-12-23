# Tıngır Mıngır

- **Canlı site:** https://guler-dinc.github.io/tingir-mingir/
- **GitHub deposu:** https://github.com/guler-dinc/tingir-mingir

**Hazırlayan:** GÜLER DİNÇ, 231401013. CEN303 Web Mobil Programlama final projesi.

## Sitenin amacı

Tıngır Mıngır, Türk ve dünya mutfağından tarifleri çizim ve animasyonlarla sunan bir yemek sitesidir. Kullanıcı evdeki malzemelerini seçerek tarif önerisi alır, tarifleri filtreler ve adım adım pişirir. Çerçeve veya kütüphane kullanılmadı.

## Sayfalar

| Sayfa | İçerik |
| --- | --- |
| `index.html` | Malzemeden tarif bulan animasyonlu tencere, günün tarifi, mutfak seçimi, hızlı tarifler |
| `tarifler.html` | 32 tarif; arama, mutfak, tür, süre, vejetaryen ve favori filtreleri, sıralama |
| `tarif.html?id=manti` | Porsiyona göre değişen malzemeler, adımlar, pişirme modu, zamanlayıcı, paylaşma ve yazdırma |
| `dunya.html` | API'den ülkelere göre canlı yemekler, tarif penceresi, rastgele yemek |
| `iletisim.html` | Doğrulamalı form, otomatik taslak, kaydedilen mesajlar |

## Gereksinimler nerede karşılandı?

### HTML

| Gereksinim | Nerede |
| --- | --- |
| En az 3 sayfa | 5 sayfa: `index.html`, `tarifler.html`, `tarif.html`, `dunya.html`, `iletisim.html` |
| Ortak gezinme menüsü | `index.html`, 29. satır (bütün sayfalarda aynı) |
| Anlamsal etiketler | `header`: `index.html`, 19. satır; `main`: `index.html`, 41. satır; `section`: `index.html`, 42. satır; `footer`: `index.html`, 180. satır; `article`: `js/ortak.js`, 117. satır |
| meta viewport | `index.html`, 5. satır |
| Doğrulama nitelikli form | `iletisim.html`, 52. satır; `required minlength`: `iletisim.html`, 55. satır; `type="email"`: `iletisim.html`, 60. satır |
| Anlamlı alt metni | `index.html`, 140. satır; dinamik resimlerde `js/ortak.js`, 122. satır |

### CSS

| Gereksinim | Nerede |
| --- | --- |
| Tek harici stil dosyası | `css/style.css` |
| Flexbox | `css/style.css`, 213. satır |
| CSS Grid | `css/style.css`, 455. satır |
| En az iki kırılma noktası | tablet: `css/style.css`, 738. satır; masaüstü: `css/style.css`, 757. satır |
| Mobilde açılıp kapanan menü | `css/style.css`, 269. satır; `js/ortak.js`, 146. satır |
| CSS değişkenleri | `css/style.css`, 36. satır |
| Geçiş ve animasyon | `transition`: `css/style.css`, 185. satır; `@keyframes`: `css/style.css`, 337. satır |
| :hover ve :focus | `css/style.css`, 187. satır; `css/style.css`, 131. satır; `css/style.css`, 528. satır |

### JavaScript: DOM ve olaylar

| Gereksinim | Nerede |
| --- | --- |
| Harici .js, satır içi olay yok | `js/` klasörü; HTML dosyalarında `onclick` benzeri nitelik yoktur |
| En az 3 farklı olay | `click`: `js/anasayfa.js`, 216. satır; `input`: `js/tarifler.js`, 107. satır; `submit`: `js/iletisim.js`, 115. satır; `keydown`: `js/tarif.js`, 266. satır; `focusout`: `js/iletisim.js`, 144. satır |
| createElement ile dinamik öğe | `js/ortak.js`, 27. satır; tarif kartı: `js/ortak.js`, 116. satır |
| Arama ve filtreleme | `js/tarifler.js`, 25. satır |
| classList | `js/ortak.js`, 180. satır (karanlık mod); `js/ortak.js`, 151. satır (menü) |

### JavaScript: veri

| Gereksinim | Nerede |
| --- | --- |
| fetch ve async/await | yerel JSON: `js/veri.js`, 15. satır; API: `js/dunya.js`, 38. satır |
| Yükleniyor ve hata durumları | `js/ortak.js`, 57. satır; `js/ortak.js`, 63. satır |
| localStorage | `js/ortak.js`, 14. satır (tema, favoriler, form taslağı, mesajlar, son seçilen ülke) |

### JavaScript: form

| Gereksinim | Nerede |
| --- | --- |
| preventDefault ile doğrulama | `js/iletisim.js`, 116. satır; kurallar: `js/iletisim.js`, 19. satır |
| Hata mesajı alanın yanında | `iletisim.html`, 56. satır; `js/iletisim.js`, 41. satır |
| Başarı bildirimi | `js/iletisim.js`, 94. satır |

### Güvenli kodlama

| Gereksinim | Nerede |
| --- | --- |
| textContent | `js/ortak.js`, 29. satır; kullanıcı mesajı: `js/iletisim.js`, 72. satır. `innerHTML` hiç kullanılmadı |
| API anahtarı | `js/dunya.js`, 4. satır. Adresteki `1`, gizli olmayan ve herkese açık deneme anahtarıdır |

## Ek özellikler

- Karanlık mod (ilk açılışta sistem tercihine uyar)
- Filtreler adres çubuğunda tutulur, filtreli liste bağlantı olarak paylaşılabilir
- Türkçe karakter duyarsız arama: "patlican" yazınca "patlıcan" bulunur
- Klavyeyle kullanım, "İçeriğe geç" bağlantısı ve ekran okuyucu etiketleri
- Hareketi azaltmayı seçen kullanıcıya GIF yerine sabit resim (`prefers-reduced-motion`)
- Yazdırmaya uygun tarif sayfası

## Kullanılan veri ve API

- **Yerel veri:** 32 Türkçe tarif `data.json` dosyasındadır.
- **[TheMealDB](https://www.themealdb.com/api.php):** `dunya.html` sayfasındaki yemekler ve fotoğraflar. Kullanılan uçlar: `filter.php?a=`, `lookup.php?i=`, `random.php`. Kayıt gerekmez.
- **Yazı tipleri:** Google Fonts'taki Bricolage Grotesque ve Onest (SIL Open Font License). Dosyalar ve lisansları `fonts/` klasöründedir.

## Yerelde çalıştırma

VS Code'da klasörü açıp Live Server ile `index.html` dosyasını başlatın. `index.html` çift tıklanarak da açılabilir. Tarayıcı bu durumda `fetch` ile `data.json` okumaya izin vermediği için aynı veri `js/yedek-veri.js` dosyasından yüklenir. `dunya.html` için internet gerekir.

## Klasör yapısı

```
index.html  tarifler.html  tarif.html  dunya.html  iletisim.html
data.json
css/style.css
js/     tema, ortak, veri ve her sayfanın kendi dosyası
img/    yemekler, malzemeler, desen, gif, ekran (ekran görüntüleri)
fonts/  yazı tipleri ve lisansları
```

## Yapay zekâ kullanım beyanı

Bu projede Anthropic'in yapay zekâ aracı Claude'dan yararlanıldı:

- **Kod:** HTML, CSS ve JavaScript dosyaları Claude ile yazıldı.
- **İçerik:** `data.json` içindeki tarif metinleri Claude ile hazırlandı.
- **Görseller:** `img/` içindeki SVG çizimler ve GIF'ler, Claude'un yazdığı kodla bu site için üretildi.
- **Belgeler ve test:** Özellikler otomatik tarayıcı testinden geçirildi.
- **Benim katkım:** Konuyu, mutfak kategorilerini ve animasyonlu tasarım yönünü ben belirledim, tasarımı yönlendirip değiştirttim.Verdiğim feedbackler ile siteyi daha profesyonel bir versiyona getirttim.Manuel olarak yaptıgımız işlemleri kontrol ettim. Tariflerin çoğaltılamsı detaylandırılması arka plan gibi değiiklikler üzerinde uğraştım.


Hazır şablon veya başka bir projenin kodu kullanılmadı.

## Ekran görüntüleri

| Sayfa | Masaüstü | Telefon |
| --- | --- | --- |
| Ana sayfa | ![Ana sayfa, masaüstü](img/ekran/ana-sayfa-masaustu.png) | ![Ana sayfa, telefon](img/ekran/ana-sayfa-telefon.png) |
| Tarifler | ![Tarifler, masaüstü](img/ekran/tarifler-masaustu.png) | ![Tarifler, telefon](img/ekran/tarifler-telefon.png) |
| Tarif detayı | ![Tarif detayı, masaüstü](img/ekran/tarif-masaustu.png) | ![Tarif detayı, telefon](img/ekran/tarif-telefon.png) |
| İletişim | ![İletişim, masaüstü](img/ekran/iletisim-masaustu.png) | ![İletişim, telefon](img/ekran/iletisim-telefon.png) |
<!-- Dünya turu görüntülerini ekleyince bu satırın yorum işaretlerini sil:
| Dünya turu | ![Dünya turu, masaüstü](img/ekran/dunya-masaustu.png) | ![Dünya turu, telefon](img/ekran/dunya-telefon.png) |
-->

| Karanlık mod | Form hataları | API'ye ulaşılamayınca | Mobil menü |
| --- | --- | --- | --- |
| ![Karanlık mod](img/ekran/karanlik-mod-masaustu.png) | ![Form hataları](img/ekran/form-hatalari-masaustu.png) | ![API hata ekranı](img/ekran/api-hatasi-masaustu.png) | ![Açık mobil menü](img/ekran/menu-telefon.png) |
