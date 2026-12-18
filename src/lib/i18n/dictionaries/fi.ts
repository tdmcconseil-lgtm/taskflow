// Dictionnaire FI — généré depuis fi.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const fi: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "Kieli",
    yes: "Kyllä",
    no: "Ei"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — Projektien ja tehtävien hallinta tiimille",
        description: "getRIDA yhdistää projektit, tehtävät, keskustelut ja päätökset koko tiimille. Palvelu sijaitsee Euroopassa, 15 kieltä, edullinen perushinta. Aloita ilmaiseksi."
      },
      login: {
        title: "Kirjaudu sisään — getRIDA",
        description: "Kirjaudu getRIDA-työtilaasi hallitaksesi projekteja, tehtäviä, keskusteluja ja päätöksiä tiimisi kanssa."
      },
      signup: {
        title: "Luo tili — getRIDA",
        description: "Luo getRIDA-työtilasi ilmaiseksi ja yhdistä tiimisi projektit, tehtävät ja päätökset. Ei luottokorttia."
      },
      comparatifAsana: {
        title: "getRIDA vs Asana — vertailu",
        description: "getRIDA vai Asana? Vertaile hintaa, eurooppalaista palvelinsijaintia, ominaisuuksia ja tietojen suvereniteettia. Kokeile ilmaiseksi, ei korttia."
      },
      comparatifMonday: {
        title: "getRIDA vs monday.com — vertailu",
        description: "getRIDA vai monday.com? Vertaile käyttäjäpaikan hintaa, eurooppalaista palvelinsijaintia, ominaisuuksia ja suvereniteettia. Kokeile ilmaiseksi, ei korttia."
      },
      comparatifTrello: {
        title: "getRIDA vs Trello — vertailu",
        description: "getRIDA vai Trello? Vertaile hintaa, eurooppalaista palvelinsijaintia, alatehtäviä, näkymiä ja suvereniteettia. Kokeile ilmaiseksi, ei korttia."
      },
      comparatifNotion: {
        title: "getRIDA vs Notion — vertailu",
        description: "getRIDA vai Notion? Vertaile hintaa, eurooppalaista palvelinsijaintia, käyttövalmista tehtävienhallintaa ja suvereniteettia. Kokeile ilmaiseksi, ei korttia."
      },
      comparatifClickup: {
        title: "getRIDA vs ClickUp — vertailu",
        description: "getRIDA vai ClickUp? Vertaile hintaa, eurooppalaista palvelinsijaintia, yksinkertaisuutta ja tietojen suvereniteettia. Kokeile ilmaiseksi, ei korttia."
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "Vertaa getRIDAa Asanaan, monday.comiin, Trelloon, Notioniin ja ClickUpiin: hinta, eurooppalainen palvelinsijainti, suvereniteetti ja ominaisuudet. Kokeile ilmaiseksi."
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "Vertailut",
      otherTitle: "Muut vertailut",
      eyebrow: "Vertailu",
      heroTitle: "Projektinhallintaa tallennustilan hintaan — ja Euroopassa isännöitynä.",
      ctaTry: "Kokeile getRIDAa ilmaiseksi",
      ctaSee: "Katso vertailu",
      trust: [
        "Isännöity Euroopassa",
        "15 kieltä",
        "Ei luottokorttia",
        "Tallennustila mukana"
      ],
      tableEyebrow: "Kohta kohdalta",
      tableTitle: "getRIDA vs {rival}, kriteeri kriteeriltä",
      colCriterion: "Kriteeri",
      colAdvantage: "Etu",
      advEqual: "Tasapeli",
      rows: [
        {
          key: "prix",
          label: "Hinta käyttäjää kohden",
          getrida: "Edullinen perushinta, ensimmäiset käyttäjät ilmaiseksi"
        },
        {
          key: "hebergement",
          label: "Tietojen sijainti",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "Suvereniteetti ja vienti",
          getrida: "Tiedot hallinnassasi, viennin voi tehdä milloin tahansa"
        },
        {
          key: "sousTaches",
          label: "Sisäkkäiset alatehtävät",
          getrida: "Kyllä, rajaton sisäkkäisyys"
        },
        {
          key: "discussions",
          label: "Keskustelut ja päätökset",
          getrida: "Natiivisti osana projektia"
        },
        {
          key: "vues",
          label: "Edistyneet näkymät (aikajana, portfoliot)",
          getrida: "Lista- ja taulukkonäkymät"
        },
        {
          key: "automatisations",
          label: "Automaatiot ja integraatiot",
          getrida: "Suppea ekosysteemi"
        },
        {
          key: "langues",
          label: "Käyttöliittymän kielet",
          getrida: "15 kieltä"
        }
      ],
      whyTitle: "Miksi valita getRIDA eikä {rival}?",

      pickGetridaTitle: "Valitse getRIDA",
      pickIf: "jos…",
      pickGetrida: [
        "Haluat olennaisen maksamatta kovaa hintaa jo ensimmäisistä käyttäjistä alkaen.",
        "Eurooppalainen palvelinsijainti ja tietojen suvereniteetti ovat sinulle tärkeitä.",
        "Haluat yksinkertaisen työkalun, joka yhdistää tehtävät, keskustelut ja päätökset.",
        "Tiimisi työskentelee useilla kielillä (FR, EN, ES, DE, IT)."
      ],
      faqEyebrow: "Usein kysytyt kysymykset",
      faqTitle: "Ennen työkalun vaihtamista",
      finalTitle: "Kokeile getRIDAa muutamassa minuutissa",
      finalSub: "Aloita ilmaiseksi, ei luottokorttia. Tietosi Euroopassa, tiimisi omalla kielellään.",
      finalCtaCreate: "Luo oma työtilani",
      finalCtaDiscover: "Tutustu getRIDAan"
    },
    overview: {
      heroTitle: "getRIDA suurten projektinhallintatyökalujen rinnalla",
      heroSub: "Vertaa getRIDAa Asanaan, monday.comiin, Trelloon, Notioniin ja ClickUpiin tärkeimmillä kriteereillä: hinta, eurooppalainen palvelinsijainti, suvereniteetti, ominaisuudet ja kielet.",
      intro: "Yksi taulukko, josta näet getRIDAn aseman markkinoiden tärkeimpiin työkaluihin nähden. Pelaamme avoimin kortein: missä kilpailija on parempi, se kerrotaan. Kunkin sovelluksen yksityiskohdat löytyvät sen omalta sivulta, johon sarake linkittää.",
      tableTitle: "getRIDA vs tärkeimmät työkalut",
      advLegend: "Meripihkanvärinen merkki: kilpailija on tässä kriteerissä parempi.",
      selector: {
        label: "Vertaa getRIDAa työkaluun",
        slot2: "2. työkalu",
        slot3: "3. työkalu"
      },
      winBadge: "Etu",
      winLegend: "Vihreä: tässä kriteerissä paras työkalu.",
      footnote: "Vertailu on suuntaa-antava; tiedot ja hinnat on tarkistettu 24.11.2026 kunkin toimittajan virallisista lähteistä, ja ne voivat muuttua (tarjoukset, alueen mukaiset valuutat). Jokainen mainittu tuote on omistajayrityksensä tavaramerkki."
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "Asana on vankka vertailukohta. Mutta jos tiimisi haluaa olennaisen maksamatta kovaa hintaa, tietonsa Euroopassa ja käyttöliittymän 15 kielellä, getRIDA on tehty sinulle.",
        intro: "getRIDA ja Asana palvelevat samaa tarkoitusta: yhdistää tiimin projektit, tehtävät ja viestinnän. Asana tähtää suuriin organisaatioihin ja edistyneisiin työnkulkuihin; getRIDA tähtää tiimeille, jotka haluavat yksinkertaisen, suvereenin ja kohtuuhintaisen työkalun. Tässä kummankin vahvuudet rehellisesti.",
        cells: {
          prix: "Ilmainen enintään 2 käyttäjälle; sen jälkeen Starter 10,99 $ ja Advanced 24,99 $ käyttäjää kohden kuukaudessa (vuosilaskutus)",
          hebergement: "Oletuksena Yhdysvallat; EU-sijainti (Frankfurt) valinnaisena Enterprise+-tasolla",
          souverainete: "Vienti mahdollinen, tiedot oletuksena EU:n ulkopuolella",
          sousTaches: "Kyllä",
          discussions: "Kommentit tehtävissä",
          vues: "Aikajana, Gantt, portfoliot, kalenteri",
          automatisations: "Edistyneet säännöt ja laaja integraatiovalikoima",
          langues: "13 kieltä"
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
        h1: "getRIDA, Euroopassa isännöity vaihtoehto Asanalle",

        why: "Asana on rakennettu suurille organisaatioille ja edistyneille työnkuluille. Jos tiimisi haluaa ennen kaikkea koota tehtävät, keskustelut ja päätökset maksamatta huippuhintaa, getRIDA menee suoraan asiaan: ensimmäiset käyttäjät ilmaiseksi, sen jälkeen vähimmäishinta, rajattomasti sisäkkäisiä osatehtäviä ja tietosi isännöitynä Euroopassa. Saat yksinkertaisuutena ja datasuvereniteettina sen, mistä Asana veloittaa ominaisuuksilla, joita monet tiimit eivät käytä koskaan.",

        pickRivalTitle: "Valitse Asana",
        pickRival: [
          "Olet suuri organisaatio, jolla on monimutkaisia työnkulkuja.",
          "Tarvitset aikajanoja, portfolioita ja edistyneitä työkuormanäkymiä.",
          "Edistyneet automaatiot ovat prosessiesi ytimessä.",
          "Tarvitset laajan kolmansien osapuolten integraatioekosysteemin."
        ],
        faq: [
          {
            q: "Voinko siirtää projektini Asanasta?",
            a: "Kyllä. Luot projektisi uudelleen ja tuot tehtävät, sitten kutsut tiimisi. Tietosi pysyvät viennettävissä milloin tahansa ilman lukitusta."
          },
          {
            q: "Onko getRIDA todella halvempi?",
            a: "getRIDA käyttää kiinteää hintaa käyttäjää kohden, ja ensimmäiset käyttäjät ovat ilmaisia. Pienelle tiimille lasku on selvästi pienempi kuin Asanan maksullisessa paketissa."
          },
          {
            q: "Mitä menetän jättäessäni Asanan?",
            a: "Edistyneimmät näkymät, osan automaatioista ja laajan integraatiovalikoiman. Jos nämä ovat sinulle olennaisia, Asana on edelleen hyvä valinta — sanomme sen mieluummin ääneen."
          }
        ],
        footnote: "Vertailu on suuntaa-antava; Asanan hinnat USD:na, vuosilaskutus (lähde asana.com). Asana on omistajayrityksensä tavaramerkki."
      },
      monday: {
        name: "monday.com",
        heroSub: "monday.com on tehokas ja hyvin visuaalinen alusta. Mutta jos haluat olennaisen maksamatta kovaa käyttäjäpaikkakohtaista hintaa, tietosi Euroopassa ja ennustettavan laskun, getRIDA menee suoraan asiaan.",
        intro: "monday.com on monikäyttöinen Work OS, jota voi muokata loputtomasti sen marketplacen kautta. getRIDA tekee päinvastaisen valinnan: yksinkertainen, suvereeni ja edullisen perushinnan työkalu tiimeille, jotka haluavat edetä ilman monimutkaista rakennelmaa. Tässä vertailu ilman kiertelyä.",
        cells: {
          prix: "Ilmainen enintään 2 paikalle; sen jälkeen (Work Management -paketti) Basic 9 €, Standard 12 € ja Pro 19 € paikkaa kohden kuukaudessa (vuosilaskutus, vähintään 3 paikkaa)",
          hebergement: "Oletuksena Yhdysvallat; EU-tietoalue (Frankfurt) saatavilla",
          souverainete: "Vienti mahdollinen; tiukka EU-sijainti vain EU:ssa isännöidyssä Enterprise-paketissa (Standard/Pro: tiedot voivat olla EU:n ulkopuolella)",
          sousTaches: "Kyllä, enintään 4 aliosatasoa",
          discussions: "Päivitysketju ja kommentit kohteittain",
          vues: "Kanban ja taulukko; aikajana/Gantt ja kalenteri Standardista alkaen",
          automatisations: "Automaatiot ja integraatiot mitataan toimintoina kuukaudessa; yli 850 sovellusta",
          langues: "15 kieltä"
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
        h1: "getRIDA, kustannukset kurissa pitävä vaihtoehto monday.comille",

        why: "monday.com vakuuttaa muokattavuudellaan, mutta laskuttaa käyttäjäpaikoittain (vähintään kolme), ja lasku kasvaa nopeasti. getRIDA antaa ensimmäiset käyttäjät ilmaiseksi, soveltaa sen jälkeen vähimmäishintaa ja kokoaa tehtävät, keskustelut ja päätökset valmiiksi yhteen rakentamatta monimutkaista koneistoa. Tietosi pysyvät Euroopassa ja ovat vietävissä milloin tahansa, kun taas monday.comin tiukka EU-sijainti riippuu tilauksesta.",

        pickRivalTitle: "Valitse monday.com",
        pickRival: [
          "Haluat hyvin visuaalisen ja erittäin muokattavan alustan.",
          "Haluat työkalut useille toiminnoille (projektit, CRM, markkinointi) samaan paikkaan.",
          "Aikajanat, kojelaudat ja edistyneet työkuormanäkymät ovat tärkeitä.",
          "Luotat laajaan sovellusten ja integraatioiden marketplaceen."
        ],
        faq: [
          {
            q: "Eikö monday.com ole kattavampi?",
            a: "Kyllä, toiminnallisen laajuuden ja muokattavuuden osalta. getRIDA valitsee tietoisesti toisin: tehdä olennainen erittäin hyvin ilman asetuksia ja paikkakohtaisesti nousevia kustannuksia."
          },
          {
            q: "Maksanko vähemmän getRIDAlla?",
            a: "Todennäköisesti. monday.com laskuttaa paikkakohtaisesti vähintään 3 paikasta; getRIDA tarjoaa ensimmäiset käyttäjät ilmaiseksi ja käyttää edullista perushintaa."
          },
          {
            q: "Entä tietoni?",
            a: "getRIDAssa ne ovat oletuksena Euroopassa ja viennettävissä milloin tahansa. monday.comissa EU-alue on olemassa, mutta täydellinen sijainti riippuu paketista."
          }
        ],
        footnote: "Suuntaa-antava vertailu; monday.comin hinnat tarkistettu 24.11.2026, vuosilaskutus, näkyvyys alueen mukaan (lähde monday.com). monday.com on omistajayrityksensä tavaramerkki."
      },
      trello: {
        name: "Trello",
        heroSub: "Trello loistaa kanbanin yksinkertaisuudella. Mutta kun haluat alatehtäviä, jäsenneltyjä keskusteluja ja tiedot Euroopassa, getRIDA ottaa vastuun ilman hintaluokan vaihtumista.",
        intro: "Trello (Atlassian-konserni) on tunnetuin kanban-työkalu: kortteja, listoja ja ei muuta — se on sen vahvuus. getRIDA on tarkoitettu tiimeille, jotka tarvitsevat hieman enemmän (alatehtävät, päätökset, suvereniteetti) siirtymättä monimutkaiseen kokonaisuuteen. Tässä kummankin vahvuudet.",
        cells: {
          prix: "Ilmainen enintään 10 taululle/10 yhteistyökumppanille; sen jälkeen Standard 5 $, Premium 10 $ ja Enterprise 17,50 $ käyttäjää kohden kuukaudessa (vuosilaskutus)",
          hebergement: "Yhdysvallat; ei EU-tietosijaintivaihtoehtoa",
          souverainete: "Vienti mahdollinen; tiedot isännöidään Yhdysvalloissa",
          sousTaches: "Litteät tarkistuslistat, ei natiiveja sisäkkäisiä alatehtäviä",
          discussions: "Kommentit korteissa",
          vues: "Kanban kaikille; kalenteri, aikajana ja taulukko Premiumista alkaen",
          automatisations: "Butler-automaatio mukana; yli 200 Power-Upia ja integraatiota",
          langues: "21 kieltä"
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
        h1: "getRIDA, vaihtoehto Trellolle osatehtävineen ja datasuvereniteetteineen",

        why: "Trello on täydellinen kevyeen kanbaniin, mutta paljastaa rajansa heti, kun tarvitset sisäkkäisiä osatehtäviä, jäsenneltyjä keskusteluja tai dataa Euroopassa. getRIDA on yhtä helppo ottaa käyttöön ja tarjoaa samalla rajattoman osatehtävien sisäkkäisyyden, projektiin koottuihin päätökset ja eurooppalaisen isännöinnin oletuksena, hintaportaasta toiseen siirtymättä.",

        pickRivalTitle: "Valitse Trello",
        pickRival: [
          "Tarpeesi mahtuvat kokonaan yksinkertaiseen kanban-tauluun.",
          "Haluat aloittaa muutamassa minuutissa ilman oppimiskäyrää.",
          "Käytät jo Atlassian-ekosysteemiä (Jira, Confluence).",
          "Arvostat Trellon marketplacen lukuisia Power-Upeja."
        ],
        faq: [
          {
            q: "Eikö Trello ole yksinkertaisempi?",
            a: "Pelkässä kanbanissa kyllä. getRIDA pysyy yksinkertaisena mutta lisää sen, mitä Trellosta puuttuu nopeasti: sisäkkäiset alatehtävät sekä projektiin yhdistetyt keskustelut ja päätökset."
          },
          {
            q: "Ovatko tietoni Euroopassa?",
            a: "getRIDAssa kyllä, oletuksena. Trello isännöi tiedot Yhdysvalloissa eikä tarjoa EU-sijaintia."
          },
          {
            q: "Saanko edistyneet näkymäni takaisin?",
            a: "Trellon kalenteri-, aikajana- ja taulukkonäkymät ovat maksullisia (Premium). getRIDA tarjoaa lista- ja taulukkonäkymät; edistyneimmät näkymät jäävät Trellon puolelle."
          }
        ],
        footnote: "Suuntaa-antava vertailu; Trellon hinnat tarkistettu 24.11.2026, vuosilaskutus, USD:na, näkyvyys alueen mukaan (lähde trello.com / atlassian.com). Trello on omistajayrityksensä tavaramerkki."
      },
      notion: {
        name: "Notion",
        heroSub: "Notion on harvinaisen joustava työtila. Mutta projektien hallintaan kaikki on rakennettava itse. getRIDA tekee työn heti avattaessa, tiedot Euroopassa ja käyttöliittymä 15 kielellä.",
        intro: "Notion loistaa dokumentoinnissa ja räätälöidyissä tietokannoissa. Vastapainona projektinhallinta on siinä askartelua (alatehtävät, näkymät ja seuranta rakennetaan itse). getRIDA on käyttövalmis tehtäviin ja tiimeille. Tässä rehellinen vertailu.",
        cells: {
          prix: "Ilmainen (rajaton määrä jäseniä); sen jälkeen Plus 9,50 € ja Business 19,50 € jäsentä kohden kuukaudessa",
          hebergement: "Oletuksena Yhdysvallat; EU-sijainti (Frankfurt) vain Enterprise-tasolla",
          souverainete: "Vienti mahdollinen; EU-sijainti vain Enterprisessa",
          sousTaches: "Määritettävän tietokannan kautta (aliosat)",
          discussions: "Kommentit sivuilla",
          vues: "Taulukko, lista, kanban, kalenteri, galleria, aikajana",
          automatisations: "Painikkeet (kaikissa paketeissa), perusautomaatiot (maksullinen), julkinen API",
          langues: "22 kieltä"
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
        h1: "getRIDA, projektivalmis vaihtoehto Notionille",

        why: "Notion on mahtava työtila, mutta projektinhallinta on rakennettava siihen käsin. getRIDA tekee työn heti: sisäkkäiset osatehtävät, tiimin seuranta ja valmiit näkymät ilman tietokantojen kokoamista. Ja tietosi ovat oletuksena Euroopassa, kun taas Notion varaa EU-sijainnin Enterprise-tilaukselleen.",

        pickRivalTitle: "Valitse Notion",
        pickRival: [
          "Haluat dokumenttitilan ja räätälöidyt tietokannat.",
          "Pidät siitä, että muokkaat kaiken itse, tyhjästä sivusta alkaen.",
          "Tiimin wiki on yhtä tärkeä kuin tehtävien seuranta.",
          "Hyväksyt näkymien ja projektiseurannan määrittämisen itse."
        ],
        faq: [
          {
            q: "Eikö Notion jo tee kaiken tämän?",
            a: "Kun sen rakentaa itse, kyllä. getRIDA tarjoaa käyttövalmiin tehtävienhallinnan ilman tietokantojen ja relaatioiden rakentamista."
          },
          {
            q: "Notionin ilmainen paketti on antelias, eikö?",
            a: "Kyllä, rajattomalla jäsenmäärällä. Mutta todelliseen tiimiseurantaan automaatiot ja EU-sijainti vaativat pian maksullisen paketin tai Enterprisen."
          },
          {
            q: "Ovatko tietoni Euroopassa?",
            a: "getRIDAssa oletuksena. Notionissa EU-sijainti (Frankfurt) on varattu Enterprise-paketille."
          }
        ],
        footnote: "Suuntaa-antava vertailu; Notionin hinnat tarkistettu 24.11.2026, euroina (lähde notion.com). Notion on omistajayrityksensä tavaramerkki."
      },
      clickup: {
        name: "ClickUp",
        heroSub: "ClickUp kasaa ominaisuuksia. getRIDA veikkaa päinvastoin: olennainen heti, ilman oppimiskäyrää, tiedot Euroopassa ja edullinen perushinta.",
        intro: "ClickUp on erittäin kattava kaikki yhdessä -työkalu (tehtävät, dokumentit, taulut, tavoitteet, chat). Rikkauden kääntöpuoli: käyttöönotto koetaan usein jyrkäksi. getRIDA tähtää suvereeniin yksinkertaisuuteen. Tässä kummankin vahvuudet.",
        cells: {
          prix: "Ilmainen (rajaton määrä jäseniä); sen jälkeen Core 12 $, Business 25 $ ja Max 120 $ käyttäjää kohden kuukaudessa (vuosilaskutus, USD), lisäksi Enterprise tarjouksen mukaan",
          hebergement: "Isännöity AWS:ssä; EU-sijainti (Irlanti) vain Enterprisessa, ilman lisämaksua",
          souverainete: "Vienti mahdollinen; EU-sijainti vain Enterprisessa",
          sousTaches: "Kyllä, enintään 7 tasoa",
          discussions: "Kommentit ja sisäänrakennettu chat",
          vues: "Erittäin monia: lista, taulukko, kalenteri, Gantt, työkuorma…",
          automatisations: "Natiivit automaatiot; yli 1000 integraatiota",
          langues: "6 kieltä (mukana FR, EN, ES, DE, IT)"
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
        h1: "getRIDA, vaihtoehto ClickUpille ilman monimutkaisuutta",

        why: "ClickUp kasaa ominaisuuksia päällekkäin sellaisen oppimiskäyrän hinnalla, jota monet pitävät jyrkkänä. getRIDA panostaa päinvastaiseen: olennainen heti käyttövalmiina, rajattomasti sisäkkäisiä osatehtäviä, 15 kielen käyttöliittymä ja tietosi Euroopassa ensimmäisestä päivästä alkaen, tasoja ja monimutkaisuutta kasaamatta.",

        pickRivalTitle: "Valitse ClickUp",
        pickRival: [
          "Haluat kaikki yhdessä -työkalun, joka kattaa mahdollisimman monta käyttötapausta.",
          "Erittäin edistyneet näkymät (Gantt, työkuorma) ovat välttämättömiä.",
          "Hyväksyt pidemmän käyttöönoton vastineeksi runsaudesta.",
          "Haluat dokumentit, taulut ja tavoitteet samaan työkaluun."
        ],
        faq: [
          {
            q: "Eikö ClickUpissa ole enemmän ominaisuuksia?",
            a: "On, selvästi. getRIDA tekee tietoisesti vähemmän, mutta ilman monimutkaisuutta: tiimisi pääsee töihin heti."
          },
          {
            q: "Onko getRIDA halvempi?",
            a: "Pienelle tiimille kyllä: ensimmäiset käyttäjät ovat ilmaisia ja hinta pysyy edullisena ilman ominaisuustasojen kasautumista."
          },
          {
            q: "Missä tietoni isännöidään?",
            a: "getRIDAssa Euroopassa oletuksena. ClickUpissa EU-sijainti (Irlanti) on varattu Enterprise-paketille."
          }
        ],
        footnote: "Suuntaa-antava vertailu; ClickUpin hinnat tarkistettu 24.11.2026, vuosilaskutus, tarjoukset mahdollisia (lähde clickup.com). ClickUp on omistajayrityksensä tavaramerkki."
      }
    }
  },
  update: {
    available: "Uusi versio on saatavilla.",
    reload: "Lataa uudelleen",
    later: "Myöhemmin"
  },
  auth: {
    loginSubtitle: "Kirjaudu sisään",
    signupSubtitle: "Luo tilisi",
    firstName: "Etunimi",
    lastName: "Sukunimi",
    optional: "(valinnainen)",
    email: "Email",
    password: "Salasana",
    passwordHint: "Vähintään 8 merkkiä.",
    signIn: "Kirjaudu sisään",
    createAccount: "Luo tili",
    noAccount: "Eikö sinulla ole vielä tiliä?",
    signUp: "Rekisteröidy",
    haveAccount: "Onko sinulla jo tili?",
    forgotPassword: "Unohtuiko salasana?",
    backHome: "Etusivu"
  },
  nav: {
    home: "Etusivu",
    tasks: "Tehtävät",
    discussions: "Discussions",
    events: "Tapahtumat",
    ideas: "Ideat",
    superadmin: "Alustan hallinta",
    logout: "Kirjaudu ulos",
    myApps: "Omat getRIDA-sovellukset",
    spaces: "Työtilat",
    newWorkspace: "Uusi työtila",
    noProject: "Ei projekteja"
  },
  pageTitles: {
    login: "Kirjautuminen",
    signup: "Rekisteröityminen",
    forgotPassword: "Unohtunut salasana",
    resetPassword: "Salasanan palautus",
    confirmEmail: "Sähköpostin vaihto",
    invitation: "Invitation",
    profile: "Profiilini",
    tasks: "Tehtäväni",
    discussions: "Discussions",
    events: "Tapahtumat",
    ideas: "Ideat",
    newIdea: "Uusi idea",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "Projektit",
    members: "Jäsenet",
    followed: "Seuraamani tehtävät",
    events: "Tapahtumat",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "Alatehtävät",
    conversation: "Conversation",
    decisions: "Päätökset",
    documents: "Documents",
    subscribers: "Tilaajat",
    activity: "Toiminta"
  },
  task: {
    title: "Otsikko",
    titlePlaceholder: "Esim. Kirjoita etusivu",
    description: "Description",
    optional: "(valinnainen)",
    assignee: "Vastuuhenkilö",
    nobody: "Ei kukaan",
    priority: "Prioriteetti",
    priorityLow: "Matala",
    priorityMedium: "Keskitaso",
    priorityHigh: "Korkea",
    status: "Tila",
    dueDate: "Määräpäivä",
    cancel: "Peruuta",
    newProject: "Uusi projekti",
    newSubtask: "Uusi alatehtävä",
    createProject: "Luo projekti",
    createSubtask: "Luo alatehtävä",
    access: "Projektin käyttöoikeus",
    accessRestricted: "Rajattu",
    accessRestrictedDesc: "luoja, ylläpitäjät ja alla valitut jäsenet.",
    accessWorkspace: "Koko työtila",
    accessWorkspaceDesc: "kaikki työtilan jäsenet.",
    allowedMembers: "Sallitut jäsenet (jos rajattu):",
    projectsList: "Tähän työtilaan liittyvien projektien luettelo.",
    noProjects: "Ei projekteja. Luo ensimmäinen aloittaaksesi.",
    subscribe: "Tilaa",
    subscribed: "Tilattu",
    edit: "Muokkaa",
    projectMembers: "Projektin jäsenet",
    attachToProject: "Siirrä projektin alle…",
    unassigned: "Ei vastuuhenkilöä",
    noDescription: "Ei kuvausta.",
    prefixProject: "Projekti",
    prefixTask: "Tehtävä",
    viewBoard: "Kanban",
    viewList: "Lista",
    viewTree: "Puunäkymä",
    viewStructure: "Structure",
    viewLabel: "Näkymä",
    structureDepthLabel: "Näytettävät tasot",
    goUp: "Siirrä ylöspäin",
    treeTaskCol: "Tehtävä",
    treeOpenSubtasks: "Keskeneräiset alatehtävät",
    treeOpenSubSubtasks: "Keskeneräiset ala-alatehtävät",
    noTasks: "Ei tehtäviä",
    dropHere: "Pudota tehtävä tähän",
    subtaskWord: "alatehtävä",
    subtasksWord: "alatehtävää",
    dragToReorder: "Vedä järjestääksesi uudelleen",
    showMore: "Näytä lisää",
    showLess: "Näytä vähemmän",
    attachments: "Liitteet",
    addSubtask: "Lisää alatehtävä",
    save: "Tallenna",
    deleteHint: "Poista tämä tehtävä pysyvästi.",
    subscribeTitle: "Tilaa",
    unsubscribeTitle: "Peruuta tilaus",
    noTasksInProject: "Tässä projektissa ei ole tehtäviä. Luo ensimmäinen.",
    noSubtasks: "Ei alatehtäviä.",
    chatEmpty: "Ei viestejä. Aloita keskustelu.",
    deleteTaskTitle: "Poista tehtävä",
    confirmDelete: "Poistetaanko?",
    delete: "Poista"
  },
  status: {
    TODO: "Tekemättä",
    IN_PROGRESS: "Käynnissä",
    DONE: "Valmis"
  },
  priority: {
    LOW: "Matala",
    MEDIUM: "Keskitaso",
    HIGH: "Korkea"
  },
  export: {
    button: "Vie",
    colName: "Nimi",
    colLevel: "Taso",
    colPriority: "Importance",
    colDueDate: "Päättymispäivä",
    colAssignee: "Vastuuhenkilö",
    colStatus: "Tila"
  },
  search: {
    open: "Hae",
    close: "Sulje haku",
    placeholder: "Hae hakusanalla…",
    scope: "Haku kohteessa {task} ja sen alatasoilla",
    scopeWorkspace: "Haku työtilassa {name} ja kaikessa sen sisällössä",
    history: "Viimeisimmät haut",
    historyEmpty: "Ei viimeisimpiä hakuja",
    results: "{n} tulosta",
    noResults: "Ei tuloksia",
    loading: "Haetaan…",
    typeSubtask: "Alatehtävä",
    typeComment: "Discussion",
    typeDecision: "Päätös",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "Hei",
    overview: "Tässä yleiskatsaus työhösi.",
    myTasks: "Tekemättömät tehtäväni",
    noMyTasks: "Sinulle ei ole tällä hetkellä osoitettu tehtäviä.",
    showProjects: "Näytä projektini",
    myWorkspaces: "Työtilani",
    newWorkspace: "Uusi työtila",
    noWorkspaces: "Ei aktiivisia työtiloja. Luo ensimmäinen aloittaaksesi.",
    archivedWorkspaces: "Arkistoidut työtilat",
    archivedOn: "Arkistoitu",
    unarchive: "Palauta arkistosta",
    delete: "Poista",
    projectWord: "projekti",
    projectsWord: "projektia",
    memberWord: "jäsen",
    membersWord: "jäsentä",
    welcomeTitle: "Tervetuloa getRIDAan 🎉",
    welcomeDesc: "Aloita luomalla ensimmäinen työtilasi. Valitset ensin paketin, ja sen jälkeen voit lisätä projekteja, tehtäviä ja yhteistyökumppaneita.",
    createFirst: "Luo oma työtilani"
  },
  profile: {
    back: "Etusivu",
    title: "Profiilini",
    photo: "Photo",
    identity: "Henkilötiedot",
    tabLogin: "Kirjautuminen",
    language: "Kieli",
    email: "Sähköpostiosoite",
    password: "Salasana",
    savedProfile: "Profiili päivitetty.",
    passwordChanged: "Salasana vaihdettu.",
    emailSent: "Vahvistusviesti on lähetetty uuteen osoitteeseen. Vahvista napsauttamalla saamaasi linkkiä.",
    emailChanged: "Sähköpostiosoitteesi on vaihdettu.",
    notifications: "Notifications",
    notifSaved: "Ilmoitusasetukset tallennettu.",
    photoChoose: "Valitse kuva",
    photoChange: "Vaihda kuva",
    photoHint: "JPEG, PNG tai WebP. Enintään 2 Mt.",
    photoSave: "Tallenna",
    photoSaving: "Tallennetaan…",
    photoRemove: "Poista",
    photoAlt: "Kuvan esikatselu"
  },
  members: {
    list: "Tähän työtilaan liittyvien jäsenten luettelo.",
    listAdminNote: "Vain työtilan ylläpitäjät voivat lisätä jäseniä",
    seatUsage: "{used} / {max} paikkaa varattu",
    perMemberCost: "Kukin aktiivinen jäsen: {price} / kk",
    billedUserMonthWarning: "{free} ensimmäistä käyttäjää ovat ilmaisia. Sen jälkeen jokainen lisätty jäsen lasketaan täyshintaiseksi laskutettavaksi käyttäjäkuukaudeksi, vaikka hän olisi aktiivinen vain hetken ja vaikka hänet poistettaisiin käytöstä heti sen jälkeen.",
    invite: "Kutsu jäsen",
    you: "(sinä)",
    deactivated: "poistettu käytöstä",
    creator: "(luoja)",
    modify: "Muokkaa",
    doneEditing: "Valmis",
    back: "Takaisin",
    roleUser: "Käyttäjä",
    roleAdmin: "Ylläpitäjä",
    pendingInvitations: "Odottavat kutsut",
    expired: "Vanhentunut",
    pendingExpires: "Odottaa · vanhenee",
    cancel: "Peruuta",
    resend: "Lähetä uudelleen",
    invitationSent: "Kutsusähköposti on lähetetty osoitteeseen",
    memberAdded: "Jäsen lisätty suoraan työtilaan:",
    emailLabel: "Henkilön sähköposti",
    emailPlaceholder: "henkilo@esimerkki.fi",
    emailHint: "Jos hänellä on jo tili, hänet lisätään heti. Muussa tapauksessa hän saa sähköpostin, jossa häntä kutsutaan luomaan tili.",
    roleLabel: "Rooli",
    roleHint: "Ylläpitäjä voi kutsua jäseniä, poistaa heitä käytöstä ja hallita heidän rooliaan.",
    sendInvitation: "Lähetä kutsu",
    reactivate: "Aktivoi uudelleen",
    deactivate: "Poista käytöstä"
  },
  workspace: {
    prefix: "Työtila:",
    archive: "Arkistoi",
    administration: "Administration",
    administrationDesc: "Hallitse tätä työtilaa.",
    adminEnoughAdmins: "Muista pitää työtilassa useita ylläpitäjiä: näin sitä voi hallita, vaikka yksi heistä ei olisi tavoitettavissa.",
    tabPlan: "Paketti",
    tabAccess: "Käyttöoikeudet",
    tabIdentity: "Tunnistetiedot",
    tabUsage: "Käyttö",
    tabBilling: "Laskutus",
    tabGuide: "Käyttöohje",
    adminMode: "Ylläpitotila",
    exitAdmin: "Poistu ylläpitotilasta",
    exit: "Poistu",
    archiveSectionTitle: "Arkistointi",
    archiveSectionDesc: "Arkistointi piilottaa työtilan poistamatta sen tietoja. Arkistoitu työtila voidaan palauttaa tai poistaa pysyvästi.",
    archivedBanner: "Tämä työtila on arkistoitu — se on piilotettu aktiivisten työtilojen luettelosta.",
    archiveWarning: "Arkistoidut työtilat poistetaan kuukauden kuluttua.",
    archiveConfirmQuestion: "Vahvistetaanko tämän työtilan arkistointi?",
    archiveConfirm: "Kyllä, arkistoi",
    archiveCancel: "Peruuta",
    archivedConfirmation: "Tämä työtila on arkistoitu. Löydät sen ja voit aktivoida sen uudelleen etusivulta.",
    unarchive: "Palauta arkistosta",
    deletePermanently: "Poista pysyvästi",
    followedDesc: "Tämän työtilan tehtävät, jotka olet tilannut (👁).",
    followedEmpty: "Et seuraa yhtään tehtävää tässä työtilassa.",
    eventsDesc: "Viimeaikaiset muutokset tämän työtilan tehtävissä, jotka olet tilannut, uusimmasta vanhimpaan.",
    eventsEmpty: "Tässä työtilassa ei ole tapahtumia.",
    discussionsDesc: "Tämän työtilan tehtävien keskustelut, joihin on tullut viesti tilaajana ollessasi.",
    discussionsEmpty: "Tässä työtilassa ei ole keskusteluja.",
    notFollowing: "(ei enää seurattu)",
    rename: "Nimeä työtila uudelleen",
    renameSave: "Vahvista",
    renameCancel: "Peruuta",
    renameEmpty: "Anna nimi."
  },
  identity: {
    desc: "Tähän työtilaan liittyvän yrityksen tiedot.",
    legalName: "Yrityksen nimi",
    siret: "SIRET",
    vatNumber: "EU-arvonlisäverotunniste",
    addressLine1: "Osoite",
    postalCode: "Postinumero",
    city: "Kaupunki",
    country: "Maa",
    contactEmail: "Yhteyssähköposti",
    phone: "Puhelin",
    optional: "(valinnainen)",
    save: "Tallenna",
    saved: "Tiedot tallennettu."
  },
  usage: {
    desc: "Tämän työtilan käyttö verrattuna paketin rajoihin.",
    plan: "Paketti",
    changePlan: "Muuta tilausta",
    applyChange: "Vahvista muutos",
    cancel: "Peruuta",
    maxSeatsLive: "Sallittu paikkojen enimmäismäärä: {seats}",
    currentMembersLive: "Aktiiviset jäsenet: {n}",
    capRequired: "Määritä budjettikatto tälle maksulliselle paketille.",
    seatsOverWarning: "Nykyisellä {m} aktiivisella jäsenellä budjettikattosi tulisi olla vähintään {min} valitussa paketissa. Nosta kattoa, valitse pienempi paketti tai poista aktiivisia käyttäjiä.",
    seatsOverWarningFree: "FREE-paketti on rajattu {seats} käyttäjään, mutta sinulla on {m} aktiivista jäsentä. Siirry maksulliseen pakettiin tai poista aktiivisia käyttäjiä.",
    seatsOk: "Asetukset kelvolliset — {seats} paikkaa sallittu {m} aktiiviselle jäsenelle.",
    planErrorCapUnset: "Siirtyäksesi pakettiin {plan} määritä ensin alla budjettikatto, joka kattaa {n} jäsentäsi.",
    planErrorSeatLimit: "{n} jäsentäsi ylittäisivät nykyisen katon paketissa {plan}. Nosta kattoa alla (tai vähennä jäsenten määrää).",
    planRecapDesc: "Nykyinen pakettisi ja mitä se sisältää.",
    capChosen: "Olet valinnut seuraavan katon: {cap} kuukaudessa.",
    capChosenEditPrefix: "Olet valinnut seuraavan katon:",
    capChosenEditSuffix: "€ kuukaudessa",
    capMonthlyLabel: "Kuukausittainen maksukatto",
    perMonth: "kuukaudessa",
    usersMax: "enintään {n} käyttäjää",
    usersMaxUnlimited: "Rajaton määrä käyttäjiä",
    includes: "Sisältyy tähän pakettiin",
    members: "Jäsenet",
    projects: "Projektit",
    storage: "Tallennustila",
    perUser: "käyttäjää kohden",
    pendingInvites: "Odottavat kutsut",
    unlimited: "rajaton",
    nearLimit: "Lähestyt pakettisi rajaa kohteissa: {items}. Harkitse tilauksen päivittämistä.",
    pendingPlanNotice: "Muutos pakettiin {plan} tallennettu: se otetaan huomioon seuraavassa yöajossa.",
    activatePlan: "Aktivoi paketti",
    activateImmediateNote: "Paketti tulee voimaan heti, kun katto on asetettu ja kortti tallennettu.",
    planErrorNoCard: "Aktivoidaksesi paketin {plan} tallenna ensin maksukortti alle."
  },
  billingInfo: {
    title: "Näin laskutus toimii",
    intro: "Työtilasi laskutetaan käytön mukaan: maksat vain sitä käyttävistä henkilöistä, ja summa pysyy hallinnassasi.",
    budgetTitle: "Asetat itse budjettikattosi",
    budgetBody: "Maksullisessa paketissa paikkojen määrää ei rajoiteta. Välttääksesi ikävät yllätykset määrität itse kuukausittaisen enimmäissumman: se muuntuu laskutettavien paikkojen enimmäismääräksi. Niin kauan kuin kattoa ei ole määritetty, uusia jäseniä ei voi lisätä. Voit nostaa tai laskea sitä milloin tahansa.",
    points: [
      {
        title: "Yksi lasku kuukaudessa",
        body: "Kuukauden käyttö lasketaan yhteen, ja yksi lasku kattaa sen jälkikäteen. Mitään ei veloiteta, kun lisäät jäsenen."
      },
      {
        title: "Yksikkö: käyttäjäkuukausi",
        body: "Jokainen, jolla on ollut paikka edes hetken kuukauden aikana, lasketaan yhdeksi yksiköksi täyteen hintaan (ei suhteutusta). Sama käyttäjä lasketaan vain kerran, vaikka hänet lisättäisiin ja poistettaisiin useita kertoja."
      },
      {
        title: "5 ensimmäistä ovat ilmaisia",
        body: "5 käyttäjän ilmaiskiintiö koskee kaikkia paketteja: maksat vain viidennen käyttäjän jälkeisistä käyttäjistä. Enintään 5 hengen tiimi ei maksa mitään."
      },
      {
        title: "Hinnat",
        body: "Ilmainen: 0 €. PRO: 3 € käyttäjää ja kuukautta kohden 5 käyttäjän jälkeen. BUSINESS: 6 € käyttäjää ja kuukautta kohden 5 käyttäjän jälkeen."
      },
      {
        title: "Ilmainen paketti",
        body: "Enintään 5 jäsentä, ilman laskua. Sen jälkeen siirry maksulliseen pakettiin."
      },
      {
        title: "Tiimin vaihtuvuus",
        body: "Jäsenen poistaminen käytöstä vapauttaa paikan heti: voit lisätä toisen ylittämättä kattoasi."
      },
      {
        title: "Saat aina ennakkotiedon ennen maksua",
        body: "Jokaisen lisäyksen yhteydessä näytämme vaikutuksen laskuun ja jäljellä olevaan budjettiin. Yhteenvedon voi tarkistaa milloin tahansa, ja sähköposti muistuttaa muutama päivä ennen eräpäivää."
      },
      {
        title: "Maksu",
        body: "Maksullisissa paketeissa tarvitaan voimassa oleva kortti. Jos maksu epäonnistuu, saat muistutuksen ja aikaa korjata asia; tietojasi ei koskaan poisteta."
      }
    ],
    notActive: "Laskutusta ei ole vielä otettu käyttöön: tällä sivulla kuvataan sen toiminta.",
    estimateTitle: "Kuluvan kuukauden arvioitu kustannus",
    estimateAmount: "{amount} tässä kuussa",
    estimateUsers: "{n} laskutettavaa käyttäjää toistaiseksi",
    estimateHint: "Arvio tämänhetkisellä tilanteella; se voi nousta, jos uusia jäseniä aktivoituu kuun loppuun mennessä.",
    estimateFree: "Ilmainen paketti: mitään summaa ei laskuteta.",
    paymentTitle: "Maksutapa",
    paymentNoCard: "Kuukausilaskujen veloitusta varten ei ole tallennettu korttia.",
    paymentCardOnFile: "Kortti on tallennettu; kuukausilaskut veloitetaan siltä automaattisesti.",
    paymentAdd: "Tallenna kortti",
    paymentUpdate: "Vaihda kortti",
    paymentHint: "Sinut ohjataan Stripen suojatulle sivulle; korttitietoja ei kulje getRIDAn kautta.",
    paymentRemove: "Poista kortti",
    paymentRemoveWarning: "Jos poistat kortin, työtila voidaan estää maksamattoman laskun vuoksi (maksamaton lasku keskeyttää työtilan)."
  },
  billing: {
    planChangePending: "Pakettimuutoksesi otetaan huomioon tänä yönä."
  },
  invoices: {
    listTitle: "Laskut",
    currentCycleRow: "Kuluva kuukausi",
    ongoing: "käynnissä",
    usersCount: "{n} laskutettavaa käyttäjää",
    estimatedAmount: "{amount} arvioitu",
    viewDetail: "Näytä tiedot",
    backToBilling: "Takaisin laskutukseen",
    currentCycleTitle: "Kuluva kuukausi",
    invoiceTitle: "Lasku",
    planLabel: "Paketti",
    amountLabel: "Summa",
    amountEstimatedLabel: "Arvioitu summa",
    usersLabel: "Laskutetut käyttäjät",
    statusLabel: "Tila",
    statusPending: "Odottaa",
    statusPaid: "Maksettu",
    statusOverdue: "Myöhässä",
    due: "Eräpäivä {date}",
    pay: "Maksa tämä lasku",
    payPageTitle: "Laskun maksu",
    paySimulation: "Esittely: maksu on simuloitu. Mitään summaa ei veloiteta — korttimaksu yhdistetään Stripeen myöhemmin.",
    payIntro: "Vahvista tämän laskun maksu.",
    payConfirm: "Maksa {amount}",
    payCancel: "Peruuta",
    lateFeeNotice: "Maksun viivästymisestä peritään voimassa olevan lakisääteisen koron mukaiset viivästyskorot sekä 40 euron kiinteä perintäkorvaus (yritysasiakkaat).",
    currentEstimateNote: "Arvio tämänhetkisellä tilanteella: lopullinen summa vahvistetaan kuukauden päättyessä.",
    usersSectionTitle: "Jakson aktiiviset käyttäjät",
    franchiseNote: "{free} ensimmäistä käyttäjää sisältyvät ilmaiseksi: {billed} laskutettu {active} aktiivisesta.",
    empty: "Jaksolla ei ole aktiivisia käyttäjiä.",
    anonymized: "Anonymisoitu tili",
    stillActive: "yhä aktiivinen"
  },
  suspended: {
    title: "Työtila keskeytetty",
    adminLead: "Yksi tai useampi kuukausilasku on erääntynyt ja maksamatta. Edellisen kuukauden lasku on maksettava, jotta tiimisi pääsy palautuu: maksa se suoraan alla, niin työtila aktivoituu heti uudelleen.",
    memberLead: "Pääsy tähän työtilaan on tilapäisesti keskeytetty: edellisen kuukauden laskua ei ole maksettu. Työtilan ylläpitäjän on maksettava se pääsyn palauttamiseksi — ota yhteyttä johonkuhun heistä alla.",
    invoicesTitle: "Erääntyneet laskut",
    overdueSince: "eräpäivä ylittynyt {date}",
    pay: "Maksa",
    adminsTitle: "Ylläpitäjät, joihin ottaa yhteyttä"
  },
  documents: {
    projectDocuments: "Projektin dokumentit",
    taskDocuments: "Documents",
    emptyProject: "Tässä projektissa ei ole dokumentteja.",
    emptyTask: "Tähän tehtävään ei ole liitetty dokumentteja.",
    upload: "Lataa",
    attachFromProject: "Liitä projektin dokumentti",
    detach: "Irrota",
    detachTitle: "Irrota tästä tehtävästä",
    add: "Lisää dokumentti"
  },
  projectMembers: {
    title: "Projektin jäsenet",
    backToProject: "Takaisin projektiin",
    creator: "Luoja",
    creatorAccessNote: "Täydet oikeudet (projektin luoja).",
    membersTitle: "Jäsenet",
    roleAdmin: "Ylläpitäjä",
    roleMember: "Jäsen",
    promote: "Ylennä ylläpitäjäksi",
    demote: "Alenna",
    remove: "Poista",
    addTitle: "Lisää jäseniä",
    addButton: "Lisää",
    addEmpty: "Kaikilla työtilan jäsenillä on jo pääsy projektiin.",
    visibilityTitle: "Projektin käyttöoikeus",
    currentlyRestricted: "Projekti on rajattu alla oleville jäsenille.",
    currentlyOpen: "Tämä projekti on avoin koko työtilalle.",
    openToWorkspace: "Avaa koko työtilalle",
    restrict: "Rajaa jäsenille",
    ownerRescue: "Lisää minut ylläpitäjäksi",
    ownerRescueHint: "Olet työtilan omistaja mutta et tämän projektin ylläpitäjä."
  },
  decisions: {
    projectDecisions: "Projektin päätökset",
    projectDecisionsDesc: "Päätökset, jotka on merkitty projektipäätöksiksi tämän projektin kaikissa tehtävissä.",
    noProjectDecisions: "Ei vielä projektipäätöksiä.",
    inTask: "kohteessa",
    taskDecisionsTop: "Tämän tehtävän päätökset",
    taskDecisions: "Päätökset",
    add: "Lisää",
    noDecisions: "Tällä tehtävällä ei ole päätöksiä.",
    unmarkTitle: "Poista nosto projektitasolle",
    markTitle: "Nosta tämä päätös projektitasolle",
    projectDecision: "Projektipäätös",
    markProjectDecision: "Merkitse projektipäätökseksi",
    deleteTitle: "Poista tämä päätös",
    delete: "Poista"
  },
  comments: {
    placeholder: "Kirjoita viesti… @ maininta, $ dokumentti.",
    save: "Tallenna",
    send: "Kommentoi",
    cancel: "Peruuta",
    edit: "Muokkaa",
    edited: "(muokattu)",
    editedOn: "Muokattu"
  },
  followers: {
    none: "Kukaan ei seuraa tätä tehtävää toistaiseksi.",
    countOne: "1 henkilö seuraa tätä tehtävää.",
    countMany: "{n} henkilöä seuraa tätä tehtävää.",
    addPerson: "Lisää henkilö…",
    add: "Lisää",
    you: "sinä"
  },
  activity: {
    none: "Ei toimintaa toistaiseksi.",
    created: "loi tämän tehtävän",
    statusChanged: "muutti tilaa:",
    priorityChanged: "muutti prioriteettia:",
    dueSet: "asetti määräpäiväksi {date}",
    dueRemoved: "poisti määräpäivän",
    dueChanged: "muutti määräpäivää: {from} → {to}",
    unassigned: "poisti vastuuhenkilön",
    reassigned: "vaihtoi vastuuhenkilön: {from} → {to}",
    assigned: "osoitti tehtävän henkilölle {name}",
    renamed: "nimesi uudelleen: ”{from}” → ”{to}”",
    descriptionChanged: "muokkasi kuvausta",
    subtaskAdded: "lisäsi alatehtävän ”{name}”",
    subtaskRemoved: "poisti alatehtävän ”{name}”",
    commentAdded: "kirjoitti viestin keskusteluun",
    mentioned: "mainitsi henkilön {name} keskustelussa",
    someone: "joku",
    modified: "muokkasi tehtävää",
    mentionedYou: "mainitsi sinut keskustelussa",
    updatedTask: "päivitti tämän tehtävän",
    updatedTaskWith: "päivitti tämän tehtävän:",
    and: "ja",
    aspectStatus: "tila",
    aspectPriority: "prioriteetti",
    aspectDueDate: "määräpäivä",
    aspectAssigned: "vastuuhenkilö",
    aspectTitle: "otsikko",
    aspectDescription: "description",
    aspectSubtaskAdded: "alatehtävä lisätty",
    aspectSubtaskRemoved: "alatehtävä poistettu",
    followerAdded: "lisäsi sinut seuraajaksi",
    decisionAdded: "lisäsi päätöksen",
    documentAdded: "lisäsi dokumentin ”{name}”",
    reparented: "siirsi tämän tehtävän: {from} → {to}",
    reparentedTo: "siirsi tämän tehtävän kohteen {to} alle",
    promotedToProject: "muutti tämän tehtävän projektiksi: {from} → {to}",
    promotedToProjectTo: "muutti tämän tehtävän projektiksi {to}",
    attachedToProject: "liitti tämän projektin toisen alle: {from} → {to}",
    attachedToProjectTo: "liitti tämän projektin kohteen {to} alle"
  },
  hierarchy: {
    editToggle: "Muokkaa hierarkiaa",
    editDone: "Valmis",
    editingBanner: "Hierarkian muokkaustila",
    promote: "Siirrä yksi taso ylös",
    promoteShort: "Ylös",
    promoteToProjectTitle: "Muuta projektiksi (luo uuden itsenäisen projektin)",
    promoteToProjectAdminOnly: "Vain projektin ylläpitäjä voi muuttaa tämän tehtävän projektiksi",
    attach: "Liitä toisen tehtävän alle",
    attachShort: "Liitä",
    attachToProjectShort: "Siirrä alas",
    attachNoSibling: "Ei saatavilla samantasoisia tehtäviä",
    attachPickSibling: "Liitä kohteen alle…",
    confirmTitle: "Siirrä hierarkiassa",
    subtreeFollows: "Mahdolliset alatehtävät siirtyvät mukana.",
    confirmMove: "Siirrä",
    moving: "Siirretään…"
  },
  promoteToProject: {
    title: "Muuta projektiksi",
    intro: "Tästä tehtävästä tulee itsenäinen projekti. Sen alatehtävät seuraavat mukana ja muodostavat tämän uuden projektin. Alla olevista henkilöistä tulee sen jäseniä; voit lisätä muita myöhemmin.",
    backToTask: "Takaisin tehtävään",
    alertTitle: "Olet luomassa uuden projektin",
    alertBody: "Tämä tehtävä poistuu projektista ”{project}” ja tulee itsenäiseksi projektiksi, jolla on omat jäsenensä ja omat käyttöoikeussääntönsä, joita hallinnoit erikseen.",
    membersTitle: "Uuden projektin jäsenet",
    roleAdmin: "Ylläpitäjä",
    roleMember: "Jäsen",
    warningTitle: "Huomaa",
    warningRestricted: "Henkilöt, jotka näkivät nämä tehtävät vain nykyisen projektin kautta ilman vastuuta niistä, eivät enää pääse niihin projektin erottamisen jälkeen.",
    warningWorkspace: "Nykyinen projekti on avoin koko työtilalle: muutoksen jälkeen vain yllä luetellut henkilöt näkevät nämä tehtävät. Muut työtilan jäsenet menettävät näkyvyyden niihin.",
    confirmButton: "Muuta projektiksi",
    confirming: "Muutetaan…"
  },
  attachToProject: {
    title: "Siirrä tämä projekti toisen projektin alle",
    backToProject: "Takaisin projektiin",
    intro: "”{source}” muuttuu kohteen ”{target}” osaksi. Sen käyttöoikeus ei enää riipu sen omista jäsenistä vaan vastaanottavan projektin jäsenistä.",
    pickIntro: "Valitse projekti, jonka alle ”{project}” sijoitetaan. Ehdotetaan vain projekteja, joita ylläpidät tässä työtilassa.",
    pickEmpty: "Ei vastaanottavia projekteja: sinun on oltava toisen tämän työtilan projektin ylläpitäjä.",
    pickSelect: "Valitse",
    targetLabel: "Vastaanottava projekti",
    changeTarget: "Vaihda vastaanottavaa projektia",
    workspaceNoticeTitle: "Huomaa",
    workspaceNoticeBody: "”{source}” oli avoin koko työtilalle. Kun se on sijoitettu kohteen ”{target}” alle, se ei enää ole: se noudattaa jatkossa kohteen ”{target}” käyttöoikeuksia.",
    blockersTitle: "Siirto estetty: joiltakin poistuisi pääsy",
    blockersBody: "Alla olevilla henkilöillä on pääsy kohteeseen ”{source}” (vastuuhenkilöt, jäsenet tai luoja) mutta ei kohteeseen ”{target}”. Tämä siirto poistaisi heidän pääsynsä. Lisää heidät ensin kohteeseen ”{target}” tai poista heidät kohteesta ”{source}” ja yritä uudelleen.",
    blockerReason: "ei pääsyä kohteeseen ”{target}”",
    exposureTitle: "Vastaanottavan projektin tiimi saa tietää tästä projektista",
    exposureBody: "Kun ”{source}” sijoitetaan kohteen ”{target}” alle, alla olevat henkilöt — joilla on pääsy kohteeseen ”{target}” mutta ei vielä kohteeseen ”{source}” — näkevät jatkossa sen koko sisällön.",
    exposureEmpty: "Kukaan uusi ei saa pääsyä: vastaanottavan projektin tiimillä on jo pääsy tähän projektiin.",
    confirmButton: "Siirrä tämä projekti",
    confirming: "Siirretään…",
    blockedHint: "Painike on pois käytöstä, kunnes kenenkään pääsy ei enää poistuisi.",
    errNotAProject: "Vain projektin (juuritehtävän) voi siirtää toisen projektin alle.",
    errTargetNotProject: "Vastaanottavaa projektia ei löydy tai se ei ole projekti.",
    errCycle: "Projektia ei voi siirtää itsensä alle.",
    errCrossWorkspace: "Molempien projektien on kuuluttava samaan työtilaan.",
    errNotProjectAdmin: "Sinun on oltava sekä lähtöprojektin että vastaanottavan projektin ylläpitäjä.",
    errBlocked: "Siirto ei onnistu: joiltakin poistuisi pääsy. Ratkaise esteet ja yritä uudelleen."
  },
  events: {
    title: "Tapahtumat",
    desc: "Viimeaikaiset muutokset seuraamissasi tehtävissä (👁), uusimmasta vanhimpaan. Seuraa tehtävää nähdäksesi sen päivitykset täällä.",
    empty: "Ei vielä tapahtumia. Seuraa tehtävää saadaksesi tiedon sen muutoksista.",
    hideMine: "Piilota omat toimintoni"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "Ei keskusteluja. Seuraa tehtävää tai kirjoita viesti, niin keskustelut ilmestyvät tänne."
  },
  filters: {
    reset: "Nollaa suodattimet"
  },
  sort: {
    by: "Lajittelu",
    asc: "Nouseva",
    desc: "Laskeva",
    task: {
      echeance: "Määräpäivä",
      priorite: "Prioriteetti",
      titre: "Otsikko",
      creation: "Luontipäivä",
      statut: "Tila",
      assigne: "Vastuuhenkilö"
    },
    discussion: {
      activite: "Viimeisin toiminta",
      creation: "Luontipäivä",
      titre: "Otsikko"
    },
    event: {
      date: "Date",
      titre: "Otsikko"
    }
  },
  descriptionReveal: {
    show: "Näytä kuvaus",
    hide: "Piilota kuvaus",
    more: "Näytä lisää",
    less: "Näytä vähemmän"
  },
  newWorkspace: {
    back: "Etusivu",
    title: "Uusi työtila",
    nameLabel: "Työtilan nimi",
    namePlaceholder: "Esim. Markkinointitiimi",
    planLabel: "Paketti",
    planHint: "Voit muuttaa sitä myöhemmin työtilan hallinnassa.",
    planStep: "Valitse pakettisi",
    create: "Luo työtila"
  },
  deleteWorkspace: {
    title: "Poista työtila",
    warning: "Tätä toimintoa ei voi perua. Kun ”{name}” poistetaan, kaikki sen sisältö poistuu pysyvästi:",
    projects: "Projektit",
    subtasks: "Alatehtävät",
    members: "Jäsenet",
    pendingInvitations: "Odottavat kutsut",
    lossWarning: "Kaikki yllä olevat tehtävät ja projektit menetetään eikä niitä voi palauttaa.",
    confirmPrompt: "Vahvista kirjoittamalla työtilan nimi:",
    deleting: "Poistetaan…",
    deleteButton: "Poista tämä työtila pysyvästi"
  },
  documentPage: {
    file: "Tiedosto",
    maxSize: "Enintään 10 Mt.",
    dropHint: "Vedä tiedosto tähän tai valitse tiedosto",
    simpleName: "Yksinkertaistettu nimi",
    optional: "(valinnainen)",
    namePlaceholder: "Oletuksena: tiedoston nimi",
    upload: "Lataa",
    rename: "Nimeä uudelleen",
    deleteConfirm: "Poistetaanko tämä dokumentti? Se poistetaan kaikista siihen liitetyistä tehtävistä.",
    delete: "Poista",
    download: "Lataa koneelle",
    uploadedBy: "Lataaja",
    uploadedOn: "Latauspäivä",
    size: "Koko",
    linkedTasks: "Liitetyt tehtävät",
    noLinks: "Tätä dokumenttia ei ole liitetty mihinkään tehtävään.",
    cancel: "Peruuta",
    newTitle: "Lisää dokumentti",
    tabFile: "Lataa tiedosto",
    tabLink: "Lisää linkki",
    linkUrl: "Osoite (URL)",
    urlPlaceholder: "https://esimerkki.fi/dokumentti",
    linkNamePlaceholder: "Oletuksena: sivuston osoite",
    addLink: "Lisää linkki",
    openInNewTab: "Avaa",
    openLink: "Avaa linkki",
    linkLabel: "Linkki",
    newDesc: "Dokumentti lisätään projektin dokumentteihin ja liitetään tehtävään ”{title}”.",
    attachTitle: "Liitä dokumentti",
    attachDesc: "Projektin dokumentit, jotka voi liittää tehtävään ”{title}”.",
    attachEmpty: "Tässä projektissa ei ole saatavilla dokumentteja. Lataa yksi tehtävästä.",
    attach: "Liitä",
    unitBytes: "t",
    unitKb: "kt",
    unitMb: "Mt"
  },
  profileForms: {
    save: "Tallenna",
    currentEmail: "Nykyinen osoite:",
    newEmail: "Uusi sähköpostiosoite",
    currentPassword: "Nykyinen salasana",
    emailChangeHint: "Uuteen osoitteeseen lähetetään vahvistusviesti; muutos tulee voimaan vasta, kun olet napsauttanut saamaasi linkkiä.",
    sendConfirmation: "Lähetä vahvistus",
    newPassword: "Uusi salasana",
    confirmNewPassword: "Vahvista uusi salasana",
    changePassword: "Vaihda salasana",
    confirmPassword: "Vahvista salasana",
    createAndJoin: "Luo tili ja liity"
  },
  invitePage: {
    unavailable: "Kutsu ei ole saatavilla",
    expired: "Tämä kutsulinkki on vanhentunut. Pyydä lähettäjää lähettämään uusi.",
    invalid: "Tämä kutsulinkki on virheellinen tai se on jo käytetty.",
    goToLogin: "Siirry kirjautumiseen",
    invitesYou: "kutsuu sinut liittymään työtilaan",
    createToAccept: "Luo tilisi hyväksyäksesi.",
    alreadyAccount: "Sinulla on jo getRIDA-tili — liity työtilaan ja kirjaudu sitten sisään.",
    join: "Liity työtilaan",
    loggedInAs: "Olet kirjautunut tilillä {name}.",
    signOutToContinue: "Liittyäksesi työtilaan ”{workspace}” osoitteella {email} kirjaudu ensin ulos.",
    signOutAndContinue: "Kirjaudu ulos ja jatka"
  },
  forgotPassword: {
    title: "Unohtunut salasana",
    desc: "Anna sähköpostiosoitteesi: jos tili on olemassa, saat linkin salasanan palauttamiseen.",
    emailLabel: "Email",
    submit: "Lähetä linkki",
    sent: "Jos tälle osoitteelle on tili, palautuslinkin sisältävä sähköposti on juuri lähetetty. Tarkista myös roskapostikansio.",
    backToLogin: "Takaisin kirjautumiseen",
    unavailable: "Linkki ei ole saatavilla",
    invalid: "Tämä palautuslinkki on virheellinen tai se on jo käytetty.",
    expired: "Tämä palautuslinkki on vanhentunut. Pyydä uusi.",
    resetTitle: "Uusi salasana",
    resetDesc: "Valitse uusi salasana osoitteelle {email}.",
    newPassword: "Uusi salasana",
    confirmPassword: "Vahvista salasana",
    resetSubmit: "Palauta salasana"
  },
  confirmEmail: {
    unavailable: "Linkki ei ole saatavilla",
    expired: "Tämä vahvistuslinkki on vanhentunut. Tee pyyntö uudelleen profiilistasi.",
    invalid: "Tämä linkki on virheellinen tai se on jo käytetty.",
    prompt: "Vahvista sähköpostiosoitteesi vaihto osoitteeseen",
    confirmButton: "Vahvista uusi sähköpostini"
  },
  membersPage: {
    title: "Jäsenet",
    invite: "Kutsu jäsen",
    resent: "Kutsusähköposti on lähetetty uudelleen osoitteeseen {email}.",
    you: "(sinä)",
    owner: "Omistaja",
    member: "Jäsen",
    pendingInvitations: "Odottavat kutsut",
    expired: "Vanhentunut",
    pendingExpires: "Odottaa · vanhenee",
    resend: "Lähetä uudelleen",
    cancel: "Peruuta"
  },
  email: {
    changeSubject: "Vahvista uusi getRIDA-sähköpostiosoitteesi",
    changeBody: "Hei {name},\n\ngetRIDA-tilillesi on tehty pyyntö vaihtaa sähköpostiosoite osoitteeseen ”{newEmail}”. Vahvista pyyntö napsauttamalla alla olevaa linkkiä:\n\n{url}\n\nLinkki vanhenee {expires}.\n\nJos et tehnyt tätä pyyntöä, voit jättää tämän viestin huomiotta: nykyinen osoitteesi pysyy ennallaan.\n\n— getRIDA-tiimi",
    inviteSubject: "{inviter} kutsuu sinut liittymään työtilaan ”{workspace}” getRIDAssa",
    inviteBody: "Hei,\n\n{inviter} kutsuu sinut yhteistyöhön getRIDAn työtilaan ”{workspace}”. Luo tilisi ja liity napsauttamalla alla olevaa linkkiä:\n\n{url}\n\nLinkki vanhenee {expires}.\n\nJos viesti ei koske sinua, voit jättää sen huomiotta.\n\n— getRIDA-tiimi",
    inviteAcceptedSubject: "{member} liittyi työtilaan ”{workspace}” getRIDAssa",
    inviteAcceptedBody: "Hei {inviter},\n\n{member} ({email}) hyväksyi kutsusi ja liittyi getRIDAn työtilaan ”{workspace}”.\n\nLöydät hänet työtilan jäsenistä:\n\n{url}\n\n— getRIDA-tiimi",
    addedSubject: "{inviter} lisäsi sinut työtilaan ”{workspace}” getRIDAssa",
    addedBody: "Hei,\n\n{inviter} lisäsi sinut getRIDAn työtilaan ”{workspace}”. Sinulla on pääsy siihen heti:\n\n{url}\n\nJos viesti ei koske sinua, voit jättää sen huomiotta.\n\n— getRIDA-tiimi",
    resetSubject: "getRIDA-salasanasi palautus",
    resetBody: "Hei {name},\n\ngetRIDA-tilillesi on tehty salasanan palautuspyyntö. Valitse uusi salasana napsauttamalla alla olevaa linkkiä:\n\n{url}\n\nLinkki vanhenee {expires}.\n\nJos et tehnyt tätä pyyntöä, voit jättää tämän viestin huomiotta: nykyinen salasanasi pysyy ennallaan.\n\n— getRIDA-tiimi",
    notifyMentionSubject: "{actor} mainitsi sinut tehtävässä ”{task}”",
    notifyMentionBody: "Hei {name},\n\n{actor} mainitsi sinut tehtävän ”{task}” ({workspace}) keskustelussa getRIDAssa.",
    notifyAssignedSubject: "Sinulle on osoitettu tehtävä: ”{task}”",
    notifyAssignedBody: "Hei {name},\n\n{actor} osoitti sinulle tehtävän ”{task}” ({workspace}) getRIDAssa.",
    notifyFollowerSubject: "Seuraat nyt tehtävää ”{task}”",
    notifyFollowerBody: "Hei {name},\n\n{actor} lisäsi sinut tehtävän ”{task}” ({workspace}) seuraajaksi getRIDAssa. Saat jatkossa sen päivitykset.",
    notifyUpdateSubject: "Toimintaa tehtävässä ”{task}”",
    notifyUpdateBody: "Hei {name},\n\n{actor} {detail} — tehtävä ”{task}” ({workspace}) getRIDAssa.",
    notifyFooter: "—\nHallitse ilmoitusasetuksiasi: {manage}\n\n— getRIDA-tiimi",
    notifyCtaTask: "Näytä tehtävä",
    notifyManageLabel: "Hallitse ilmoitusasetuksiasi",
    digestSubject: "getRIDA-toimintayhteenvetosi",
    digestIntro: "Hei {name},\n\nTässä uutuudet seuraamissasi tehtävissä edellisen yhteenvedon jälkeen:",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "—\nSaat tämän yhteenvedon, koska seuraat näitä tehtäviä.\nHallitse ilmoitusasetuksiasi: {manage}\n\n— getRIDA-tiimi"
  },
  notifications: {
    intro: "Valitse, miten getRIDA ilmoittaa sinulle sähköpostitse. Sovelluksessa lukeminen peruuttaa odottavat sähköpostit: aktiivinen jäsen ei saa niitä juuri lainkaan.",
    emailEnabled: "Vastaanota ilmoituksia sähköpostitse",
    channelInstant: "Heti",
    channelDigest: "Yhteenveto",
    channelOff: "Ei koskaan",
    digestCadence: "Yhteenvedon tiheys",
    digestCadenceHint: "Kokoaa ”Yhteenveto”-ilmoitukset yhteen sähköpostiin.",
    digestDaily: "Kerran päivässä",
    digestHourly: "Tunnin välein",
    categories: {
      mentions: {
        label: "Maininnat (@minä)",
        hint: "Kun sinut mainitaan keskustelussa."
      },
      assignments: {
        label: "Minua koskevat tehtävät",
        hint: "Tehtävän osoittaminen sinulle tai lisääminen seuraajaksi."
      },
      discussions: {
        label: "Seuraamieni tehtävien keskustelut",
        hint: "Uudet viestit, maininnat pois lukien."
      },
      taskChanges: {
        label: "Seuraamieni tehtävien muutokset",
        hint: "Tila, määräpäivä, prioriteetti, otsikko, alatehtävät…"
      },
      dueReminders: {
        label: "Määräpäivämuistutukset",
        hint: "Kun sinulle osoitetun tehtävän määräpäivä lähestyy."
      }
    }
  },
  theme: {
    darkMode: "Tumma tila"
  },
  shortcuts: {
    title: "Pikanäppäimet",
    primary: "Pääasiallinen toiminto",
    edit: "Muokkaa",
    cancel: "Peruuta / sulje",
    close: "Sulje"
  },
  appError: {
    title: "Tapahtui virhe",
    desc: "Sivua ei voitu näyttää. Näin käy joskus heti päivityksen jälkeen: lataa sivu uudelleen saadaksesi uusimman version.",
    reload: "Lataa sivu uudelleen"
  },
  budgetCap: {
    title: "Kuukausittainen budjettikatto",
    hint: "Maksullisessa paketissa määrität itse kuukausittaisen enimmäissumman. Sallitut paikat = tämä katto ÷ hinta käyttäjää kohden. Niin kauan kuin kattoa ei ole määritetty, jäseniä ei voi lisätä.",
    label: "Kuukausikatto (€)",
    save: "Tallenna katto",
    current: "Katto: {amount} / kk → {seats} paikkaa sallittu",
    active: "{n} aktiivista jäsentä",
    unsetWarning: "Kattoa ei ole määritetty: määritä se voidaksesi lisätä jäseniä.",
    unitNote: "Yksikköhinta: {price} käyttäjää ja kuukautta kohden."
  },
  landing: {
    signIn: "Kirjaudu tililleni",
    signUp: "Rekisteröidy",
    openApp: "Avaa työtilani",
    nav: {
      advantages: "Edut",
      comparatif: "Vertailu",
      pricing: "Hinnat",
      faq: "FAQ"
    },
    heroTitle: "Yhteistyöhön perustuva projektinhallintatyökalusi",
    heroSubtitle: "Projektit, tehtävät, keskustelut ja päätökset samassa paikassa — koko tiimille, maksamatta kovaa hintaa.",
    heroPrimary: "Aloita ilmaiseksi",
    heroNoCard: "Ei luottokorttia",
    trustEu: "Isännöity Euroopassa",
    trustLangs: "15 kieltä",
    trustStorage: "Tallennustila mukana",
    advantagesTitle: "Miksi getRIDA",
    advFloorTitle: "Edullinen perushinta",
    advFloorDesc: "Edullinen käyttäjähinta ja rajattu tallennustila hintaan sisältyen: hinta mahdollisimman lähellä todellisia kustannuksia.",
    advSovTitle: "Suvereniteetti",
    advSovDesc: "Tietosi isännöidään Euroopassa, ne ovat hallinnassasi ja viennettävissä milloin tahansa.",
    advSimpleTitle: "Yksinkertaisuus",
    advSimpleDesc: "Sisäkkäiset alatehtävät, lista- ja taulukkonäkymät, keskustelut ja päätökset samassa paikassa.",
    advMultiTitle: "Monikielisyys",
    advMultiDesc: "Käyttöliittymä ranskaksi, englanniksi, espanjaksi, saksaksi ja italiaksi, käyttäjäkohtaisella asetuksella.",
    offersTitle: "Yksinkertaiset paketit",
    offersSubtitle: "Kiinteä hinta käyttäjää kohden, ilman määräalennuksia.",
    franchiseBanner: "{free} ensimmäistä käyttäjää ovat ilmaisia — maksat vain seuraavista.",
    priceAboveFranchise: "käyttäjää kohden {free} käyttäjän jälkeen",
    billingMonthly: "Kuukausittain",
    billingYearly: "Vuosittain",
    billingYearlyNote: "2 kuukautta ilmaiseksi",
    perMonth: "/ käyttäjä / kk",
    perYear: "/ käyttäjä / vuosi",
    upTo: "Enintään",
    perUser: "/ käyttäjä",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "Käyttäjät",
    rowStorage: "Tallennustila",
    rowSpecifics: "Sisältää",
    freePrice: "0 €",
    freeSeats: "enintään 5",
    freeStorage: "2 Gt",
    freeSpec: "Olennainen aloittamiseen",
    proSeats: "Rajaton määrä",
    proStorage: "5 Gt / käyttäjä",
    proSpec: "1 kuukauden ilmainen kokeilu",
    businessSeats: "Rajaton määrä",
    businessStorage: "20 Gt / käyttäjä",
    businessSpec: "SSO, SLA, oma tuki",
    freeCta: "Luo työtila",
    proCta: "Kokeile Prota",
    businessCta: "Ota yhteyttä",
    offersFootnote: "Tallennustila sisältyy hintaan; kiintiön ylityksessä on suojarajoitukset.",
    faqTitle: "Usein kysytyt kysymykset",
    faq1Q: "Mitä ilmainen tallennustila kattaa?",
    faq1A: "Jokaiseen pakettiin sisältyy tallennustilaa dokumenteille ja liitteille. Kiintiön ylityksessä on suojarajoitukset — tietosi pysyvät käytettävissäsi.",
    faq2Q: "Missä tietoni isännöidään?",
    faq2A: "Euroopassa. Tietosi pysyvät hallinnassasi, ja voit viedä ne milloin tahansa.",
    faq3Q: "Voinko irtisanoa milloin tahansa?",
    faq3A: "Kyllä. Maksulliset paketit ovat sitoumuksettomia; voit palata ilmaiseen pakettiin milloin haluat.",
    faq4Q: "Voinko kokeilla maksamatta?",
    faq4A: "Kyllä: Free-paketti on ilmainen ilman luottokorttia, ja Pro-paketissa on yhden kuukauden ilmainen kokeilu.",
    faq5Q: "Miten laskutus toimii?",
    faq5A: "Maksat aktiivista käyttäjää ja kuukautta kohden — mutta {free} ensimmäistä käyttäjää pysyvät ilmaisina kaikissa paketeissa. Sen jälkeen laskutetaan vain lisäkäyttäjät valitun paketin hinnalla.",
    finalTitle: "Luo työtilasi muutamassa minuutissa",
    finalSubtitle: "Aloita ilmaiseksi, ei luottokorttia.",
    finalCta: "Aloita ilmaiseksi",
    footerTagline: "Projektinhallintaa tallennustilan hintaan.",
    footerLegal: "Oikeudelliset tiedot",
    footerTerms: "Käyttöehdot",
    footerPrivacy: "Tietosuoja",
    footerCompare: "Vertailut",
    compareCta: "Vertaa getRIDAa Asanaan, monday.comiin, Trelloon, Notioniin ja ClickUpiin",
    footerRights: "Kaikki oikeudet pidätetään."
  },
  emailDomains: {
    title: "Pääsy sähköpostidomainin mukaan",
    desc: "Rajaa pääsy tähän työtilaan henkilöihin, joiden sähköpostiosoite kuuluu tiettyihin domaineihin (esimerkiksi saman yrityksen työntekijät). Jätä tyhjäksi, jos et halua rajoituksia.",
    label: "Sallitut domainit",
    placeholder: "acme.com, acme.fi",
    hint: "Erota domainit pilkulla. Vain @-merkin jälkeinen osa otetaan huomioon (alidomainit eivät kuulu mukaan).",
    nonCompliantTitle: "Nykyiset jäsenet, joita sääntö ei koske",
    nonCompliantDesc: "Nämä jäsenet ovat jo liittyneet työtilaan, eikä heitä poisteta. Sääntöä sovelletaan uusiin kutsuihin ja sähköpostiosoitteen vaihtoihin.",
    save: "Tallenna",
    saved: "Rajoitus tallennettu."
  },
  errors: {
    emailDomainNotAllowed: "Tämä sähköpostiosoite ei kuulu tässä työtilassa sallittuun domainiin.",
    emailDomainBlockedByWorkspace: "Vaihto ei onnistu: työtila ”{workspace}” sallii vain tietyt sähköpostidomainit, eikä tämä uusi osoite kuulu niihin.",
    emailDomainExcludesSelf: "Et voi määrittää domainluetteloa, joka sulkisi pois oman sähköpostiosoitteesi.",
    invalidData: "Virheelliset tiedot.",
    firstNameMin: "Etunimessä on oltava vähintään 2 merkkiä.",
    emailInvalid: "Virheellinen sähköpostiosoite.",
    passwordMin8: "Salasanassa on oltava vähintään 8 merkkiä.",
    accountExists: "Tällä sähköpostiosoitteella on jo tili.",
    passwordRequired: "Salasana vaaditaan.",
    invalidCredentials: "Virheelliset tunnistetiedot.",
    taskNotFoundOrDenied: "Tehtävää ei löydy tai pääsy on evätty.",
    chooseFile: "Valitse tiedosto.",
    fileTooLarge: "Tiedosto on liian suuri (enintään 10 Mt).",
    nameRequired: "Nimi vaaditaan.",
    documentNotFound: "Dokumenttia ei löydy.",
    accessDenied: "Pääsy evätty.",
    decisionEmpty: "Päätös ei voi olla tyhjä.",
    documentNotInProject: "Dokumenttia ei löydy tästä projektista.",
    imageFormat: "Muotoa ei tueta (JPEG, PNG tai WebP).",
    imageTooLarge: "Kuva on liian suuri (enintään 2 Mt).",
    noPhotoToCrop: "Ei rajattavaa kuvaa. Valitse ensin kuva.",
    currentPasswordRequired: "Nykyinen salasana vaaditaan.",
    newPasswordMin8: "Uudessa salasanassa on oltava vähintään 8 merkkiä.",
    passwordsMismatch: "Salasanat eivät täsmää.",
    userNotFound: "Käyttäjää ei löydy.",
    currentPasswordIncorrect: "Nykyinen salasana on väärä.",
    sameEmail: "Tämä on jo nykyinen osoitteesi.",
    passwordIncorrect: "Väärä salasana.",
    emailTaken: "Tämä sähköpostiosoite on jo käytössä.",
    linkInvalid: "Virheellinen linkki.",
    linkInvalidOrUsed: "Linkki on virheellinen tai jo käytetty.",
    linkExpired: "Tämä linkki on vanhentunut.",
    emailNowUsed: "Tämä sähköpostiosoite on nyt toisen tilin käytössä.",
    titleRequired: "Otsikko vaaditaan.",
    cannotMoveProject: "Projektia ei voi siirtää hierarkiassa.",
    moveNoop: "Tehtävä on jo liitetty tähän paikkaan.",
    moveInvalid: "Siirto ei onnistu.",
    moveCrossProject: "Siirto ei onnistu: se veisi tehtävän projektin ulkopuolelle.",
    moveIntoDescendant: "Tehtävää ei voi liittää sen oman alatehtävän alle.",
    alreadyProject: "Tämä tehtävä on jo projekti.",
    notFirstLevelTask: "Vain ensimmäisen tason tehtävän voi muuttaa projektiksi.",
    notProjectAdmin: "Vain projektin ylläpitäjä voi muuttaa sen tehtävän projektiksi.",
    pseudoRequired: "Nimimerkissä on oltava vähintään 2 merkkiä.",
    pseudoTooLong: "Nimimerkki saa olla enintään 30 merkkiä.",
    parentNotFound: "Ylätason tehtävää ei löydy.",
    accessDeniedProject: "Pääsy tähän projektiin evätty.",
    workspaceMissing: "Työtila puuttuu.",
    noWorkspaceAccess: "Sinulla ei ole pääsyä tähän työtilaan.",
    assigneeMustBeMember: "Vastuuhenkilön on oltava työtilan jäsen.",
    taskNotFound: "Tehtävää ei löydy.",
    nameMin2: "Nimessä on oltava vähintään 2 merkkiä.",
    workspaceNameTooLong: "Nimi saa olla enintään 80 merkkiä.",
    ownerOnly: "Vain omistaja voi suorittaa tämän toiminnon.",
    adminOnly: "Vain ylläpitäjä voi suorittaa tämän toiminnon.",
    workspaceNotFound: "Työtilaa ei löydy.",
    archiveFirst: "Arkistoi työtila ensin ennen sen poistamista.",
    nameMismatch: "Syötetty nimi ei täsmää. Poisto peruttu.",
    legalNameMin: "Yrityksen nimessä on oltava vähintään 2 merkkiä.",
    siretInvalid: "SIRET-tunnuksessa on oltava 14 numeroa.",
    alreadyMember: "Tämä henkilö on jo työtilan jäsen.",
    seatLimitReached: "Budjettikatto on täynnä: jäsentä ei voi lisätä. Nosta kattoa Laskutus-välilehdellä.",
    budgetCapUnset: "Määritä ensin kuukausittainen budjettikatto (Laskutus-välilehti) ennen jäsenten lisäämistä.",
    storageQuotaExceeded: "Tämän paketin tallennuskiintiö on täynnä: tiedostoa ei voi lisätä.",
    invitationQuotaExceeded: "Tämän paketin odottavien kutsujen enimmäismäärä on saavutettu.",
    urlRequired: "Anna osoite (URL).",
    urlInvalid: "Virheellinen osoite. Käytä http(s)-linkkiä.",
    urlTooLong: "Osoite on liian pitkä (enintään 2048 merkkiä).",
    invitationInvalid: "Kutsu on virheellinen tai jo käytetty.",
    invitationExpired: "Tämä kutsu on vanhentunut.",
    cannotCloseOne: "Sulkeminen ei onnistu: 1 alatehtävä on kesken.",
    cannotCloseMany: "Sulkeminen ei onnistu: {n} alatehtävää on kesken.",
    cannotDeleteOne: "Poisto ei onnistu: tehtävällä on 1 alatehtävä. Poista se ensin.",
    cannotDeleteMany: "Poisto ei onnistu: tehtävällä on {n} alatehtävää. Poista ne ensin.",
    commentRequired: "Vastaus ei voi olla tyhjä.",
    commentTooLong: "Vastaus saa olla enintään 2000 merkkiä.",
    reasonRequired: "Perustelussa on oltava vähintään 3 merkkiä.",
    reasonTooLong: "Perustelu saa olla enintään 500 merkkiä."
  },
  ideas: {
    title: "Ideat",
    desc: "Ehdota parannusideaa ja äänestä muiden ideoita. Vain nimimerkkisi näytetään.",
    new: "Uusi idea",
    empty: "Ei vielä ideoita. Ehdota ensimmäinen!",
    titleField: "Otsikko",
    titlePlaceholder: "Esim. Lisää tumma tila raportteihin",
    bodyField: "Description",
    bodyPlaceholder: "Kerro ideastasi muutamalla sanalla…",
    optional: "(valinnainen)",
    pseudoField: "Nimimerkki",
    pseudoPrompt: "Valitse nimimerkki: se näytetään, ei koskaan oikeaa nimeäsi.",
    pseudoPlaceholder: "Esim. Ovela kettu",
    create: "Julkaise idea",
    cancel: "Peruuta",
    vote: "Anna peukku",
    voted: "Poista peukkuni",
    votesAria: "{n} peukkua",
    showDescription: "Näytä kuvaus",
    hideDescription: "Piilota kuvaus",
    by: "ehdottanut {pseudo}",
    delete: "Poista",
    deleteConfirm: "Poistetaanko tämä idea pysyvästi?",
    sortLabel: "Lajittelu",
    sortVotes: "Peukut",
    sortRecent: "Uusimmat",
    sortOldest: "Vanhimmat",
    filterLabel: "Näytä",
    filterAll: "Kaikki",
    filterMine: "Omat ideani",
    filterOthers: "Paitsi omat",
    yourPseudo: "Nimimerkkisi: {pseudo}.",
    pseudoEditProfile: "Muokattavissa profiilistasi.",
    status: {
      EN_ATTENTE: "Odottaa",
      A_LETUDE: "Harkinnassa",
      IMPLEMENTEE: "Toteutettu",
      ECARTEE: "Hylätty"
    },
    teamResponse: "Tiimin vastaus"
  },
  superadmin: {
    title: "Alustan hallinta",
    desc: "Läpileikkaava ohjaus: käyttäjien ideat ja tilastot.",
    tabIdeas: "Ideat",
    tabStats: "Tilastot",
    ideaGone: "Ideaa ei löydy.",
    ideasEmpty: "Ei vielä ideoita.",
    votesLabel: "{n} peukkua",
    statusHeading: "Tila",
    responsesHeading: "Tiimin vastaukset (julkisia)",
    noResponses: "Ei julkaistuja vastauksia.",
    responsePlaceholder: "Virallinen vastaus, kaikkien käyttäjien nähtävissä…",
    addResponse: "Julkaise vastaus",
    deleteResponse: "Poista",
    deleteResponseConfirm: "Poistetaanko tämä vastaus?",
    tabRecovery: "Perintä",
    recoveryEmpty: "Ei perittäviä työtiloja.",
    recoveryActive: "Aktiivinen (lasku erääntynyt)",
    suspendedSince: "Keskeytetty {date}",
    unpaidInvoices: "Maksamattomat laskut",
    noUnpaidInvoices: "Ei maksamattomia laskuja.",
    overdue: "erääntynyt",
    dueAt: "eräpäivä {date}",
    markPaid: "Merkitse maksetuksi",
    markPaidConfirm: "Vahvista: merkitäänkö tämä lasku maksetuksi?",
    reopenHeading: "Avaa uudelleen ilman maksua",
    reopenReasonPlaceholder: "Uudelleenavauksen syy (pakollinen)…",
    reopenSubmit: "Avaa työtila uudelleen",
    reopenConfirm: "Avataanko tämä työtila uudelleen ilman maksua?",
    workspaceGone: "Työtilaa ei löydy.",
    notSuspended: "Tätä työtilaa ei ole keskeytetty.",
    statsUsersTotal: "Käyttäjiä yhteensä",
    statsWorkspacesTotal: "Työtilat",
    statsUsersPerMonth: "Käyttäjien luonti kuukausittain",
    statsUsersPerMonthNote: "Rekisteröitymispäivän mukaan, viimeiset 12 kuukautta.",
    statsWorkspacesByPlan: "Työtilat paketeittain",
    statsMonthCol: "Kuukausi",
    statsCountCol: "Määrä",
    statsPlanCol: "Paketti",
    statsEmpty: "Ei tietoja.",
    detailBack: "← Takaisin tilastoihin",
    detailEmpty: "Ei tuloksia.",
    usersListTitle: "Käyttäjät",
    usersListMonthTitle: "Rekisteröityneet: {month}",
    colName: "Nimi",
    colEmail: "Sähköposti",
    colRegistered: "Rekisteröitynyt",
    colMembers: "Aktiiviset jäsenet",
    colCreated: "Luotu"
  },
  discovery: {
    menuToggle: "Tutustumistila",
    menuOpenSettings: "Tutustumistilan asetukset",
    settingsTitle: "Tutustumistila",
    settingsIntro: "Apua käyttöönottoon: tervetulokierros ja sen jälkeen ”?”-kuplat keskeisten toimintojen kohdalla. Voit poistaa sen käytöstä milloin tahansa.",
    settingsToggle: "Ota tutustumistila käyttöön",
    replayTour: "Katso tervetulokierros uudelleen",
    badgeLabel: "Ohje",
    progress: "{current}/{total}",
    gotIt: "Selvä",
    dismiss: "Älä näytä enää",
    tour: {
      skip: "Ohita",
      next: "Seuraava",
      back: "Edellinen",
      done: "Valmis",
      step: "Vaihe {current} / {total}",
      endNote: "Tutustumistila pysyy käytössä — etsi ?-merkkejä saadaksesi lisätietoa.",
      steps: {
        welcome: {
          title: "Tervetuloa",
          body: "Tässä on getRIDA-työtilasi. Tutustu olennaiseen neljässä vaiheessa."
        },
        create: {
          title: "Luo",
          body: "Luo projekti ja sen jälkeen tehtäviä — ja alatehtäviä, syvyydelle ei ole rajaa."
        },
        organize: {
          title: "Järjestä",
          body: "Osoita vastuuhenkilö, aseta päivämäärä ja prioriteetti. Tehtäväkortti kokoaa kaiken."
        },
        visualize: {
          title: "Havainnollista",
          body: "Vaihda taulukko- ja listanäkymän välillä; järjestä uudelleen hierarkiassa."
        },
        collaborate: {
          title: "Tee yhteistyötä",
          body: "Kutsu kollegasi ja valitse, kuka pääsee kuhunkin projektiin."
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "Projektit ja tehtävät",
        body: "Projekti sisältää tehtäviä; tehtävällä voi olla alatehtäviä, syvyydelle ei ole rajaa."
      },
      "nouvelle-tache": {
        title: "Lisää tehtävä",
        body: "Luo tehtävä tästä, anna sille otsikko ja täydennä sitten sen tiedot."
      },
      "sous-tache": {
        title: "Alatehtävät",
        body: "Jaa tehtävä alatehtäviin seurataksesi etenemistä vaihe vaiheelta."
      },
      assigner: {
        title: "Osoita",
        body: "Osoita tehtävä jäsenelle: hän löytää sen omalta listaltaan."
      },
      echeance: {
        title: "Määräpäivä",
        body: "Aseta takaraja; myöhässä olevat tehtävät merkitään näkyviin."
      },
      priorite: {
        title: "Prioriteetti",
        body: "Ilmoita tärkeys, jotta tiimi tietää, mistä aloittaa."
      },
      description: {
        title: "Description",
        body: "Ensimmäinen rivi näkyy yhdellä silmäyksellä; ”Näytä lisää” avaa loput."
      },
      vues: {
        title: "Vaihda näkymää",
        body: "Vaihda taulukkonäkymän (kanban) ja listanäkymän välillä työtapasi mukaan."
      },
      reordonner: {
        title: "Järjestä uudelleen",
        body: "Muokkaustilassa voit vetää tehtävän uuteen paikkaan tai vaihtaa sen tasoa Ylös / Alas -painikkeilla."
      },
      inviter: {
        title: "Kutsu jäsen",
        body: "Lisää kollegasi sähköpostilla. Yli 5 käyttäjällä työtila siirtyy maksulliseen pakettiin."
      },
      acces: {
        title: "Käyttöoikeuksien hallinta",
        body: "Valitse, kuka näkee tämän projektin: koko työtila vai vain kutsutut jäsenet."
      },
      idees: {
        title: "Ideat",
        body: "Ehdota ja äänestä parannusideoita, erillään päivittäisistä tehtävistä."
      },
      facturation: {
        title: "Paketti ja laskutus",
        body: "Seuraa pakettiasi, laskutettuja käyttäjiä ja laskujasi."
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "Ulkoinen jakaminen",
    sectionDesc: "Anna pääsy tähän asiakirjaan työtilan ulkopuolelle suojatulla linkillä.",
    toggleLabel: "Jaa linkin kautta",
    warning: "Kuka tahansa, jolla on tämä linkki, voi katsella ja ladata tämän asiakirjan ilman tiliä.",
    linkLabel: "Jakolinkki",
    copy: "Kopioi",
    copied: "Linkki kopioitu",
    regenerate: "Luo uudelleen",
    regenerateConfirm: "Luodaanko linkki uudelleen? Vanha linkki lakkaa heti toimimasta.",
    publicTitle: "Jaettu asiakirja",
    publicSubtitle: "Jaettu asiakirja",
    publicView: "Avaa",
    publicDownload: "Lataa koneelle",
    publicFootnote: "Tämä asiakirja jaettiin kanssasi getRIDA:n kautta.",
  },
};

export default fi;
