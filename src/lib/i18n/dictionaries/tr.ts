// Dictionnaire TR — généré depuis tr.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const tr: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "Dil",
    yes: "Evet",
    no: "Hayır"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — Ekipler için proje ve görev yönetimi",
        description: "getRIDA, tüm ekibiniz için projeleri, görevleri, tartışmaları ve kararları bir araya getirir. Avrupa'da barındırma, 15 dil, taban fiyat. Ücretsiz başlayın."
      },
      login: {
        title: "Giriş — getRIDA",
        description: "Projelerinizi, görevlerinizi, tartışmalarınızı ve kararlarınızı ekibinizle yönetmek için getRIDA çalışma alanınıza giriş yapın."
      },
      signup: {
        title: "Hesap oluştur — getRIDA",
        description: "getRIDA çalışma alanınızı ücretsiz oluşturun ve ekibinizin projelerini, görevlerini ve kararlarını bir araya getirin. Kredi kartı gerekmez."
      },
      comparatifAsana: {
        title: "getRIDA ve Asana — karşılaştırma",
        description: "getRIDA mı Asana mı? Fiyatı, Avrupa'da barındırmayı, özellikleri ve veri egemenliğini karşılaştırın. Kartsız, ücretsiz deneyin."
      },
      comparatifMonday: {
        title: "getRIDA ve monday.com — karşılaştırma",
        description: "getRIDA mı monday.com mu? Kullanıcı başına fiyatı, Avrupa'da barındırmayı, özellikleri ve egemenliği karşılaştırın. Kartsız, ücretsiz deneyin."
      },
      comparatifTrello: {
        title: "getRIDA ve Trello — karşılaştırma",
        description: "getRIDA mı Trello mu? Fiyatı, Avrupa'da barındırmayı, alt görevleri, görünümleri ve egemenliği karşılaştırın. Kartsız, ücretsiz deneyin."
      },
      comparatifNotion: {
        title: "getRIDA ve Notion — karşılaştırma",
        description: "getRIDA mı Notion mı? Fiyatı, Avrupa'da barındırmayı, kullanıma hazır görev yönetimini ve egemenliği karşılaştırın. Kartsız, ücretsiz deneyin."
      },
      comparatifClickup: {
        title: "getRIDA ve ClickUp — karşılaştırma",
        description: "getRIDA mı ClickUp mı? Fiyatı, Avrupa'da barındırmayı, sadeliği ve veri egemenliğini karşılaştırın. Kartsız, ücretsiz deneyin."
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "getRIDA'yı Asana, monday.com, Trello, Notion ve ClickUp ile karşılaştırın: fiyat, Avrupa'da barındırma, egemenlik ve özellikler. Ücretsiz deneyin."
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "Karşılaştırmalar",
      otherTitle: "Diğer karşılaştırmalar",
      eyebrow: "Karşılaştırma",
      heroTitle: "Proje yönetimi, depolama fiyatına — üstelik Avrupa'da barındırılıyor.",
      ctaTry: "getRIDA'yı ücretsiz deneyin",
      ctaSee: "Karşılaştırmayı gör",
      trust: [
        "Avrupa'da barındırılır",
        "15 dil",
        "Kredi kartı gerekmez",
        "Depolama dahil"
      ],
      tableEyebrow: "Madde madde",
      tableTitle: "getRIDA ve {rival}, ölçüt ölçüt",
      colCriterion: "Ölçüt",
      colAdvantage: "Avantaj",
      advEqual: "Eşit",
      rows: [
        {
          key: "prix",
          label: "Kullanıcı başına fiyat",
          getrida: "Taban fiyat, ilk kullanıcılarınız ücretsiz"
        },
        {
          key: "hebergement",
          label: "Verilerin barındırılması",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "Egemenlik ve dışa aktarma",
          getrida: "Verilerinizin kontrolü sizde, istediğiniz zaman dışa aktarılabilir"
        },
        {
          key: "sousTaches",
          label: "İç içe alt görevler",
          getrida: "Evet, sınırsız iç içe yapı"
        },
        {
          key: "discussions",
          label: "Tartışmalar ve kararlar",
          getrida: "Doğrudan projeye entegre"
        },
        {
          key: "vues",
          label: "Gelişmiş görünümler (zaman çizelgesi, portföyler)",
          getrida: "Liste ve tablo görünümleri"
        },
        {
          key: "automatisations",
          label: "Otomasyonlar ve entegrasyonlar",
          getrida: "Sınırlı ekosistem"
        },
        {
          key: "langues",
          label: "Arayüz dilleri",
          getrida: "15 dil"
        }
      ],
      whyTitle: "Neden {rival} yerine getRIDA’yı tercih etmelisiniz?",

      pickGetridaTitle: "getRIDA'yı seçin",
      pickIf: "şu durumda…",
      pickGetrida: [
        "İlk kullanıcılardan itibaren yüksek bedel ödemeden temel özellikleri istiyorsanız.",
        "Avrupa'da barındırma ve veri egemenliği sizin için önemliyse.",
        "Görevleri, tartışmaları ve kararları bir araya getiren basit bir araç tercih ediyorsanız.",
        "Ekibiniz birden fazla dilde çalışıyorsa (FR, EN, ES, DE, IT)."
      ],
      faqEyebrow: "Sıkça sorulan sorular",
      faqTitle: "Araç değiştirmeden önce",
      finalTitle: "getRIDA'yı birkaç dakikada deneyin",
      finalSub: "Başlamak ücretsiz, kredi kartı gerekmez. Verileriniz Avrupa'da, ekibiniz kendi dilinde.",
      finalCtaCreate: "Çalışma alanımı oluştur",
      finalCtaDiscover: "getRIDA'yı keşfet"
    },
    overview: {
      heroTitle: "getRIDA ve büyük proje yönetimi araçları",
      heroSub: "getRIDA'yı Asana, monday.com, Trello, Notion ve ClickUp ile önemli ölçütlerde karşılaştırın: fiyat, Avrupa'da barındırma, egemenlik, özellikler ve diller.",
      intro: "getRIDA'yı piyasadaki başlıca araçların karşısında konumlandıran tek bir tablo. Açık sözlüyüz: bir rakibin daha iyi olduğu yerde bunu belirtiyoruz. Bir uygulamanın ayrıntıları için her sütun kendi sayfasına yönlendirir.",
      tableTitle: "getRIDA ve başlıca araçlar",
      advLegend: "Kehribar rozet: bu ölçütte rakip öndedir.",
      selector: {
        label: "getRIDA'yı şununla karşılaştır",
        slot2: "2. araç",
        slot3: "3. araç"
      },
      winBadge: "Avantaj",
      winLegend: "Yeşil: bu ölçütte en iyi konumdaki araç.",
      footnote: "Karşılaştırma bilgilendirme amaçlıdır; olgular ve fiyatlar 24 Kas 2026 tarihinde her yazılım sağlayıcısının resmî kaynaklarından alınmıştır ve değişebilir (promosyonlar, bölgeye göre para birimi). Anılan her ürün, ilgili şirketin ticari markasıdır."
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "Asana sağlam bir referanstır. Ancak ekibiniz yüksek bedel ödemeden temel özellikleri, verilerinizin Avrupa'da olmasını ve 15 dilli bir arayüzü istiyorsa, getRIDA tam size göre.",
        intro: "getRIDA ve Asana aynı amaca hizmet eder: bir ekibin projelerini, görevlerini ve yazışmalarını bir araya getirmek. Asana büyük kuruluşlara ve gelişmiş iş akışlarına yöneliktir; getRIDA ise basit, egemen ve kontrol edilebilir fiyatlı bir araç isteyen ekiplere yöneliktir. İşte her birinin öne çıktığı yerler, dürüstçe.",
        cells: {
          prix: "2 kullanıcıya kadar ücretsiz; sonrasında Starter 10,99 $ ve Advanced 24,99 $, kullanıcı/ay (yıllık)",
          hebergement: "Varsayılan olarak ABD; AB veri yerleşimi (Frankfurt) Enterprise+ için isteğe bağlı",
          souverainete: "Dışa aktarma mümkün, veriler varsayılan olarak AB dışında",
          sousTaches: "Evet",
          discussions: "Görevlerde yorumlar",
          vues: "Zaman çizelgesi, Gantt, portföyler, takvim",
          automatisations: "Gelişmiş kurallar ve geniş entegrasyon kataloğu",
          langues: "13 dil"
        },
        adv: {
          prix: "g",
          hebergement: "g",
          souverainete: "g",
          sousTaches: "g",
          discussions: "g",
          vues: "r",
          automatisations: "r",
          langues: "g"
        },
        h1: "getRIDA, Asana’nın Avrupa’da barındırılan alternatifi",

        why: "Asana, büyük kuruluşlar ve gelişmiş iş akışları için tasarlanmıştır. Ekibiniz esas olarak görevleri, tartışmaları ve kararları yüksek bir bedel ödemeden bir araya getirmek istiyorsa getRIDA doğrudan işe koyulur: ilk kullanıcılarınız ücretsiz, ardından taban fiyat, sınırsız iç içe alt görevler ve Avrupa’da barındırılan verileriniz. Asana’nın pek çok ekibin hiç kullanmadığı özellikler için ücret aldığı yerde siz sadelik ve veri egemenliği kazanırsınız.",

        pickRivalTitle: "Asana'yı seçin",
        pickRival: [
          "Karmaşık iş akışlarına sahip büyük bir kuruluşsanız.",
          "Zaman çizelgelerine, portföylere ve gelişmiş iş yükü görünümlerine ihtiyacınız varsa.",
          "Gelişmiş otomasyonlar süreçlerinizin merkezindeyse.",
          "Geniş bir üçüncü taraf entegrasyon ekosistemine bağımlıysanız."
        ],
        faq: [
          {
            q: "Projelerimi Asana'dan taşıyabilir miyim?",
            a: "Evet. Projelerinizi yeniden oluşturur ve görevlerinizi içe aktarırsınız, ardından ekibinizi davet edersiniz. Verileriniz kilitlenme olmadan istediğiniz zaman dışa aktarılabilir."
          },
          {
            q: "getRIDA gerçekten daha ucuz mu?",
            a: "getRIDA, kullanıcı başına sabit bir fiyat uygular ve ilk kullanıcılarınız ücretsizdir. Küçük bir ekip için fatura, ücretli bir Asana planından belirgin şekilde daha düşüktür."
          },
          {
            q: "Asana'dan ayrılırken neyi kaybederiz?",
            a: "En gelişmiş görünümleri, bazı otomasyonları ve geniş entegrasyon kataloğunu. Bu özellikler sizin için vazgeçilmezse Asana iyi bir seçim olmaya devam eder — bunu söylemeyi tercih ederiz."
          }
        ],
        footnote: "Karşılaştırma bilgilendirme amaçlıdır; Asana fiyatları USD cinsinden, yıllık faturalandırma (kaynak: asana.com). Asana, ilgili şirketin ticari markasıdır."
      },
      monday: {
        name: "monday.com",
        heroSub: "monday.com güçlü ve çok görsel bir platformdur. Ancak kullanıcı başına yüksek bedel ödemeden temel özellikleri, verilerinizin Avrupa'da olmasını ve öngörülebilir bir fatura arıyorsanız, getRIDA doğrudan konuya girer.",
        intro: "monday.com, pazar yeri aracılığıyla sonsuza dek özelleştirilebilen çok yönlü bir 'Work OS'tur. getRIDA ise tersini seçer: karmaşık bir yapı kurmadan ilerlemek isteyen ekipler için basit, egemen ve taban fiyatlı bir araç. İşte karşılaştırma, lafı dolandırmadan.",
        cells: {
          prix: "2 kullanıcıya kadar ücretsiz; sonrasında (Work Management planı) Basic 9 €, Standard 12 € ve Pro 19 €, kullanıcı/ay (yıllık, 3 kullanıcıdan itibaren)",
          hebergement: "Varsayılan olarak ABD; AB veri bölgesi (Frankfurt) mevcut",
          souverainete: "Dışa aktarma mümkün; kesin AB veri yerleşimi AB'de barındırılan Enterprise ile sınırlı (Standard/Pro: veriler AB dışında olabilir)",
          sousTaches: "Evet, 4 alt öğe düzeyine kadar",
          discussions: "Öğe başına güncelleme akışı ve yorumlar",
          vues: "Kanban ve tablo; zaman çizelgesi/Gantt ve takvim Standard'dan itibaren",
          automatisations: "Otomasyonlar ve entegrasyonlar işlem/ay olarak ölçülür; 850+ uygulama",
          langues: "15 dil"
        },
        adv: {
          prix: "g",
          hebergement: "g",
          souverainete: "g",
          sousTaches: "g",
          discussions: "g",
          vues: "r",
          automatisations: "r",
          langues: "eq"
        },
        h1: "getRIDA, monday.com’un maliyeti kontrol altında tutan alternatifi",

        why: "monday.com özelleştirmesiyle cezbeder, ancak koltuk başına ücretlendirir (en az üç) ve fatura hızla kabarır. getRIDA ilk kullanıcılarınızı ücretsiz sunar, ardından taban fiyat uygular ve görevleri, tartışmaları ve kararları baştan bir araya getirir; karmaşık bir yapı kurmanıza gerek kalmadan. Verileriniz Avrupa’da kalır ve istediğiniz an dışa aktarılabilir; monday.com’un katı AB veri ikameti ise plana bağlıdır.",

        pickRivalTitle: "monday.com'u seçin",
        pickRival: [
          "Çok görsel ve yüksek düzeyde özelleştirilebilir bir platform istiyorsanız.",
          "Birden fazla işlevi (proje, CRM, pazarlama) tek yerde yönetiyorsanız.",
          "Zaman çizelgeleri, panolar ve gelişmiş iş yükü görünümleri sizin için kilit önemdeyse.",
          "Geniş bir uygulama ve entegrasyon pazar yerine güveniyorsanız."
        ],
        faq: [
          {
            q: "monday.com daha kapsamlı değil mi?",
            a: "Evet, işlevsel kapsam ve özelleştirme açısından. getRIDA ise tersini üstlenir: temel işi çok iyi yapmak, yapılandırma ve kullanıcı başına artan maliyet olmadan."
          },
          {
            q: "getRIDA ile daha az mı öderim?",
            a: "Büyük olasılıkla. monday.com en az 3 kullanıcı ile kullanıcı başına faturalandırır; getRIDA ilk kullanıcılarınızı ücretsiz sunar ve taban fiyat uygular."
          },
          {
            q: "Peki ya verilerim?",
            a: "getRIDA ile varsayılan olarak Avrupa'dadır ve istediğiniz zaman dışa aktarılabilir. monday.com'da AB bölgesi var ancak tam veri yerleşimi plana bağlıdır."
          }
        ],
        footnote: "Karşılaştırma bilgilendirme amaçlıdır; monday.com fiyatları 24 Kas 2026 tarihinde alınmıştır, yıllık faturalandırma, bölgeye göre gösterim (kaynak: monday.com). monday.com, ilgili şirketin ticari markasıdır."
      },
      trello: {
        name: "Trello",
        heroSub: "Trello, kanban basitliğiyle öne çıkar. Ancak alt görevler, yapılandırılmış tartışmalar ve Avrupa'da barındırılan veriler istediğiniz anda getRIDA, fiyat ölçeğinizi değiştirmeden devreye girer.",
        intro: "Trello (Atlassian grubu) en bilinen kanban aracıdır: kartlar, listeler ve hepsi bu — gücü de bu. getRIDA ise bir adım fazlasına (alt görevler, kararlar, egemenlik) ihtiyaç duyan ama karmaşık bir pakete geçmek istemeyen ekipleri hedefler. İşte her birinin öne çıktığı yerler.",
        cells: {
          prix: "10 panoya/10 iş birlikçiye kadar ücretsiz; sonrasında Standard 5 $, Premium 10 $ ve Enterprise 17,50 $, kullanıcı/ay (yıllık)",
          hebergement: "ABD; AB veri yerleşimi seçeneği yok",
          souverainete: "Dışa aktarma mümkün; veriler ABD'de barındırılır",
          sousTaches: "Düz kontrol listeleri, yerleşik iç içe alt görev yok",
          discussions: "Kartlarda yorumlar",
          vues: "Herkes için Kanban; takvim, zaman çizelgesi ve tablo Premium'dan itibaren",
          automatisations: "Butler otomasyonu dahil; 200+ Power-Up ve entegrasyon",
          langues: "21 dil"
        },
        adv: {
          prix: "g",
          hebergement: "g",
          souverainete: "g",
          sousTaches: "g",
          discussions: "g",
          vues: "r",
          automatisations: "r",
          langues: "eq"
        },
        h1: "getRIDA, alt görevler ve veri egemenliği sunan Trello alternatifi",

        why: "Trello minimal bir kanban için mükemmeldir, ancak iç içe alt görevlere, yapılandırılmış tartışmalara veya Avrupa’daki verilere ihtiyaç duyduğunuzda sınırlarını gösterir. getRIDA en az onun kadar kolay kullanılır; üstelik sınırsız iç içe alt görevler, projede toplanan kararlar ve varsayılan olarak Avrupa barındırması sunar; hem de fiyat kademesini yükseltmeden.",

        pickRivalTitle: "Trello'yu seçin",
        pickRival: [
          "İhtiyacınız tamamen basit bir kanban panosuna sığıyorsa.",
          "Öğrenme eğrisi olmadan birkaç dakikada başlamak istiyorsanız.",
          "Zaten Atlassian ekosistemini (Jira, Confluence) kullanıyorsanız.",
          "Trello pazar yerindeki çok sayıda Power-Up'a önem veriyorsanız."
        ],
        faq: [
          {
            q: "Trello daha basit değil mi?",
            a: "Salt kanban için evet. getRIDA basit kalır ama Trello'da çabuk eksik hissedileni ekler: iç içe alt görevler, projede bir araya gelen tartışmalar ve kararlar."
          },
          {
            q: "Verilerim Avrupa'da olacak mı?",
            a: "getRIDA ile evet, varsayılan olarak. Trello verileri ABD'de barındırır ve AB veri yerleşimi sunmaz."
          },
          {
            q: "Gelişmiş görünümlerimi geri alabilir miyim?",
            a: "Trello'nun takvim, zaman çizelgesi ve tablo görünümleri ücretlidir (Premium). getRIDA liste ve tablo görünümleri sunar; en gelişmişleri Trello'da kalır."
          }
        ],
        footnote: "Karşılaştırma bilgilendirme amaçlıdır; Trello fiyatları 24 Kas 2026 tarihinde alınmıştır, yıllık faturalandırma, USD cinsinden, bölgeye göre gösterim (kaynak: trello.com / atlassian.com). Trello, ilgili şirketin ticari markasıdır."
      },
      notion: {
        name: "Notion",
        heroSub: "Notion, ender rastlanan bir esnekliğe sahip bir çalışma alanıdır. Ancak proje yönetimi için her şeyi sıfırdan kurmanız gerekir. getRIDA ise açılır açılmaz işe yarar; verileriniz Avrupa'da ve arayüz 15 dilde.",
        intro: "Notion, dokümantasyon ve özel veritabanları için parlar. Karşılığı: proje yönetimi orada derme çatma kurulur (alt görevleri, görünümleri ve takibi kendiniz oluşturmanız gerekir). getRIDA ise görevler ve ekipler için kullanıma hazırdır. İşte dürüst karşılaştırma.",
        cells: {
          prix: "Ücretsiz (sınırsız üye); sonrasında Plus 9,50 € ve Business 19,50 €, üye/ay",
          hebergement: "Varsayılan olarak ABD; AB veri yerleşimi (Frankfurt) Enterprise ile sınırlı",
          souverainete: "Dışa aktarma mümkün; AB veri yerleşimi yalnızca Enterprise'ta",
          sousTaches: "Yapılandırılacak bir veritabanı üzerinden (alt öğeler)",
          discussions: "Sayfalarda yorumlar",
          vues: "Tablo, liste, kanban, takvim, galeri, zaman çizelgesi",
          automatisations: "Düğmeler (tüm planlar), temel otomasyonlar (ücretli), herkese açık API",
          langues: "22 dil"
        },
        adv: {
          prix: "g",
          hebergement: "g",
          souverainete: "g",
          sousTaches: "g",
          discussions: "g",
          vues: "r",
          automatisations: "r",
          langues: "eq"
        },
        h1: "getRIDA, proje yönetimine hazır Notion alternatifi",

        why: "Notion olağanüstü bir çalışma alanıdır, ancak proje yönetimini orada elle kurmanız gerekir. getRIDA işi kutudan çıkar çıkmaz yapar: iç içe alt görevler, ekip takibi ve kullanıma hazır görünümler, veritabanı kurmanıza gerek kalmadan. Üstelik verileriniz varsayılan olarak Avrupa’dadır; Notion ise AB veri ikametini Enterprise planına saklar.",

        pickRivalTitle: "Notion'ı seçin",
        pickRival: [
          "Belge alanı ve özel veritabanları istiyorsanız.",
          "Her şeyi kendiniz şekillendirmeyi, boş sayfa dahil, seviyorsanız.",
          "Ekip wiki'si görev takibi kadar önemliyse.",
          "Görünümlerinizi ve proje takibinizi yapılandırmayı kabul ediyorsanız."
        ],
        faq: [
          {
            q: "Notion zaten bunların hepsini yapmıyor mu?",
            a: "Kendiniz kurarsanız, evet. getRIDA, veritabanı ve ilişki kurmadan kullanıma hazır görev yönetimi sunar."
          },
          {
            q: "Notion'ın ücretsiz planı cömert, değil mi?",
            a: "Evet, sınırsız üyeyle. Ancak gerçek bir ekip takibi için otomasyonlar ve AB veri yerleşimi hızla ücretli veya Enterprise planlara geçmeyi gerektirir."
          },
          {
            q: "Verilerim Avrupa'da mı?",
            a: "getRIDA ile varsayılan olarak. Notion'da AB veri yerleşimi (Frankfurt) Enterprise planına özeldir."
          }
        ],
        footnote: "Karşılaştırma bilgilendirme amaçlıdır; Notion fiyatları 24 Kas 2026 tarihinde alınmıştır, euro cinsinden gösterim (kaynak: notion.com). Notion, ilgili şirketin ticari markasıdır."
      },
      clickup: {
        name: "ClickUp",
        heroSub: "ClickUp özellikleri üst üste yığar. getRIDA ise tersine bahse girer: temel özellikler hemen, öğrenme eğrisi olmadan, verileriniz Avrupa'da ve taban fiyatla.",
        intro: "ClickUp çok kapsamlı bir hepsi bir arada araçtır (görevler, dokümanlar, beyaz tahtalar, hedefler, sohbet). Bu zenginliğin bir bedeli var: öğrenmesi çoğu zaman zor bulunur. getRIDA, egemen sadeliği hedefler. İşte her birinin öne çıktığı yerler.",
        cells: {
          prix: "Ücretsiz (sınırsız üye); sonrasında Core 12 $, Business 25 $ ve Max 120 $, kullanıcı/ay (yıllık, USD), ayrıca teklif üzerine Enterprise",
          hebergement: "AWS üzerinde barındırılır; AB veri yerleşimi (İrlanda) ek ücret olmadan yalnızca Enterprise ile sınırlı",
          souverainete: "Dışa aktarma mümkün; AB veri yerleşimi yalnızca Enterprise'ta",
          sousTaches: "Evet, 7 düzeye kadar",
          discussions: "Yorumlar ve yerleşik sohbet",
          vues: "Çok sayıda: liste, tablo, takvim, Gantt, iş yükü…",
          automatisations: "Yerleşik otomasyonlar; 1000+ entegrasyon",
          langues: "6 dil (FR, EN, ES, DE, IT dahil)"
        },
        adv: {
          prix: "g",
          hebergement: "g",
          souverainete: "g",
          sousTaches: "g",
          discussions: "eq",
          vues: "r",
          automatisations: "r",
          langues: "g"
        },
        h1: "getRIDA, karmaşıklık olmadan ClickUp alternatifi",

        why: "ClickUp özellikleri üst üste yığar, ama bunun bedeli çoğu kişinin dik bulduğu bir öğrenme eğrisidir. getRIDA tam tersini seçer: temel işlevler anında kullanılır, sınırsız iç içe alt görevler, 15 dilde bir arayüz ve ilk günden itibaren Avrupa’daki verileriniz; kademeler ve karmaşıklık yığmadan.",

        pickRivalTitle: "ClickUp'ı seçin",
        pickRival: [
          "En fazla senaryoyu kapsayan hepsi bir arada bir araç istiyorsanız.",
          "Çok gelişmiş görünümler (Gantt, iş yükü) vazgeçilmezse.",
          "Zenginlik karşılığında daha uzun bir öğrenme sürecini kabul ediyorsanız.",
          "Dokümanlar, beyaz tahtalar ve hedefler aynı araçta olsun istiyorsanız."
        ],
        faq: [
          {
            q: "ClickUp daha fazla işlev sunmuyor mu?",
            a: "Evet, belirgin şekilde. getRIDA daha azını yapmayı üstlenir, ama karmaşıklık olmadan: ekipleriniz hemen çalışmaya başlar."
          },
          {
            q: "getRIDA ile daha ucuz mu?",
            a: "Küçük bir ekip için evet: ilk kullanıcılarınız ücretsizdir ve fiyat, özellik kademeleri üst üste binmeden taban düzeyde kalır."
          },
          {
            q: "Verilerim nerede barındırılıyor?",
            a: "getRIDA ile varsayılan olarak Avrupa'da. ClickUp'ta AB veri yerleşimi (İrlanda) Enterprise planına özeldir."
          }
        ],
        footnote: "Karşılaştırma bilgilendirme amaçlıdır; ClickUp fiyatları 24 Kas 2026 tarihinde alınmıştır, yıllık faturalandırma, promosyonlara tabi olabilir (kaynak: clickup.com). ClickUp, ilgili şirketin ticari markasıdır."
      }
    }
  },
  update: {
    available: "Yeni bir sürüm mevcut.",
    reload: "Yenile",
    later: "Daha sonra"
  },
  auth: {
    loginSubtitle: "Giriş yapın",
    signupSubtitle: "Hesabınızı oluşturun",
    firstName: "Ad",
    lastName: "Soyad",
    optional: "(isteğe bağlı)",
    email: "Email",
    password: "Parola",
    passwordHint: "En az 8 karakter.",
    signIn: "Giriş yap",
    createAccount: "Hesabımı oluştur",
    noAccount: "Henüz hesabınız yok mu?",
    signUp: "Kaydol",
    haveAccount: "Zaten hesabınız var mı?",
    forgotPassword: "Parolanızı mı unuttunuz?",
    backHome: "Ana sayfa"
  },
  nav: {
    home: "Ana sayfa",
    tasks: "Görevler",
    discussions: "Discussions",
    events: "Etkinlikler",
    ideas: "Fikirler",
    superadmin: "Platform yönetimi",
    logout: "Çıkış yap",
    myApps: "getRIDA uygulamalarım",
    spaces: "Çalışma alanları",
    newWorkspace: "Yeni çalışma alanı",
    noProject: "Proje yok"
  },
  pageTitles: {
    login: "Giriş",
    signup: "Kayıt",
    forgotPassword: "Parolamı unuttum",
    resetPassword: "Parola sıfırlama",
    confirmEmail: "E-posta değişikliği",
    invitation: "Invitation",
    profile: "Profilim",
    tasks: "Görevlerim",
    discussions: "Discussions",
    events: "Etkinlikler",
    ideas: "Fikirler",
    newIdea: "Yeni fikir",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "Projeler",
    members: "Üyeler",
    followed: "Takip ettiğim görevler",
    events: "Etkinlikler",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "Alt görevler",
    conversation: "Conversation",
    decisions: "Kararlar",
    documents: "Documents",
    subscribers: "Aboneler",
    activity: "Aktivite"
  },
  task: {
    title: "Başlık",
    titlePlaceholder: "Örn. Ana sayfayı yazmak",
    description: "Description",
    optional: "(isteğe bağlı)",
    assignee: "Atanan kişi",
    nobody: "Kimse",
    priority: "Öncelik",
    priorityLow: "Düşük",
    priorityMedium: "Orta",
    priorityHigh: "Yüksek",
    status: "Durum",
    dueDate: "Son tarih",
    cancel: "İptal",
    newProject: "Yeni proje",
    newSubtask: "Yeni alt görev",
    createProject: "Projeyi oluştur",
    createSubtask: "Alt görevi oluştur",
    access: "Proje erişimi",
    accessRestricted: "Kısıtlı",
    accessRestrictedDesc: "oluşturan kişi, yöneticiler ve aşağıda seçilen üyeler.",
    accessWorkspace: "Tüm çalışma alanı",
    accessWorkspaceDesc: "çalışma alanının tüm üyeleri.",
    allowedMembers: "Yetkili üyeler (kısıtlıysa):",
    projectsList: "Bu çalışma alanıyla ilişkili projelerin listesi.",
    noProjects: "Proje yok. Başlamak için bir tane oluşturun.",
    subscribe: "Abone ol",
    subscribed: "Abone",
    edit: "Düzenle",
    projectMembers: "Proje üyeleri",
    attachToProject: "Bir projenin altına taşı…",
    unassigned: "Atanmamış",
    noDescription: "Açıklama yok.",
    prefixProject: "Proje",
    prefixTask: "Görev",
    viewBoard: "Kanban",
    viewList: "Liste",
    viewTree: "Ağaç yapısı",
    viewStructure: "Structure",
    viewLabel: "Görünüm",
    structureDepthLabel: "Gösterilen düzeyler",
    goUp: "Yukarı çık",
    treeTaskCol: "Görev",
    treeOpenSubtasks: "Tamamlanmamış alt görevler",
    treeOpenSubSubtasks: "Tamamlanmamış alt-alt görevler",
    noTasks: "Görev yok",
    dropHere: "Bir görevi buraya bırakın",
    subtaskWord: "alt görev",
    subtasksWord: "alt görev",
    dragToReorder: "Yeniden sıralamak için sürükleyin",
    showMore: "Daha fazla göster",
    showLess: "Daha az göster",
    attachments: "Ekler",
    addSubtask: "Alt görev ekle",
    save: "Kaydet",
    deleteHint: "Bu görevi kalıcı olarak sil.",
    subscribeTitle: "Abone ol",
    unsubscribeTitle: "Abonelikten çık",
    noTasksInProject: "Bu projede görev yok. İlkini oluşturun.",
    noSubtasks: "Alt görev yok.",
    chatEmpty: "Mesaj yok. Sohbeti başlatın.",
    deleteTaskTitle: "Görevi sil",
    confirmDelete: "Silinsin mi?",
    delete: "Sil"
  },
  status: {
    TODO: "Yapılacak",
    IN_PROGRESS: "Devam ediyor",
    DONE: "Tamamlandı"
  },
  priority: {
    LOW: "Düşük",
    MEDIUM: "Orta",
    HIGH: "Yüksek"
  },
  export: {
    button: "Dışa aktar",
    colName: "Ad",
    colLevel: "Düzey",
    colPriority: "Importance",
    colDueDate: "Bitiş tarihi",
    colAssignee: "Sorumlu",
    colStatus: "Durum"
  },
  search: {
    open: "Ara",
    close: "Aramayı kapat",
    placeholder: "Anahtar sözcükle ara…",
    scope: "{task} ve alt düzeylerinde arama",
    scopeWorkspace: "{name} çalışma alanında ve tüm içeriğinde arama",
    history: "Son aramalar",
    historyEmpty: "Son arama yok",
    results: "{n} sonuç",
    noResults: "Sonuç yok",
    loading: "Aranıyor…",
    typeSubtask: "Alt görev",
    typeComment: "Discussion",
    typeDecision: "Karar",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "Merhaba",
    overview: "İşte çalışmanıza genel bir bakış.",
    myTasks: "Yapılacak görevlerim",
    noMyTasks: "Şu anda size atanmış görev yok.",
    showProjects: "Projelerimi göster",
    myWorkspaces: "Çalışma alanlarım",
    newWorkspace: "Yeni çalışma alanı",
    noWorkspaces: "Etkin çalışma alanı yok. Başlamak için bir tane oluşturun.",
    archivedWorkspaces: "Arşivlenmiş çalışma alanları",
    archivedOn: "Arşivlenme tarihi",
    unarchive: "Arşivden çıkar",
    delete: "Sil",
    projectWord: "proje",
    projectsWord: "proje",
    memberWord: "üye",
    membersWord: "üye",
    welcomeTitle: "getRIDA'ya hoş geldiniz 🎉",
    welcomeDesc: "Başlamak için ilk çalışma alanınızı oluşturun. Önce bir plan seçecek, ardından projeler, görevler ve ekip arkadaşları ekleyebileceksiniz.",
    createFirst: "Çalışma alanımı oluştur"
  },
  profile: {
    back: "Ana sayfa",
    title: "Profilim",
    photo: "Photo",
    identity: "Kimlik",
    tabLogin: "Giriş",
    language: "Dil",
    email: "E-posta adresi",
    password: "Parola",
    savedProfile: "Profil güncellendi.",
    passwordChanged: "Parola değiştirildi.",
    emailSent: "Yeni adrese bir onay e-postası gönderildi. Doğrulamak için aldığınız bağlantıya tıklayın.",
    emailChanged: "E-posta adresiniz başarıyla değiştirildi.",
    notifications: "Notifications",
    notifSaved: "Bildirim tercihleri kaydedildi.",
    photoChoose: "Fotoğraf seç",
    photoChange: "Fotoğrafı değiştir",
    photoHint: "JPEG, PNG veya WebP. En fazla 2 MB.",
    photoSave: "Kaydet",
    photoSaving: "Kaydediliyor…",
    photoRemove: "Sil",
    photoAlt: "Fotoğraf önizlemesi"
  },
  members: {
    list: "Bu çalışma alanıyla ilişkili üyelerin listesi.",
    listAdminNote: "Üye eklemeyi yalnızca çalışma alanı yöneticileri yapabilir",
    seatUsage: "{used} / {max} ayrılmış koltuk",
    perMemberCost: "Her etkin üye: {price} / ay",
    billedUserMonthWarning: "İlk {free} kullanıcı ücretsizdir. Bunun ötesinde, eklenen her üye tam fiyatla faturalandırılan bir kullanıcı-ay sayılır; kısa süre etkin olsa ve hemen ardından devre dışı bırakılsa bile.",
    invite: "Üye davet et",
    you: "(siz)",
    deactivated: "devre dışı",
    creator: "(oluşturan)",
    modify: "Düzenle",
    doneEditing: "Bitir",
    back: "Geri",
    roleUser: "Kullanıcı",
    roleAdmin: "Yönetici",
    pendingInvitations: "Bekleyen davetler",
    expired: "Süresi doldu",
    pendingExpires: "Beklemede · son geçerlilik:",
    cancel: "İptal",
    resend: "Yeniden gönder",
    invitationSent: "Bir davet e-postası gönderildi:",
    memberAdded: "Üye doğrudan çalışma alanına eklendi:",
    emailLabel: "Kişinin e-postası",
    emailPlaceholder: "kisi@ornek.com",
    emailHint: "Zaten bir hesabı varsa hemen eklenir. Aksi halde hesabını oluşturması için davet eden bir e-posta alır.",
    roleLabel: "Rol",
    roleHint: "Bir yönetici üyeleri davet edebilir, devre dışı bırakabilir ve rollerini yönetebilir.",
    sendInvitation: "Daveti gönder",
    reactivate: "Yeniden etkinleştir",
    deactivate: "Devre dışı bırak"
  },
  workspace: {
    prefix: "Çalışma alanı:",
    archive: "Arşivle",
    administration: "Administration",
    administrationDesc: "Bu çalışma alanını yönetin.",
    adminEnoughAdmins: "Bu çalışma alanında birden fazla yönetici bulundurmayı düşünün: böylece biri ulaşılamaz olsa bile yönetilebilir kalır.",
    tabPlan: "Plan",
    tabAccess: "Erişim",
    tabIdentity: "Kimlik",
    tabUsage: "Kullanım",
    tabBilling: "Faturalandırma",
    tabGuide: "Kullanım kılavuzu",
    adminMode: "Yönetim modu",
    exitAdmin: "Yönetim modundan çık",
    exit: "Çık",
    archiveSectionTitle: "Arşivleme",
    archiveSectionDesc: "Arşivleme, çalışma alanını verilerini silmeden gizler. Arşivlendikten sonra geri yüklenebilir veya kalıcı olarak silinebilir.",
    archivedBanner: "Bu çalışma alanı arşivlendi — etkin listenizden gizlendi.",
    archiveWarning: "Arşivlenen çalışma alanları bir ay sonra silinecektir.",
    archiveConfirmQuestion: "Bu çalışma alanının arşivlenmesi onaylansın mı?",
    archiveConfirm: "Evet, arşivle",
    archiveCancel: "İptal",
    archivedConfirmation: "Bu çalışma alanı arşivlendi; ana sayfada bulup yeniden etkinleştirebilirsiniz.",
    unarchive: "Arşivden çıkar",
    deletePermanently: "Kalıcı olarak sil",
    followedDesc: "Bu çalışma alanında abone olduğunuz görevler (👁).",
    followedEmpty: "Bu çalışma alanında hiçbir görevi takip etmiyorsunuz.",
    eventsDesc: "Bu çalışma alanında abone olduğunuz görevlerde yakın zamanda yapılan değişiklikler, en yeniden en eskiye.",
    eventsEmpty: "Bu çalışma alanında etkinlik yok.",
    discussionsDesc: "Bu çalışma alanında, abone olduğunuz sırada mesaj alınan görev tartışmaları.",
    discussionsEmpty: "Bu çalışma alanında tartışma yok.",
    notFollowing: "(artık takip edilmiyor)",
    rename: "Çalışma alanını yeniden adlandır",
    renameSave: "Onayla",
    renameCancel: "İptal",
    renameEmpty: "Bir ad girin."
  },
  identity: {
    desc: "Bu çalışma alanına bağlı şirketin bilgileri.",
    legalName: "Ticari unvan",
    siret: "SIRET",
    vatNumber: "AB KDV numarası",
    addressLine1: "Adres",
    postalCode: "Posta kodu",
    city: "Şehir",
    country: "Ülke",
    contactEmail: "İletişim e-postası",
    phone: "Telefon",
    optional: "(isteğe bağlı)",
    save: "Kaydet",
    saved: "Bilgiler kaydedildi."
  },
  usage: {
    desc: "Bu çalışma alanının kullanımı, planının sınırlarıyla karşılaştırılmıştır.",
    plan: "Plan",
    changePlan: "Aboneliği değiştir",
    applyChange: "Değişikliği onayla",
    cancel: "İptal",
    maxSeatsLive: "İzin verilen en fazla koltuk: {seats}",
    currentMembersLive: "Etkin üyeler: {n}",
    capRequired: "Bu ücretli plan için bir bütçe üst sınırı belirtin.",
    seatsOverWarning: "Şu anda etkin {m} üyenizle, seçilen plan için en düşük üst sınırınız {min} olmalıdır. Lütfen üst sınırı artırın, planı düşürün veya etkin kullanıcıları kaldırın.",
    seatsOverWarningFree: "FREE planı {seats} kullanıcıyla sınırlıdır, ancak {m} etkin üyeniz var. Ücretli bir plana geçin veya etkin kullanıcıları kaldırın.",
    seatsOk: "Geçerli ayarlar — {m} etkin üye için {seats} koltuk izinli.",
    planErrorCapUnset: "{plan} planına geçmek için önce aşağıda {n} üyenizi karşılayan bir bütçe üst sınırı belirleyin.",
    planErrorSeatLimit: "{n} üyeniz, {plan} planındaki mevcut üst sınırı aşacaktır. Aşağıdaki üst sınırı artırın (veya üye sayısını azaltın).",
    planRecapDesc: "Mevcut planınız ve kapsamı.",
    capChosen: "Şu üst sınırı seçtiniz: ayda {cap}.",
    capChosenEditPrefix: "Şu üst sınırı seçtiniz:",
    capChosenEditSuffix: "€ / ay",
    capMonthlyLabel: "Aylık ödeme üst sınırı",
    perMonth: "aylık",
    usersMax: "En fazla {n} kullanıcı",
    usersMaxUnlimited: "Sınırsız kullanıcı",
    includes: "Bu plana dahil olanlar",
    members: "Üyeler",
    projects: "Projeler",
    storage: "Depolama",
    perUser: "kullanıcı başına",
    pendingInvites: "Bekleyen davetler",
    unlimited: "sınırsız",
    nearLimit: "Planınızın şu sınırlarına yaklaşıyorsunuz: {items}. Aboneliğinizi yükseltmeyi düşünün.",
    pendingPlanNotice: "{plan} planına geçiş kaydedildi: bir sonraki gece işleminde uygulanacak.",
    activatePlan: "Planı etkinleştir",
    activateImmediateNote: "Plan, üst sınır belirlenip kart kaydedilir kaydedilmez hemen yürürlüğe girer.",
    planErrorNoCard: "{plan} planını etkinleştirmek için önce aşağıya bir ödeme kartı kaydedin."
  },
  billingInfo: {
    title: "Faturalandırma nasıl işler",
    intro: "Çalışma alanınız kullanıma göre faturalandırılır: yalnızca onu kullanan kişiler için ödersiniz ve tutar üzerindeki kontrol sizdedir.",
    budgetTitle: "Bütçe üst sınırınızı siz belirlersiniz",
    budgetBody: "Ücretli bir planda koltuk sınırı uygulanmaz. Sürprizlerden kaçınmak için aylık en yüksek tutarı kendiniz belirlersiniz: bu, faturalandırılan azami koltuk sayısına dönüşür. Bu üst sınır belirlenmediği sürece yeni üye eklenemez. İstediğiniz zaman artırabilir veya azaltabilirsiniz.",
    points: [
      {
        title: "Ayda tek fatura",
        body: "Ay boyunca tüketiminiz toplanır ve tek bir fatura sonradan kapatır. Üye eklediğiniz anda hiçbir şey tahsil edilmez."
      },
      {
        title: "Birim: kullanıcı-ay",
        body: "Ay içinde bir an bile olsa koltuk sahibi olan herkes tam fiyatla bir birim sayılır (orantılama yok). Birden çok kez eklenip çıkarılsa bile aynı kullanıcı yalnızca bir kez sayılır."
      },
      {
        title: "İlk 5 kullanıcı ücretsizdir",
        body: "Tüm planlarda 5 kullanıcılık bir muafiyet uygulanır: yalnızca beşinci kullanıcıdan sonrasını ödersiniz. 5 kişi veya daha az bir ekip hiçbir şey ödemez."
      },
      {
        title: "Fiyatlar",
        body: "Ücretsiz: 0 €. PRO: 5'ten sonra kullanıcı başına ayda 3 €. BUSINESS: 5'ten sonra kullanıcı başına ayda 6 €."
      },
      {
        title: "Ücretsiz plan",
        body: "5 üyeye kadar, fatura olmadan. Bunun ötesinde ücretli bir plana geçin."
      },
      {
        title: "Ekibinizde rotasyon yapın",
        body: "Bir üyeyi devre dışı bırakmak bir koltuğu hemen serbest bırakır: üst sınırınızı aşmadan başka birini ekleyebilirsiniz."
      },
      {
        title: "Ödemeden önce her zaman bilgilendirilirsiniz",
        body: "Her eklemede faturaya ve kalan bütçeye etkisi size gösterilir. Bir özet her zaman görüntülenebilir ve vade tarihinden birkaç gün önce bir e-posta sizi uyarır."
      },
      {
        title: "Ödeme",
        body: "Ücretli planlarda geçerli bir kart gerekir. Ödeme başarısız olursa hatırlatma alırsınız ve düzeltmek için bir süreniz olur; verileriniz asla silinmez."
      }
    ],
    notActive: "Faturalandırma henüz etkinleştirilmedi: bu sayfa nasıl çalıştığını açıklar.",
    estimateTitle: "İçinde bulunulan ayın tahmini maliyeti",
    estimateAmount: "Bu ay {amount}",
    estimateUsers: "Şimdiye kadar faturalandırılan {n} kullanıcı",
    estimateHint: "Şu anki tahmin; ay sonuna kadar yeni üyeler etkinleşirse artabilir.",
    estimateFree: "Ücretsiz plan: hiçbir tutar faturalandırılmaz.",
    paymentTitle: "Ödeme yöntemi",
    paymentNoCard: "Aylık faturaların tahsili için kayıtlı kart yok.",
    paymentCardOnFile: "Bir kart kayıtlı; aylık faturalar otomatik olarak buradan tahsil edilir.",
    paymentAdd: "Kart kaydet",
    paymentUpdate: "Kartı değiştir",
    paymentHint: "Stripe'ın güvenli sayfasına yönlendirilirsiniz; getRIDA üzerinden hiçbir kart verisi geçmez.",
    paymentRemove: "Kartı kaldır",
    paymentRemoveWarning: "Kartı kaldırırsanız, ödenmemiş fatura durumunda çalışma alanı engellenebilir (ödenmemiş bir fatura çalışma alanını askıya alır)."
  },
  billing: {
    planChangePending: "Plan değişikliğiniz bu gece uygulanacak."
  },
  invoices: {
    listTitle: "Faturalar",
    currentCycleRow: "Geçerli ay",
    ongoing: "devam ediyor",
    usersCount: "{n} kullanıcı faturalandırıldı",
    estimatedAmount: "{amount} tahmini",
    viewDetail: "Ayrıntıları gör",
    backToBilling: "Faturalandırmaya dön",
    currentCycleTitle: "Geçerli ay",
    invoiceTitle: "Fatura",
    planLabel: "Plan",
    amountLabel: "Tutar",
    amountEstimatedLabel: "Tahmini tutar",
    usersLabel: "Faturalandırılan kullanıcılar",
    statusLabel: "Durum",
    statusPending: "Beklemede",
    statusPaid: "Ödendi",
    statusOverdue: "Gecikmiş",
    due: "Son ödeme tarihi: {date}",
    pay: "Bu faturayı öde",
    payPageTitle: "Fatura ödemesi",
    paySimulation: "Demo: ödeme simüle edilir. Hiçbir tutar tahsil edilmez — kartla ödeme daha sonra Stripe'a bağlanacaktır.",
    payIntro: "Bu faturanın ödemesini onaylayın.",
    payConfirm: "{amount} öde",
    payCancel: "İptal",
    lateFeeNotice: "Ödemedeki her gecikme, yürürlükteki yasal oranda gecikme faizine ve tahsilat masrafları için 40 € sabit tazminata yol açar (kurumsal müşteriler).",
    currentEstimateNote: "Şu anki tahmin: kesin tutar ay kapanışında belirlenir.",
    usersSectionTitle: "Dönem içinde etkin kullanıcılar",
    franchiseNote: "İlk {free} kullanıcı ücretsiz dahildir: {active} etkin kullanıcıdan {billed} faturalandırıldı.",
    empty: "Bu dönemde etkin kullanıcı yok.",
    anonymized: "Anonimleştirilmiş hesap",
    stillActive: "hâlâ etkin"
  },
  suspended: {
    title: "Çalışma alanı askıya alındı",
    adminLead: "Bir veya daha fazla aylık fatura vadesi geçmiş ve ödenmemiş durumda. Ekibinizin erişimini yeniden sağlamak için önceki ayın faturası ödenmelidir: çalışma alanını hemen yeniden etkinleştirmek için aşağıdan doğrudan ödeyin.",
    memberLead: "Bu çalışma alanına erişim geçici olarak askıya alındı: önceki ayın faturası ödenmedi. Erişimi yeniden sağlamak için çalışma alanı yöneticisinin ödemesi gerekir — aşağıdaki yöneticilerden biriyle iletişime geçin.",
    invoicesTitle: "Vadesi geçmiş faturalar",
    overdueSince: "vade tarihi {date} tarihinde geçti",
    pay: "Öde",
    adminsTitle: "İletişime geçilecek yöneticiler"
  },
  documents: {
    projectDocuments: "Proje belgeleri",
    taskDocuments: "Documents",
    emptyProject: "Bu projede belge yok.",
    emptyTask: "Bu göreve bağlı belge yok.",
    upload: "Yükle",
    attachFromProject: "Projeden bir belge ekle",
    detach: "Ayır",
    detachTitle: "Bu görevden ayır",
    add: "Belge ekle"
  },
  projectMembers: {
    title: "Proje üyeleri",
    backToProject: "Projeye dön",
    creator: "Oluşturan",
    creatorAccessNote: "Tam erişim (projeyi oluşturan).",
    membersTitle: "Üyeler",
    roleAdmin: "Yönetici",
    roleMember: "Üye",
    promote: "Yönetici yap",
    demote: "Yetkiyi düşür",
    remove: "Kaldır",
    addTitle: "Üye ekle",
    addButton: "Ekle",
    addEmpty: "Çalışma alanının tüm üyeleri projeye zaten erişebiliyor.",
    visibilityTitle: "Proje erişimi",
    currentlyRestricted: "Proje, aşağıdaki üyelerle sınırlıdır.",
    currentlyOpen: "Bu proje tüm çalışma alanına açıktır.",
    openToWorkspace: "Tüm çalışma alanına aç",
    restrict: "Üyelerle sınırla",
    ownerRescue: "Kendimi yönetici olarak ekle",
    ownerRescueHint: "Çalışma alanının sahibisiniz ancak bu projenin yöneticisi değilsiniz."
  },
  decisions: {
    projectDecisions: "Proje kararları",
    projectDecisionsDesc: "Bu projenin tüm görevlerinde 'proje kararı' olarak işaretlenen kararlar.",
    noProjectDecisions: "Henüz proje kararı yok.",
    inTask: "şurada:",
    taskDecisionsTop: "Bu görevin kararları",
    taskDecisions: "Kararlar",
    add: "Ekle",
    noDecisions: "Bu görev için karar yok.",
    unmarkTitle: "Proje düzeyine yükseltmeyi kaldır",
    markTitle: "Bu kararı proje düzeyine yükselt",
    projectDecision: "Proje kararı",
    markProjectDecision: "Proje kararı olarak işaretle",
    deleteTitle: "Bu kararı sil",
    delete: "Sil"
  },
  comments: {
    placeholder: "Bir mesaj yazın… @ ile bahsedin, $ ile belge ekleyin.",
    save: "Kaydet",
    send: "Yorum yap",
    cancel: "İptal",
    edit: "Düzenle",
    edited: "(düzenlendi)",
    editedOn: "Düzenlenme tarihi:"
  },
  followers: {
    none: "Şu anda bu görevi kimse takip etmiyor.",
    countOne: "1 kişi bu görevi takip ediyor.",
    countMany: "{n} kişi bu görevi takip ediyor.",
    addPerson: "Kişi ekle…",
    add: "Ekle",
    you: "siz"
  },
  activity: {
    none: "Henüz aktivite yok.",
    created: "bu görevi oluşturdu",
    statusChanged: "durumu değiştirdi:",
    priorityChanged: "önceliği değiştirdi:",
    dueSet: "son tarihi {date} olarak belirledi",
    dueRemoved: "son tarihi kaldırdı",
    dueChanged: "son tarihi değiştirdi: {from} → {to}",
    unassigned: "atamayı kaldırdı",
    reassigned: "atamayı {from} kişisinden {to} kişisine değiştirdi",
    assigned: "{name} kişisine atadı",
    renamed: "yeniden adlandırdı: '{from}' → '{to}'",
    descriptionChanged: "açıklamayı değiştirdi",
    subtaskAdded: "'{name}' alt görevini ekledi",
    subtaskRemoved: "'{name}' alt görevini sildi",
    commentAdded: "tartışmaya bir mesaj yazdı",
    mentioned: "tartışmada {name} kişisinden bahsetti",
    someone: "biri",
    modified: "görevi değiştirdi",
    mentionedYou: "tartışmada sizden bahsetti",
    updatedTask: "bu görevi güncelledi",
    updatedTaskWith: "bu görevi güncelledi:",
    and: "ve",
    aspectStatus: "durum",
    aspectPriority: "öncelik",
    aspectDueDate: "son tarih",
    aspectAssigned: "atama",
    aspectTitle: "başlık",
    aspectDescription: "description",
    aspectSubtaskAdded: "alt görev eklendi",
    aspectSubtaskRemoved: "alt görev silindi",
    followerAdded: "sizi takipçi olarak ekledi",
    decisionAdded: "bir karar ekledi",
    documentAdded: "'{name}' belgesini ekledi",
    reparented: "bu görevi taşıdı: {from} → {to}",
    reparentedTo: "bu görevi {to} altına taşıdı",
    promotedToProject: "bu görevi projeye dönüştürdü: {from} → {to}",
    promotedToProjectTo: "bu görevi {to} projesine dönüştürdü",
    attachedToProject: "bu projeyi başka bir projenin altına bağladı: {from} → {to}",
    attachedToProjectTo: "bu projeyi {to} altına bağladı"
  },
  hierarchy: {
    editToggle: "Hiyerarşiyi düzenle",
    editDone: "Bitir",
    editingBanner: "Hiyerarşi düzenleme modu",
    promote: "Bir üst düzeye çıkar",
    promoteShort: "Yukarı",
    promoteToProjectTitle: "Projeye dönüştür (yeni bağımsız bir proje oluşturur)",
    promoteToProjectAdminOnly: "Bu görevi yalnızca projenin yöneticisi projeye dönüştürebilir",
    attach: "Başka bir görevin altına bağla",
    attachShort: "Bağla",
    attachToProjectShort: "Aşağı al",
    attachNoSibling: "Aynı düzeyde uygun görev yok",
    attachPickSibling: "Altına bağla…",
    confirmTitle: "Hiyerarşide taşı",
    subtreeFollows: "Varsa alt görevler de taşınır.",
    confirmMove: "Taşı",
    moving: "Taşınıyor…"
  },
  promoteToProject: {
    title: "Projeye dönüştür",
    intro: "Bu görev bağımsız bir proje olur. Alt görevleri onu izler ve bu yeni projeyi oluşturur. Aşağıdaki kişiler projenin üyesi olur; sonrasında başkalarını da ekleyebilirsiniz.",
    backToTask: "Göreve dön",
    alertTitle: "Yeni bir proje oluşturuyorsunuz",
    alertBody: "Bu görev '{project}' projesinden ayrılır ve kendi üyeleri ve ayrı yöneteceğiniz kendi erişim kurallarıyla bağımsız bir proje olur.",
    membersTitle: "Yeni projenin üyeleri",
    roleAdmin: "Yönetici",
    roleMember: "Üye",
    warningTitle: "Dikkat",
    warningRestricted: "Bu görevleri yalnızca mevcut proje üzerinden gören ve sorumlusu olmayan kişiler, proje ayrıldıktan sonra erişimlerini kaybeder.",
    warningWorkspace: "Mevcut proje tüm çalışma alanına açık: dönüşümden sonra bu görevleri yalnızca yukarıda listelenen kişiler görecek. Çalışma alanının diğer üyeleri görünürlüğü kaybeder.",
    confirmButton: "Projeye dönüştür",
    confirming: "Dönüştürülüyor…"
  },
  attachToProject: {
    title: "Bu projeyi başka bir projenin altına al",
    backToProject: "Projeye dön",
    intro: "'{source}', '{target}' projesinin bir alt bölümü olacak. Erişimi artık kendi üyelerine değil, ana projenin üyelerine bağlı olacak.",
    pickIntro: "'{project}' projesinin altına yerleştirileceği projeyi seçin. Yalnızca bu çalışma alanında yönettiğiniz projeler önerilir.",
    pickEmpty: "Uygun ana proje yok: bu çalışma alanındaki başka bir projenin yöneticisi olmanız gerekir.",
    pickSelect: "Seç",
    targetLabel: "Ana proje",
    changeTarget: "Ana projeyi değiştir",
    workspaceNoticeTitle: "Dikkat",
    workspaceNoticeBody: "'{source}' tüm çalışma alanına açıktı. '{target}' altına yerleştirildikten sonra artık değil: bundan böyle '{target}' erişimini izler.",
    blockersTitle: "Taşıma engellendi: bazı kişiler erişimi kaybedecek",
    blockersBody: "Aşağıdaki kişilerin '{source}' projesine erişimi var (sorumlu, üye veya oluşturan) ancak '{target}' projesine yok. Bu taşıma erişimlerini kaldırır. Önce onları '{target}' projesine ekleyin veya '{source}' projesinden çıkarın, ardından yeniden deneyin.",
    blockerReason: "'{target}' erişimi yok",
    exposureTitle: "Ana projenin ekibi bu projeyi keşfedecek",
    exposureBody: "'{source}' projesini '{target}' altına yerleştirdiğinizde, '{target}' projesine erişimi olan ama henüz '{source}' projesine erişimi olmayan aşağıdaki kişiler artık tüm içeriğini görebilecek.",
    exposureEmpty: "Yeni hiç kimse erişim kazanmayacak: ana projenin ekibi bu projeye zaten erişebiliyor.",
    confirmButton: "Bu projeyi altına al",
    confirming: "Taşınıyor…",
    blockedHint: "Erişimini kaybedecek kişiler kaldığı sürece düğme devre dışıdır.",
    errNotAProject: "Yalnızca bir proje (kök görev) başka bir projenin altına alınabilir.",
    errTargetNotProject: "Ana proje bulunamadı veya bir proje değil.",
    errCycle: "Bir proje kendi altına alınamaz.",
    errCrossWorkspace: "İki proje de aynı çalışma alanına ait olmalıdır.",
    errNotProjectAdmin: "Hem kaynak projenin hem de ana projenin yöneticisi olmanız gerekir.",
    errBlocked: "Taşıma yapılamıyor: bazı kişiler erişimi kaybedecek. Engelleri giderip yeniden deneyin."
  },
  events: {
    title: "Etkinlikler",
    desc: "Takip ettiğiniz görevlerde (👁) yakın zamanda yapılan değişiklikler, en yeniden en eskiye. Güncellemelerinin burada görünmesi için bir görevi takip edin.",
    empty: "Şu anda etkinlik yok. Değişikliklerden haberdar olmak için bir görevi takip edin.",
    hideMine: "Eylemlerimi gizle"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "Tartışma yok. Burada görünmesi için bir görevi takip edin veya bir mesaj yazın."
  },
  filters: {
    reset: "Filtreleri sıfırla"
  },
  sort: {
    by: "Sırala",
    asc: "Artan",
    desc: "Azalan",
    task: {
      echeance: "Son tarih",
      priorite: "Öncelik",
      titre: "Başlık",
      creation: "Oluşturma tarihi",
      statut: "Durum",
      assigne: "Atanan kişi"
    },
    discussion: {
      activite: "Son etkinlik",
      creation: "Oluşturma tarihi",
      titre: "Başlık"
    },
    event: {
      date: "Date",
      titre: "Başlık"
    }
  },
  descriptionReveal: {
    show: "Açıklamayı göster",
    hide: "Açıklamayı gizle",
    more: "Daha fazla göster",
    less: "Daha az göster"
  },
  newWorkspace: {
    back: "Ana sayfa",
    title: "Yeni çalışma alanı",
    nameLabel: "Çalışma alanının adı",
    namePlaceholder: "Örn. Pazarlama Ekibi",
    planLabel: "Plan",
    planHint: "Daha sonra çalışma alanının yönetiminden değiştirebilirsiniz.",
    planStep: "Planınızı seçin",
    create: "Çalışma alanını oluştur"
  },
  deleteWorkspace: {
    title: "Çalışma alanını sil",
    warning: "Bu işlem geri alınamaz. '{name}' çalışma alanının silinmesi, tüm içeriğinin kalıcı olarak silinmesine yol açar:",
    projects: "Projeler",
    subtasks: "Alt görevler",
    members: "Üyeler",
    pendingInvitations: "Bekleyen davetler",
    lossWarning: "Yukarıdaki tüm görevler ve projeler, geri alınamaz şekilde kaybolacaktır.",
    confirmPrompt: "Onaylamak için çalışma alanının adını yazın:",
    deleting: "Siliniyor…",
    deleteButton: "Bu çalışma alanını kalıcı olarak sil"
  },
  documentPage: {
    file: "Dosya",
    maxSize: "En fazla 10 MB.",
    dropHint: "Bir dosyayı buraya sürükleyin veya bir tane seçin",
    simpleName: "Kısa ad",
    optional: "(isteğe bağlı)",
    namePlaceholder: "Varsayılan: dosya adı",
    upload: "Yükle",
    rename: "Yeniden adlandır",
    deleteConfirm: "Bu belge silinsin mi? Bağlı tüm görevlerden kaldırılacaktır.",
    delete: "Sil",
    download: "İndir",
    uploadedBy: "Yükleyen",
    uploadedOn: "Yükleme tarihi",
    size: "Boyut",
    linkedTasks: "Bağlı görevler",
    noLinks: "Bu belge hiçbir göreve bağlı değil.",
    cancel: "İptal",
    newTitle: "Belge ekle",
    tabFile: "Dosya yükle",
    tabLink: "Bağlantı ekle",
    linkUrl: "Adres (URL)",
    urlPlaceholder: "https://ornek.com/belge",
    linkNamePlaceholder: "Varsayılan: sitenin adresi",
    addLink: "Bağlantıyı ekle",
    openInNewTab: "Aç",
    openLink: "Bağlantıyı aç",
    linkLabel: "Bağlantı",
    newDesc: "Belge, proje belgelerine eklenecek ve '{title}' görevine bağlanacaktır.",
    attachTitle: "Belge ekle",
    attachDesc: "'{title}' görevine bağlanacak proje belgeleri.",
    attachEmpty: "Bu projede uygun belge yok. Görevden bir tane yükleyin.",
    attach: "Ekle",
    unitBytes: "B",
    unitKb: "KB",
    unitMb: "MB"
  },
  profileForms: {
    save: "Kaydet",
    currentEmail: "Geçerli adres:",
    newEmail: "Yeni e-posta adresi",
    currentPassword: "Geçerli parola",
    emailChangeHint: "Yeni adrese bir onay e-postası gönderilecek; değişiklik, aldığınız bağlantıya tıkladıktan sonra yürürlüğe girer.",
    sendConfirmation: "Onayı gönder",
    newPassword: "Yeni parola",
    confirmNewPassword: "Yeni parolayı onaylayın",
    changePassword: "Parolayı değiştir",
    confirmPassword: "Parolayı onaylayın",
    createAndJoin: "Hesabımı oluştur ve katıl"
  },
  invitePage: {
    unavailable: "Davet kullanılamıyor",
    expired: "Bu davet bağlantısının süresi doldu. Kişiden yeniden göndermesini isteyin.",
    invalid: "Bu davet bağlantısı geçersiz veya daha önce kullanılmış.",
    goToLogin: "Girişe git",
    invitesYou: "sizi şu çalışma alanına katılmaya davet ediyor:",
    createToAccept: "Kabul etmek için hesabınızı oluşturun.",
    alreadyAccount: "Zaten bir getRIDA hesabınız var — çalışma alanına katılın, ardından giriş yapın.",
    join: "Çalışma alanına katıl",
    loggedInAs: "{name} hesabıyla giriş yaptınız.",
    signOutToContinue: "'{workspace}' çalışma alanına {email} ile katılmak için önce çıkış yapın.",
    signOutAndContinue: "Çıkış yap ve devam et"
  },
  forgotPassword: {
    title: "Parolamı unuttum",
    desc: "E-posta adresinizi girin: bir hesap varsa parolanızı sıfırlamak için bir bağlantı alırsınız.",
    emailLabel: "Email",
    submit: "Bağlantıyı gönder",
    sent: "Bu adres için bir hesap varsa, sıfırlama bağlantısı içeren bir e-posta az önce gönderildi. Spam klasörünüzü kontrol etmeyi unutmayın.",
    backToLogin: "Girişe dön",
    unavailable: "Bağlantı kullanılamıyor",
    invalid: "Bu sıfırlama bağlantısı geçersiz veya daha önce kullanılmış.",
    expired: "Bu sıfırlama bağlantısının süresi doldu. Yenisini isteyin.",
    resetTitle: "Yeni parola",
    resetDesc: "{email} için yeni bir parola seçin.",
    newPassword: "Yeni parola",
    confirmPassword: "Parolayı onaylayın",
    resetSubmit: "Parolayı sıfırla"
  },
  confirmEmail: {
    unavailable: "Bağlantı kullanılamıyor",
    expired: "Bu onay bağlantısının süresi doldu. İsteği profilinizden yeniden başlatın.",
    invalid: "Bu bağlantı geçersiz veya daha önce kullanılmış.",
    prompt: "E-posta adresinizin şu adrese değiştirilmesini onaylayın:",
    confirmButton: "Yeni e-postamı onayla"
  },
  membersPage: {
    title: "Üyeler",
    invite: "Üye davet et",
    resent: "{email} adresine bir davet e-postası yeniden gönderildi.",
    you: "(siz)",
    owner: "Sahip",
    member: "Üye",
    pendingInvitations: "Bekleyen davetler",
    expired: "Süresi doldu",
    pendingExpires: "Beklemede · son geçerlilik:",
    resend: "Yeniden gönder",
    cancel: "İptal"
  },
  email: {
    changeSubject: "Yeni getRIDA e-posta adresinizi onaylayın",
    changeBody: "Merhaba {name},\r\n\r\ngetRIDA hesabınızda e-posta adresinin '{newEmail}' olarak değiştirilmesi için bir talep oluşturuldu. Onaylamak için aşağıdaki bağlantıya tıklayın:\r\n\r\n{url}\r\n\r\nBu bağlantının son geçerlilik tarihi: {expires}.\r\n\r\nBu talebi siz yapmadıysanız bu e-postayı yok sayın: mevcut adresiniz değişmeden kalır.\r\n\r\n— getRIDA ekibi",
    inviteSubject: "{inviter} sizi getRIDA'da '{workspace}' çalışma alanına katılmaya davet ediyor",
    inviteBody: "Merhaba,\r\n\r\n{inviter}, sizi getRIDA'daki '{workspace}' çalışma alanında iş birliği yapmaya davet ediyor. Hesabınızı oluşturmak ve katılmak için aşağıdaki bağlantıya tıklayın:\r\n\r\n{url}\r\n\r\nBu bağlantının son geçerlilik tarihi: {expires}.\r\n\r\nSizi ilgilendirmiyorsa bu e-postayı yok sayabilirsiniz.\r\n\r\n— getRIDA ekibi",
    inviteAcceptedSubject: "{member}, getRIDA'da '{workspace}' çalışma alanına katıldı",
    inviteAcceptedBody: "Merhaba {inviter},\r\n\r\n{member} ({email}) davetinizi kabul etti ve getRIDA'daki '{workspace}' çalışma alanına katıldı.\r\n\r\nOnu çalışma alanının üyeleri arasında bulabilirsiniz:\r\n\r\n{url}\r\n\r\n— getRIDA ekibi",
    addedSubject: "{inviter} sizi getRIDA'da '{workspace}' çalışma alanına ekledi",
    addedBody: "Merhaba,\r\n\r\n{inviter}, sizi getRIDA'daki '{workspace}' çalışma alanına ekledi. Artık erişiminiz var:\r\n\r\n{url}\r\n\r\nSizi ilgilendirmiyorsa bu e-postayı yok sayabilirsiniz.\r\n\r\n— getRIDA ekibi",
    resetSubject: "getRIDA parolanızın sıfırlanması",
    resetBody: "Merhaba {name},\r\n\r\ngetRIDA hesabınız için bir parola sıfırlama talebi oluşturuldu. Yeni bir parola seçmek için aşağıdaki bağlantıya tıklayın:\r\n\r\n{url}\r\n\r\nBu bağlantının son geçerlilik tarihi: {expires}.\r\n\r\nBu talebi siz yapmadıysanız bu e-postayı yok sayın: mevcut parolanız değişmeden kalır.\r\n\r\n— getRIDA ekibi",
    notifyMentionSubject: "{actor} sizden '{task}' görevinde bahsetti",
    notifyMentionBody: "Merhaba {name},\r\n\r\n{actor}, getRIDA'da '{task}' görevinin ({workspace}) tartışmasında sizden bahsetti.",
    notifyAssignedSubject: "Size bir görev atandı: '{task}'",
    notifyAssignedBody: "Merhaba {name},\r\n\r\n{actor}, getRIDA'da '{task}' görevini ({workspace}) size atadı.",
    notifyFollowerSubject: "Artık '{task}' görevini takip ediyorsunuz",
    notifyFollowerBody: "Merhaba {name},\r\n\r\n{actor}, sizi getRIDA'da '{task}' görevinin ({workspace}) takipçisi olarak ekledi. Artık güncellemelerini alacaksınız.",
    notifyUpdateSubject: "'{task}' görevinde etkinlik",
    notifyUpdateBody: "Merhaba {name},\r\n\r\n{actor} {detail} — getRIDA'da '{task}' görevi ({workspace}).",
    notifyFooter: "—\r\nBildirim tercihlerinizi yönetin: {manage}\r\n\r\n— getRIDA ekibi",
    notifyCtaTask: "Görevi gör",
    notifyManageLabel: "Bildirim tercihlerinizi yönetin",
    digestSubject: "getRIDA etkinlik özetiniz",
    digestIntro: "Merhaba {name},\r\n\r\nSon özetinizden bu yana takip ettiğiniz görevlerdeki yenilikler:",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "—\r\nBu özeti, bu görevleri takip ettiğiniz için alıyorsunuz.\r\nBildirim tercihlerinizi yönetin: {manage}\r\n\r\n— getRIDA ekibi"
  },
  notifications: {
    intro: "getRIDA'nın sizi e-postayla nasıl bilgilendireceğini seçin. Uygulamada okumak bekleyen e-postaları iptal eder: etkin bir üye neredeyse hiçbir şey almaz.",
    emailEnabled: "E-posta bildirimleri al",
    channelInstant: "Anında",
    channelDigest: "Özet",
    channelOff: "Hiçbir zaman",
    digestCadence: "Özet sıklığı",
    digestCadenceHint: "'Özet' bildirimlerini tek bir e-postada toplar.",
    digestDaily: "Günde bir kez",
    digestHourly: "Her saat",
    categories: {
      mentions: {
        label: "Bahsetmeler (@ben)",
        hint: "Bir tartışmada sizden bahsedildiğinde."
      },
      assignments: {
        label: "Beni ilgilendiren görevler",
        hint: "Bir göreve atanma veya takipçi olarak eklenme."
      },
      discussions: {
        label: "Takip edilen görevlerin tartışmaları",
        hint: "Bahsetmeler dışındaki yeni mesajlar."
      },
      taskChanges: {
        label: "Takip edilen görevlerdeki değişiklikler",
        hint: "Durum, son tarih, öncelik, başlık, alt görevler…"
      },
      dueReminders: {
        label: "Son tarih hatırlatmaları",
        hint: "Size atanan bir görevin son tarihi yaklaşırken."
      }
    }
  },
  theme: {
    darkMode: "Koyu mod"
  },
  shortcuts: {
    title: "Klavye kısayolları",
    primary: "Ana eylem",
    edit: "Düzenle",
    cancel: "İptal et / kapat",
    close: "Kapat"
  },
  appError: {
    title: "Bir hata oluştu",
    desc: "Sayfa görüntülenemedi. Bu bazen bir güncellemenin hemen ardından olur: son sürümü almak için sayfayı yenileyin.",
    reload: "Sayfayı yenile"
  },
  budgetCap: {
    title: "Aylık bütçe üst sınırı",
    hint: "Ücretli bir planda aylık en yüksek tutarı kendiniz belirlersiniz. İzin verilen koltuklar = bu üst sınır ÷ kullanıcı başına fiyat. Belirlenmediği sürece üye eklenemez.",
    label: "Aylık üst sınır (€)",
    save: "Üst sınırı kaydet",
    current: "Üst sınır: ayda {amount} → {seats} koltuk izinli",
    active: "{n} etkin üye",
    unsetWarning: "Üst sınır belirlenmedi: üye ekleyebilmek için belirleyin.",
    unitNote: "Birim fiyat: kullanıcı başına ayda {price}."
  },
  landing: {
    signIn: "Hesabıma eriş",
    signUp: "Kaydol",
    openApp: "Çalışma alanımı aç",
    nav: {
      advantages: "Avantajlar",
      comparatif: "Karşılaştırma",
      pricing: "Fiyatlar",
      faq: "FAQ"
    },
    heroTitle: "İş birliğine dayalı proje yönetimi aracınız",
    heroSubtitle: "Projeler, görevler, tartışmalar ve kararlar tek yerde — tüm ekip için, yüksek bedel ödemeden.",
    heroPrimary: "Ücretsiz başlayın",
    heroNoCard: "Kredi kartı gerekmez",
    trustEu: "Avrupa'da barındırılır",
    trustLangs: "15 dil",
    trustStorage: "Depolama dahil",
    advantagesTitle: "Neden getRIDA",
    advFloorTitle: "Taban fiyat",
    advFloorDesc: "Uygun fiyatlı kullanıcı ve sınırlı ücretsiz depolama: gerçek maliyete olabildiğince yakın bir tarife.",
    advSovTitle: "Egemenlik",
    advSovDesc: "Verileriniz Avrupa'da barındırılır, kontrolünüz altındadır ve istediğiniz zaman dışa aktarılabilir.",
    advSimpleTitle: "Sadelik",
    advSimpleDesc: "İç içe alt görevler, liste ve tablo görünümleri, bir araya getirilmiş tartışmalar ve kararlar.",
    advMultiTitle: "Çok dilli",
    advMultiDesc: "Fransızca, İngilizce, İspanyolca, Almanca ve İtalyanca arayüz; kullanıcı başına dil tercihi.",
    offersTitle: "Basit planlar",
    offersSubtitle: "Kullanıcı başına sabit fiyat, kademeli indirim yok.",
    franchiseBanner: "İlk {free} kullanıcınız ücretsiz — yalnızca sonrakileri ödersiniz.",
    priceAboveFranchise: "{free} kullanıcıdan sonra kullanıcı başına",
    billingMonthly: "Aylık",
    billingYearly: "Yıllık",
    billingYearlyNote: "2 ay hediye",
    perMonth: "/ kullanıcı / ay",
    perYear: "/ kullanıcı / yıl",
    upTo: "En fazla",
    perUser: "/ kullanıcı",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "Kullanıcılar",
    rowStorage: "Depolama",
    rowSpecifics: "Dahil olanlar",
    freePrice: "0 €",
    freeSeats: "5'e kadar",
    freeStorage: "2 GB",
    freeSpec: "Başlamak için temel özellikler",
    proSeats: "Sınırsız",
    proStorage: "5 GB / kullanıcı",
    proSpec: "1 ay ücretsiz deneme",
    businessSeats: "Sınırsız",
    businessStorage: "20 GB / kullanıcı",
    businessSpec: "SSO, SLA, özel destek",
    freeCta: "Çalışma alanı oluştur",
    proCta: "Pro'yu dene",
    businessCta: "Bize ulaşın",
    offersFootnote: "Depolama dahildir; kota aşımında koruma önlemleri uygulanır.",
    faqTitle: "Sıkça sorulan sorular",
    faq1Q: "Ücretsiz depolama neleri kapsar?",
    faq1A: "Her plan, belgeleriniz ve ekleriniz için bir depolama alanı içerir. Kotanın ötesinde koruma önlemleri uygulanır — verilerinize erişiminiz sürer.",
    faq2Q: "Verilerim nerede barındırılıyor?",
    faq2A: "Avrupa'da. Verilerinizin kontrolü sizde kalır ve istediğiniz zaman dışa aktarabilirsiniz.",
    faq3Q: "İstediğim zaman iptal edebilir miyim?",
    faq3A: "Evet. Ücretli planlar taahhütsüzdür; istediğiniz zaman ücretsiz plana dönebilirsiniz.",
    faq4Q: "Ödemeden deneyebilir miyim?",
    faq4A: "Evet: Free plan ücretsizdir ve kredi kartı gerektirmez; Pro plan ise bir aylık ücretsiz deneme sunar.",
    faq5Q: "Faturalandırma nasıl işler?",
    faq5A: "Etkin kullanıcı başına ve ay başına ödersiniz — ancak ilk {free} kullanıcınız tüm planlarda ücretsiz kalır. Bunun ötesinde yalnızca ek kullanıcılar, seçilen planın fiyatıyla faturalandırılır.",
    finalTitle: "Çalışma alanınızı birkaç dakikada oluşturun",
    finalSubtitle: "Başlamak ücretsiz, kredi kartı gerekmez.",
    finalCta: "Ücretsiz başlayın",
    footerTagline: "Proje yönetimi, depolama fiyatına.",
    footerLegal: "Yasal bilgiler",
    footerTerms: "Kullanım Koşulları",
    footerPrivacy: "Gizlilik",
    footerCompare: "Karşılaştırmalar",
    compareCta: "getRIDA'yı Asana, monday.com, Trello, Notion ve ClickUp ile karşılaştırın",
    footerRights: "Tüm hakları saklıdır."
  },
  emailDomains: {
    title: "E-posta alan adıyla erişim",
    desc: "Bu çalışma alanına erişimi, e-posta adresi belirli alan adlarına ait kişilerle (örneğin aynı şirketin çalışanları) sınırlandırın. Hiçbir kısıtlama uygulamamak için boş bırakın.",
    label: "İzin verilen alan adları",
    placeholder: "acme.com, acme.com.tr",
    hint: "Alan adlarını virgülle ayırın. Yalnızca '@' işaretinden sonraki kısım dikkate alınır (alt alan adları kapsanmaz).",
    nonCompliantTitle: "Etkilenmeyen mevcut üyeler",
    nonCompliantDesc: "Bu üyeler çalışma alanına zaten katıldı ve çıkarılmaz. Kural, yeni davetlere ve e-posta adresi değişikliklerine uygulanır.",
    save: "Kaydet",
    saved: "Kısıtlama kaydedildi."
  },
  errors: {
    emailDomainNotAllowed: "Bu e-posta adresi, bu çalışma alanı için izin verilen bir alan adına ait değil.",
    emailDomainBlockedByWorkspace: "Değişiklik yapılamıyor: '{workspace}' çalışma alanı yalnızca belirli e-posta alan adlarına izin veriyor ve bu yeni adres bunların arasında değil.",
    emailDomainExcludesSelf: "Kendi e-posta adresinizi dışarıda bırakacak bir alan adı listesi tanımlayamazsınız.",
    invalidData: "Geçersiz veriler.",
    firstNameMin: "Ad en az 2 karakter olmalıdır.",
    emailInvalid: "Geçersiz e-posta adresi.",
    passwordMin8: "Parola en az 8 karakter olmalıdır.",
    accountExists: "Bu e-posta adresiyle zaten bir hesap var.",
    passwordRequired: "Parola gerekli.",
    invalidCredentials: "Geçersiz kimlik bilgileri.",
    taskNotFoundOrDenied: "Görev bulunamadı veya erişim reddedildi.",
    chooseFile: "Lütfen bir dosya seçin.",
    fileTooLarge: "Dosya çok büyük (en fazla 10 MB).",
    nameRequired: "Ad gerekli.",
    documentNotFound: "Belge bulunamadı.",
    accessDenied: "Erişim reddedildi.",
    decisionEmpty: "Karar boş olamaz.",
    documentNotInProject: "Belge bu projede bulunamadı.",
    imageFormat: "Desteklenmeyen biçim (JPEG, PNG veya WebP).",
    imageTooLarge: "Görsel çok büyük (en fazla 2 MB).",
    noPhotoToCrop: "Kırpılacak fotoğraf yok. Önce bir görsel seçin.",
    currentPasswordRequired: "Geçerli parola gerekli.",
    newPasswordMin8: "Yeni parola en az 8 karakter olmalıdır.",
    passwordsMismatch: "İki parola eşleşmiyor.",
    userNotFound: "Kullanıcı bulunamadı.",
    currentPasswordIncorrect: "Geçerli parola yanlış.",
    sameEmail: "Bu zaten geçerli adresiniz.",
    passwordIncorrect: "Parola yanlış.",
    emailTaken: "Bu e-posta adresi zaten kullanımda.",
    linkInvalid: "Geçersiz bağlantı.",
    linkInvalidOrUsed: "Bağlantı geçersiz veya daha önce kullanılmış.",
    linkExpired: "Bu bağlantının süresi doldu.",
    emailNowUsed: "Bu e-posta adresi artık başka bir hesap tarafından kullanılıyor.",
    titleRequired: "Başlık gerekli.",
    cannotMoveProject: "Bir proje hiyerarşide taşınamaz.",
    moveNoop: "Görev zaten bu konuma bağlı.",
    moveInvalid: "Taşıma yapılamıyor.",
    moveCrossProject: "Taşıma yapılamıyor: görev projenin dışına çıkacak.",
    moveIntoDescendant: "Bir görev, kendi alt görevlerinden birinin altına bağlanamaz.",
    alreadyProject: "Bu görev zaten bir proje.",
    notFirstLevelTask: "Yalnızca birinci düzey bir görev projeye dönüştürülebilir.",
    notProjectAdmin: "Bir görevi projeye yalnızca projenin yöneticisi dönüştürebilir.",
    pseudoRequired: "Takma ad en az 2 karakter olmalıdır.",
    pseudoTooLong: "Takma ad 30 karakteri aşmamalıdır.",
    parentNotFound: "Üst görev bulunamadı.",
    accessDeniedProject: "Bu projeye erişim reddedildi.",
    workspaceMissing: "Çalışma alanı eksik.",
    noWorkspaceAccess: "Bu çalışma alanına erişiminiz yok.",
    assigneeMustBeMember: "Atanan kişi çalışma alanının üyesi olmalıdır.",
    taskNotFound: "Görev bulunamadı.",
    nameMin2: "Ad en az 2 karakter olmalıdır.",
    workspaceNameTooLong: "Ad 80 karakteri aşmamalıdır.",
    ownerOnly: "Bu eylemi yalnızca sahip gerçekleştirebilir.",
    adminOnly: "Bu eylemi yalnızca bir yönetici gerçekleştirebilir.",
    workspaceNotFound: "Çalışma alanı bulunamadı.",
    archiveFirst: "Silmeden önce çalışma alanını arşivleyin.",
    nameMismatch: "Girilen ad eşleşmiyor. Silme iptal edildi.",
    legalNameMin: "Ticari unvan en az 2 karakter olmalıdır.",
    siretInvalid: "SIRET 14 haneden oluşmalıdır.",
    alreadyMember: "Bu kişi zaten çalışma alanının üyesi.",
    seatLimitReached: "Bütçe üst sınırına ulaşıldı: üye eklenemiyor. Faturalandırma sekmesinde üst sınırı artırın.",
    budgetCapUnset: "Üye eklemeden önce aylık bir bütçe üst sınırı belirleyin (Faturalandırma sekmesi).",
    storageQuotaExceeded: "Bu plan için depolama kotasına ulaşıldı: bu dosya eklenemiyor.",
    invitationQuotaExceeded: "Bu plan için bekleyen davetlerin azami sayısına ulaşıldı.",
    urlRequired: "Bir adres (URL) belirtin.",
    urlInvalid: "Geçersiz adres. Bir http(s) bağlantısı kullanın.",
    urlTooLong: "Adres çok uzun (en fazla 2048 karakter).",
    invitationInvalid: "Davet geçersiz veya daha önce kullanılmış.",
    invitationExpired: "Bu davetin süresi doldu.",
    cannotCloseOne: "Kapatılamıyor: tamamlanmamış 1 alt görev var.",
    cannotCloseMany: "Kapatılamıyor: tamamlanmamış {n} alt görev var.",
    cannotDeleteOne: "Silinemiyor: bu görevin 1 alt görevi var. Önce onu silin.",
    cannotDeleteMany: "Silinemiyor: bu görevin {n} alt görevi var. Önce onları silin.",
    commentRequired: "Yanıt boş olamaz.",
    commentTooLong: "Yanıt 2000 karakteri aşmamalıdır.",
    reasonRequired: "Gerekçe en az 3 karakter olmalıdır.",
    reasonTooLong: "Gerekçe 500 karakteri aşmamalıdır."
  },
  ideas: {
    title: "Fikirler",
    desc: "Bir iyileştirme fikri önerin ve başkalarının fikirlerine oy verin. Yalnızca takma adınız gösterilir.",
    new: "Yeni fikir",
    empty: "Şu anda fikir yok. İlkini siz önerin!",
    titleField: "Başlık",
    titlePlaceholder: "Örn. Raporlara koyu mod ekleyin",
    bodyField: "Description",
    bodyPlaceholder: "Fikrinizi birkaç kelimeyle açıklayın…",
    optional: "(isteğe bağlı)",
    pseudoField: "Takma ad",
    pseudoPrompt: "Bir takma ad seçin: gösterilen odur, gerçek adınız asla gösterilmez.",
    pseudoPlaceholder: "Örn. Kurnaz Tilki",
    create: "Fikri yayınla",
    cancel: "İptal",
    vote: "Beğen",
    voted: "Beğenimi geri çek",
    votesAria: "{n} beğeni",
    showDescription: "Açıklamayı göster",
    hideDescription: "Açıklamayı gizle",
    by: "öneren: {pseudo}",
    delete: "Sil",
    deleteConfirm: "Bu fikir kalıcı olarak silinsin mi?",
    sortLabel: "Sırala",
    sortVotes: "Beğeniler",
    sortRecent: "En yeniler",
    sortOldest: "En eskiler",
    filterLabel: "Göster",
    filterAll: "Tümü",
    filterMine: "Fikirlerim",
    filterOthers: "Benimkiler hariç",
    yourPseudo: "Takma adınız: {pseudo}.",
    pseudoEditProfile: "Profilinizden değiştirilebilir.",
    status: {
      EN_ATTENTE: "Beklemede",
      A_LETUDE: "İnceleniyor",
      IMPLEMENTEE: "Uygulandı",
      ECARTEE: "Reddedildi"
    },
    teamResponse: "Ekibin yanıtı"
  },
  superadmin: {
    title: "Platform yönetimi",
    desc: "Genel yönetim: kullanıcı fikirleri ve istatistikler.",
    tabIdeas: "Fikirler",
    tabStats: "İstatistikler",
    ideaGone: "Fikir bulunamadı.",
    ideasEmpty: "Şu anda fikir yok.",
    votesLabel: "{n} beğeni",
    statusHeading: "Durum",
    responsesHeading: "Ekibin yanıtları (herkese açık)",
    noResponses: "Yayınlanmış yanıt yok.",
    responsePlaceholder: "Tüm kullanıcıların görebileceği resmî yanıt…",
    addResponse: "Yanıtı yayınla",
    deleteResponse: "Sil",
    deleteResponseConfirm: "Bu yanıt silinsin mi?",
    tabRecovery: "Tahsilat",
    recoveryEmpty: "Tahsil edilecek çalışma alanı yok.",
    recoveryActive: "Etkin (fatura vadesi geçmiş)",
    suspendedSince: "{date} tarihinde askıya alındı",
    unpaidInvoices: "Ödenmemiş faturalar",
    noUnpaidInvoices: "Ödenmemiş fatura yok.",
    overdue: "vadesi geçmiş",
    dueAt: "vade tarihi {date}",
    markPaid: "Ödendi olarak işaretle",
    markPaidConfirm: "Onaylayın: bu fatura ödendi olarak işaretlensin mi?",
    reopenHeading: "Ödeme olmadan yeniden aç",
    reopenReasonPlaceholder: "Yeniden açma gerekçesi (zorunlu)…",
    reopenSubmit: "Çalışma alanını yeniden aç",
    reopenConfirm: "Bu çalışma alanı ödeme olmadan yeniden açılsın mı?",
    workspaceGone: "Çalışma alanı bulunamadı.",
    notSuspended: "Bu çalışma alanı askıda değil.",
    statsUsersTotal: "Toplam kullanıcı",
    statsWorkspacesTotal: "Çalışma alanları",
    statsUsersPerMonth: "Aylık kullanıcı kayıtları",
    statsUsersPerMonthNote: "Kayıt tarihine göre, son 12 ay.",
    statsWorkspacesByPlan: "Plana göre çalışma alanları",
    statsMonthCol: "Ay",
    statsCountCol: "Sayı",
    statsPlanCol: "Plan",
    statsEmpty: "Veri yok.",
    detailBack: "← İstatistiklere dön",
    detailEmpty: "Sonuç yok.",
    usersListTitle: "Kullanıcılar",
    usersListMonthTitle: "{month} ayında kayıt olanlar",
    colName: "Ad",
    colEmail: "E-posta",
    colRegistered: "Kayıt tarihi",
    colMembers: "Etkin üyeler",
    colCreated: "Oluşturulma tarihi"
  },
  discovery: {
    menuToggle: "Keşif modu",
    menuOpenSettings: "Keşif modu ayarları",
    settingsTitle: "Keşif modu",
    settingsIntro: "Kullanıma başlama yardımı: bir karşılama turu, ardından temel işlevlerde '?' balonları. İstediğiniz zaman devre dışı bırakılabilir.",
    settingsToggle: "Keşif modunu etkinleştir",
    replayTour: "Karşılama turunu yeniden izle",
    badgeLabel: "Yardım",
    progress: "{current}/{total}",
    gotIt: "Anladım",
    dismiss: "Bir daha gösterme",
    tour: {
      skip: "Atla",
      next: "İleri",
      back: "Geri",
      done: "Bitir",
      step: "Adım {current} / {total}",
      endNote: "Keşif modu etkin kalır — daha fazlasını öğrenmek için ? işaretlerini arayın.",
      steps: {
        welcome: {
          title: "Hoş geldiniz",
          body: "İşte getRIDA çalışma alanınız. 4 adımda temel özellikleri keşfedin."
        },
        create: {
          title: "Oluştur",
          body: "Bir proje, ardından görevler oluşturun — ve derinlik sınırı olmadan alt görevler."
        },
        organize: {
          title: "Düzenle",
          body: "Atayın, tarih verin, önceliklendirin. Görev kartı her şeyi bir araya getirir."
        },
        visualize: {
          title: "Görselleştir",
          body: "Tablo ve Liste görünümü arasında geçiş yapın; hiyerarşi içinde yeniden sıralayın."
        },
        collaborate: {
          title: "İş birliği yapın",
          body: "Meslektaşlarınızı davet edin ve her projeye kimin erişeceğini seçin."
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "Projeler ve görevler",
        body: "Bir proje görevler içerir; bir görevin alt görevleri olabilir, derinlik sınırı yoktur."
      },
      "nouvelle-tache": {
        title: "Görev ekle",
        body: "Buradan bir görev oluşturun, başlık verin, ardından kartını tamamlayın."
      },
      "sous-tache": {
        title: "Alt görevler",
        body: "İlerlemeyi adım adım izlemek için bir görevi alt görevlere bölün."
      },
      assigner: {
        title: "Ata",
        body: "Görevi bir üyeye atayın: görevi kendi listesinde bulur."
      },
      echeance: {
        title: "Son tarih",
        body: "Bir son tarih belirleyin; geciken görevler işaretlenir."
      },
      priorite: {
        title: "Öncelik",
        body: "Ekibin nereden başlayacağını bilmesi için önemini belirtin."
      },
      description: {
        title: "Description",
        body: "İlk satır bir bakışta görünür; 'Daha fazla göster' geri kalanı açar."
      },
      vues: {
        title: "Görünümü değiştir",
        body: "Çalışma biçiminize göre Tablo (kanban) ve Liste görünümü arasında geçiş yapın."
      },
      reordonner: {
        title: "Yeniden düzenle",
        body: "Düzenleme modunda bir görevi yeniden sıralamak için sürükleyin veya düzeyini Yukarı / Aşağı ile değiştirin."
      },
      inviter: {
        title: "Üye davet et",
        body: "Meslektaşlarınızı e-postayla ekleyin. 5 kullanıcıyı aştığınızda çalışma alanı ücretli plana geçer."
      },
      acces: {
        title: "Erişim denetimi",
        body: "Bu projeyi kimin göreceğini seçin: tüm çalışma alanı veya yalnızca davet edilen üyeler."
      },
      idees: {
        title: "Fikirler",
        body: "İyileştirme fikirleri önerin ve oylayın; günlük görevlerden ayrıdır."
      },
      facturation: {
        title: "Plan ve faturalandırma",
        body: "Planınızı, faturalandırılan kullanıcıları ve faturalarınızı izleyin."
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "Dış paylaşım",
    sectionDesc: "Bu belgeye çalışma alanı dışından, güvenli bir bağlantıyla erişim verin.",
    toggleLabel: "Bağlantıyla paylaş",
    warning: "Bu bağlantıya sahip herkes, hesap olmadan bu belgeyi görüntüleyebilir ve indirebilir.",
    linkLabel: "Paylaşım bağlantısı",
    copy: "Kopyala",
    copied: "Bağlantı kopyalandı",
    regenerate: "Yeniden oluştur",
    regenerateConfirm: "Bağlantı yeniden oluşturulsun mu? Eski bağlantı hemen çalışmayı durduracak.",
    publicTitle: "Paylaşılan belge",
    publicSubtitle: "Paylaşılan belge",
    publicView: "Aç",
    publicDownload: "İndir",
    publicFootnote: "Bu belge getRIDA aracılığıyla sizinle paylaşıldı.",
  },
};

export default tr;
