// data.json dosyasının kopyası. YALNIZCA site çift tıklanarak (file://) açılınca yüklenir,
// çünkü tarayıcılar file:// adresinde fetch ile yerel dosya okumaya izin vermez.
window.YEDEK_VERI = {
  "tarifler": [
    {
      "id": "menemen",
      "ad": "Menemen",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Kahvaltı",
      "sure": 20,
      "porsiyon": 2,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "sari",
      "gorsel": "img/yemekler/menemen.svg",
      "anahtarMalzemeler": [
        "domates",
        "yumurta",
        "biber"
      ],
      "aciklama": "Ekmeği hazır et: sulu, domatesli, tavadan yenen kahvaltı klasiği.",
      "malzemeler": [
        {
          "miktar": 3,
          "birim": "adet",
          "ad": "olgun domates"
        },
        {
          "miktar": 3,
          "birim": "adet",
          "ad": "sivri biber"
        },
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "zeytinyağı"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "pul biber"
        }
      ],
      "adimlar": [
        {
          "metin": "Biberleri ince ince doğra. Domatesleri rendele ya da küçük küp kes."
        },
        {
          "metin": "Zeytinyağını tavada ısıt, biberleri yumuşayana kadar kavur.",
          "dakika": 4
        },
        {
          "metin": "Domatesleri ve tuzu ekle, suyu yarıya inene kadar pişir.",
          "dakika": 8
        },
        {
          "metin": "Yumurtaları kır, hafifçe karıştır ve sarısı da pişene kadar ocakta tut.",
          "dakika": 3
        },
        {
          "metin": "Pul biberi serp, tavayı sofraya getir."
        }
      ],
      "ipucu": "Soğanlı mı soğansız mı tartışması sende! Soğanlı seviyorsan biberden önce kavur."
    },
    {
      "id": "mercimek-corbasi",
      "ad": "Mercimek çorbası",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Çorba",
      "sure": 40,
      "porsiyon": 4,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "mavi",
      "gorsel": "img/yemekler/mercimek-corbasi.svg",
      "anahtarMalzemeler": [
        "mercimek",
        "sogan"
      ],
      "aciklama": "Üstüne kızgın tereyağı, yanına limon. Kışın en iyi arkadaşı.",
      "malzemeler": [
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "kırmızı mercimek"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "havuç"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "un"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "tereyağı"
        },
        {
          "miktar": 6,
          "birim": "su bardağı",
          "ad": "sıcak su"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "toz kırmızı biber"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "limon"
        }
      ],
      "adimlar": [
        {
          "metin": "Mercimeği suyu berraklaşana kadar yıka. Soğanı ve havucu iri doğra."
        },
        {
          "metin": "Tereyağının yarısında soğanı ve havucu kavur.",
          "dakika": 5
        },
        {
          "metin": "Unu ekle, kokusu çıkana kadar karıştır.",
          "dakika": 1
        },
        {
          "metin": "Mercimeği, sıcak suyu ve tuzu ekle. Kapağı kapatıp kısık ateşte pişir.",
          "dakika": 25
        },
        {
          "metin": "Çorbayı blenderdan geçir. Koyuysa biraz sıcak su ekle."
        },
        {
          "metin": "Kalan tereyağını toz biberle kızdır, çorbanın üstünde gezdir. Limonla servis et."
        }
      ],
      "ipucu": "Sıcak çorbayı blenderdan geçirirken kabı ağzına kadar doldurma, sıçrayabilir."
    },
    {
      "id": "karniyarik",
      "ad": "Karnıyarık",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Ana yemek",
      "sure": 70,
      "porsiyon": 4,
      "zorluk": "Orta",
      "vejetaryen": false,
      "renk": "pembe",
      "gorsel": "img/yemekler/karniyarik.svg",
      "anahtarMalzemeler": [
        "patlican",
        "kiyma",
        "sogan",
        "domates"
      ],
      "aciklama": "Közde değil fırında: içi kıymalı, üstü biberli patlıcan.",
      "malzemeler": [
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "orta boy patlıcan"
        },
        {
          "miktar": 250,
          "birim": "g",
          "ad": "dana kıyma"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 3,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "yeşil biber"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "domates salçası"
        },
        {
          "miktar": 4,
          "birim": "yemek kaşığı",
          "ad": "sıvı yağ"
        },
        {
          "miktar": 1,
          "birim": "su bardağı",
          "ad": "sıcak su"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Patlıcanları alacalı soy, tuzlu suda beklet. Sonra iyice kurula.",
          "dakika": 15
        },
        {
          "metin": "Patlıcanlara yağ sür, 200 °C fırında yumuşayana kadar pişir.",
          "dakika": 25
        },
        {
          "metin": "Bu sırada soğanı ve kıymayı tavada, kıymada pembelik kalmayana kadar kavur.",
          "dakika": 8
        },
        {
          "metin": "Sarımsağı ve doğranmış domatesin yarısını ekle, suyunu çekene kadar pişir.",
          "dakika": 5
        },
        {
          "metin": "Patlıcanların ortasını yar, içini kaşıkla genişlet ve harcı doldur. Üstüne domates ve biber koy."
        },
        {
          "metin": "Salçayı sıcak suyla aç, tepsiye dök. 180 °C fırında pişir.",
          "dakika": 25
        }
      ],
      "ipucu": "Patlıcanı kızartmak yerine fırınlayınca çok daha az yağ çeker."
    },
    {
      "id": "manti",
      "ad": "Mantı",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Ana yemek",
      "sure": 90,
      "porsiyon": 4,
      "zorluk": "Zor",
      "vejetaryen": false,
      "renk": "sari",
      "gorsel": "img/yemekler/manti.svg",
      "anahtarMalzemeler": [
        "un",
        "kiyma",
        "yogurt",
        "yumurta"
      ],
      "aciklama": "Bir kaşığa kaç tane sığar? Sabır isteyen ama her lokmasına değen klasik.",
      "malzemeler": [
        {
          "miktar": 3,
          "birim": "su bardağı",
          "ad": "un"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 0.75,
          "birim": "su bardağı",
          "ad": "su"
        },
        {
          "miktar": 200,
          "birim": "g",
          "ad": "dana kıyma"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan (rendelenmiş)"
        },
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "yoğurt"
        },
        {
          "miktar": 2,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "tereyağı"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "domates salçası"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kuru nane"
        },
        {
          "miktar": 1.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Un, yumurta, su ve tuzun yarısıyla sert bir hamur yoğur. Üstünü örtüp dinlendir.",
          "dakika": 30
        },
        {
          "metin": "Kıymayı, soğanın suyunu sıkarak ve kalan tuzla yoğur."
        },
        {
          "metin": "Hamuru ince aç, 3 cm kareler kes. Ortalarına nohut kadar kıyma koyup dört köşeyi birleştir."
        },
        {
          "metin": "Mantıları bol tuzlu kaynar suda, yüzeye çıkıp içi tamamen pişene kadar haşla.",
          "dakika": 12
        },
        {
          "metin": "Sarımsağı ezip yoğurtla karıştır."
        },
        {
          "metin": "Tereyağında salçayı kavur. Süzdüğün mantıya önce yoğurdu, sonra sosu ve naneyi ekle."
        }
      ],
      "ipucu": "Kapadığın mantıları unlu tepside, birbirine değmeden dondurabilirsin."
    },
    {
      "id": "lahmacun",
      "ad": "Lahmacun",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Ana yemek",
      "sure": 60,
      "porsiyon": 4,
      "zorluk": "Orta",
      "vejetaryen": false,
      "renk": "yesil",
      "gorsel": "img/yemekler/lahmacun.svg",
      "anahtarMalzemeler": [
        "un",
        "kiyma",
        "domates",
        "biber",
        "sogan"
      ],
      "aciklama": "İncecik, çıtır çıtır. Limonu sık, maydanozu koy, dür.",
      "malzemeler": [
        {
          "miktar": 3,
          "birim": "su bardağı",
          "ad": "un"
        },
        {
          "miktar": 1,
          "birim": "su bardağı",
          "ad": "ılık su"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kuru maya"
        },
        {
          "miktar": 250,
          "birim": "g",
          "ad": "dana kıyma"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "yeşil biber"
        },
        {
          "miktar": 0.5,
          "birim": "demet",
          "ad": "maydanoz"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "biber salçası"
        },
        {
          "miktar": 1.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "limon"
        }
      ],
      "adimlar": [
        {
          "metin": "Un, maya, su ve tuzun yarısıyla yumuşak bir hamur yoğur. Üstünü örtüp mayalandır.",
          "dakika": 30
        },
        {
          "metin": "Soğan, domates, biber ve maydanozu çok ince kıy, fazla suyunu süz."
        },
        {
          "metin": "Sebzeleri kıyma, salça ve kalan tuzla karıştır."
        },
        {
          "metin": "Fırını tepsi içindeyken 250 °C'ye ısıt. Hamuru 8 bezeye böl, incecik aç."
        },
        {
          "metin": "Harcı kenarlara kadar ince yay. Kenarlar kızarıp kıyma tamamen pişene kadar fırınla.",
          "dakika": 9
        },
        {
          "metin": "Limon ve maydanozla sıcak servis et."
        }
      ],
      "ipucu": "Harç ne kadar ince ve susuz olursa hamur o kadar çıtır olur."
    },
    {
      "id": "yaprak-sarma",
      "ad": "Zeytinyağlı yaprak sarma",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Meze",
      "sure": 100,
      "porsiyon": 6,
      "zorluk": "Zor",
      "vejetaryen": true,
      "renk": "mavi",
      "gorsel": "img/yemekler/yaprak-sarma.svg",
      "anahtarMalzemeler": [
        "pirinc",
        "sogan"
      ],
      "aciklama": "Kalem gibi ince sarana alkış. Kalın sarana da afiyet olsun!",
      "malzemeler": [
        {
          "miktar": 300,
          "birim": "g",
          "ad": "salamura asma yaprağı"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "pirinç"
        },
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 0.75,
          "birim": "su bardağı",
          "ad": "zeytinyağı"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "kuş üzümü"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "dolmalık fıstık"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "kuru nane"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "yenibahar"
        },
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "sıcak su"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "limon"
        }
      ],
      "adimlar": [
        {
          "metin": "Yaprakları sıcak suda beklet, tuzunu akıtmak için süz.",
          "dakika": 10
        },
        {
          "metin": "Soğanları ince kıy. Zeytinyağının yarısında fıstıkla birlikte kavur.",
          "dakika": 10
        },
        {
          "metin": "Yıkanmış pirinci, üzümü ve baharatı ekle, karıştırarak çevir.",
          "dakika": 5
        },
        {
          "metin": "Yaprağın damarlı yüzüne bir tatlı kaşığı iç koy, yanlarını kapatıp sıkıca sar."
        },
        {
          "metin": "Sarmaları tencereye diz. Kalan yağı, limon suyunu ve sıcak suyu ekle, üstüne tabak kapat."
        },
        {
          "metin": "Kısık ateşte pirinçler yumuşayana kadar pişir. Oda sıcaklığına gelince buzdolabına kaldır.",
          "dakika": 45
        }
      ],
      "ipucu": "Alta birkaç yırtık yaprak serersen sarmalar tencereye yapışmaz."
    },
    {
      "id": "kisir",
      "ad": "Kısır",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Meze",
      "sure": 30,
      "porsiyon": 6,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "sari",
      "gorsel": "img/yemekler/kisir.svg",
      "anahtarMalzemeler": [
        "domates",
        "sogan"
      ],
      "aciklama": "Altın günlerinin yıldızı. Marul yaprağına koy, kaşığa gerek yok.",
      "malzemeler": [
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "ince bulgur"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "kaynar su"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "domates salçası"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "biber salçası"
        },
        {
          "miktar": 5,
          "birim": "dal",
          "ad": "taze soğan"
        },
        {
          "miktar": 1,
          "birim": "demet",
          "ad": "maydanoz"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 4,
          "birim": "yemek kaşığı",
          "ad": "zeytinyağı"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "nar ekşisi"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Bulguru geniş kaba al, kaynar suyu dök. Kapağını kapatıp şişmesini bekle.",
          "dakika": 15
        },
        {
          "metin": "Salçaları zeytinyağında kısık ateşte kavur.",
          "dakika": 3
        },
        {
          "metin": "Salçayı ılınmış bulgurla iyice yoğur."
        },
        {
          "metin": "Taze soğanı, maydanozu ve domatesi ince doğra."
        },
        {
          "metin": "Yeşillikleri, nar ekşisini ve tuzu ekleyip karıştır. Marulla servis et."
        }
      ],
      "ipucu": "Domatesi en son eklersen kısır sulanmaz."
    },
    {
      "id": "izmir-kofte",
      "ad": "İzmir köfte",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Ana yemek",
      "sure": 65,
      "porsiyon": 4,
      "zorluk": "Orta",
      "vejetaryen": false,
      "renk": "yesil",
      "gorsel": "img/yemekler/izmir-kofte.svg",
      "anahtarMalzemeler": [
        "kiyma",
        "domates",
        "sogan",
        "biber",
        "yumurta"
      ],
      "aciklama": "Patates sosu çeker, köfte patatesi kıskanır. Fırından tek tepsi mutluluk.",
      "malzemeler": [
        {
          "miktar": 500,
          "birim": "g",
          "ad": "dana kıyma"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan (rendelenmiş)"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 0.5,
          "birim": "su bardağı",
          "ad": "galeta unu"
        },
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "patates"
        },
        {
          "miktar": 3,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 3,
          "birim": "adet",
          "ad": "yeşil biber"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "domates salçası"
        },
        {
          "miktar": 4,
          "birim": "yemek kaşığı",
          "ad": "sıvı yağ"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "sıcak su"
        },
        {
          "miktar": 1.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kimyon"
        }
      ],
      "adimlar": [
        {
          "metin": "Kıyma, soğan, yumurta, galeta unu, tuz ve kimyonu yoğur. Parmak köfteler yap."
        },
        {
          "metin": "Patatesleri elma dilim kes, yağın yarısıyla harmanla. 200 °C fırında ön pişir.",
          "dakika": 20
        },
        {
          "metin": "Köfteleri kalan yağda her tarafı renk alana kadar kızart.",
          "dakika": 6
        },
        {
          "metin": "Köfteleri, biberleri ve domates dilimlerini patateslerin arasına diz."
        },
        {
          "metin": "Salçayı sıcak suyla aç, tepsiye dök. Köftelerin içi tamamen pişene kadar fırınla.",
          "dakika": 25
        }
      ],
      "ipucu": "Köfte harcını 20 dakika buzdolabında dinlendirirsen dağılmaz."
    },
    {
      "id": "sutlac",
      "ad": "Fırın sütlaç",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Tatlı",
      "sure": 60,
      "porsiyon": 6,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "pembe",
      "gorsel": "img/yemekler/sutlac.svg",
      "anahtarMalzemeler": [
        "pirinc"
      ],
      "aciklama": "Üstündeki yanık kısım için kavga çıkabilir. Uyarmadı deme.",
      "malzemeler": [
        {
          "miktar": 0.5,
          "birim": "su bardağı",
          "ad": "pirinç"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "su"
        },
        {
          "miktar": 1,
          "birim": "litre",
          "ad": "süt"
        },
        {
          "miktar": 0.75,
          "birim": "su bardağı",
          "ad": "şeker"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "pirinç unu"
        },
        {
          "miktar": 1,
          "birim": "paket",
          "ad": "vanilin"
        }
      ],
      "adimlar": [
        {
          "metin": "Pirinci yıka, suyla birlikte yumuşayana kadar haşla.",
          "dakika": 15
        },
        {
          "metin": "Sütün yarım bardağını ayır, kalanını pirince ekleyip kaynat.",
          "dakika": 8
        },
        {
          "metin": "Pirinç ununu ayırdığın sütle aç, karıştırarak tencereye dök."
        },
        {
          "metin": "Şekeri ekle, koyulaşana kadar sürekli karıştır. Ocaktan al, vanilini kat.",
          "dakika": 10
        },
        {
          "metin": "Isıya dayanıklı kaselere paylaştır. İçinde su olan tepsiye diz."
        },
        {
          "metin": "Fırının üst ızgarasında yüzü kızarana kadar tut. Soğuyunca buzdolabına kaldır.",
          "dakika": 10
        }
      ],
      "ipucu": "Şekeri pirinç tamamen yumuşadıktan sonra ekle, yoksa pirinç diri kalır."
    },
    {
      "id": "baklava",
      "ad": "Cevizli baklava",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Tatlı",
      "sure": 90,
      "porsiyon": 12,
      "zorluk": "Zor",
      "vejetaryen": true,
      "renk": "mavi",
      "gorsel": "img/yemekler/baklava.svg",
      "anahtarMalzemeler": [],
      "aciklama": "Hazır yufkayla ev baklavası. Çıtırtısı yan odadan duyulur.",
      "malzemeler": [
        {
          "miktar": 1,
          "birim": "paket",
          "ad": "baklavalık yufka"
        },
        {
          "miktar": 250,
          "birim": "g",
          "ad": "tereyağı"
        },
        {
          "miktar": 3,
          "birim": "su bardağı",
          "ad": "dövülmüş ceviz"
        },
        {
          "miktar": 3,
          "birim": "su bardağı",
          "ad": "şeker"
        },
        {
          "miktar": 2.5,
          "birim": "su bardağı",
          "ad": "su"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "limon suyu"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "dövülmüş Antep fıstığı"
        }
      ],
      "adimlar": [
        {
          "metin": "Şekeri ve suyu kaynat, kıvam alınca limon suyunu ekle. Şerbeti soğumaya bırak.",
          "dakika": 15
        },
        {
          "metin": "Tereyağını erit, üstündeki köpüğü al."
        },
        {
          "metin": "Yufkaların yarısını tepsiye tek tek, aralarına yağ sürerek diz."
        },
        {
          "metin": "Cevizi eşit yay. Kalan yufkaları da yağlayarak üstüne diz."
        },
        {
          "metin": "Keskin bıçakla dilimle, kalan yağı gezdir. 170 °C fırında altın rengi olana kadar pişir.",
          "dakika": 50
        },
        {
          "metin": "Fırından çıkınca 5 dakika bekle, soğuk şerbeti sıcak baklavaya dök. Fıstığı serp.",
          "dakika": 5
        }
      ],
      "ipucu": "Kural basit: baklava sıcak, şerbet soğuk. İkisi de sıcaksa hamur olur."
    },
    {
      "id": "cilbir",
      "ad": "Çılbır",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Kahvaltı",
      "sure": 20,
      "porsiyon": 2,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "mavi",
      "gorsel": "img/yemekler/cilbir.svg",
      "anahtarMalzemeler": [
        "yumurta",
        "yogurt"
      ],
      "aciklama": "Sarımsaklı yoğurdun üstüne yumurta, onun üstüne kızgın tereyağı. Saraydan kahvaltıya.",
      "malzemeler": [
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "yoğurt"
        },
        {
          "miktar": 1,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "tereyağı"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "pul biber"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "sirke"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Yoğurdu buzdolabından çıkar, ezilmiş sarımsak ve tuzla çırp. Tabaklara yay."
        },
        {
          "metin": "Geniş bir tencerede suyu kaynat, sirkeyi ekle ve ateşi kıs."
        },
        {
          "metin": "Yumurtaları teker teker küçük kaseye kır, suya yavaşça bırak. Beyazı ve sarısı katılaşana kadar pişir.",
          "dakika": 5
        },
        {
          "metin": "Yumurtaları kevgirle al, suyunu süz ve yoğurdun üstüne koy."
        },
        {
          "metin": "Tereyağını kızdır, ocaktan alıp pul biberi ekle. Yumurtaların üstünde gezdir."
        }
      ],
      "ipucu": "Sirke yumurtanın beyazını toparlar, tadı tabağa geçmez."
    },
    {
      "id": "kuru-fasulye",
      "ad": "Kuru fasulye",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Ana yemek",
      "sure": 100,
      "porsiyon": 6,
      "zorluk": "Orta",
      "vejetaryen": false,
      "renk": "yesil",
      "gorsel": "img/yemekler/kuru-fasulye.svg",
      "anahtarMalzemeler": [
        "sogan"
      ],
      "aciklama": "Pilavın hayat arkadaşı. Turşusuz gelirse kapıdan çevir.",
      "malzemeler": [
        {
          "miktar": 2.5,
          "birim": "su bardağı",
          "ad": "kuru fasulye"
        },
        {
          "miktar": 300,
          "birim": "g",
          "ad": "kuşbaşı dana eti"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "domates salçası"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "tereyağı"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "kuru kırmızı biber"
        },
        {
          "miktar": 6,
          "birim": "su bardağı",
          "ad": "sıcak su"
        },
        {
          "miktar": 1.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Fasulyeyi bir gece önceden bol suda beklet, sonra süz."
        },
        {
          "metin": "Fasulyeyi temiz suda kaynat, suyunu dök.",
          "dakika": 15
        },
        {
          "metin": "Tereyağında eti suyunu çekene kadar kavur.",
          "dakika": 12
        },
        {
          "metin": "Doğranmış soğanı ve salçayı ekle, kokusu çıkana kadar çevir.",
          "dakika": 5
        },
        {
          "metin": "Fasulyeyi, biberi ve sıcak suyu ekle. Kısık ateşte fasulye ve et iyice yumuşayana kadar pişir.",
          "dakika": 65
        },
        {
          "metin": "Tuzu ekle, biraz daha kaynatıp ocağı kapat.",
          "dakika": 5
        }
      ],
      "ipucu": "Süreye bir gecelik ıslatma dahil değil. Fasulyeyi en az 10 dakika fokur fokur kaynatmadan kısık ateşe alma."
    },
    {
      "id": "simit",
      "ad": "Sokak simidi",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Kahvaltı",
      "sure": 90,
      "porsiyon": 6,
      "zorluk": "Orta",
      "vejetaryen": true,
      "renk": "pembe",
      "gorsel": "img/yemekler/simit.svg",
      "anahtarMalzemeler": [
        "un"
      ],
      "aciklama": "Martılara karşı korunması gereken tek yiyecek.",
      "malzemeler": [
        {
          "miktar": 4,
          "birim": "su bardağı",
          "ad": "un"
        },
        {
          "miktar": 1.25,
          "birim": "su bardağı",
          "ad": "ılık su"
        },
        {
          "miktar": 2,
          "birim": "çay kaşığı",
          "ad": "kuru maya"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "şeker"
        },
        {
          "miktar": 1.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "sıvı yağ"
        },
        {
          "miktar": 0.5,
          "birim": "su bardağı",
          "ad": "pekmez"
        },
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "kavrulmuş susam"
        }
      ],
      "adimlar": [
        {
          "metin": "Un, su, maya, şeker, tuz ve yağı pürüzsüz olana kadar yoğur.",
          "dakika": 10
        },
        {
          "metin": "Üstünü ört, iki katına çıkana kadar mayalandır.",
          "dakika": 45
        },
        {
          "metin": "Hamuru 12 parçaya böl, her birini 40 cm uzunluğunda fitil yap."
        },
        {
          "metin": "İkişer fitili burup birleştir, halka yap."
        },
        {
          "metin": "Pekmezi yarım bardak suyla karıştır. Halkaları önce pekmezli suya, sonra susama batır."
        },
        {
          "metin": "220 °C fırında koyu altın rengi olana kadar pişir.",
          "dakika": 18
        }
      ],
      "ipucu": "Susamı tavada hafifçe kavurursan evin fırın gibi kokar."
    },
    {
      "id": "mucver",
      "ad": "Kabak mücveri",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Meze",
      "sure": 35,
      "porsiyon": 4,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "sari",
      "gorsel": "img/yemekler/mucver.svg",
      "anahtarMalzemeler": [
        "yumurta",
        "un",
        "peynir"
      ],
      "aciklama": "Kabak yemem diyene çaktırmadan yedirilir.",
      "malzemeler": [
        {
          "miktar": 3,
          "birim": "adet",
          "ad": "kabak"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 0.75,
          "birim": "su bardağı",
          "ad": "un"
        },
        {
          "miktar": 100,
          "birim": "g",
          "ad": "beyaz peynir"
        },
        {
          "miktar": 3,
          "birim": "dal",
          "ad": "taze soğan"
        },
        {
          "miktar": 0.5,
          "birim": "demet",
          "ad": "dereotu"
        },
        {
          "miktar": 0.5,
          "birim": "su bardağı",
          "ad": "sıvı yağ"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Kabakları rendele, tuzla karıştırıp beklet.",
          "dakika": 10
        },
        {
          "metin": "Kabağın suyunu avucunla iyice sık."
        },
        {
          "metin": "Yumurta, un, ufalanmış peynir, taze soğan ve dereotunu ekle, karıştır."
        },
        {
          "metin": "Yağı tavada ısıt. Kaşıkla harç bırakıp üstünü hafifçe bastır, altı kızarana kadar pişir.",
          "dakika": 3
        },
        {
          "metin": "Çevir, öbür yüzünü de içi pişene kadar kızart. Kâğıt havluya al.",
          "dakika": 3
        }
      ],
      "ipucu": "Kabağın suyunu ne kadar çok sıkarsan mücver o kadar çıtır olur."
    },
    {
      "id": "hunkar-begendi",
      "ad": "Hünkârbeğendi",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Ana yemek",
      "sure": 95,
      "porsiyon": 4,
      "zorluk": "Zor",
      "vejetaryen": false,
      "renk": "mavi",
      "gorsel": "img/yemekler/hunkar-begendi.svg",
      "anahtarMalzemeler": [
        "patlican",
        "peynir",
        "domates",
        "sogan"
      ],
      "aciklama": "Padişah beğenmiş, sen de beğenirsin. Közlenmiş patlıcanın en şık hâli.",
      "malzemeler": [
        {
          "miktar": 600,
          "birim": "g",
          "ad": "kuşbaşı dana eti"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "domates salçası"
        },
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "patlıcan"
        },
        {
          "miktar": 4,
          "birim": "yemek kaşığı",
          "ad": "tereyağı"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "un"
        },
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "süt"
        },
        {
          "miktar": 0.5,
          "birim": "su bardağı",
          "ad": "rendelenmiş kaşar"
        },
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "sıcak su"
        },
        {
          "miktar": 1.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Tereyağının yarısında eti ve doğranmış soğanı kavur.",
          "dakika": 12
        },
        {
          "metin": "Domatesi, salçayı, sıcak suyu ve tuzu ekle. Et yumuşayana kadar kısık ateşte pişir.",
          "dakika": 60
        },
        {
          "metin": "Bu sırada patlıcanları birkaç yerinden del, 220 °C fırında içi yumuşayana kadar közle.",
          "dakika": 40
        },
        {
          "metin": "Patlıcanları soy ve ince kıy."
        },
        {
          "metin": "Kalan tereyağında unu kavur, sütü azar azar ekleyerek koyulaşana kadar çırp.",
          "dakika": 6
        },
        {
          "metin": "Patlıcanı ve kaşarı ekleyip karıştır. Tabağa yay, ortasına eti koy."
        }
      ],
      "ipucu": "Patlıcanı delmeden fırına verirsen patlayabilir."
    },
    {
      "id": "kunefe",
      "ad": "Peynirli künefe",
      "mutfak": "turk",
      "ulke": "Türkiye",
      "kategori": "Tatlı",
      "sure": 40,
      "porsiyon": 4,
      "zorluk": "Orta",
      "vejetaryen": true,
      "renk": "yesil",
      "gorsel": "img/yemekler/kunefe.svg",
      "anahtarMalzemeler": [
        "peynir"
      ],
      "aciklama": "Peyniri uzadıkça uzar. Telefonu hazır tut, o an çekilecek.",
      "malzemeler": [
        {
          "miktar": 300,
          "birim": "g",
          "ad": "tel kadayıf"
        },
        {
          "miktar": 150,
          "birim": "g",
          "ad": "tereyağı"
        },
        {
          "miktar": 250,
          "birim": "g",
          "ad": "tuzsuz künefe peyniri"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "şeker"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "su"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "limon suyu"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "dövülmüş Antep fıstığı"
        }
      ],
      "adimlar": [
        {
          "metin": "Şekeri ve suyu kaynat, limon suyunu ekle. Şerbeti ılımaya bırak.",
          "dakika": 10
        },
        {
          "metin": "Kadayıfı küçük küçük kopar, eritilmiş tereyağıyla iyice harmanla."
        },
        {
          "metin": "Yarısını yağlanmış tavaya bastırarak yay, peyniri üstüne dağıt."
        },
        {
          "metin": "Kalan kadayıfı ört, bastır. Kısık ateşte altı kızarana kadar pişir.",
          "dakika": 8
        },
        {
          "metin": "Bir tabak yardımıyla ters çevir, öbür yüzünü de kızart.",
          "dakika": 7
        },
        {
          "metin": "Ilık şerbeti dök, fıstığı serp ve bekletmeden ye."
        }
      ],
      "ipucu": "Tuzsuz peynir bulamazsan taze mozzarella iyi uzar. Suyunu önceden süz."
    },
    {
      "id": "pizza-margherita",
      "ad": "Pizza Margherita",
      "mutfak": "dunya",
      "ulke": "İtalya",
      "kategori": "Ana yemek",
      "sure": 90,
      "porsiyon": 2,
      "zorluk": "Orta",
      "vejetaryen": true,
      "renk": "yesil",
      "gorsel": "img/yemekler/pizza-margherita.svg",
      "anahtarMalzemeler": [
        "un",
        "domates",
        "peynir"
      ],
      "aciklama": "Üç renk, üç malzeme, sıfır pişmanlık.",
      "malzemeler": [
        {
          "miktar": 2.5,
          "birim": "su bardağı",
          "ad": "un"
        },
        {
          "miktar": 0.75,
          "birim": "su bardağı",
          "ad": "ılık su"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kuru maya"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "zeytinyağı"
        },
        {
          "miktar": 1,
          "birim": "su bardağı",
          "ad": "domates püresi"
        },
        {
          "miktar": 200,
          "birim": "g",
          "ad": "taze mozzarella"
        },
        {
          "miktar": 10,
          "birim": "yaprak",
          "ad": "fesleğen"
        }
      ],
      "adimlar": [
        {
          "metin": "Un, maya, su, tuz ve yağın yarısını pürüzsüz olana kadar yoğur.",
          "dakika": 10
        },
        {
          "metin": "Üstünü ört, iki katına çıkana kadar mayalandır.",
          "dakika": 60
        },
        {
          "metin": "Fırını tepsi içindeyken en yüksek dereceye (250 °C) ısıt."
        },
        {
          "metin": "Hamuru elinle açıp ince bir taban yap. Püreyi sür, mozzarellayı dağıt."
        },
        {
          "metin": "Kenarlar kabarıp peynir eriyene kadar pişir.",
          "dakika": 10
        },
        {
          "metin": "Fesleğeni ve kalan zeytinyağını ekle, hemen dilimle."
        }
      ],
      "ipucu": "Mozzarellayı önceden kâğıt havluyla kurula, pizzan sulanmaz."
    },
    {
      "id": "carbonara",
      "ad": "Spagetti carbonara",
      "mutfak": "dunya",
      "ulke": "İtalya",
      "kategori": "Ana yemek",
      "sure": 25,
      "porsiyon": 2,
      "zorluk": "Orta",
      "vejetaryen": false,
      "renk": "mavi",
      "gorsel": "img/yemekler/carbonara.svg",
      "anahtarMalzemeler": [
        "yumurta",
        "peynir"
      ],
      "aciklama": "Krema yok! O ipeksi sos sadece yumurta, peynir ve sabır.",
      "malzemeler": [
        {
          "miktar": 200,
          "birim": "g",
          "ad": "spagetti"
        },
        {
          "miktar": 100,
          "birim": "g",
          "ad": "dana füme et"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "yumurta sarısı"
        },
        {
          "miktar": 60,
          "birim": "g",
          "ad": "parmesan (rendelenmiş)"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "karabiber"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "zeytinyağı"
        }
      ],
      "adimlar": [
        {
          "metin": "Makarnayı tuzlu suda, paketindeki süre kadar haşla. Bir bardak suyunu ayır.",
          "dakika": 9
        },
        {
          "metin": "Füme eti küp doğra, zeytinyağında çıtırlaşana kadar kavur.",
          "dakika": 5
        },
        {
          "metin": "Yumurtaları, sarıyı, parmesanı ve karabiberi çırp."
        },
        {
          "metin": "Süzülen makarnayı etle karıştır ve ocağı en kısığa al."
        },
        {
          "metin": "Yumurtalı karışımı ve bir kepçe makarna suyunu ekle. Sos koyulaşana kadar durmadan karıştır.",
          "dakika": 2
        }
      ],
      "ipucu": "Sosta yumurta tam pişmeyebilir. Hamileler, küçük çocuklar ve yaşlılar için pastörize yumurta kullan."
    },
    {
      "id": "taco",
      "ad": "Kıymalı taco",
      "mutfak": "dunya",
      "ulke": "Meksika",
      "kategori": "Ana yemek",
      "sure": 30,
      "porsiyon": 4,
      "zorluk": "Kolay",
      "vejetaryen": false,
      "renk": "pembe",
      "gorsel": "img/yemekler/taco.svg",
      "anahtarMalzemeler": [
        "kiyma",
        "domates",
        "sogan",
        "peynir"
      ],
      "aciklama": "Dökmeden yiyebilene ödül var. Şimdiye kadar kazanan olmadı.",
      "malzemeler": [
        {
          "miktar": 8,
          "birim": "adet",
          "ad": "taco kabuğu"
        },
        {
          "miktar": 400,
          "birim": "g",
          "ad": "dana kıyma"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 2,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kimyon"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "toz kırmızı biber"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 0.25,
          "birim": "adet",
          "ad": "marul"
        },
        {
          "miktar": 1,
          "birim": "su bardağı",
          "ad": "rendelenmiş kaşar"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "lime"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Soğanı ince doğra, tavada yumuşat.",
          "dakika": 4
        },
        {
          "metin": "Kıymayı, sarımsağı, baharatı ve tuzu ekle. Pembelik kalmayana kadar kavur.",
          "dakika": 10
        },
        {
          "metin": "Domatesi küp küp, marulu ince ince doğra."
        },
        {
          "metin": "Taco kabuklarını 180 °C fırında ısıt.",
          "dakika": 4
        },
        {
          "metin": "Kabukları önce kıymayla, sonra marul, domates ve kaşarla doldur. Lime sık."
        }
      ],
      "ipucu": "Peyniri kıymanın hemen üstüne koyarsan erir ve her şeyi yerinde tutar."
    },
    {
      "id": "maki",
      "ad": "Ton balıklı maki",
      "mutfak": "dunya",
      "ulke": "Japonya",
      "kategori": "Ana yemek",
      "sure": 50,
      "porsiyon": 2,
      "zorluk": "Zor",
      "vejetaryen": false,
      "renk": "sari",
      "gorsel": "img/yemekler/maki.svg",
      "anahtarMalzemeler": [
        "pirinc"
      ],
      "aciklama": "Çiğ balık yok, korkma. Sarması ilkinde yamuk olur, tadı yine güzel.",
      "malzemeler": [
        {
          "miktar": 1,
          "birim": "su bardağı",
          "ad": "sushi pirinci"
        },
        {
          "miktar": 1.25,
          "birim": "su bardağı",
          "ad": "su"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "pirinç sirkesi"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "şeker"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 3,
          "birim": "yaprak",
          "ad": "nori"
        },
        {
          "miktar": 1,
          "birim": "kutu",
          "ad": "ton balığı"
        },
        {
          "miktar": 0.5,
          "birim": "adet",
          "ad": "salatalık"
        },
        {
          "miktar": 0.5,
          "birim": "adet",
          "ad": "avokado"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "soya sosu"
        }
      ],
      "adimlar": [
        {
          "metin": "Pirinci suyu berraklaşana kadar yıka. Suyla birlikte kapağı kapalı pişir.",
          "dakika": 15
        },
        {
          "metin": "Sirke, şeker ve tuzu karıştırıp sıcak pirince yedir. Ilınmasını bekle.",
          "dakika": 15
        },
        {
          "metin": "Ton balığını süz. Salatalığı ve avokadoyu ince çubuklar hâlinde kes."
        },
        {
          "metin": "Noriyi bambu matın üstüne koy. Pirinci ince yay, üstte 2 cm boşluk bırak."
        },
        {
          "metin": "Malzemeleri diz, matla sıkıca sar. Ucunu hafif ıslatıp yapıştır."
        },
        {
          "metin": "Islak bıçakla 6 parçaya kes, soya sosuyla hemen ye."
        }
      ],
      "ipucu": "Ellerini sirkeli suya batırırsan pirinç yapışmaz."
    },
    {
      "id": "ramen",
      "ad": "Tavuklu ramen",
      "mutfak": "dunya",
      "ulke": "Japonya",
      "kategori": "Çorba",
      "sure": 45,
      "porsiyon": 2,
      "zorluk": "Orta",
      "vejetaryen": false,
      "renk": "mavi",
      "gorsel": "img/yemekler/ramen.svg",
      "anahtarMalzemeler": [
        "tavuk",
        "yumurta"
      ],
      "aciklama": "Kocaman kâse, bol höpürdetme. Japonya’da sesli içmek ayıp değil!",
      "malzemeler": [
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "tavuk but (kemiksiz)"
        },
        {
          "miktar": 4,
          "birim": "su bardağı",
          "ad": "tavuk suyu"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "soya sosu"
        },
        {
          "miktar": 2,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 1,
          "birim": "parça",
          "ad": "taze zencefil"
        },
        {
          "miktar": 160,
          "birim": "g",
          "ad": "ramen eriştesi"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 2,
          "birim": "dal",
          "ad": "taze soğan"
        },
        {
          "miktar": 1,
          "birim": "yaprak",
          "ad": "nori"
        }
      ],
      "adimlar": [
        {
          "metin": "Yumurtaları sarısı katılaşana kadar kaynat, soğuk suya al, soy.",
          "dakika": 9
        },
        {
          "metin": "Tavuğu her iki yüzü renk alana kadar kızart.",
          "dakika": 8
        },
        {
          "metin": "Sarımsak, zencefil, tavuk suyu ve soya sosunu ekle. Tavuğun içi tamamen pişene kadar kaynat.",
          "dakika": 20
        },
        {
          "metin": "Erişteyi ayrı tencerede, paketindeki süre kadar haşla.",
          "dakika": 3
        },
        {
          "metin": "Tavuğu dilimle. Kâselere erişteyi, suyu ve tavuğu paylaştır."
        },
        {
          "metin": "Yumurta, nori ve taze soğanla süsle."
        }
      ],
      "ipucu": "Erişteyi çorbanın içinde değil ayrı haşla, yoksa suyu nişastalanır."
    },
    {
      "id": "tereyagli-tavuk",
      "ad": "Tereyağlı tavuk",
      "mutfak": "dunya",
      "ulke": "Hindistan",
      "kategori": "Ana yemek",
      "sure": 50,
      "porsiyon": 4,
      "zorluk": "Orta",
      "vejetaryen": false,
      "renk": "yesil",
      "gorsel": "img/yemekler/tereyagli-tavuk.svg",
      "anahtarMalzemeler": [
        "tavuk",
        "yogurt",
        "domates",
        "sogan"
      ],
      "aciklama": "Butter chicken: kremalı, baharatlı, yanında ekmek şart.",
      "malzemeler": [
        {
          "miktar": 600,
          "birim": "g",
          "ad": "tavuk göğsü"
        },
        {
          "miktar": 0.75,
          "birim": "su bardağı",
          "ad": "yoğurt"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "garam masala"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "tereyağı"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 3,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "rendelenmiş zencefil"
        },
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "domates püresi"
        },
        {
          "miktar": 0.5,
          "birim": "su bardağı",
          "ad": "krema"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Tavuğu lokmalık doğra. Yoğurt, baharatın yarısı ve tuzla karıştırıp buzdolabında beklet.",
          "dakika": 15
        },
        {
          "metin": "Tereyağının yarısında tavuğu renk alana kadar kızart, tabağa al.",
          "dakika": 8
        },
        {
          "metin": "Aynı tavada kalan tereyağıyla soğanı kavur. Sarımsağı, zencefili ve kalan baharatı ekle.",
          "dakika": 6
        },
        {
          "metin": "Domates püresini dök, koyulaşana kadar pişir.",
          "dakika": 10
        },
        {
          "metin": "Tavuğu sosa geri al, içi tamamen pişene kadar kısık ateşte tut.",
          "dakika": 10
        },
        {
          "metin": "Kremayı ekle, bir taşım kaynat. Pilav ya da lavaşla servis et."
        }
      ],
      "ipucu": "Garam masala yoksa kimyon, kişniş ve az tarçın karıştır."
    },
    {
      "id": "pancake",
      "ad": "Pufidik pankek",
      "mutfak": "dunya",
      "ulke": "ABD",
      "kategori": "Kahvaltı",
      "sure": 25,
      "porsiyon": 3,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "pembe",
      "gorsel": "img/yemekler/pancake.svg",
      "anahtarMalzemeler": [
        "un",
        "yumurta"
      ],
      "aciklama": "Pazar sabahı kulesi. İlk pankek hep yamuk olur, onu aşçı yer.",
      "malzemeler": [
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "un"
        },
        {
          "miktar": 1,
          "birim": "paket",
          "ad": "kabartma tozu"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "şeker"
        },
        {
          "miktar": 1,
          "birim": "su bardağı",
          "ad": "süt"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "eritilmiş tereyağı"
        },
        {
          "miktar": 1,
          "birim": "su bardağı",
          "ad": "yaban mersini"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "bal ya da akçaağaç şurubu"
        }
      ],
      "adimlar": [
        {
          "metin": "Un, kabartma tozu ve şekeri bir kapta karıştır."
        },
        {
          "metin": "Süt, yumurta ve tereyağını çırp, kuru karışıma ekle. Topaklı kalsın, fazla karıştırma."
        },
        {
          "metin": "Hamuru dinlendir.",
          "dakika": 5
        },
        {
          "metin": "Yapışmaz tavayı orta ateşte ısıt. Yarım kepçe hamur dök, üstü göz göz olana kadar bekle.",
          "dakika": 2
        },
        {
          "metin": "Çevir, öbür yüzünü de kızart. Hamur bitene kadar tekrarla.",
          "dakika": 1
        },
        {
          "metin": "Üst üste diz, meyve ve bal ekle."
        }
      ],
      "ipucu": "1 yaşından küçük bebeklere bal verme."
    },
    {
      "id": "humus",
      "ad": "Humus",
      "mutfak": "dunya",
      "ulke": "Lübnan",
      "kategori": "Meze",
      "sure": 15,
      "porsiyon": 6,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "sari",
      "gorsel": "img/yemekler/humus.svg",
      "anahtarMalzemeler": [],
      "aciklama": "Bir çanak nohut, bir kaşık tahin. Ekmeği bandır, konuşmayı sonra yaparsın.",
      "malzemeler": [
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "haşlanmış nohut"
        },
        {
          "miktar": 0.5,
          "birim": "su bardağı",
          "ad": "tahin"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "limon"
        },
        {
          "miktar": 1,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "zeytinyağı"
        },
        {
          "miktar": 4,
          "birim": "yemek kaşığı",
          "ad": "buzlu su"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "kimyon"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Tahini, limon suyunu ve sarımsağı robotta açık renk alana kadar çek.",
          "dakika": 1
        },
        {
          "metin": "Nohudu, kimyonu ve tuzu ekle, pürüzsüz olana kadar çek.",
          "dakika": 3
        },
        {
          "metin": "Robot çalışırken buzlu suyu azar azar ekle."
        },
        {
          "metin": "Tabağa yay, kaşığın tersiyle girdap yap. Zeytinyağı gezdir."
        }
      ],
      "ipucu": "Nohutların kabuğunu ayıklarsan humusun kadife gibi olur."
    },
    {
      "id": "yunan-salatasi",
      "ad": "Yunan salatası",
      "mutfak": "dunya",
      "ulke": "Yunanistan",
      "kategori": "Meze",
      "sure": 15,
      "porsiyon": 4,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "pembe",
      "gorsel": "img/yemekler/yunan-salatasi.svg",
      "anahtarMalzemeler": [
        "domates",
        "peynir",
        "biber",
        "sogan"
      ],
      "aciklama": "Ocak yok, bekleme yok. İri iri doğra, feta’yı tepesine oturt.",
      "malzemeler": [
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "salatalık"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "yeşil biber"
        },
        {
          "miktar": 0.5,
          "birim": "adet",
          "ad": "kırmızı soğan"
        },
        {
          "miktar": 200,
          "birim": "g",
          "ad": "beyaz peynir ya da feta"
        },
        {
          "miktar": 15,
          "birim": "adet",
          "ad": "siyah zeytin"
        },
        {
          "miktar": 4,
          "birim": "yemek kaşığı",
          "ad": "zeytinyağı"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "kırmızı üzüm sirkesi"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kuru kekik"
        }
      ],
      "adimlar": [
        {
          "metin": "Domatesi iri dilimle, salatalığı ve biberi halka kes."
        },
        {
          "metin": "Soğanı incecik doğra, acısını almak için soğuk suda beklet.",
          "dakika": 5
        },
        {
          "metin": "Sebzeleri ve zeytinleri geniş bir kapta karıştır."
        },
        {
          "metin": "Sirke ve zeytinyağını gezdir. Peyniri bütün hâlde üstüne koy, kekik serp."
        }
      ],
      "ipucu": "Peynir zaten tuzlu. Tuz eklemeden önce tadına bak."
    },
    {
      "id": "ratatouille",
      "ad": "Ratatouille",
      "mutfak": "dunya",
      "ulke": "Fransa",
      "kategori": "Ana yemek",
      "sure": 75,
      "porsiyon": 4,
      "zorluk": "Orta",
      "vejetaryen": true,
      "renk": "mavi",
      "gorsel": "img/yemekler/ratatouille.svg",
      "anahtarMalzemeler": [
        "patlican",
        "domates",
        "biber",
        "sogan"
      ],
      "aciklama": "Sebzelerin sıraya girdiği tek yer. Görüntüsü şov, yapımı kolay.",
      "malzemeler": [
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "patlıcan"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "kabak"
        },
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "kırmızı biber"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 3,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 1,
          "birim": "su bardağı",
          "ad": "domates püresi"
        },
        {
          "miktar": 4,
          "birim": "yemek kaşığı",
          "ad": "zeytinyağı"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kuru kekik"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        }
      ],
      "adimlar": [
        {
          "metin": "Soğanı, kırmızı biberi ve sarımsağı doğra. Yağın yarısında kavur.",
          "dakika": 8
        },
        {
          "metin": "Domates püresini, tuzu ve kekiğin yarısını ekle, kıvam alana kadar pişir.",
          "dakika": 7
        },
        {
          "metin": "Sosu yuvarlak fırın kabına yay."
        },
        {
          "metin": "Patlıcan, kabak ve domatesi aynı kalınlıkta incecik dilimle. Sosun üstüne sırayla, iç içe diz."
        },
        {
          "metin": "Kalan yağı ve kekiği gezdir. Üstünü kapatıp 190 °C fırında pişir.",
          "dakika": 35
        },
        {
          "metin": "Üstünü aç, kenarlar hafif kızarana kadar devam et.",
          "dakika": 10
        }
      ],
      "ipucu": "Ertesi gün daha lezzetli olur. İki porsiyon fazla yap."
    },
    {
      "id": "pad-thai",
      "ad": "Karidesli pad thai",
      "mutfak": "dunya",
      "ulke": "Tayland",
      "kategori": "Ana yemek",
      "sure": 30,
      "porsiyon": 2,
      "zorluk": "Orta",
      "vejetaryen": false,
      "renk": "mavi",
      "gorsel": "img/yemekler/pad-thai.svg",
      "anahtarMalzemeler": [
        "yumurta"
      ],
      "aciklama": "Tatlı, ekşi, tuzlu, çıtır. Bir tabakta dört duygu.",
      "malzemeler": [
        {
          "miktar": 160,
          "birim": "g",
          "ad": "pirinç eriştesi"
        },
        {
          "miktar": 200,
          "birim": "g",
          "ad": "ayıklanmış karides"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "yumurta"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "balık sosu"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "demirhindi ezmesi"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "esmer şeker"
        },
        {
          "miktar": 2,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 3,
          "birim": "dal",
          "ad": "taze soğan"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "kavrulmuş yer fıstığı"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "sıvı yağ"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "lime"
        }
      ],
      "adimlar": [
        {
          "metin": "Erişteyi sıcak suda, esneyene kadar beklet ve süz.",
          "dakika": 10
        },
        {
          "metin": "Balık sosunu, demirhindiyi ve şekeri karıştır."
        },
        {
          "metin": "Yağı geniş tavada kızdır. Karidesleri ve sarımsağı, karidesler pembe ve opak olana kadar pişir.",
          "dakika": 4
        },
        {
          "metin": "Karidesleri kenara it, yumurtaları kır ve katılaşana kadar karıştır.",
          "dakika": 2
        },
        {
          "metin": "Erişteyi ve sosu ekle, sos çekilene kadar çevir.",
          "dakika": 3
        },
        {
          "metin": "Taze soğan, fıstık ve lime ile servis et."
        }
      ],
      "ipucu": "Demirhindi yoksa aynı miktar lime suyu kullan. İçinde yer fıstığı ve karides var, alerjisi olana sor."
    },
    {
      "id": "paella",
      "ad": "Deniz mahsullü paella",
      "mutfak": "dunya",
      "ulke": "İspanya",
      "kategori": "Ana yemek",
      "sure": 60,
      "porsiyon": 4,
      "zorluk": "Zor",
      "vejetaryen": false,
      "renk": "pembe",
      "gorsel": "img/yemekler/paella.svg",
      "anahtarMalzemeler": [
        "pirinc",
        "domates",
        "biber",
        "sogan"
      ],
      "aciklama": "Karıştırma! İspanyollar tavanın dibindeki çıtır pirinç için yarışır.",
      "malzemeler": [
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "kısa taneli pirinç"
        },
        {
          "miktar": 250,
          "birim": "g",
          "ad": "karides"
        },
        {
          "miktar": 300,
          "birim": "g",
          "ad": "temizlenmiş midye"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "kırmızı biber"
        },
        {
          "miktar": 2,
          "birim": "adet",
          "ad": "domates (rendelenmiş)"
        },
        {
          "miktar": 2,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 4,
          "birim": "su bardağı",
          "ad": "sıcak balık suyu"
        },
        {
          "miktar": 0.5,
          "birim": "su bardağı",
          "ad": "bezelye"
        },
        {
          "miktar": 1,
          "birim": "çimdik",
          "ad": "safran"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "toz kırmızı biber"
        },
        {
          "miktar": 4,
          "birim": "yemek kaşığı",
          "ad": "zeytinyağı"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "limon"
        }
      ],
      "adimlar": [
        {
          "metin": "Zeytinyağında soğanı ve kırmızı biberi yumuşat.",
          "dakika": 8
        },
        {
          "metin": "Sarımsağı, domatesi ve toz biberi ekle, koyulaşana kadar pişir.",
          "dakika": 6
        },
        {
          "metin": "Pirinci ekle, sosla kaplanana kadar çevir.",
          "dakika": 2
        },
        {
          "metin": "Safranlı balık suyunu dök, pirinci eşit yay. Bundan sonra karıştırma.",
          "dakika": 12
        },
        {
          "metin": "Karidesi, midyeyi ve bezelyeyi üstüne diz. Kapağı kapat, midyeler açılıp karidesler opak olana kadar pişir.",
          "dakika": 8
        },
        {
          "metin": "Ocağı kapat, üstünü örtüp dinlendir. Limonla servis et.",
          "dakika": 5
        }
      ],
      "ipucu": "Pişmeden önce açık olup dokununca kapanmayan ve piştikten sonra kapalı kalan midyeleri at."
    },
    {
      "id": "guacamole",
      "ad": "Guacamole",
      "mutfak": "dunya",
      "ulke": "Meksika",
      "kategori": "Meze",
      "sure": 10,
      "porsiyon": 4,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "yesil",
      "gorsel": "img/yemekler/guacamole.svg",
      "anahtarMalzemeler": [
        "domates",
        "sogan"
      ],
      "aciklama": "Avokadonun olgun olduğu o on dakikayı yakaladın, koş!",
      "malzemeler": [
        {
          "miktar": 3,
          "birim": "adet",
          "ad": "olgun avokado"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 0.5,
          "birim": "adet",
          "ad": "kırmızı soğan"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "lime"
        },
        {
          "miktar": 0.25,
          "birim": "demet",
          "ad": "kişniş ya da maydanoz"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 1,
          "birim": "paket",
          "ad": "mısır cipsi"
        }
      ],
      "adimlar": [
        {
          "metin": "Avokadoları ikiye böl, çekirdeğini çıkar, içini kaseye al."
        },
        {
          "metin": "Lime suyu ve tuzu ekle, çatalla iri kalacak şekilde ez."
        },
        {
          "metin": "Domatesin çekirdeklerini çıkar. Domatesi, soğanı ve yeşilliği ince doğra."
        },
        {
          "metin": "Hepsini karıştır, mısır cipsiyle hemen servis et."
        }
      ],
      "ipucu": "Kalanı saklarken üstüne streç filmi yapıştır, hava almazsa kararmaz."
    },
    {
      "id": "tiramisu",
      "ad": "Tiramisu",
      "mutfak": "dunya",
      "ulke": "İtalya",
      "kategori": "Tatlı",
      "sure": 30,
      "porsiyon": 8,
      "zorluk": "Kolay",
      "vejetaryen": true,
      "renk": "sari",
      "gorsel": "img/yemekler/tiramisu.svg",
      "anahtarMalzemeler": [],
      "aciklama": "Adı \"beni neşelendir\" gibi bir anlama gelir. Sözünü tutar.",
      "malzemeler": [
        {
          "miktar": 500,
          "birim": "g",
          "ad": "mascarpone"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "soğuk krema"
        },
        {
          "miktar": 0.75,
          "birim": "su bardağı",
          "ad": "pudra şekeri"
        },
        {
          "miktar": 1,
          "birim": "paket",
          "ad": "vanilin"
        },
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "sert demlenmiş kahve"
        },
        {
          "miktar": 30,
          "birim": "adet",
          "ad": "kedidili bisküvi"
        },
        {
          "miktar": 3,
          "birim": "yemek kaşığı",
          "ad": "kakao"
        }
      ],
      "adimlar": [
        {
          "metin": "Kahveyi demle ve soğumaya bırak.",
          "dakika": 10
        },
        {
          "metin": "Kremayı pudra şekeri ve vanilinle koyulaşana kadar çırp.",
          "dakika": 4
        },
        {
          "metin": "Mascarponeyi ekle, pürüzsüz olunca bırak."
        },
        {
          "metin": "Bisküvileri kahveye bir saniye batırıp çıkar, kabın dibine diz."
        },
        {
          "metin": "Kremanın yarısını yay. Bir kat daha bisküvi ve krema yap."
        },
        {
          "metin": "Buzdolabında en az 4 saat dinlendir. Servis ederken kakao ele."
        }
      ],
      "ipucu": "Süreye dolapta bekleme dahil değil. Kremasında çiğ yumurta yok ama kedidili bisküvide yumurta var."
    },
    {
      "id": "hamburger",
      "ad": "Ev usulü hamburger",
      "mutfak": "dunya",
      "ulke": "ABD",
      "kategori": "Ana yemek",
      "sure": 30,
      "porsiyon": 4,
      "zorluk": "Kolay",
      "vejetaryen": false,
      "renk": "mavi",
      "gorsel": "img/yemekler/hamburger.svg",
      "anahtarMalzemeler": [
        "kiyma",
        "peynir",
        "domates",
        "sogan"
      ],
      "aciklama": "İki elle tutulur, sosu dirseğe akar. Kural bu.",
      "malzemeler": [
        {
          "miktar": 600,
          "birim": "g",
          "ad": "dana kıyma"
        },
        {
          "miktar": 4,
          "birim": "adet",
          "ad": "hamburger ekmeği"
        },
        {
          "miktar": 4,
          "birim": "dilim",
          "ad": "cheddar"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "domates"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "kırmızı soğan"
        },
        {
          "miktar": 4,
          "birim": "yaprak",
          "ad": "marul"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "mayonez"
        },
        {
          "miktar": 1,
          "birim": "yemek kaşığı",
          "ad": "hardal"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 0.5,
          "birim": "çay kaşığı",
          "ad": "karabiber"
        }
      ],
      "adimlar": [
        {
          "metin": "Kıymayı 4 parçaya böl, fazla yoğurmadan ekmekten biraz geniş köfteler yap. Ortasını parmağınla çukurlaştır."
        },
        {
          "metin": "Tavayı iyice kızdır. Köftelere tuz ve karabiber serp, altını kızart.",
          "dakika": 5
        },
        {
          "metin": "Çevir, içinde pembelik kalmayana kadar pişir.",
          "dakika": 5
        },
        {
          "metin": "Peyniri köftelerin üstüne koy, kapağı kapatıp erit.",
          "dakika": 1
        },
        {
          "metin": "Ekmeklerin iç yüzünü tavada kızart.",
          "dakika": 1
        },
        {
          "metin": "Mayonezle hardalı karıştırıp sür. Marul, köfte, domates ve soğanı diz, kapat."
        }
      ],
      "ipucu": "Ortadaki çukur sayesinde köfte pişerken top gibi şişmez."
    },
    {
      "id": "falafel",
      "ad": "Falafel",
      "mutfak": "dunya",
      "ulke": "Lübnan",
      "kategori": "Meze",
      "sure": 45,
      "porsiyon": 4,
      "zorluk": "Orta",
      "vejetaryen": true,
      "renk": "pembe",
      "gorsel": "img/yemekler/falafel.svg",
      "anahtarMalzemeler": [
        "sogan"
      ],
      "aciklama": "Dışı çıtır, içi yemyeşil. Et yok ama kimse fark etmiyor.",
      "malzemeler": [
        {
          "miktar": 1.5,
          "birim": "su bardağı",
          "ad": "kuru nohut"
        },
        {
          "miktar": 1,
          "birim": "adet",
          "ad": "soğan"
        },
        {
          "miktar": 3,
          "birim": "diş",
          "ad": "sarımsak"
        },
        {
          "miktar": 1,
          "birim": "demet",
          "ad": "maydanoz"
        },
        {
          "miktar": 2,
          "birim": "çay kaşığı",
          "ad": "kimyon"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kişniş"
        },
        {
          "miktar": 2,
          "birim": "yemek kaşığı",
          "ad": "un"
        },
        {
          "miktar": 1,
          "birim": "çay kaşığı",
          "ad": "kabartma tozu"
        },
        {
          "miktar": 1.5,
          "birim": "çay kaşığı",
          "ad": "tuz"
        },
        {
          "miktar": 2,
          "birim": "su bardağı",
          "ad": "kızartma yağı"
        }
      ],
      "adimlar": [
        {
          "metin": "Nohutu bir gece bol suda beklet, süz ve kurula. Haşlama."
        },
        {
          "metin": "Nohut, soğan, sarımsak, maydanoz ve baharatı robotta bulgur kıvamına getir."
        },
        {
          "metin": "Un, kabartma tozu ve tuzu ekle. Harcı buzdolabında dinlendir.",
          "dakika": 20
        },
        {
          "metin": "Ceviz büyüklüğünde toplar yap."
        },
        {
          "metin": "Yağı 175 °C'ye ısıt. Topları partiler hâlinde, koyu altın rengi olup içi pişene kadar kızart.",
          "dakika": 5
        },
        {
          "metin": "Kâğıt havluya al, humus ve domatesle servis et."
        }
      ],
      "ipucu": "Süreye bir gecelik ıslatma dahil değil. Konserve nohut fazla sulu olur, toplar yağda dağılır."
    }
  ]
};
