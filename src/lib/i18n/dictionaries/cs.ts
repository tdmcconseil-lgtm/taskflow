// Dictionnaire CS — généré depuis cs.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const cs: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "Jazyk",
    yes: "Ano",
    no: "Ne"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — Řízení projektů a úkolů v týmu",
        description: "getRIDA spojuje projekty, úkoly, diskuse a rozhodnutí pro celý tým. Hostování v Evropě, 15 jazyků, nízká cena. Začněte zdarma."
      },
      login: {
        title: "Přihlášení — getRIDA",
        description: "Přihlaste se do svého prostoru getRIDA a spravujte projekty, úkoly, diskuse a rozhodnutí se svým týmem."
      },
      signup: {
        title: "Vytvořit účet — getRIDA",
        description: "Zdarma si vytvořte svůj prostor getRIDA a spojte projekty, úkoly a rozhodnutí svého týmu. Bez platební karty."
      },
      comparatifAsana: {
        title: "getRIDA vs Asana — srovnání",
        description: "getRIDA, nebo Asana? Porovnejte cenu, hostování v Evropě, funkce a suverenitu dat. Vyzkoušejte zdarma, bez karty."
      },
      comparatifMonday: {
        title: "getRIDA vs monday.com — srovnání",
        description: "getRIDA, nebo monday.com? Porovnejte cenu za licenci, hostování v Evropě, funkce a suverenitu. Vyzkoušejte zdarma, bez karty."
      },
      comparatifTrello: {
        title: "getRIDA vs Trello — srovnání",
        description: "getRIDA, nebo Trello? Porovnejte cenu, hostování v Evropě, podúkoly, zobrazení a suverenitu. Vyzkoušejte zdarma, bez karty."
      },
      comparatifNotion: {
        title: "getRIDA vs Notion — srovnání",
        description: "getRIDA, nebo Notion? Porovnejte cenu, hostování v Evropě, správu úkolů připravenou k použití a suverenitu. Vyzkoušejte zdarma, bez karty."
      },
      comparatifClickup: {
        title: "getRIDA vs ClickUp — srovnání",
        description: "getRIDA, nebo ClickUp? Porovnejte cenu, hostování v Evropě, jednoduchost a suverenitu dat. Vyzkoušejte zdarma, bez karty."
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "Porovnejte getRIDA s Asanou, monday.com, Trellem, Notionem a ClickUpem: cena, hostování v Evropě, suverenita a funkce. Vyzkoušejte zdarma."
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "Srovnání",
      otherTitle: "Další srovnání",
      eyebrow: "Srovnání",
      heroTitle: "Řízení projektů za cenu úložiště — a hostované v Evropě.",
      ctaTry: "Vyzkoušet getRIDA zdarma",
      ctaSee: "Zobrazit srovnání",
      trust: [
        "Hostováno v Evropě",
        "15 jazyků",
        "Bez platební karty",
        "Úložiště v ceně"
      ],
      tableEyebrow: "Bod po bodu",
      tableTitle: "getRIDA vs {rival}, kritérium po kritériu",
      colCriterion: "Kritérium",
      colAdvantage: "Výhoda",
      advEqual: "Remíza",
      rows: [
        {
          key: "prix",
          label: "Cena za uživatele",
          getrida: "Nízká cena, první uživatelé zdarma"
        },
        {
          key: "hebergement",
          label: "Hostování dat",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "Suverenita a export",
          getrida: "Data pod kontrolou, exportovatelná kdykoli"
        },
        {
          key: "sousTaches",
          label: "Vnořené podúkoly",
          getrida: "Ano, neomezené vnoření"
        },
        {
          key: "discussions",
          label: "Diskuse a rozhodnutí",
          getrida: "Nativně propojené s projektem"
        },
        {
          key: "vues",
          label: "Pokročilá zobrazení (časová osa, portfolia)",
          getrida: "Zobrazení seznamu a tabule"
        },
        {
          key: "automatisations",
          label: "Automatizace a integrace",
          getrida: "Menší ekosystém"
        },
        {
          key: "langues",
          label: "Jazyky rozhraní",
          getrida: "15 jazyků"
        }
      ],
      whyTitle: "Proč zvolit getRIDA místo {rival}?",

      pickGetridaTitle: "Vyberte si getRIDA",
      pickIf: "pokud…",
      pickGetrida: [
        "Chcete to podstatné bez vysoké ceny, už od prvních uživatelů.",
        "Záleží vám na hostování v Evropě a suverenitě dat.",
        "Dáváte přednost jednoduchému nástroji, který spojuje úkoly, diskuse a rozhodnutí.",
        "Váš tým pracuje ve více jazycích (FR, EN, ES, DE, IT)."
      ],
      faqEyebrow: "Časté dotazy",
      faqTitle: "Než změníte nástroj",
      finalTitle: "Vyzkoušejte getRIDA během několika minut",
      finalSub: "Začněte zdarma, bez platební karty. Vaše data v Evropě, váš tým ve svém jazyce.",
      finalCtaCreate: "Vytvořit můj prostor",
      finalCtaDiscover: "Objevte getRIDA"
    },
    overview: {
      heroTitle: "getRIDA v porovnání s velkými nástroji pro řízení projektů",
      heroSub: "Porovnejte getRIDA s Asanou, monday.com, Trellem, Notionem a ClickUpem podle kritérií, na kterých záleží: cena, hostování v Evropě, suverenita, funkce a jazyky.",
      intro: "Jediná tabulka, která zasadí getRIDA mezi hlavní nástroje na trhu. Hrajeme na rovinu: kde je konkurent lepší, uvádíme to. Podrobnosti o každé aplikaci najdete na její vlastní stránce, na kterou odkazuje příslušný sloupec.",
      tableTitle: "getRIDA vs hlavní nástroje",
      advLegend: "Jantarová značka: v tomto kritériu vítězí konkurent.",
      selector: {
        label: "Porovnat getRIDA s",
        slot2: "2. nástroj",
        slot3: "3. nástroj"
      },
      winBadge: "Výhoda",
      winLegend: "Zelená: nástroj, který je v tomto kritériu nejlepší.",
      footnote: "Srovnání je pouze orientační; fakta a ceny byly zjištěny 24. 11. 2026 podle oficiálních zdrojů jednotlivých vydavatelů a mohou se měnit (akce, měny podle regionu). Každý uvedený produkt je ochranná známka příslušné společnosti."
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "Asana je solidní volba. Pokud ale váš tým chce to podstatné bez vysoké ceny, s daty v Evropě a rozhraním v 15 jazycích, getRIDA je určena právě vám.",
        intro: "getRIDA a Asana slouží stejnému účelu: spojit projekty, úkoly a komunikaci týmu. Asana cílí na velké organizace a pokročilé workflow; getRIDA cílí na týmy, které chtějí jednoduchý, suverénní nástroj s kontrolovanou cenou. Zde je upřímně uvedeno, v čem je který lepší.",
        cells: {
          prix: "Zdarma až pro 2 uživatele; poté Starter 10,99 $ a Advanced 24,99 $ za uživatele/měsíc (roční platba)",
          hebergement: "Ve výchozím nastavení USA; rezidence v EU (Frankfurt) volitelně u Enterprise+",
          souverainete: "Export možný, data ve výchozím nastavení mimo EU",
          sousTaches: "Ano",
          discussions: "Komentáře u úkolů",
          vues: "Časová osa, Gantt, portfolia, kalendář",
          automatisations: "Pokročilá pravidla a široký katalog integrací",
          langues: "13 jazyků"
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
        h1: "getRIDA, alternativa k Asaně hostovaná v Evropě",

        why: "Asana je stvořená pro velké organizace a pokročilé pracovní postupy. Pokud váš tým chce především spojit úkoly, diskuze a rozhodnutí bez placení přemrštěných cen, getRIDA jde rovnou k věci: první uživatelé zdarma, poté minimální cena, podúkoly s neomezeným zanořením a vaše data hostovaná v Evropě. Na jednoduchosti a datové suverenitě získáte to, co si Asana účtuje za funkce, které mnoho týmů nikdy nevyužije.",

        pickRivalTitle: "Vyberte si Asanu",
        pickRival: [
          "Jste velká organizace se složitými workflow.",
          "Potřebujete časové osy, portfolia a pokročilá zobrazení vytížení.",
          "Pokročilé automatizace jsou jádrem vašich procesů.",
          "Spoléháte na široký ekosystém integrací třetích stran."
        ],
        faq: [
          {
            q: "Mohu migrovat své projekty z Asany?",
            a: "Ano. Znovu vytvoříte své projekty a naimportujete úkoly, poté pozvete svůj tým. Vaše data zůstávají kdykoli exportovatelná, bez závislosti na dodavateli."
          },
          {
            q: "Je getRIDA opravdu levnější?",
            a: "getRIDA uplatňuje paušální cenu za uživatele a vaši první uživatelé jsou zdarma. Pro malý tým je faktura výrazně nižší než u placeného tarifu Asany."
          },
          {
            q: "O co přijdu odchodem z Asany?",
            a: "O nejpokročilejší zobrazení, některé automatizace a široký katalog integrací. Pokud jsou pro vás tyto funkce zásadní, Asana zůstává dobrou volbou — raději to říkáme otevřeně."
          }
        ],
        footnote: "Srovnání je pouze orientační; ceny Asany v USD, roční fakturace (zdroj asana.com). Asana je ochranná známka příslušné společnosti."
      },
      monday: {
        name: "monday.com",
        heroSub: "monday.com je výkonná a velmi vizuální platforma. Pokud ale hledáte to podstatné bez vysoké ceny za licenci, s daty v Evropě a předvídatelnou fakturou, getRIDA jde přímo k věci.",
        intro: "monday.com je univerzální „Work OS“, nekonečně přizpůsobitelný přes svůj marketplace. getRIDA volí opačnou cestu: jednoduchý, suverénní nástroj s nízkou cenou pro týmy, které chtějí postupovat bez budování složitého systému. Zde je srovnání bez obalu.",
        cells: {
          prix: "Zdarma až pro 2 licence; poté (tarif Work Management) Basic 9 €, Standard 12 € a Pro 19 € za licenci/měsíc (roční platba, od 3 licencí)",
          hebergement: "Ve výchozím nastavení USA; k dispozici datový region EU (Frankfurt)",
          souverainete: "Export možný; striktní rezidence v EU je vyhrazena pro Enterprise hostovaný v EU (Standard/Pro: data mohou být mimo EU)",
          sousTaches: "Ano, až 4 úrovně podpoložek",
          discussions: "Vlákno aktualizací a komentáře u každé položky",
          vues: "Kanban a tabule; časová osa/Gantt a kalendář od tarifu Standard",
          automatisations: "Automatizace a integrace měřené v akcích za měsíc; 850+ aplikací",
          langues: "15 jazyků"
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
        h1: "getRIDA, alternativa k monday.com s náklady pod kontrolou",

        why: "monday.com láká na přizpůsobitelnost, ale účtuje za každé místo (minimálně tři) a účet rychle roste. getRIDA vám dá první uživatele zdarma, poté uplatní minimální cenu a nativně spojuje úkoly, diskuze a rozhodnutí, aniž byste stavěli složitý kolos. Vaše data zůstávají v Evropě a kdykoli je lze exportovat, zatímco přísné uložení dat v EU u monday.com závisí na tarifu.",

        pickRivalTitle: "Vyberte si monday.com",
        pickRival: [
          "Chcete velmi vizuální a vysoce přizpůsobitelnou platformu.",
          "Vybavujete více oborů (projekty, CRM, marketing) na jednom místě.",
          "Klíčové jsou časové osy, dashboardy a pokročilá zobrazení vytížení.",
          "Sázíte na velký marketplace aplikací a integrací."
        ],
        faq: [
          {
            q: "Není monday.com úplnější?",
            a: "Ano, co se týče rozsahu funkcí a přizpůsobení. getRIDA volí opak: dělat to podstatné velmi dobře, bez konfigurace a bez růstu nákladů na licenci."
          },
          {
            q: "Zaplatím s getRIDA méně?",
            a: "Velmi pravděpodobně. monday.com účtuje za licenci s minimem 3 licencí; getRIDA nabízí první uživatele zdarma a uplatňuje nízkou cenu."
          },
          {
            q: "A moje data?",
            a: "U getRIDA jsou ve výchozím nastavení v Evropě a kdykoli exportovatelná. U monday.com region EU existuje, ale úplná rezidence závisí na tarifu."
          }
        ],
        footnote: "Orientační srovnání; ceny monday.com zjištěny 24. 11. 2026, roční fakturace, zobrazení podle regionu (zdroj monday.com). monday.com je ochranná známka příslušné společnosti."
      },
      trello: {
        name: "Trello",
        heroSub: "Trello vyniká jednoduchostí kanbanu. Jakmile ale chcete podúkoly, strukturované diskuse a data v Evropě, getRIDA převezme štafetu, aniž byste museli přejít do jiné cenové kategorie.",
        intro: "Trello (skupina Atlassian) je nejznámější kanbanový nástroj: karty, seznamy a nic víc — v tom je jeho síla. getRIDA cílí na týmy, které potřebují o stupeň víc (podúkoly, rozhodnutí, suverenitu), aniž by přešly na složitou sadu nástrojů. Zde je, v čem je který lepší.",
        cells: {
          prix: "Zdarma až pro 10 tabulí/10 spolupracovníků; poté Standard 5 $, Premium 10 $ a Enterprise 17,50 $ za uživatele/měsíc (roční platba)",
          hebergement: "USA; bez možnosti rezidence dat v EU",
          souverainete: "Export možný; data hostována v USA",
          sousTaches: "Ploché checklisty, bez nativních vnořených podúkolů",
          discussions: "Komentáře u karet",
          vues: "Kanban pro všechny; kalendář, časová osa a tabule od tarifu Premium",
          automatisations: "Automatizace Butler v ceně; 200+ Power-Upů a integrací",
          langues: "21 jazyků"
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
        h1: "getRIDA, alternativa k Trellu s podúkoly a datovou suverenitou",

        why: "Trello je ideální pro minimalistický kanban, ale narazí na své meze, jakmile potřebujete zanořené podúkoly, strukturované diskuze nebo data v Evropě. getRIDA se používá stejně snadno a zároveň nabízí neomezené zanořování podúkolů, rozhodnutí soustředěná v projektu a evropské hostování ve výchozím nastavení, bez přechodu na vyšší cenovou úroveň.",

        pickRivalTitle: "Vyberte si Trello",
        pickRival: [
          "Vaše potřeby plně pokryje jednoduchá kanbanová tabule.",
          "Chcete začít během několika minut, bez učení.",
          "Už používáte ekosystém Atlassian (Jira, Confluence).",
          "Záleží vám na početných Power-Upech z marketplace Trello."
        ],
        faq: [
          {
            q: "Není Trello jednodušší?",
            a: "Pro čistý kanban ano. getRIDA zůstává jednoduchá, ale přidává to, co Trellu rychle chybí: vnořené podúkoly, diskuse a rozhodnutí propojené s projektem."
          },
          {
            q: "Budou moje data v Evropě?",
            a: "U getRIDA ano, ve výchozím nastavení. Trello hostuje data v USA a nenabízí rezidenci v EU."
          },
          {
            q: "Mohu si ponechat pokročilá zobrazení?",
            a: "Zobrazení kalendáře, časové osy a tabule v Trellu jsou placená (Premium). getRIDA nabízí zobrazení seznamu a tabule; ta nejpokročilejší zůstávají na straně Trella."
          }
        ],
        footnote: "Orientační srovnání; ceny Trella zjištěny 24. 11. 2026, roční fakturace, v USD, zobrazení podle regionu (zdroj trello.com / atlassian.com). Trello je ochranná známka příslušné společnosti."
      },
      notion: {
        name: "Notion",
        heroSub: "Notion je pracovní prostor výjimečné flexibility. Pro řízení projektů si ale musíte vše postavit sami. getRIDA funguje hned po otevření, s daty v Evropě a rozhraním v 15 jazycích.",
        intro: "Notion vyniká v dokumentaci a databázích na míru. Cenou je to, že řízení projektů se tam improvizuje (podúkoly, zobrazení a sledování si musíte sestavit sami). getRIDA je pro úkoly a týmy připravena k použití. Zde je upřímné srovnání.",
        cells: {
          prix: "Zdarma (neomezený počet členů); poté Plus 9,50 € a Business 19,50 € za člena/měsíc",
          hebergement: "Ve výchozím nastavení USA; rezidence v EU (Frankfurt) vyhrazena pro Enterprise",
          souverainete: "Export možný; rezidence v EU pouze u Enterprise",
          sousTaches: "Prostřednictvím databáze, kterou je třeba nastavit (podpoložky)",
          discussions: "Komentáře na stránkách",
          vues: "Tabulka, seznam, kanban, kalendář, galerie, časová osa",
          automatisations: "Tlačítka (všechny tarify), základní automatizace (placené), veřejné API",
          langues: "22 jazyky"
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
        h1: "getRIDA, alternativa k Notionu připravená pro řízení projektů",

        why: "Notion je skvělý pracovní prostor, ale řízení projektů si v něm musíte postavit ručně. getRIDA odvede práci hned od začátku: zanořené podúkoly, sledování týmu a hotová zobrazení, bez sestavování databází. A vaše data jsou ve výchozím nastavení v Evropě, zatímco Notion vyhrazuje uložení dat v EU svému tarifu Enterprise.",

        pickRivalTitle: "Vyberte si Notion",
        pickRival: [
          "Chcete dokumentační prostor a databáze na míru.",
          "Rádi si vše tvarujete sami, včetně prázdné stránky.",
          "Týmová wiki je pro vás stejně důležitá jako sledování úkolů.",
          "Jste ochotni nastavovat si zobrazení a sledování projektů."
        ],
        faq: [
          {
            q: "Nedělá už Notion to všechno?",
            a: "Když si to postavíte, ano. getRIDA nabízí správu úkolů připravenou k použití, bez budování databází a relací."
          },
          {
            q: "Není bezplatný tarif Notionu štědrý?",
            a: "Ano, s neomezeným počtem členů. Ale pro skutečné sledování práce týmu se automatizace a rezidence v EU rychle objeví u placených tarifů nebo Enterprise."
          },
          {
            q: "Jsou moje data v Evropě?",
            a: "U getRIDA ve výchozím nastavení. U Notionu je rezidence v EU (Frankfurt) vyhrazena pro tarif Enterprise."
          }
        ],
        footnote: "Orientační srovnání; ceny Notionu zjištěny 24. 11. 2026, zobrazení v eurech (zdroj notion.com). Notion je ochranná známka příslušné společnosti."
      },
      clickup: {
        name: "ClickUp",
        heroSub: "ClickUp hromadí funkce. getRIDA sází na opak: to podstatné hned, bez učení, s daty v Evropě a nízkou cenou.",
        intro: "ClickUp je velmi kompletní nástroj vše v jednom (úkoly, dokumenty, whiteboardy, cíle, chat). Jeho bohatství má i stinnou stránku: zvládnutí bývá považováno za náročné. getRIDA cílí na suverénní jednoduchost. Zde je, v čem je který lepší.",
        cells: {
          prix: "Zdarma (neomezený počet členů); poté Core 12 $, Business 25 $ a Max 120 $ za uživatele/měsíc (roční platba, USD), plus Enterprise na vyžádání",
          hebergement: "Hostováno na AWS; rezidence v EU (Irsko) vyhrazena pro Enterprise, bez příplatku",
          souverainete: "Export možný; rezidence v EU pouze u Enterprise",
          sousTaches: "Ano, až 7 úrovní",
          discussions: "Komentáře a integrovaný chat",
          vues: "Velmi početná: seznam, tabule, kalendář, Gantt, vytížení…",
          automatisations: "Nativní automatizace; 1000+ integrací",
          langues: "6 jazyků (včetně FR, EN, ES, DE, IT)"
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
        h1: "getRIDA, alternativa k ClickUpu bez složitosti",

        why: "ClickUp vrší funkce za cenu křivky učení, kterou mnozí považují za strmou. getRIDA sází na opak: to podstatné hned k použití, podúkoly s neomezeným zanořením, rozhraní v 15 jazycích a vaše data v Evropě od prvního dne, bez vršení úrovní a složitosti.",

        pickRivalTitle: "Vyberte si ClickUp",
        pickRival: [
          "Chcete nástroj vše v jednom pokrývající co nejvíce případů.",
          "Velmi pokročilá zobrazení (Gantt, vytížení) jsou pro vás nezbytná.",
          "Jste ochotni věnovat delší zaučení výměnou za bohatší funkce.",
          "Chcete dokumenty, whiteboardy a cíle ve stejném nástroji."
        ],
        faq: [
          {
            q: "Nenabízí ClickUp víc funkcí?",
            a: "Ano, výrazně. getRIDA dělá méně, ale bez té složitosti: vaše týmy jsou operativní okamžitě."
          },
          {
            q: "Je to s getRIDA levnější?",
            a: "Pro malý tým ano: první uživatelé jsou zdarma a cena zůstává nízká, bez hromadění úrovní funkcí."
          },
          {
            q: "Kde jsou hostována moje data?",
            a: "U getRIDA ve výchozím nastavení v Evropě. U ClickUpu je rezidence v EU (Irsko) vyhrazena pro tarif Enterprise."
          }
        ],
        footnote: "Orientační srovnání; ceny ClickUpu zjištěny 24. 11. 2026, roční fakturace, možné akce (zdroj clickup.com). ClickUp je ochranná známka příslušné společnosti."
      }
    }
  },
  update: {
    available: "K dispozici je nová verze.",
    reload: "Znovu načíst",
    later: "Později"
  },
  auth: {
    loginSubtitle: "Přihlaste se",
    signupSubtitle: "Vytvořte si účet",
    firstName: "Jméno",
    lastName: "Příjmení",
    optional: "(nepovinné)",
    email: "Email",
    password: "Heslo",
    passwordHint: "Minimálně 8 znaků.",
    signIn: "Přihlásit se",
    createAccount: "Vytvořit účet",
    noAccount: "Ještě nemáte účet?",
    signUp: "Zaregistrovat se",
    haveAccount: "Už máte účet?",
    forgotPassword: "Zapomněli jste heslo?",
    backHome: "Domů"
  },
  nav: {
    home: "Domů",
    tasks: "Úkoly",
    discussions: "Discussions",
    events: "Události",
    ideas: "Nápady",
    superadmin: "Správa platformy",
    logout: "Odhlásit se",
    myApps: "Moje aplikace getRIDA",
    spaces: "Prostory",
    newWorkspace: "Nový pracovní prostor",
    noProject: "Žádný projekt"
  },
  pageTitles: {
    login: "Přihlášení",
    signup: "Registrace",
    forgotPassword: "Zapomenuté heslo",
    resetPassword: "Obnovení hesla",
    confirmEmail: "Změna e-mailu",
    invitation: "Invitation",
    profile: "Můj profil",
    tasks: "Moje úkoly",
    discussions: "Discussions",
    events: "Události",
    ideas: "Nápady",
    newIdea: "Nový nápad",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "Projekty",
    members: "Členové",
    followed: "Mé sledované úkoly",
    events: "Události",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "Podúkoly",
    conversation: "Conversation",
    decisions: "Rozhodnutí",
    documents: "Documents",
    subscribers: "Sledující",
    activity: "Aktivita"
  },
  task: {
    title: "Název",
    titlePlaceholder: "Např. Napsat úvodní stránku",
    description: "Description",
    optional: "(nepovinné)",
    assignee: "Přiřazeno",
    nobody: "Nikdo",
    priority: "Priorita",
    priorityLow: "Nízká",
    priorityMedium: "Střední",
    priorityHigh: "Vysoká",
    status: "Stav",
    dueDate: "Termín",
    cancel: "Zrušit",
    newProject: "Nový projekt",
    newSubtask: "Nový podúkol",
    createProject: "Vytvořit projekt",
    createSubtask: "Vytvořit podúkol",
    access: "Přístup k projektu",
    accessRestricted: "Omezený",
    accessRestrictedDesc: "tvůrce, správci a níže vybraní členové.",
    accessWorkspace: "Celý prostor",
    accessWorkspaceDesc: "všichni členové prostoru.",
    allowedMembers: "Povolení členové (pokud je přístup omezený):",
    projectsList: "Seznam projektů přiřazených k tomuto prostoru.",
    noProjects: "Žádné projekty. Vytvořte první.",
    subscribe: "Sledovat",
    subscribed: "Sledujete",
    edit: "Upravit",
    projectMembers: "Členové projektu",
    attachToProject: "Přesunout pod projekt…",
    unassigned: "Nepřiřazeno",
    noDescription: "Bez popisu.",
    prefixProject: "Projekt",
    prefixTask: "Úkol",
    viewBoard: "Kanban",
    viewList: "Seznam",
    viewTree: "Stromová struktura",
    viewStructure: "Structure",
    viewLabel: "Zobrazení",
    structureDepthLabel: "Zobrazené úrovně",
    goUp: "Nahoru",
    treeTaskCol: "Úkol",
    treeOpenSubtasks: "Nedokončené podúkoly",
    treeOpenSubSubtasks: "Nedokončené pod-podúkoly",
    noTasks: "Žádné úkoly",
    dropHere: "Přetáhněte sem úkol",
    subtaskWord: "podúkol",
    subtasksWord: "podúkolů",
    dragToReorder: "Přetažením změníte pořadí",
    showMore: "Zobrazit více",
    showLess: "Zobrazit méně",
    attachments: "Přílohy",
    addSubtask: "Přidat podúkol",
    save: "Uložit",
    deleteHint: "Trvale smazat tento úkol.",
    subscribeTitle: "Sledovat",
    unsubscribeTitle: "Přestat sledovat",
    noTasksInProject: "V tomto projektu není žádný úkol. Vytvořte první.",
    noSubtasks: "Žádné podúkoly.",
    chatEmpty: "Žádné zprávy. Zahajte konverzaci.",
    deleteTaskTitle: "Smazat úkol",
    confirmDelete: "Smazat?",
    delete: "Smazat"
  },
  status: {
    TODO: "K provedení",
    IN_PROGRESS: "Probíhá",
    DONE: "Dokončeno"
  },
  priority: {
    LOW: "Nízká",
    MEDIUM: "Střední",
    HIGH: "Vysoká"
  },
  export: {
    button: "Exportovat",
    colName: "Název",
    colLevel: "Úroveň",
    colPriority: "Importance",
    colDueDate: "Datum ukončení",
    colAssignee: "Odpovědná osoba",
    colStatus: "Stav"
  },
  search: {
    open: "Hledat",
    close: "Zavřít vyhledávání",
    placeholder: "Hledat podle klíčového slova…",
    scope: "Hledání v {task} a jeho podúrovních",
    scopeWorkspace: "Hledání v prostoru {name} a celém jeho obsahu",
    history: "Nedávná hledání",
    historyEmpty: "Žádná nedávná hledání",
    results: "Výsledků: {n}",
    noResults: "Žádné výsledky",
    loading: "Hledání…",
    typeSubtask: "Podúkol",
    typeComment: "Discussion",
    typeDecision: "Rozhodnutí",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "Dobrý den",
    overview: "Zde je přehled vaší práce.",
    myTasks: "Moje úkoly k provedení",
    noMyTasks: "Momentálně vám není přiřazen žádný úkol.",
    showProjects: "Zobrazit moje projekty",
    myWorkspaces: "Moje pracovní prostory",
    newWorkspace: "Nový prostor",
    noWorkspaces: "Žádné aktivní prostory. Vytvořte první.",
    archivedWorkspaces: "Archivované prostory",
    archivedOn: "Archivováno dne",
    unarchive: "Obnovit z archivu",
    delete: "Smazat",
    projectWord: "projekt",
    projectsWord: "projektů",
    memberWord: "člen",
    membersWord: "členů",
    welcomeTitle: "Vítejte v getRIDA 🎉",
    welcomeDesc: "Začněte vytvořením prvního pracovního prostoru. Nejprve zvolíte tarif a poté do něj budete moci přidávat projekty, úkoly a spolupracovníky.",
    createFirst: "Vytvořit můj prostor"
  },
  profile: {
    back: "Domů",
    title: "Můj profil",
    photo: "Photo",
    identity: "Identita",
    tabLogin: "Přihlášení",
    language: "Jazyk",
    email: "E-mailová adresa",
    password: "Heslo",
    savedProfile: "Profil byl aktualizován.",
    passwordChanged: "Heslo bylo změněno.",
    emailSent: "Potvrzovací e-mail byl odeslán na novou adresu. Kliknutím na přijatý odkaz ji potvrďte.",
    emailChanged: "Vaše e-mailová adresa byla úspěšně změněna.",
    notifications: "Notifications",
    notifSaved: "Předvolby oznámení byly uloženy.",
    photoChoose: "Vybrat fotku",
    photoChange: "Změnit fotku",
    photoHint: "JPEG, PNG nebo WebP. Maximálně 2 MB.",
    photoSave: "Uložit",
    photoSaving: "Ukládání…",
    photoRemove: "Odstranit",
    photoAlt: "Náhled fotky"
  },
  members: {
    list: "Seznam členů přiřazených k tomuto prostoru.",
    listAdminNote: "Členy mohou přidávat pouze správci prostoru",
    seatUsage: "Rezervované licence: {used} / {max}",
    perMemberCost: "Každý aktivní člen: {price} / měsíc",
    billedUserMonthWarning: "Prvních {free} uživatelů je zdarma. Nad tento počet se každý přidaný člen počítá jako fakturovaný uživatelský měsíc za plnou cenu, i když je aktivní jen krátce a i když je vzápětí deaktivován.",
    invite: "Pozvat člena",
    you: "(vy)",
    deactivated: "deaktivován",
    creator: "(tvůrce)",
    modify: "Upravit",
    doneEditing: "Hotovo",
    back: "Zpět",
    roleUser: "Uživatel",
    roleAdmin: "Správce",
    pendingInvitations: "Čekající pozvánky",
    expired: "Vypršela",
    pendingExpires: "Čeká · vyprší dne",
    cancel: "Zrušit",
    resend: "Odeslat znovu",
    invitationSent: "E-mail s pozvánkou byl odeslán na adresu",
    memberAdded: "Člen byl přímo přidán do prostoru:",
    emailLabel: "E-mail osoby",
    emailPlaceholder: "osoba@priklad.cz",
    emailHint: "Pokud již má účet, bude přidána okamžitě. Jinak jí přijde e-mail s pozvánkou k vytvoření účtu.",
    roleLabel: "Role",
    roleHint: "Správce může zvát členy, deaktivovat je a spravovat jejich role.",
    sendInvitation: "Odeslat pozvánku",
    reactivate: "Znovu aktivovat",
    deactivate: "Deaktivovat"
  },
  workspace: {
    prefix: "Prostor:",
    archive: "Archivovat",
    administration: "Administration",
    administrationDesc: "Správa tohoto pracovního prostoru.",
    adminEnoughAdmins: "Doporučujeme ponechat v tomto prostoru více správců: zůstane tak spravovatelný, i kdyby jeden z nich přestal být k dispozici.",
    tabPlan: "Tarif",
    tabAccess: "Přístup",
    tabIdentity: "Identita",
    tabUsage: "Spotřeba",
    tabBilling: "Fakturace",
    tabGuide: "Návod k použití",
    adminMode: "Režim správy",
    exitAdmin: "Ukončit režim správy",
    exit: "Opustit",
    archiveSectionTitle: "Archivace",
    archiveSectionDesc: "Archivace prostor skryje, aniž by smazala jeho data. Po archivaci jej lze obnovit nebo trvale smazat.",
    archivedBanner: "Tento prostor je archivován — skryt ve vašem aktivním seznamu.",
    archiveWarning: "Archivované prostory budou po jednom měsíci smazány.",
    archiveConfirmQuestion: "Potvrdit archivaci tohoto prostoru?",
    archiveConfirm: "Ano, archivovat",
    archiveCancel: "Zrušit",
    archivedConfirmation: "Tento prostor je archivován, najdete jej a můžete jej znovu aktivovat na domovské stránce.",
    unarchive: "Obnovit z archivu",
    deletePermanently: "Trvale smazat",
    followedDesc: "Úkoly v tomto prostoru, které sledujete (👁).",
    followedEmpty: "V tomto prostoru nesledujete žádný úkol.",
    eventsDesc: "Nedávné změny úkolů v tomto prostoru, které sledujete, od nejnovější po nejstarší.",
    eventsEmpty: "V tomto prostoru nejsou žádné události.",
    discussionsDesc: "Diskuse k úkolům v tomto prostoru, do kterých přišla zpráva v době, kdy jste je sledovali.",
    discussionsEmpty: "V tomto prostoru nejsou žádné diskuse.",
    notFollowing: "(již nesledováno)",
    rename: "Přejmenovat prostor",
    renameSave: "Potvrdit",
    renameCancel: "Zrušit",
    renameEmpty: "Zadejte název."
  },
  identity: {
    desc: "Informace o firmě přiřazené k tomuto prostoru.",
    legalName: "Obchodní firma",
    siret: "SIRET",
    vatNumber: "DIČ (EU)",
    addressLine1: "Adresa",
    postalCode: "PSČ",
    city: "Město",
    country: "Země",
    contactEmail: "Kontaktní e-mail",
    phone: "Telefon",
    optional: "(nepovinné)",
    save: "Uložit",
    saved: "Informace byly uloženy."
  },
  usage: {
    desc: "Využití tohoto prostoru v porovnání s limity jeho tarifu.",
    plan: "Tarif",
    changePlan: "Změnit předplatné",
    applyChange: "Potvrdit změnu",
    cancel: "Zrušit",
    maxSeatsLive: "Maximální povolený počet licencí: {seats}",
    currentMembersLive: "Aktivní členové: {n}",
    capRequired: "Zadejte limit rozpočtu pro tento placený tarif.",
    seatsOverWarning: "Při {m} aktuálně aktivních členech by měl být váš minimální limit pro vybraný tarif {min}. Zvyšte limit, zvolte nižší tarif nebo odeberte aktivní uživatele.",
    seatsOverWarningFree: "Tarif FREE je omezen na {seats} uživatele, ale máte {m} aktivních členů. Přejděte na placený tarif nebo odeberte aktivní uživatele.",
    seatsOk: "Platné nastavení — povoleno {seats} licencí pro {m} aktivních členů.",
    planErrorCapUnset: "Pro přechod na {plan} nejprve níže nastavte limit rozpočtu pokrývající vašich {n} členů.",
    planErrorSeatLimit: "Vašich {n} členů by překročilo aktuální limit u tarifu {plan}. Zvyšte limit níže (nebo snižte počet členů).",
    planRecapDesc: "Váš aktuální tarif a co obsahuje.",
    capChosen: "Zvolili jste následující limit: {cap} měsíčně.",
    capChosenEditPrefix: "Zvolili jste následující limit:",
    capChosenEditSuffix: "€ měsíčně",
    capMonthlyLabel: "Měsíční limit plateb",
    perMonth: "měsíčně",
    usersMax: "Maximálně {n} uživatelů",
    usersMaxUnlimited: "Neomezený počet uživatelů",
    includes: "Součástí tohoto tarifu",
    members: "Členové",
    projects: "Projekty",
    storage: "Úložiště",
    perUser: "na uživatele",
    pendingInvites: "Čekající pozvánky",
    unlimited: "neomezeně",
    nearLimit: "Blížíte se limitu svého tarifu u položek: {items}. Zvažte změnu předplatného.",
    pendingPlanNotice: "Změna na {plan} byla zaznamenána: projeví se při příštím nočním zpracování.",
    activatePlan: "Aktivovat tarif",
    activateImmediateNote: "Tarif se aktivuje okamžitě, jakmile nastavíte limit a uložíte kartu.",
    planErrorNoCard: "Chcete-li aktivovat {plan}, nejprve níže uložte platební kartu."
  },
  billingInfo: {
    title: "Jak funguje fakturace",
    intro: "Váš prostor se účtuje podle využití: platíte jen za osoby, které jej používají, a výši částky máte pod kontrolou.",
    budgetTitle: "Limit rozpočtu si určujete vy",
    budgetBody: "U placeného tarifu není stanoven žádný limit licencí. Abyste se vyhnuli nepříjemným překvapením, sami určíte maximální měsíční částku: ta se promítne do maximálního počtu účtovaných licencí. Dokud limit není nastaven, nelze přidat žádného nového člena. Můžete jej kdykoli zvýšit nebo snížit.",
    points: [
      {
        title: "Jedna faktura měsíčně",
        body: "Sečte se vaše spotřeba za měsíc a uhradí ji jediná faktura, zpětně. Při přidání člena se nic neúčtuje."
      },
      {
        title: "Jednotka: uživatelský měsíc",
        body: "Každá osoba, která měla licenci byť jen na okamžik během měsíce, se počítá jako jedna jednotka za plnou cenu (bez poměrného krácení). Jeden uživatel se počítá jen jednou, i když je přidán a odebrán opakovaně."
      },
      {
        title: "Prvních 5 je zdarma",
        body: "U všech tarifů platí bezplatný limit 5 uživatelů: platíte jen za uživatele nad pátého. Tým o 5 osobách nebo méně neplatí nic."
      },
      {
        title: "Ceny",
        body: "Zdarma: 0 €. PRO: 3 € za uživatele a měsíc, nad 5. BUSINESS: 6 € za uživatele a měsíc, nad 5."
      },
      {
        title: "Bezplatný tarif",
        body: "Až 5 členů, bez jakékoli faktury. Nad tento počet přejděte na placený tarif."
      },
      {
        title: "Obměna týmu",
        body: "Deaktivací člena se okamžitě uvolní licence: můžete přidat jiného, aniž byste překročili limit."
      },
      {
        title: "Vždy upozorněni před platbou",
        body: "Při každém přidání vám sdělíme dopad na fakturu a zbývající rozpočet. Přehled je neustále k dispozici a e-mail vás upozorní několik dní před splatností."
      },
      {
        title: "Platba",
        body: "U placených tarifů je vyžadována platná karta. V případě neúspěšné platby vás upomeneme a budete mít lhůtu na nápravu; vaše data se nikdy nemažou."
      }
    ],
    notActive: "Fakturace ještě není aktivována: tato stránka popisuje, jak funguje.",
    estimateTitle: "Odhadované náklady za aktuální měsíc",
    estimateAmount: "{amount} tento měsíc",
    estimateUsers: "Dosud účtovaných uživatelů: {n}",
    estimateHint: "Odhad k tomuto okamžiku; může se zvýšit, pokud budou do konce měsíce aktivní noví členové.",
    estimateFree: "Bezplatný tarif: nic se neúčtuje.",
    paymentTitle: "Platební metoda",
    paymentNoCard: "Pro strhávání měsíčních faktur není uložena žádná karta.",
    paymentCardOnFile: "Karta je uložena; měsíční faktury se z ní automaticky strhávají.",
    paymentAdd: "Uložit kartu",
    paymentUpdate: "Změnit kartu",
    paymentHint: "Budete přesměrováni na zabezpečenou stránku Stripe; přes getRIDA neprocházejí žádné údaje o kartě.",
    paymentRemove: "Odebrat kartu",
    paymentRemoveWarning: "Pokud kartu odeberete, prostor může být zablokován v případě neuhrazené faktury (neuhrazená faktura pozastaví prostor)."
  },
  billing: {
    planChangePending: "Změna vašeho tarifu se projeví dnes v noci."
  },
  invoices: {
    listTitle: "Faktury",
    currentCycleRow: "Aktuální měsíc",
    ongoing: "probíhá",
    usersCount: "Účtovaných uživatelů: {n}",
    estimatedAmount: "odhad {amount}",
    viewDetail: "Zobrazit podrobnosti",
    backToBilling: "Zpět na fakturaci",
    currentCycleTitle: "Aktuální měsíc",
    invoiceTitle: "Faktura",
    planLabel: "Tarif",
    amountLabel: "Částka",
    amountEstimatedLabel: "Odhadovaná částka",
    usersLabel: "Účtovaní uživatelé",
    statusLabel: "Stav",
    statusPending: "Čeká na úhradu",
    statusPaid: "Zaplaceno",
    statusOverdue: "Po splatnosti",
    due: "Splatnost dne {date}",
    pay: "Zaplatit tuto fakturu",
    payPageTitle: "Platba faktury",
    paySimulation: "Ukázka: platba je simulovaná. Nic se nestrhává — platba kartou bude připojena ke Stripe později.",
    payIntro: "Potvrďte úhradu této faktury.",
    payConfirm: "Zaplatit {amount}",
    payCancel: "Zrušit",
    lateFeeNotice: "Každé zpoždění platby s sebou nese úroky z prodlení v zákonné výši a paušální náhradu 40 € za náklady na vymáhání (podnikatelé).",
    currentEstimateNote: "Odhad k tomuto okamžiku: konečná částka se stanoví při uzavření měsíce.",
    usersSectionTitle: "Aktivní uživatelé v daném období",
    franchiseNote: "Prvních {free} uživatelů je v ceně zdarma: účtováno {billed} z {active} aktivních.",
    empty: "V tomto období nejsou žádní aktivní uživatelé.",
    anonymized: "Anonymizovaný účet",
    stillActive: "stále aktivní"
  },
  suspended: {
    title: "Prostor pozastaven",
    adminLead: "Jedna nebo více měsíčních faktur je po splatnosti a nebyla uhrazena. Pro obnovení přístupu vašeho týmu je nutné uhradit fakturu za předchozí měsíc: uhraďte ji přímo níže a prostor se okamžitě znovu aktivuje.",
    memberLead: "Přístup k tomuto prostoru je dočasně pozastaven: faktura za předchozí měsíc nebyla uhrazena. Správce prostoru ji musí uhradit, aby se přístup obnovil — kontaktujte některého z nich níže.",
    invoicesTitle: "Faktury po splatnosti",
    overdueSince: "splatnost překročena dne {date}",
    pay: "Zaplatit",
    adminsTitle: "Správci ke kontaktování"
  },
  documents: {
    projectDocuments: "Dokumenty projektu",
    taskDocuments: "Documents",
    emptyProject: "V tomto projektu nejsou žádné dokumenty.",
    emptyTask: "K tomuto úkolu není připojen žádný dokument.",
    upload: "Nahrát",
    attachFromProject: "Připojit dokument z projektu",
    detach: "Odpojit",
    detachTitle: "Odpojit od tohoto úkolu",
    add: "Přidat dokument"
  },
  projectMembers: {
    title: "Členové projektu",
    backToProject: "Zpět na projekt",
    creator: "Tvůrce",
    creatorAccessNote: "Plný přístup (tvůrce projektu).",
    membersTitle: "Členové",
    roleAdmin: "Správce",
    roleMember: "Člen",
    promote: "Povýšit na správce",
    demote: "Odebrat roli správce",
    remove: "Odebrat",
    addTitle: "Přidat členy",
    addButton: "Přidat",
    addEmpty: "Všichni členové prostoru již mají k projektu přístup.",
    visibilityTitle: "Přístup k projektu",
    currentlyRestricted: "Projekt je omezen na níže uvedené členy.",
    currentlyOpen: "Tento projekt je otevřený celému prostoru.",
    openToWorkspace: "Otevřít celému prostoru",
    restrict: "Omezit na členy",
    ownerRescue: "Přidat mě jako správce",
    ownerRescueHint: "Jste vlastníkem prostoru, ale ne správcem tohoto projektu."
  },
  decisions: {
    projectDecisions: "Rozhodnutí projektu",
    projectDecisionsDesc: "Rozhodnutí označená jako „rozhodnutí projektu“ napříč všemi úkoly tohoto projektu.",
    noProjectDecisions: "Zatím žádná rozhodnutí projektu.",
    inTask: "v",
    taskDecisionsTop: "Rozhodnutí tohoto úkolu",
    taskDecisions: "Rozhodnutí",
    add: "Přidat",
    noDecisions: "K tomuto úkolu nejsou žádná rozhodnutí.",
    unmarkTitle: "Zrušit zobrazení na úrovni projektu",
    markTitle: "Zobrazit toto rozhodnutí na úrovni projektu",
    projectDecision: "Rozhodnutí projektu",
    markProjectDecision: "Označit jako rozhodnutí projektu",
    deleteTitle: "Smazat toto rozhodnutí",
    delete: "Smazat"
  },
  comments: {
    placeholder: "Napište zprávu… @ zmínka, $ dokument.",
    save: "Uložit",
    send: "Okomentovat",
    cancel: "Zrušit",
    edit: "Upravit",
    edited: "(upraveno)",
    editedOn: "Upraveno dne"
  },
  followers: {
    none: "Tento úkol zatím nikdo nesleduje.",
    countOne: "Tento úkol sleduje 1 osoba.",
    countMany: "Počet sledujících: {n}.",
    addPerson: "Přidat osobu…",
    add: "Přidat",
    you: "vy"
  },
  activity: {
    none: "Zatím žádná aktivita.",
    created: "vytvořil(a) tento úkol",
    statusChanged: "změnil(a) stav:",
    priorityChanged: "změnil(a) prioritu:",
    dueSet: "nastavil(a) termín na {date}",
    dueRemoved: "odstranil(a) termín",
    dueChanged: "změnil(a) termín: {from} → {to}",
    unassigned: "zrušil(a) přiřazení",
    reassigned: "změnil(a) přiřazení z {from} na {to}",
    assigned: "přiřadil(a) uživateli {name}",
    renamed: "přejmenoval(a): „{from}“ → „{to}“",
    descriptionChanged: "změnil(a) popis",
    subtaskAdded: "přidal(a) podúkol „{name}“",
    subtaskRemoved: "smazal(a) podúkol „{name}“",
    commentAdded: "napsal(a) zprávu v diskusi",
    mentioned: "zmínil(a) uživatele {name} v diskusi",
    someone: "někdo",
    modified: "změnil(a) úkol",
    mentionedYou: "vás zmínil(a) v diskusi",
    updatedTask: "aktualizoval(a) tento úkol",
    updatedTaskWith: "aktualizoval(a) tento úkol:",
    and: "a",
    aspectStatus: "stav",
    aspectPriority: "priorita",
    aspectDueDate: "termín",
    aspectAssigned: "přiřazení",
    aspectTitle: "název",
    aspectDescription: "description",
    aspectSubtaskAdded: "přidán podúkol",
    aspectSubtaskRemoved: "smazán podúkol",
    followerAdded: "vás přidal(a) jako sledujícího",
    decisionAdded: "přidal(a) rozhodnutí",
    documentAdded: "přidal(a) dokument „{name}“",
    reparented: "přesunul(a) tento úkol: {from} → {to}",
    reparentedTo: "přesunul(a) tento úkol pod {to}",
    promotedToProject: "změnil(a) tento úkol na projekt: {from} → {to}",
    promotedToProjectTo: "změnil(a) tento úkol na projekt {to}",
    attachedToProject: "přiřadil(a) tento projekt pod jiný: {from} → {to}",
    attachedToProjectTo: "přiřadil(a) tento projekt pod {to}"
  },
  hierarchy: {
    editToggle: "Upravit hierarchii",
    editDone: "Hotovo",
    editingBanner: "Režim úprav hierarchie",
    promote: "Posunout o úroveň výš",
    promoteShort: "Posunout výš",
    promoteToProjectTitle: "Změnit na projekt (vytvoří nový samostatný projekt)",
    promoteToProjectAdminOnly: "Tento úkol může změnit na projekt pouze správce projektu",
    attach: "Přiřadit pod jiný úkol",
    attachShort: "Přiřadit",
    attachToProjectShort: "Přesunout pod projekt",
    attachNoSibling: "Není k dispozici žádný sourozenecký úkol",
    attachPickSibling: "Přiřadit pod…",
    confirmTitle: "Přesunout v hierarchii",
    subtreeFollows: "Případné podúkoly se přesunou s ním.",
    confirmMove: "Přesunout",
    moving: "Přesouvání…"
  },
  promoteToProject: {
    title: "Změnit na projekt",
    intro: "Tento úkol se stane samostatným projektem. Jeho podúkoly ho následují a tvoří tento nový projekt. Níže uvedené osoby se stanou jeho členy; další můžete přidat později.",
    backToTask: "Zpět na úkol",
    alertTitle: "Vytváříte nový projekt",
    alertBody: "Tento úkol opouští projekt „{project}“ a stává se samostatným projektem s vlastními členy a vlastními pravidly přístupu, které budete spravovat zvlášť.",
    membersTitle: "Členové nového projektu",
    roleAdmin: "Správce",
    roleMember: "Člen",
    warningTitle: "Upozornění",
    warningRestricted: "Osoby, které tyto úkoly viděly pouze přes aktuální projekt, aniž by za ně byly odpovědné, k nim po oddělení projektu ztratí přístup.",
    warningWorkspace: "Aktuální projekt je otevřený celému prostoru: po změně uvidí tyto úkoly pouze osoby uvedené výše. Ostatní členové prostoru je přestanou vidět.",
    confirmButton: "Změnit na projekt",
    confirming: "Probíhá změna…"
  },
  attachToProject: {
    title: "Přesunout tento projekt pod jiný projekt",
    backToProject: "Zpět na projekt",
    intro: "„{source}“ se stane podčástí projektu „{target}“. Jeho přístup již nebude záviset na vlastních členech, ale na členech cílového projektu.",
    pickIntro: "Vyberte projekt, pod který chcete umístit „{project}“. Nabízeny jsou pouze projekty, které v tomto prostoru spravujete.",
    pickEmpty: "Není k dispozici žádný cílový projekt: musíte být správcem jiného projektu v tomto prostoru.",
    pickSelect: "Vybrat",
    targetLabel: "Cílový projekt",
    changeTarget: "Změnit cílový projekt",
    workspaceNoticeTitle: "Upozornění",
    workspaceNoticeBody: "„{source}“ byl otevřený celému prostoru. Po umístění pod „{target}“ již není: nově se řídí přístupem projektu „{target}“.",
    blockersTitle: "Přesun zablokován: některé osoby by ztratily přístup",
    blockersBody: "Níže uvedené osoby mají přístup k „{source}“ (odpovědné osoby, členové nebo tvůrce), ale ne k „{target}“. Tento přesun by jim přístup odebral. Nejprve je přidejte do „{target}“ nebo je odeberte z „{source}“ a zkuste to znovu.",
    blockerReason: "bez přístupu k „{target}“",
    exposureTitle: "Tým cílového projektu tento projekt uvidí",
    exposureBody: "Umístěním „{source}“ pod „{target}“ uvidí níže uvedené osoby — které mají přístup k „{target}“, ale zatím ne k „{source}“ — celý jeho obsah.",
    exposureEmpty: "Nikdo nový nezíská přístup: tým cílového projektu již k tomuto projektu přístup má.",
    confirmButton: "Přesunout tento projekt",
    confirming: "Přesouvání…",
    blockedHint: "Tlačítko je zakázáno, dokud existují osoby, které by ztratily přístup.",
    errNotAProject: "Pouze projekt (kořenový úkol) lze přesunout pod jiný projekt.",
    errTargetNotProject: "Cílový projekt nebyl nalezen nebo není projektem.",
    errCycle: "Projekt nelze přesunout pod sebe sama.",
    errCrossWorkspace: "Oba projekty musí patřit do stejného pracovního prostoru.",
    errNotProjectAdmin: "Musíte být správcem zdrojového i cílového projektu.",
    errBlocked: "Přesun není možný: některé osoby by ztratily přístup. Vyřešte blokace a zkuste to znovu."
  },
  events: {
    title: "Události",
    desc: "Nedávné změny úkolů, které sledujete (👁), od nejnovější po nejstarší. Sledujte úkol, aby se zde zobrazovaly jeho aktualizace.",
    empty: "Zatím žádné události. Sledujte úkol, abyste byli informováni o jeho změnách.",
    hideMine: "Skrýt moje akce"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "Žádné diskuse. Sledujte úkol nebo napište zprávu, aby se zde diskuse objevily."
  },
  filters: {
    reset: "Obnovit filtry"
  },
  sort: {
    by: "Seřadit podle",
    asc: "Vzestupně",
    desc: "Sestupně",
    task: {
      echeance: "Termín",
      priorite: "Priorita",
      titre: "Název",
      creation: "Datum vytvoření",
      statut: "Stav",
      assigne: "Přiřazeno"
    },
    discussion: {
      activite: "Poslední aktivita",
      creation: "Datum vytvoření",
      titre: "Název"
    },
    event: {
      date: "Date",
      titre: "Název"
    }
  },
  descriptionReveal: {
    show: "Zobrazit popis",
    hide: "Skrýt popis",
    more: "Zobrazit více",
    less: "Zobrazit méně"
  },
  newWorkspace: {
    back: "Domů",
    title: "Nový pracovní prostor",
    nameLabel: "Název prostoru",
    namePlaceholder: "Např. Marketingový tým",
    planLabel: "Tarif",
    planHint: "Můžete jej později změnit ve správě prostoru.",
    planStep: "Vyberte si tarif",
    create: "Vytvořit prostor"
  },
  deleteWorkspace: {
    title: "Smazat prostor",
    warning: "Tuto akci nelze vrátit. Smazáním prostoru „{name}“ bude trvale smazán veškerý jeho obsah:",
    projects: "Projekty",
    subtasks: "Podúkoly",
    members: "Členové",
    pendingInvitations: "Čekající pozvánky",
    lossWarning: "Všechny výše uvedené úkoly a projekty budou ztraceny bez možnosti obnovy.",
    confirmPrompt: "Pro potvrzení zadejte název prostoru:",
    deleting: "Mazání…",
    deleteButton: "Trvale smazat tento prostor"
  },
  documentPage: {
    file: "Soubor",
    maxSize: "Maximálně 10 MB.",
    dropHint: "Přetáhněte sem soubor nebo jej vyberte",
    simpleName: "Zjednodušený název",
    optional: "(nepovinné)",
    namePlaceholder: "Výchozí: název souboru",
    upload: "Nahrát",
    rename: "Přejmenovat",
    deleteConfirm: "Smazat tento dokument? Bude odebrán ze všech propojených úkolů.",
    delete: "Smazat",
    download: "Stáhnout",
    uploadedBy: "Nahrál(a)",
    uploadedOn: "Datum nahrání",
    size: "Velikost",
    linkedTasks: "Propojené úkoly",
    noLinks: "Tento dokument není propojen s žádným úkolem.",
    cancel: "Zrušit",
    newTitle: "Přidat dokument",
    tabFile: "Nahrát soubor",
    tabLink: "Přidat odkaz",
    linkUrl: "Adresa (URL)",
    urlPlaceholder: "https://priklad.cz/dokument",
    linkNamePlaceholder: "Výchozí: adresa webu",
    addLink: "Přidat odkaz",
    openInNewTab: "Otevřít",
    openLink: "Otevřít odkaz",
    linkLabel: "Odkaz",
    newDesc: "Dokument bude přidán k dokumentům projektu a propojen s úkolem „{title}“.",
    attachTitle: "Připojit dokument",
    attachDesc: "Dokumenty projektu k propojení s úkolem „{title}“.",
    attachEmpty: "V tomto projektu není k dispozici žádný dokument. Nahrajte jej z úkolu.",
    attach: "Připojit",
    unitBytes: "B",
    unitKb: "kB",
    unitMb: "MB"
  },
  profileForms: {
    save: "Uložit",
    currentEmail: "Aktuální adresa:",
    newEmail: "Nová e-mailová adresa",
    currentPassword: "Aktuální heslo",
    emailChangeHint: "Na novou adresu bude odeslán potvrzovací e-mail; změna se projeví až po kliknutí na přijatý odkaz.",
    sendConfirmation: "Odeslat potvrzení",
    newPassword: "Nové heslo",
    confirmNewPassword: "Potvrdit nové heslo",
    changePassword: "Změnit heslo",
    confirmPassword: "Potvrdit heslo",
    createAndJoin: "Vytvořit účet a připojit se"
  },
  invitePage: {
    unavailable: "Pozvánka není k dispozici",
    expired: "Platnost tohoto odkazu na pozvánku vypršela. Požádejte danou osobu o zaslání nové.",
    invalid: "Tento odkaz na pozvánku je neplatný nebo již byl použit.",
    goToLogin: "Přejít na přihlášení",
    invitesYou: "vás zve do prostoru",
    createToAccept: "Pro přijetí si vytvořte účet.",
    alreadyAccount: "Již máte účet getRIDA — připojte se k prostoru a poté se přihlaste.",
    join: "Připojit se k prostoru",
    loggedInAs: "Jste přihlášeni pod účtem {name}.",
    signOutToContinue: "Chcete-li se k „{workspace}“ připojit s adresou {email}, nejprve se odhlaste.",
    signOutAndContinue: "Odhlásit se a pokračovat"
  },
  forgotPassword: {
    title: "Zapomenuté heslo",
    desc: "Zadejte svou e-mailovou adresu: pokud účet existuje, obdržíte odkaz pro obnovení hesla.",
    emailLabel: "Email",
    submit: "Odeslat odkaz",
    sent: "Pokud pro tuto adresu účet existuje, byl právě odeslán e-mail s odkazem pro obnovení. Nezapomeňte zkontrolovat nevyžádanou poštu.",
    backToLogin: "Zpět na přihlášení",
    unavailable: "Odkaz není k dispozici",
    invalid: "Tento odkaz pro obnovení je neplatný nebo již byl použit.",
    expired: "Platnost tohoto odkazu pro obnovení vypršela. Vyžádejte si nový.",
    resetTitle: "Nové heslo",
    resetDesc: "Zvolte nové heslo pro {email}.",
    newPassword: "Nové heslo",
    confirmPassword: "Potvrdit heslo",
    resetSubmit: "Obnovit heslo"
  },
  confirmEmail: {
    unavailable: "Odkaz není k dispozici",
    expired: "Platnost tohoto potvrzovacího odkazu vypršela. Zopakujte žádost ve svém profilu.",
    invalid: "Tento odkaz je neplatný nebo již byl použit.",
    prompt: "Potvrďte změnu své e-mailové adresy na",
    confirmButton: "Potvrdit můj nový e-mail"
  },
  membersPage: {
    title: "Členové",
    invite: "Pozvat člena",
    resent: "E-mail s pozvánkou byl znovu odeslán na adresu {email}.",
    you: "(vy)",
    owner: "Vlastník",
    member: "Člen",
    pendingInvitations: "Čekající pozvánky",
    expired: "Vypršela",
    pendingExpires: "Čeká · vyprší dne",
    resend: "Odeslat znovu",
    cancel: "Zrušit"
  },
  email: {
    changeSubject: "Potvrďte svou novou e-mailovou adresu getRIDA",
    changeBody: "Dobrý den, {name},\n\nVe vašem účtu getRIDA byla podána žádost o změnu e-mailové adresy na „{newEmail}“. Pro její potvrzení klikněte na odkaz níže:\n\n{url}\n\nPlatnost odkazu vyprší {expires}.\n\nPokud jste tuto žádost nepodali vy, tento e-mail ignorujte: vaše aktuální adresa zůstane beze změny.\n\n— Tým getRIDA",
    inviteSubject: "{inviter} vás zve do prostoru „{workspace}“ v getRIDA",
    inviteBody: "Dobrý den,\n\n{inviter} vás zve ke spolupráci v pracovním prostoru „{workspace}“ v getRIDA. Chcete-li si vytvořit účet a připojit se, klikněte na odkaz níže:\n\n{url}\n\nPlatnost odkazu vyprší {expires}.\n\nPokud se vás to netýká, tento e-mail jednoduše ignorujte.\n\n— Tým getRIDA",
    inviteAcceptedSubject: "{member} se připojil(a) k prostoru „{workspace}“ v getRIDA",
    inviteAcceptedBody: "Dobrý den, {inviter},\n\n{member} ({email}) přijal(a) vaši pozvánku a připojil(a) se k pracovnímu prostoru „{workspace}“ v getRIDA.\n\nNajdete ho/ji mezi členy prostoru:\n\n{url}\n\n— Tým getRIDA",
    addedSubject: "{inviter} vás přidal(a) do prostoru „{workspace}“ v getRIDA",
    addedBody: "Dobrý den,\n\n{inviter} vás přidal(a) do pracovního prostoru „{workspace}“ v getRIDA. Přístup k němu máte již nyní:\n\n{url}\n\nPokud se vás to netýká, tento e-mail jednoduše ignorujte.\n\n— Tým getRIDA",
    resetSubject: "Obnovení vašeho hesla getRIDA",
    resetBody: "Dobrý den, {name},\n\nByla podána žádost o obnovení hesla k vašemu účtu getRIDA. Chcete-li zvolit nové heslo, klikněte na odkaz níže:\n\n{url}\n\nPlatnost odkazu vyprší {expires}.\n\nPokud jste tuto žádost nepodali vy, tento e-mail ignorujte: vaše aktuální heslo zůstane beze změny.\n\n— Tým getRIDA",
    notifyMentionSubject: "{actor} vás zmínil(a) v úkolu „{task}“",
    notifyMentionBody: "Dobrý den, {name},\n\n{actor} vás zmínil(a) v diskusi k úkolu „{task}“ ({workspace}) v getRIDA.",
    notifyAssignedSubject: "Byl vám přiřazen úkol: „{task}“",
    notifyAssignedBody: "Dobrý den, {name},\n\n{actor} vám přiřadil(a) úkol „{task}“ ({workspace}) v getRIDA.",
    notifyFollowerSubject: "Nyní sledujete „{task}“",
    notifyFollowerBody: "Dobrý den, {name},\n\n{actor} vás přidal(a) jako sledujícího úkolu „{task}“ ({workspace}) v getRIDA. Od této chvíle budete dostávat jeho aktualizace.",
    notifyUpdateSubject: "Aktivita v úkolu „{task}“",
    notifyUpdateBody: "Dobrý den, {name},\n\n{actor} {detail} — úkol „{task}“ ({workspace}) v getRIDA.",
    notifyFooter: "—\nSpravovat předvolby oznámení: {manage}\n\n— Tým getRIDA",
    notifyCtaTask: "Zobrazit úkol",
    notifyManageLabel: "Spravovat předvolby oznámení",
    digestSubject: "Váš souhrn aktivity v getRIDA",
    digestIntro: "Dobrý den, {name},\n\nZde jsou novinky u úkolů, které sledujete, od vašeho posledního souhrnu:",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "—\nTento souhrn dostáváte, protože tyto úkoly sledujete.\nSpravovat předvolby oznámení: {manage}\n\n— Tým getRIDA"
  },
  notifications: {
    intro: "Vyberte, jak vás getRIDA upozorňuje e-mailem. Přečtení v aplikaci zruší čekající e-maily: aktivní člen tak dostane jen málo zpráv.",
    emailEnabled: "Dostávat oznámení e-mailem",
    channelInstant: "Okamžitě",
    channelDigest: "Souhrn",
    channelOff: "Nikdy",
    digestCadence: "Frekvence souhrnu",
    digestCadenceHint: "Seskupí oznámení typu „Souhrn“ do jednoho e-mailu.",
    digestDaily: "Jednou denně",
    digestHourly: "Každou hodinu",
    categories: {
      mentions: {
        label: "Zmínky (@já)",
        hint: "Když vás někdo zmíní v diskusi."
      },
      assignments: {
        label: "Úkoly, které se mě týkají",
        hint: "Přiřazení úkolu nebo přidání jako sledujícího."
      },
      discussions: {
        label: "Diskuse sledovaných úkolů",
        hint: "Nové zprávy, kromě zmínek."
      },
      taskChanges: {
        label: "Změny sledovaných úkolů",
        hint: "Stav, termín, priorita, název, podúkoly…"
      },
      dueReminders: {
        label: "Připomenutí termínu",
        hint: "Blíží-li se termín úkolu, který je vám přiřazen."
      }
    }
  },
  theme: {
    darkMode: "Tmavý režim"
  },
  shortcuts: {
    title: "Klávesové zkratky",
    primary: "Hlavní akce",
    edit: "Upravit",
    cancel: "Zrušit / zavřít",
    close: "Zavřít"
  },
  appError: {
    title: "Došlo k chybě",
    desc: "Stránku se nepodařilo zobrazit. Stává se to občas hned po aktualizaci: načtěte stránku znovu, abyste získali nejnovější verzi.",
    reload: "Znovu načíst stránku"
  },
  budgetCap: {
    title: "Měsíční limit rozpočtu",
    hint: "U placeného tarifu si sami určujete maximální měsíční částku. Povolené licence = tento limit ÷ cena za uživatele. Dokud není nastaven, nelze přidat žádného člena.",
    label: "Měsíční limit (€)",
    save: "Uložit limit",
    current: "Limit: {amount} / měsíc → povoleno licencí: {seats}",
    active: "Aktivních členů: {n}",
    unsetWarning: "Limit není nastaven: nastavte jej, abyste mohli přidávat členy.",
    unitNote: "Jednotková cena: {price} za uživatele a měsíc."
  },
  landing: {
    signIn: "Přístup k mému účtu",
    signUp: "Zaregistrovat se",
    openApp: "Otevřít můj prostor",
    nav: {
      advantages: "Výhody",
      comparatif: "Srovnání",
      pricing: "Ceník",
      faq: "FAQ"
    },
    heroTitle: "Váš kolaborativní nástroj pro řízení projektů",
    heroSubtitle: "Projekty, úkoly, diskuse a rozhodnutí na jednom místě — pro celý tým, bez vysoké ceny.",
    heroPrimary: "Začít zdarma",
    heroNoCard: "Bez platební karty",
    trustEu: "Hostováno v Evropě",
    trustLangs: "15 jazyků",
    trustStorage: "Úložiště v ceně",
    advantagesTitle: "Proč getRIDA",
    advFloorTitle: "Nízká cena",
    advFloorDesc: "Levný uživatel a zahrnuté úložiště s pojistkami: cena co nejblíže skutečným nákladům.",
    advSovTitle: "Suverenita",
    advSovDesc: "Vaše data jsou hostována v Evropě, pod vaší kontrolou a kdykoli exportovatelná.",
    advSimpleTitle: "Jednoduchost",
    advSimpleDesc: "Vnořené podúkoly, zobrazení seznamu a tabule, diskuse a rozhodnutí na jednom místě.",
    advMultiTitle: "Vícejazyčnost",
    advMultiDesc: "Rozhraní ve francouzštině, angličtině, španělštině, němčině a italštině, s nastavením pro každého uživatele.",
    offersTitle: "Jednoduché tarify",
    offersSubtitle: "Paušální cena za uživatele, bez množstevních slev.",
    franchiseBanner: "Prvních {free} uživatelů je zdarma — platíte jen za další.",
    priceAboveFranchise: "za uživatele nad {free}",
    billingMonthly: "Měsíčně",
    billingYearly: "Ročně",
    billingYearlyNote: "2 měsíce zdarma",
    perMonth: "/ uživatel / měsíc",
    perYear: "/ uživatel / rok",
    upTo: "Až",
    perUser: "/ uživatel",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "Uživatelé",
    rowStorage: "Úložiště",
    rowSpecifics: "V ceně",
    freePrice: "0 €",
    freeSeats: "až 5",
    freeStorage: "2 GB",
    freeSpec: "To podstatné pro začátek",
    proSeats: "Neomezeně",
    proStorage: "5 GB / uživatel",
    proSpec: "Měsíc zdarma na zkoušku",
    businessSeats: "Neomezeně",
    businessStorage: "20 GB / uživatel",
    businessSpec: "SSO, SLA, vyhrazená podpora",
    freeCta: "Vytvořit prostor",
    proCta: "Vyzkoušet Pro",
    businessCta: "Kontaktujte nás",
    offersFootnote: "Úložiště v ceně, s pojistkami nad rámec kvóty.",
    faqTitle: "Časté dotazy",
    faq1Q: "Co zahrnuje bezplatné úložiště?",
    faq1A: "Každý tarif zahrnuje objem úložiště pro vaše dokumenty a přílohy. Nad rámec kvóty platí pojistky — vaše data zůstávají přístupná.",
    faq2Q: "Kde jsou hostována moje data?",
    faq2A: "V Evropě. Svá data máte pod kontrolou a můžete je kdykoli exportovat.",
    faq3Q: "Mohu službu kdykoli zrušit?",
    faq3A: "Ano. Placené tarify jsou bez závazků; kdykoli se můžete vrátit k bezplatnému tarifu.",
    faq4Q: "Mohu službu vyzkoušet zdarma?",
    faq4A: "Ano: tarif Free je zdarma a bez platební karty a tarif Pro nabízí měsíc zdarma na zkoušku.",
    faq5Q: "Jak funguje fakturace?",
    faq5A: "Platíte za aktivního uživatele a měsíc — ale vašich prvních {free} uživatelů zůstává zdarma u všech tarifů. Nad tento počet se účtují pouze další uživatelé, podle ceny zvoleného tarifu.",
    finalTitle: "Vytvořte si prostor během několika minut",
    finalSubtitle: "Začněte zdarma, bez platební karty.",
    finalCta: "Začít zdarma",
    footerTagline: "Řízení projektů za cenu úložiště.",
    footerLegal: "Právní informace",
    footerTerms: "Obchodní podmínky",
    footerPrivacy: "Ochrana osobních údajů",
    footerCompare: "Srovnání",
    compareCta: "Porovnejte getRIDA s Asanou, monday.com, Trellem, Notionem a ClickUpem",
    footerRights: "Všechna práva vyhrazena."
  },
  emailDomains: {
    title: "Přístup podle e-mailové domény",
    desc: "Omezte přístup k tomuto prostoru na osoby, jejichž e-mailová adresa patří do určitých domén (například zaměstnanci jedné firmy). Nechte prázdné, pokud nechcete žádné omezení.",
    label: "Povolené domény",
    placeholder: "acme.com, acme.cz",
    hint: "Oddělte domény čárkou. Rozhoduje pouze část za znakem „@“ (subdomény nejsou zahrnuty).",
    nonCompliantTitle: "Současní členové, kterých se omezení netýká",
    nonCompliantDesc: "Tito členové se do prostoru již připojili a nebudou odebráni. Pravidlo se vztahuje na nové pozvánky a změny e-mailové adresy.",
    save: "Uložit",
    saved: "Omezení bylo uloženo."
  },
  errors: {
    emailDomainNotAllowed: "Tato e-mailová adresa nepatří do domény povolené pro tento prostor.",
    emailDomainBlockedByWorkspace: "Změna není možná: prostor „{workspace}“ povoluje pouze určité e-mailové domény a tato nová adresa mezi ně nepatří.",
    emailDomainExcludesSelf: "Nemůžete nastavit seznam domén, který by vyloučil vaši vlastní e-mailovou adresu.",
    invalidData: "Neplatná data.",
    firstNameMin: "Jméno musí mít alespoň 2 znaky.",
    emailInvalid: "Neplatná e-mailová adresa.",
    passwordMin8: "Heslo musí mít alespoň 8 znaků.",
    accountExists: "Účet s touto e-mailovou adresou již existuje.",
    passwordRequired: "Heslo je povinné.",
    invalidCredentials: "Neplatné přihlašovací údaje.",
    taskNotFoundOrDenied: "Úkol nebyl nalezen nebo je přístup odepřen.",
    chooseFile: "Vyberte prosím soubor.",
    fileTooLarge: "Soubor je příliš velký (maximálně 10 MB).",
    nameRequired: "Název je povinný.",
    documentNotFound: "Dokument nebyl nalezen.",
    accessDenied: "Přístup odepřen.",
    decisionEmpty: "Rozhodnutí nemůže být prázdné.",
    documentNotInProject: "Dokument nebyl v tomto projektu nalezen.",
    imageFormat: "Nepodporovaný formát (JPEG, PNG nebo WebP).",
    imageTooLarge: "Obrázek je příliš velký (maximálně 2 MB).",
    noPhotoToCrop: "Žádná fotka k ořezu. Nejprve vyberte obrázek.",
    currentPasswordRequired: "Aktuální heslo je povinné.",
    newPasswordMin8: "Nové heslo musí mít alespoň 8 znaků.",
    passwordsMismatch: "Obě hesla se neshodují.",
    userNotFound: "Uživatel nebyl nalezen.",
    currentPasswordIncorrect: "Aktuální heslo je nesprávné.",
    sameEmail: "To je již vaše aktuální adresa.",
    passwordIncorrect: "Nesprávné heslo.",
    emailTaken: "Tato e-mailová adresa se již používá.",
    linkInvalid: "Neplatný odkaz.",
    linkInvalidOrUsed: "Neplatný nebo již použitý odkaz.",
    linkExpired: "Platnost tohoto odkazu vypršela.",
    emailNowUsed: "Tuto e-mailovou adresu nyní používá jiný účet.",
    titleRequired: "Název je povinný.",
    cannotMoveProject: "Projekt nelze přesouvat v hierarchii.",
    moveNoop: "Úkol je již přiřazen na tomto místě.",
    moveInvalid: "Přesun není možný.",
    moveCrossProject: "Přesun není možný: vyšel by mimo projekt.",
    moveIntoDescendant: "Úkol nelze přiřadit pod některý z jeho vlastních podúkolů.",
    alreadyProject: "Tento úkol je již projekt.",
    notFirstLevelTask: "Na projekt lze změnit pouze úkol první úrovně.",
    notProjectAdmin: "Úkol z projektu může na projekt změnit pouze správce projektu.",
    pseudoRequired: "Přezdívka musí mít alespoň 2 znaky.",
    pseudoTooLong: "Přezdívka nesmí přesáhnout 30 znaků.",
    parentNotFound: "Nadřazený úkol nebyl nalezen.",
    accessDeniedProject: "Přístup k tomuto projektu odepřen.",
    workspaceMissing: "Chybí pracovní prostor.",
    noWorkspaceAccess: "K tomuto pracovnímu prostoru nemáte přístup.",
    assigneeMustBeMember: "Přiřazená osoba musí být členem pracovního prostoru.",
    taskNotFound: "Úkol nebyl nalezen.",
    nameMin2: "Název musí mít alespoň 2 znaky.",
    workspaceNameTooLong: "Název nesmí přesáhnout 80 znaků.",
    ownerOnly: "Tuto akci může provést pouze vlastník.",
    adminOnly: "Tuto akci může provést pouze správce.",
    workspaceNotFound: "Pracovní prostor nebyl nalezen.",
    archiveFirst: "Před smazáním prostor nejprve archivujte.",
    nameMismatch: "Zadaný název se neshoduje. Mazání bylo zrušeno.",
    legalNameMin: "Obchodní firma musí mít alespoň 2 znaky.",
    siretInvalid: "SIRET musí obsahovat 14 číslic.",
    alreadyMember: "Tato osoba je již členem prostoru.",
    seatLimitReached: "Limit rozpočtu byl dosažen: nelze přidat člena. Zvyšte limit na kartě Fakturace.",
    budgetCapUnset: "Před přidáním členů nejprve nastavte měsíční limit rozpočtu (karta Fakturace).",
    storageQuotaExceeded: "Kvóta úložiště pro tento tarif byla dosažena: tento soubor nelze přidat.",
    invitationQuotaExceeded: "Byl dosažen maximální počet čekajících pozvánek pro tento tarif.",
    urlRequired: "Zadejte adresu (URL).",
    urlInvalid: "Neplatná adresa. Použijte odkaz http(s).",
    urlTooLong: "Adresa je příliš dlouhá (maximálně 2048 znaků).",
    invitationInvalid: "Neplatná nebo již použitá pozvánka.",
    invitationExpired: "Platnost této pozvánky vypršela.",
    cannotCloseOne: "Nelze uzavřít: 1 nedokončený podúkol.",
    cannotCloseMany: "Nelze uzavřít: nedokončených podúkolů: {n}.",
    cannotDeleteOne: "Nelze smazat: tento úkol má 1 podúkol. Nejprve jej smažte.",
    cannotDeleteMany: "Nelze smazat: tento úkol má podúkolů: {n}. Nejprve je smažte.",
    commentRequired: "Odpověď nemůže být prázdná.",
    commentTooLong: "Odpověď nesmí přesáhnout 2000 znaků.",
    reasonRequired: "Důvod musí mít alespoň 3 znaky.",
    reasonTooLong: "Důvod nesmí přesáhnout 500 znaků."
  },
  ideas: {
    title: "Nápady",
    desc: "Navrhněte nápad na vylepšení a hlasujte pro nápady ostatních. Zobrazuje se pouze vaše přezdívka.",
    new: "Nový nápad",
    empty: "Zatím žádné nápady. Navrhněte první!",
    titleField: "Název",
    titlePlaceholder: "Např. Přidat tmavý režim do reportů",
    bodyField: "Description",
    bodyPlaceholder: "Vysvětlete svůj nápad několika slovy…",
    optional: "(nepovinné)",
    pseudoField: "Přezdívka",
    pseudoPrompt: "Zvolte si přezdívku: zobrazuje se ta, nikdy ne vaše skutečné jméno.",
    pseudoPlaceholder: "Např. Mazaná liška",
    create: "Zveřejnit nápad",
    cancel: "Zrušit",
    vote: "Dát palec nahoru",
    voted: "Odebrat můj palec nahoru",
    votesAria: "Palců nahoru: {n}",
    showDescription: "Zobrazit popis",
    hideDescription: "Skrýt popis",
    by: "navrhl(a) {pseudo}",
    delete: "Smazat",
    deleteConfirm: "Trvale smazat tento nápad?",
    sortLabel: "Řadit",
    sortVotes: "Palce nahoru",
    sortRecent: "Nejnovější",
    sortOldest: "Nejstarší",
    filterLabel: "Zobrazit",
    filterAll: "Všechny",
    filterMine: "Moje nápady",
    filterOthers: "Kromě mých",
    yourPseudo: "Vaše přezdívka: {pseudo}.",
    pseudoEditProfile: "Lze změnit ve vašem profilu.",
    status: {
      EN_ATTENTE: "Čeká na zpracování",
      A_LETUDE: "Zvažuje se",
      IMPLEMENTEE: "Implementováno",
      ECARTEE: "Zamítnuto"
    },
    teamResponse: "Odpověď týmu"
  },
  superadmin: {
    title: "Správa platformy",
    desc: "Průřezové řízení: nápady uživatelů a statistiky.",
    tabIdeas: "Nápady",
    tabStats: "Statistiky",
    ideaGone: "Nápad nebyl nalezen.",
    ideasEmpty: "Zatím žádné nápady.",
    votesLabel: "Palců nahoru: {n}",
    statusHeading: "Stav",
    responsesHeading: "Odpovědi týmu (veřejné)",
    noResponses: "Žádná zveřejněná odpověď.",
    responsePlaceholder: "Oficiální odpověď, viditelná pro všechny uživatele…",
    addResponse: "Zveřejnit odpověď",
    deleteResponse: "Smazat",
    deleteResponseConfirm: "Smazat tuto odpověď?",
    tabRecovery: "Vymáhání",
    recoveryEmpty: "Žádný prostor k vymáhání.",
    recoveryActive: "Aktivní (faktura po splatnosti)",
    suspendedSince: "Pozastaveno dne {date}",
    unpaidInvoices: "Neuhrazené faktury",
    noUnpaidInvoices: "Žádné neuhrazené faktury.",
    overdue: "po splatnosti",
    dueAt: "splatnost {date}",
    markPaid: "Označit jako zaplacené",
    markPaidConfirm: "Potvrdit: označit tuto fakturu jako zaplacenou?",
    reopenHeading: "Znovu otevřít bez platby",
    reopenReasonPlaceholder: "Důvod znovuotevření (povinné)…",
    reopenSubmit: "Znovu otevřít prostor",
    reopenConfirm: "Znovu otevřít tento prostor bez platby?",
    workspaceGone: "Prostor nebyl nalezen.",
    notSuspended: "Tento prostor není pozastaven.",
    statsUsersTotal: "Celkem uživatelů",
    statsWorkspacesTotal: "Pracovní prostory",
    statsUsersPerMonth: "Nové registrace uživatelů za měsíc",
    statsUsersPerMonthNote: "Podle data registrace, posledních 12 měsíců.",
    statsWorkspacesByPlan: "Prostory podle tarifu",
    statsMonthCol: "Měsíc",
    statsCountCol: "Počet",
    statsPlanCol: "Tarif",
    statsEmpty: "Žádná data.",
    detailBack: "← Zpět na statistiky",
    detailEmpty: "Žádné výsledky.",
    usersListTitle: "Uživatelé",
    usersListMonthTitle: "Registrovaní v měsíci {month}",
    colName: "Jméno",
    colEmail: "E-mail",
    colRegistered: "Registrován(a) dne",
    colMembers: "Aktivní členové",
    colCreated: "Vytvořeno dne"
  },
  discovery: {
    menuToggle: "Režim objevování",
    menuOpenSettings: "Nastavení režimu objevování",
    settingsTitle: "Režim objevování",
    settingsIntro: "Pomoc se zaučením: uvítací prohlídka a poté bubliny „?“ u klíčových funkcí. Lze kdykoli vypnout.",
    settingsToggle: "Zapnout režim objevování",
    replayTour: "Zopakovat uvítací prohlídku",
    badgeLabel: "Nápověda",
    progress: "{current}/{total}",
    gotIt: "Rozumím",
    dismiss: "Již nezobrazovat",
    tour: {
      skip: "Přeskočit",
      next: "Další",
      back: "Předchozí",
      done: "Dokončit",
      step: "Krok {current} z {total}",
      endNote: "Režim objevování zůstává aktivní — hledejte znaky ? pro více informací.",
      steps: {
        welcome: {
          title: "Vítejte",
          body: "Toto je váš prostor getRIDA. Za 4 kroky objevíte to podstatné."
        },
        create: {
          title: "Vytvářet",
          body: "Vytvořte projekt a poté úkoly — a podúkoly, bez omezení hloubky."
        },
        organize: {
          title: "Organizovat",
          body: "Přiřazujte, určujte termíny, stanovujte priority. Karta úkolu shrnuje vše."
        },
        visualize: {
          title: "Zobrazovat",
          body: "Přepínejte mezi zobrazením tabule a seznamu; měňte pořadí v hierarchii."
        },
        collaborate: {
          title: "Spolupracovat",
          body: "Pozvěte kolegy a určete, kdo má přístup ke každému projektu."
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "Projekty a úkoly",
        body: "Projekt obsahuje úkoly; úkol může mít podúkoly, bez omezení hloubky."
      },
      "nouvelle-tache": {
        title: "Přidat úkol",
        body: "Zde vytvořte úkol, dejte mu název a poté doplňte jeho kartu."
      },
      "sous-tache": {
        title: "Podúkoly",
        body: "Rozdělte úkol na podúkoly a sledujte postup krok za krokem."
      },
      assigner: {
        title: "Přiřadit",
        body: "Přiřaďte úkol členovi: najde jej ve svém seznamu."
      },
      echeance: {
        title: "Termín",
        body: "Stanovte termín; úkoly po termínu jsou označeny."
      },
      priorite: {
        title: "Priorita",
        body: "Uveďte důležitost, aby tým věděl, čím začít."
      },
      description: {
        title: "Description",
        body: "První řádek se zobrazí na první pohled; „Zobrazit více“ rozbalí zbytek."
      },
      vues: {
        title: "Změnit zobrazení",
        body: "Přepínejte mezi zobrazením tabule (kanban) a seznamu podle toho, jak pracujete."
      },
      reordonner: {
        title: "Změnit pořadí",
        body: "V režimu úprav přetažením změníte pořadí úkolu, nebo jeho úroveň změníte tlačítky Posunout výš / Přesunout pod projekt."
      },
      inviter: {
        title: "Pozvat člena",
        body: "Přidejte kolegy e-mailem. Nad 5 uživatelů prostor přechází na placený tarif."
      },
      acces: {
        title: "Řízení přístupu",
        body: "Vyberte, kdo tento projekt vidí: celý prostor, nebo jen pozvaní členové."
      },
      idees: {
        title: "Nápady",
        body: "Navrhujte a hlasujte pro nápady na vylepšení, odděleně od každodenních úkolů."
      },
      facturation: {
        title: "Tarif a fakturace",
        body: "Sledujte svůj tarif, účtované uživatele a faktury."
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "Externí sdílení",
    sectionDesc: "Umožněte přístup k tomuto dokumentu mimo prostor pomocí zabezpečeného odkazu.",
    toggleLabel: "Sdílet pomocí odkazu",
    warning: "Kdokoli s tímto odkazem bude moci tento dokument zobrazit a stáhnout, bez účtu.",
    linkLabel: "Odkaz ke sdílení",
    copy: "Kopírovat",
    copied: "Odkaz zkopírován",
    regenerate: "Vygenerovat znovu",
    regenerateConfirm: "Vygenerovat odkaz znovu? Starý odkaz okamžitě přestane fungovat.",
    publicTitle: "Sdílený dokument",
    publicSubtitle: "Sdílený dokument",
    publicView: "Otevřít",
    publicDownload: "Stáhnout",
    publicFootnote: "Tento dokument s vámi byl sdílen prostřednictvím getRIDA.",
  },
};

export default cs;
