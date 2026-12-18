// Dictionnaire DA — généré depuis da.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const da: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "Sprog",
    yes: "Ja",
    no: "Nej"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — Projekt- og opgavestyring for teams",
        description: "getRIDA samler projekter, opgaver, diskussioner og beslutninger for hele teamet. Hosting i Europa, 15 sprog, lav minimumspris. Kom i gang gratis."
      },
      login: {
        title: "Log ind — getRIDA",
        description: "Log ind på dit getRIDA-område for at styre dine projekter, opgaver, diskussioner og beslutninger sammen med dit team."
      },
      signup: {
        title: "Opret en konto — getRIDA",
        description: "Opret dit getRIDA-område gratis og saml dit teams projekter, opgaver og beslutninger. Uden betalingskort."
      },
      comparatifAsana: {
        title: "getRIDA vs Asana — sammenligning",
        description: "getRIDA eller Asana? Sammenlign pris, hosting i Europa, funktioner og datasuverænitet. Prøv gratis, uden kort."
      },
      comparatifMonday: {
        title: "getRIDA vs monday.com — sammenligning",
        description: "getRIDA eller monday.com? Sammenlign pris pr. plads, hosting i Europa, funktioner og suverænitet. Prøv gratis, uden kort."
      },
      comparatifTrello: {
        title: "getRIDA vs Trello — sammenligning",
        description: "getRIDA eller Trello? Sammenlign pris, hosting i Europa, delopgaver, visninger og suverænitet. Prøv gratis, uden kort."
      },
      comparatifNotion: {
        title: "getRIDA vs Notion — sammenligning",
        description: "getRIDA eller Notion? Sammenlign pris, hosting i Europa, opgavestyring klar til brug og suverænitet. Prøv gratis, uden kort."
      },
      comparatifClickup: {
        title: "getRIDA vs ClickUp — sammenligning",
        description: "getRIDA eller ClickUp? Sammenlign pris, hosting i Europa, enkelhed og datasuverænitet. Prøv gratis, uden kort."
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "Sammenlign getRIDA med Asana, monday.com, Trello, Notion og ClickUp: pris, hosting i Europa, suverænitet og funktioner. Prøv gratis."
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "Sammenligninger",
      otherTitle: "Andre sammenligninger",
      eyebrow: "Sammenligning",
      heroTitle: "Projektstyring til prisen for lagerplads — og hostet i Europa.",
      ctaTry: "Prøv getRIDA gratis",
      ctaSee: "Se sammenligningen",
      trust: [
        "Hostet i Europa",
        "15 sprog",
        "Uden betalingskort",
        "Lagerplads inkluderet"
      ],
      tableEyebrow: "Punkt for punkt",
      tableTitle: "getRIDA vs {rival}, kriterium for kriterium",
      colCriterion: "Kriterium",
      colAdvantage: "Fordel",
      advEqual: "Uafgjort",
      rows: [
        {
          key: "prix",
          label: "Pris pr. bruger",
          getrida: "Lav minimumspris, dine første brugere er gratis"
        },
        {
          key: "hebergement",
          label: "Hosting af data",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "Suverænitet og eksport",
          getrida: "Data under kontrol, kan eksporteres når som helst"
        },
        {
          key: "sousTaches",
          label: "Indlejrede delopgaver",
          getrida: "Ja, ubegrænset indlejring"
        },
        {
          key: "discussions",
          label: "Diskussioner og beslutninger",
          getrida: "Samlet direkte i projektet"
        },
        {
          key: "vues",
          label: "Avancerede visninger (tidslinje, porteføljer)",
          getrida: "Liste- og tabelvisning"
        },
        {
          key: "automatisations",
          label: "Automatiseringer og integrationer",
          getrida: "Begrænset økosystem"
        },
        {
          key: "langues",
          label: "Grænsefladesprog",
          getrida: "15 sprog"
        }
      ],
      whyTitle: "Hvorfor vælge getRIDA frem for {rival}?",

      pickGetridaTitle: "Vælg getRIDA",
      pickIf: "hvis …",
      pickGetrida: [
        "Du vil have det væsentlige uden at betale topprisen, fra de første brugere.",
        "Hosting i Europa og datasuverænitet er vigtige for dig.",
        "Du foretrækker et enkelt værktøj, der samler opgaver, diskussioner og beslutninger.",
        "Dit team arbejder på flere sprog (FR, EN, ES, DE, IT)."
      ],
      faqEyebrow: "Ofte stillede spørgsmål",
      faqTitle: "Før du skifter værktøj",
      finalTitle: "Prøv getRIDA på få minutter",
      finalSub: "Gratis at starte med, uden betalingskort. Dine data i Europa, dit team på sit eget sprog.",
      finalCtaCreate: "Opret mit område",
      finalCtaDiscover: "Opdag getRIDA"
    },
    overview: {
      heroTitle: "getRIDA over for de store projektstyringsværktøjer",
      heroSub: "Sammenlign getRIDA med Asana, monday.com, Trello, Notion og ClickUp på de kriterier, der tæller: pris, hosting i Europa, suverænitet, funktioner og sprog.",
      intro: "Én enkelt tabel, der placerer getRIDA over for markedets vigtigste værktøjer. Vi spiller med åbne kort: hvor en konkurrent er bedre, står det der. For detaljerne om en applikation henviser hver kolonne til sin egen side.",
      tableTitle: "getRIDA vs de vigtigste værktøjer",
      advLegend: "Ravgul markør: konkurrenten vinder på dette kriterium.",
      selector: {
        label: "Sammenlign getRIDA med",
        slot2: "2. værktøj",
        slot3: "3. værktøj"
      },
      winBadge: "Fordel",
      winLegend: "Grøn: det bedst placerede værktøj på dette kriterium.",
      footnote: "Sammenligningen er vejledende; fakta og priser er hentet den 24. nov. 2026 fra hver udviklers officielle kilder og kan ændre sig (kampagner, valuta afhængigt af region). Hvert nævnt produkt er et varemærke tilhørende det respektive selskab."
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "Asana er en solid reference. Men hvis dit team vil have det væsentlige uden at betale topprisen, med dine data i Europa og en grænseflade på 15 sprog, er getRIDA lavet til dig.",
        intro: "getRIDA og Asana tjener samme formål: at samle et teams projekter, opgaver og kommunikation. Asana henvender sig til store organisationer og avancerede workflows; getRIDA henvender sig til teams, der vil have et enkelt, suverænt værktøj til en kontrolleret pris. Her er, hvor hver især vinder, helt ærligt.",
        cells: {
          prix: "Gratis op til 2 brugere; derefter Starter $10,99 og Advanced $24,99 pr. bruger/måned (årligt)",
          hebergement: "USA som standard; EU-datalagring (Frankfurt) som option på Enterprise+",
          souverainete: "Eksport mulig, data uden for EU som standard",
          sousTaches: "Ja",
          discussions: "Kommentarer på opgaver",
          vues: "Tidslinje, Gantt, porteføljer, kalender",
          automatisations: "Avancerede regler og stort udvalg af integrationer",
          langues: "13 sprog"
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
        h1: "getRIDA, det Europa-hostede alternativ til Asana",

        why: "Asana er bygget til store organisationer og avancerede arbejdsgange. Hvis dit team først og fremmest vil samle opgaver, diskussioner og beslutninger uden at betale overpris, går getRIDA lige til sagen: dine første brugere gratis, derefter en minimumspris, undeopgaver med ubegrænset indlejring og dine data hostet i Europa. Du vinder i enkelhed og selvbestemmelse det, som Asana tager betaling for i funktioner, mange teams aldrig bruger.",

        pickRivalTitle: "Vælg Asana",
        pickRival: [
          "Du er en stor organisation med komplekse workflows.",
          "Du har brug for tidslinjer, porteføljer og avancerede arbejdsbelastningsvisninger.",
          "Avancerede automatiseringer er kernen i dine processer.",
          "Du er afhængig af et stort økosystem af tredjepartsintegrationer."
        ],
        faq: [
          {
            q: "Kan jeg migrere mine projekter fra Asana?",
            a: "Ja. Du genskaber dine projekter og importerer dine opgaver, og derefter inviterer du dit team. Dine data kan eksporteres når som helst, uden binding."
          },
          {
            q: "Er getRIDA virkelig billigere?",
            a: "getRIDA har en fast pris pr. bruger, og dine første brugere er gratis. For et lille team er regningen markant lavere end et betalt Asana-abonnement."
          },
          {
            q: "Hvad mister man ved at forlade Asana?",
            a: "De mest avancerede visninger, visse automatiseringer og det store udvalg af integrationer. Hvis disse funktioner er afgørende for dig, er Asana stadig et godt valg — det siger vi hellere ligeud."
          }
        ],
        footnote: "Sammenligningen er vejledende; Asana-priser i USD, årlig fakturering (kilde asana.com). Asana er et varemærke tilhørende det respektive selskab."
      },
      monday: {
        name: "monday.com",
        heroSub: "monday.com er en kraftfuld og meget visuel platform. Men hvis du leder efter det væsentlige uden at betale topprisen pr. plads, med dine data i Europa og en forudsigelig regning, går getRIDA lige til sagen.",
        intro: "monday.com er et alsidigt \"Work OS\", der kan tilpasses i det uendelige via sit marketplace. getRIDA vælger det modsatte: et enkelt, suverænt værktøj til minimumspris for teams, der vil komme videre uden at bygge et uoverskueligt system. Her er sammenligningen, uden omsvøb.",
        cells: {
          prix: "Gratis op til 2 pladser; derefter (Work Management-abonnement) Basic 9 €, Standard 12 € og Pro 19 € pr. plads/måned (årligt, fra 3 pladser)",
          hebergement: "USA som standard; EU-dataregion (Frankfurt) tilgængelig",
          souverainete: "Eksport mulig; streng EU-datalagring kun på Enterprise hostet i EU (Standard/Pro: data kan ligge uden for EU)",
          sousTaches: "Ja, op til 4 niveauer af underelementer",
          discussions: "Opdateringstråd og kommentarer pr. element",
          vues: "Kanban og tabel; tidslinje/Gantt og kalender fra Standard",
          automatisations: "Automatiseringer og integrationer målt i handlinger/måned; 850+ apps",
          langues: "15 sprog"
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
        h1: "getRIDA, det omkostningsbevidste alternativ til monday.com",

        why: "monday.com overbeviser med sin tilpasningsevne, men fakturerer pr. plads (mindst tre), og regningen vokser hurtigt. getRIDA giver dig dine første brugere gratis, anvender derefter en minimumspris og samler opgaver, diskussioner og beslutninger indbygget, uden at du skal bygge et indviklet maskineri. Dine data bliver i Europa og kan eksporteres når som helst, mens monday.coms strikte EU-datalagring afhænger af abonnementet.",

        pickRivalTitle: "Vælg monday.com",
        pickRival: [
          "Du vil have en meget visuel og stærkt tilpasselig platform.",
          "Du vil understøtte flere fagområder (projekt, CRM, marketing) samme sted.",
          "Tidslinjer, dashboards og avancerede arbejdsbelastningsvisninger er afgørende.",
          "Du satser på et stort marketplace af applikationer og integrationer."
        ],
        faq: [
          {
            q: "Er monday.com ikke mere komplet?",
            a: "Ja, hvad angår funktionsbredde og tilpasning. getRIDA vælger det modsatte: at gøre det væsentlige rigtig godt, uden konfiguration og uden stigende pris pr. plads."
          },
          {
            q: "Betaler jeg mindre med getRIDA?",
            a: "Meget sandsynligt. monday.com fakturerer pr. plads med et minimum på 3 pladser; getRIDA tilbyder dine første brugere gratis og har en lav minimumspris."
          },
          {
            q: "Og mine data?",
            a: "Med getRIDA ligger de i Europa som standard og kan eksporteres når som helst. Hos monday.com findes EU-regionen, men fuld datalagring afhænger af abonnementet."
          }
        ],
        footnote: "Sammenligningen er vejledende; monday.com-priser hentet den 24. nov. 2026, årlig fakturering, visning afhængigt af region (kilde monday.com). monday.com er et varemærke tilhørende det respektive selskab."
      },
      trello: {
        name: "Trello",
        heroSub: "Trello udmærker sig ved sin enkelhed i kanban. Men så snart du vil have delopgaver, strukturerede diskussioner og data i Europa, tager getRIDA over uden at flytte dig til en anden prisklasse.",
        intro: "Trello (Atlassian-koncernen) er det mest kendte kanban-værktøj: kort, lister, og det er det — dets styrke. getRIDA henvender sig til teams, der har brug for et trin mere (delopgaver, beslutninger, suverænitet) uden at skifte til en kompleks suite. Her er, hvor hver især vinder.",
        cells: {
          prix: "Gratis op til 10 tavler/10 samarbejdspartnere; derefter Standard $5, Premium $10 og Enterprise $17,50 pr. bruger/måned (årligt)",
          hebergement: "USA; ingen mulighed for EU-datalagring",
          souverainete: "Eksport mulig; data hostet i USA",
          sousTaches: "Flade tjeklister, uden native indlejrede delopgaver",
          discussions: "Kommentarer på kort",
          vues: "Kanban for alle; kalender, tidslinje og tabel fra Premium",
          automatisations: "Butler-automatisering inkluderet; 200+ Power-Ups og integrationer",
          langues: "21 sprog"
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
        h1: "getRIDA, alternativet til Trello med underopgaver og selvbestemmelse",

        why: "Trello er perfekt til et minimalt kanban, men viser sine begrænsninger, så snart du har brug for indlejrede underopgaver, strukturerede diskussioner eller data i Europa. getRIDA er lige så nemt at gå i gang med og tilbyder samtidig ubegrænset indlejring af underopgaver, beslutninger samlet i projektet og europæisk hosting som standard, uden at skifte til et højere prisniveau.",

        pickRivalTitle: "Vælg Trello",
        pickRival: [
          "Dit behov kan helt dækkes af en enkel kanban-tavle.",
          "Du vil komme i gang på få minutter, uden indlæringskurve.",
          "Du bruger allerede Atlassian-økosystemet (Jira, Confluence).",
          "Du sætter pris på de mange Power-Ups i Trellos marketplace."
        ],
        faq: [
          {
            q: "Er Trello ikke enklere?",
            a: "Til ren kanban, ja. getRIDA forbliver enkelt, men tilføjer det, man hurtigt savner i Trello: indlejrede delopgaver samt diskussioner og beslutninger samlet i projektet."
          },
          {
            q: "Vil mine data ligge i Europa?",
            a: "Med getRIDA, ja, som standard. Trello hoster data i USA og tilbyder ikke EU-datalagring."
          },
          {
            q: "Kan jeg få mine avancerede visninger igen?",
            a: "Trellos kalender-, tidslinje- og tabelvisninger er betalte (Premium). getRIDA tilbyder liste- og tabelvisning; de mest avancerede findes stadig kun hos Trello."
          }
        ],
        footnote: "Sammenligningen er vejledende; Trello-priser hentet den 24. nov. 2026, årlig fakturering, i USD, visning afhængigt af region (kilde trello.com / atlassian.com). Trello er et varemærke tilhørende det respektive selskab."
      },
      notion: {
        name: "Notion",
        heroSub: "Notion er et arbejdsområde med sjælden fleksibilitet. Men til projektstyring skal alt bygges selv. getRIDA gør jobbet fra første åbning, med dine data i Europa og en grænseflade på 15 sprog.",
        intro: "Notion brillerer til dokumentation og skræddersyede databaser. Bagsiden: projektstyring bliver en lappeløsning (delopgaver, visninger og opfølgning skal sættes op selv). getRIDA er klar til brug til opgaver og teams. Her er den ærlige sammenligning.",
        cells: {
          prix: "Gratis (ubegrænsede medlemmer); derefter Plus 9,50 € og Business 19,50 € pr. medlem/måned",
          hebergement: "USA som standard; EU-datalagring (Frankfurt) kun på Enterprise",
          souverainete: "Eksport mulig; EU-datalagring kun på Enterprise",
          sousTaches: "Via en database, der skal konfigureres (underelementer)",
          discussions: "Kommentarer på sider",
          vues: "Tabel, liste, kanban, kalender, galleri, tidslinje",
          automatisations: "Knapper (alle abonnementer), grundlæggende automatiseringer (betalt), offentlig API",
          langues: "22 sprog"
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
        h1: "getRIDA, det projektklare alternativ til Notion",

        why: "Notion er et fremragende arbejdsrum, men projektstyring skal bygges i hånden. getRIDA klarer arbejdet fra start: indlejrede underopgaver, teamopfølgning og klar-til-brug-visninger, uden at du skal bygge databaser. Og dine data er i Europa som standard, mens Notion forbeholder EU-datalagring til sit Enterprise-abonnement.",

        pickRivalTitle: "Vælg Notion",
        pickRival: [
          "Du vil have et dokumentationsområde og skræddersyede databaser.",
          "Du kan lide selv at forme det hele, inklusive det blanke ark.",
          "Teamets wiki betyder lige så meget som opgaveopfølgningen.",
          "Du accepterer selv at konfigurere dine visninger og din projektopfølgning."
        ],
        faq: [
          {
            q: "Kan Notion ikke allerede alt det?",
            a: "Ved at bygge det selv, ja. getRIDA tilbyder opgavestyring klar til brug, uden at skulle opsætte databaser eller relationer."
          },
          {
            q: "Notions gratis abonnement er generøst, ikke?",
            a: "Jo, med ubegrænsede medlemmer. Men til rigtig teamopfølgning kommer automatiseringer og EU-datalagring hurtigt ind på de betalte abonnementer eller Enterprise."
          },
          {
            q: "Ligger mine data i Europa?",
            a: "Med getRIDA, som standard. Hos Notion er EU-datalagring (Frankfurt) forbeholdt Enterprise-abonnementet."
          }
        ],
        footnote: "Sammenligningen er vejledende; Notion-priser hentet den 24. nov. 2026, vist i euro (kilde notion.com). Notion er et varemærke tilhørende det respektive selskab."
      },
      clickup: {
        name: "ClickUp",
        heroSub: "ClickUp stabler funktioner oven på hinanden. getRIDA satser på det modsatte: det væsentlige, med det samme, uden indlæringskurve, med dine data i Europa og en lav minimumspris.",
        intro: "ClickUp er et meget omfattende alt-i-ét-værktøj (opgaver, dokumenter, whiteboards, mål, chat). Rigdommen har en bagside: en tilvænning, der ofte opleves som stejl. getRIDA sigter mod suveræn enkelhed. Her er, hvor hver især vinder.",
        cells: {
          prix: "Gratis (ubegrænsede medlemmer); derefter Core $12, Business $25 og Max $120 pr. bruger/måned (årligt, USD), samt Enterprise efter tilbud",
          hebergement: "Hostet på AWS; EU-datalagring (Irland) kun på Enterprise, uden ekstra omkostning",
          souverainete: "Eksport mulig; EU-datalagring kun på Enterprise",
          sousTaches: "Ja, op til 7 niveauer",
          discussions: "Kommentarer og indbygget chat",
          vues: "Meget mange: liste, tabel, kalender, Gantt, arbejdsbelastning …",
          automatisations: "Native automatiseringer; 1000+ integrationer",
          langues: "6 sprog (herunder FR, EN, ES, DE, IT)"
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
        h1: "getRIDA, alternativet til ClickUp uden kompleksiteten",

        why: "ClickUp stabler funktioner oven på hinanden på bekostning af en læringskurve, mange oplever som stejl. getRIDA satser på det modsatte: det væsentlige brugbart med det samme, underopgaver med ubegrænset indlejring, en grænseflade på 15 sprog og dine data i Europa fra dag ét, uden stablede niveauer eller kompleksitet.",

        pickRivalTitle: "Vælg ClickUp",
        pickRival: [
          "Du vil have et alt-i-ét-værktøj, der dækker flest mulige tilfælde.",
          "De meget avancerede visninger (Gantt, arbejdsbelastning) er uundværlige.",
          "Du accepterer en længere tilvænning til gengæld for rigdommen.",
          "Du vil have dokumenter, whiteboards og mål i det samme værktøj."
        ],
        faq: [
          {
            q: "Tilbyder ClickUp ikke flere funktioner?",
            a: "Jo, markant. getRIDA vælger at gøre mindre, men uden kompleksiteten: dine teams er operationelle med det samme."
          },
          {
            q: "Er det billigere med getRIDA?",
            a: "For et lille team, ja: dine første brugere er gratis, og prisen forbliver lav, uden stablede funktionstrin."
          },
          {
            q: "Hvor er mine data hostet?",
            a: "Med getRIDA i Europa som standard. Hos ClickUp er EU-datalagring (Irland) forbeholdt Enterprise-abonnementet."
          }
        ],
        footnote: "Sammenligningen er vejledende; ClickUp-priser hentet den 24. nov. 2026, årlig fakturering, med forbehold for kampagner (kilde clickup.com). ClickUp er et varemærke tilhørende det respektive selskab."
      }
    }
  },
  update: {
    available: "En ny version er tilgængelig.",
    reload: "Genindlæs",
    later: "Senere"
  },
  auth: {
    loginSubtitle: "Log ind",
    signupSubtitle: "Opret din konto",
    firstName: "Fornavn",
    lastName: "Efternavn",
    optional: "(valgfrit)",
    email: "Email",
    password: "Adgangskode",
    passwordHint: "Mindst 8 tegn.",
    signIn: "Log ind",
    createAccount: "Opret min konto",
    noAccount: "Har du ikke en konto endnu?",
    signUp: "Tilmeld dig",
    haveAccount: "Har du allerede en konto?",
    forgotPassword: "Glemt adgangskode?",
    backHome: "Forside"
  },
  nav: {
    home: "Forside",
    tasks: "Opgaver",
    discussions: "Discussions",
    events: "Begivenheder",
    ideas: "Idéer",
    superadmin: "Platformadministration",
    logout: "Log ud",
    myApps: "Mine getRIDA-apps",
    spaces: "Områder",
    newWorkspace: "Nyt arbejdsområde",
    noProject: "Intet projekt"
  },
  pageTitles: {
    login: "Log ind",
    signup: "Tilmelding",
    forgotPassword: "Glemt adgangskode",
    resetPassword: "Nulstilling af adgangskode",
    confirmEmail: "Ændring af e-mail",
    invitation: "Invitation",
    profile: "Min profil",
    tasks: "Mine opgaver",
    discussions: "Discussions",
    events: "Begivenheder",
    ideas: "Idéer",
    newIdea: "Ny idé",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "Projekter",
    members: "Medlemmer",
    followed: "Mine fulgte opgaver",
    events: "Begivenheder",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "Delopgaver",
    conversation: "Conversation",
    decisions: "Beslutninger",
    documents: "Documents",
    subscribers: "Abonnenter",
    activity: "Aktivitet"
  },
  task: {
    title: "Titel",
    titlePlaceholder: "F.eks. Skriv forsiden",
    description: "Description",
    optional: "(valgfrit)",
    assignee: "Tildelt",
    nobody: "Ingen",
    priority: "Prioritet",
    priorityLow: "Lav",
    priorityMedium: "Mellem",
    priorityHigh: "Høj",
    status: "Status",
    dueDate: "Frist",
    cancel: "Annuller",
    newProject: "Nyt projekt",
    newSubtask: "Ny delopgave",
    createProject: "Opret projektet",
    createSubtask: "Opret delopgaven",
    access: "Adgang til projektet",
    accessRestricted: "Begrænset",
    accessRestrictedDesc: "opretteren, administratorerne og de medlemmer, du vælger nedenfor.",
    accessWorkspace: "Hele området",
    accessWorkspaceDesc: "alle områdets medlemmer.",
    allowedMembers: "Tilladte medlemmer (hvis begrænset):",
    projectsList: "Liste over projekter knyttet til dette område.",
    noProjects: "Intet projekt. Opret et for at komme i gang.",
    subscribe: "Abonner",
    subscribed: "Abonnerer",
    edit: "Rediger",
    projectMembers: "Projektmedlemmer",
    attachToProject: "Flyt ned under et projekt …",
    unassigned: "Ikke tildelt",
    noDescription: "Ingen beskrivelse.",
    prefixProject: "Projekt",
    prefixTask: "Opgave",
    viewBoard: "Kanban",
    viewList: "Liste",
    viewTree: "Træstruktur",
    viewStructure: "Structure",
    viewLabel: "Visning",
    structureDepthLabel: "Viste niveauer",
    goUp: "Gå op",
    treeTaskCol: "Opgave",
    treeOpenSubtasks: "Uafsluttede delopgaver",
    treeOpenSubSubtasks: "Uafsluttede under-delopgaver",
    noTasks: "Ingen opgaver",
    dropHere: "Slip en opgave her",
    subtaskWord: "delopgave",
    subtasksWord: "delopgaver",
    dragToReorder: "Træk for at omarrangere",
    showMore: "Vis mere",
    showLess: "Vis mindre",
    attachments: "Vedhæftede filer",
    addSubtask: "Tilføj en delopgave",
    save: "Gem",
    deleteHint: "Slet denne opgave permanent.",
    subscribeTitle: "Abonner",
    unsubscribeTitle: "Afmeld abonnement",
    noTasksInProject: "Ingen opgaver i dette projekt. Opret den første.",
    noSubtasks: "Ingen delopgaver.",
    chatEmpty: "Ingen beskeder. Start samtalen.",
    deleteTaskTitle: "Slet opgaven",
    confirmDelete: "Slet?",
    delete: "Slet"
  },
  status: {
    TODO: "Skal gøres",
    IN_PROGRESS: "I gang",
    DONE: "Færdig"
  },
  priority: {
    LOW: "Lav",
    MEDIUM: "Mellem",
    HIGH: "Høj"
  },
  export: {
    button: "Eksportér",
    colName: "Navn",
    colLevel: "Niveau",
    colPriority: "Importance",
    colDueDate: "Slutdato",
    colAssignee: "Ansvarlig",
    colStatus: "Status"
  },
  search: {
    open: "Søg",
    close: "Luk søgning",
    placeholder: "Søg efter nøgleord …",
    scope: "Søger i {task} og dens underniveauer",
    scopeWorkspace: "Søger i området {name} og alt dets indhold",
    history: "Seneste søgninger",
    historyEmpty: "Ingen seneste søgninger",
    results: "{n} resultat(er)",
    noResults: "Ingen resultater",
    loading: "Søger …",
    typeSubtask: "Delopgave",
    typeComment: "Discussion",
    typeDecision: "Beslutning",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "Hej",
    overview: "Her er et overblik over dit arbejde.",
    myTasks: "Mine opgaver, der skal gøres",
    noMyTasks: "Ingen opgaver er tildelt dig i øjeblikket.",
    showProjects: "Vis mine projekter",
    myWorkspaces: "Mine arbejdsområder",
    newWorkspace: "Nyt område",
    noWorkspaces: "Intet aktivt område. Opret et for at komme i gang.",
    archivedWorkspaces: "Arkiverede områder",
    archivedOn: "Arkiveret den",
    unarchive: "Fjern fra arkiv",
    delete: "Slet",
    projectWord: "projekt",
    projectsWord: "projekter",
    memberWord: "medlem",
    membersWord: "medlemmer",
    welcomeTitle: "Velkommen til getRIDA 🎉",
    welcomeDesc: "For at komme i gang skal du oprette dit første arbejdsområde. Du vælger først et abonnement, og derefter kan du tilføje projekter, opgaver og samarbejdspartnere.",
    createFirst: "Opret mit område"
  },
  profile: {
    back: "Forside",
    title: "Min profil",
    photo: "Photo",
    identity: "Identitet",
    tabLogin: "Login",
    language: "Sprog",
    email: "E-mailadresse",
    password: "Adgangskode",
    savedProfile: "Profil opdateret.",
    passwordChanged: "Adgangskode ændret.",
    emailSent: "Bekræftelses-e-mail sendt til den nye adresse. Klik på linket, du har modtaget, for at bekræfte.",
    emailChanged: "Din e-mailadresse er blevet ændret.",
    notifications: "Notifications",
    notifSaved: "Notifikationsindstillinger gemt.",
    photoChoose: "Vælg et billede",
    photoChange: "Skift billede",
    photoHint: "JPEG, PNG eller WebP. Maks. 2 MB.",
    photoSave: "Gem",
    photoSaving: "Gemmer …",
    photoRemove: "Fjern",
    photoAlt: "Forhåndsvisning af billedet"
  },
  members: {
    list: "Liste over medlemmer tilknyttet dette område.",
    listAdminNote: "Kun områdets administratorer kan tilføje medlemmer",
    seatUsage: "{used} / {max} pladser reserveret",
    perMemberCost: "Hvert aktivt medlem: {price} / måned",
    billedUserMonthWarning: "De første {free} brugere er gratis. Derudover tæller hvert tilføjet medlem som en faktureret brugermåned til fuld pris, selv hvis medlemmet kun er aktivt et kort øjeblik og deaktiveres lige efter.",
    invite: "Invitér et medlem",
    you: "(dig)",
    deactivated: "deaktiveret",
    creator: "(opretter)",
    modify: "Rediger",
    doneEditing: "Færdig",
    back: "Tilbage",
    roleUser: "Bruger",
    roleAdmin: "Administrator",
    pendingInvitations: "Afventende invitationer",
    expired: "Udløbet",
    pendingExpires: "Afventer · udløber den",
    cancel: "Annuller",
    resend: "Send igen",
    invitationSent: "En invitations-e-mail er sendt til",
    memberAdded: "Medlem tilføjet direkte til området:",
    emailLabel: "Personens e-mail",
    emailPlaceholder: "person@eksempel.dk",
    emailHint: "Hvis personen allerede har en konto, tilføjes vedkommende med det samme. Ellers modtager vedkommende en e-mail med invitation til at oprette sin konto.",
    roleLabel: "Rolle",
    roleHint: "En administrator kan invitere, deaktivere og styre medlemmernes roller.",
    sendInvitation: "Send invitationen",
    reactivate: "Genaktivér",
    deactivate: "Deaktivér"
  },
  workspace: {
    prefix: "Område:",
    archive: "Arkivér",
    administration: "Administration",
    administrationDesc: "Administrér dette arbejdsområde.",
    adminEnoughAdmins: "Husk at have flere administratorer på dette område: så kan det stadig styres, selv hvis en af dem bliver utilgængelig.",
    tabPlan: "Abonnement",
    tabAccess: "Adgang",
    tabIdentity: "Identitet",
    tabUsage: "Forbrug",
    tabBilling: "Fakturering",
    tabGuide: "Brugervejledning",
    adminMode: "Administrationstilstand",
    exitAdmin: "Forlad administrationstilstand",
    exit: "Forlad",
    archiveSectionTitle: "Arkivering",
    archiveSectionDesc: "Arkivering skjuler området uden at slette dets data. Når det er arkiveret, kan det gendannes eller slettes permanent.",
    archivedBanner: "Dette område er arkiveret — skjult fra din aktive liste.",
    archiveWarning: "Arkiverede områder slettes efter en måned.",
    archiveConfirmQuestion: "Bekræft arkivering af dette område?",
    archiveConfirm: "Ja, arkivér",
    archiveCancel: "Annuller",
    archivedConfirmation: "Dette område er arkiveret. Du kan finde og genaktivere det på forsiden.",
    unarchive: "Fjern fra arkiv",
    deletePermanently: "Slet permanent",
    followedDesc: "Opgaverne i dette område, som du abonnerer på (👁).",
    followedEmpty: "Du følger ingen opgaver i dette område.",
    eventsDesc: "De seneste ændringer i dette områdes opgaver, som du abonnerer på, fra den nyeste til den ældste.",
    eventsEmpty: "Ingen begivenheder i dette område.",
    discussionsDesc: "Diskussionerne i dette områdes opgaver med en besked modtaget, mens du abonnerer.",
    discussionsEmpty: "Ingen diskussioner i dette område.",
    notFollowing: "(følges ikke længere)",
    rename: "Omdøb området",
    renameSave: "Bekræft",
    renameCancel: "Annuller",
    renameEmpty: "Angiv et navn."
  },
  identity: {
    desc: "Oplysninger om den virksomhed, der er knyttet til dette område.",
    legalName: "Firmanavn",
    siret: "SIRET",
    vatNumber: "EU-momsnummer",
    addressLine1: "Adresse",
    postalCode: "Postnummer",
    city: "By",
    country: "Land",
    contactEmail: "Kontakt-e-mail",
    phone: "Telefon",
    optional: "(valgfrit)",
    save: "Gem",
    saved: "Oplysninger gemt."
  },
  usage: {
    desc: "Brug af dette område sammenlignet med grænserne for dets abonnement.",
    plan: "Abonnement",
    changePlan: "Skift abonnement",
    applyChange: "Bekræft ændringen",
    cancel: "Annuller",
    maxSeatsLive: "Maksimalt tilladte pladser: {seats}",
    currentMembersLive: "Aktive medlemmer: {n}",
    capRequired: "Angiv et budgetloft for dette betalte abonnement.",
    seatsOverWarning: "Med dine {m} aktive medlemmer bør dit minimumsloft være {min} for det valgte abonnement. Hæv loftet, vælg et mindre abonnement, eller fjern aktive brugere.",
    seatsOverWarningFree: "FREE-abonnementet er begrænset til {seats} bruger(e), men du har {m} aktive medlem(mer). Skift til et betalt abonnement, eller fjern aktive brugere.",
    seatsOk: "Gyldige indstillinger — {seats} tilladte pladser til {m} aktive medlem(mer).",
    planErrorCapUnset: "For at skifte til {plan} skal du først angive et budgetloft, der dækker dine {n} medlem(mer), nedenfor.",
    planErrorSeatLimit: "Dine {n} medlem(mer) ville overskride det nuværende loft på {plan}. Hæv loftet nedenfor (eller reducer antallet af medlemmer).",
    planRecapDesc: "Dit nuværende abonnement og hvad det omfatter.",
    capChosen: "Du har valgt følgende loft: {cap} pr. måned.",
    capChosenEditPrefix: "Du har valgt følgende loft:",
    capChosenEditSuffix: "€ pr. måned",
    capMonthlyLabel: "Månedligt betalingsloft",
    perMonth: "pr. måned",
    usersMax: "Maks. {n} brugere",
    usersMaxUnlimited: "Ubegrænsede brugere",
    includes: "Inkluderet i dette abonnement",
    members: "Medlemmer",
    projects: "Projekter",
    storage: "Lagerplads",
    perUser: "pr. bruger",
    pendingInvites: "Afventende invitationer",
    unlimited: "ubegrænset",
    nearLimit: "Du nærmer dig grænsen for dit abonnement for: {items}. Overvej at opgradere dit abonnement.",
    pendingPlanNotice: "Skift til {plan} er registreret: det tages i betragtning ved næste natlige behandling.",
    activatePlan: "Aktivér abonnementet",
    activateImmediateNote: "Abonnementet træder i kraft med det samme, så snart loftet er fastsat og et kort er registreret.",
    planErrorNoCard: "Registrer først et betalingskort nedenfor for at aktivere {plan}."
  },
  billingInfo: {
    title: "Sådan fungerer faktureringen",
    intro: "Dit område faktureres efter forbrug: du betaler kun for de personer, der bruger det, og du bestemmer selv beløbet.",
    budgetTitle: "Du fastsætter dit budgetloft",
    budgetBody: "På et betalt abonnement er der ingen grænse for antal pladser. For at undgå ubehagelige overraskelser fastsætter du selv et maksimalt månedligt beløb: det omsættes til et maksimalt antal fakturerede pladser. Så længe loftet ikke er angivet, kan der ikke tilføjes nye medlemmer. Du kan hæve eller sænke det når som helst.",
    points: [
      {
        title: "Én faktura om måneden",
        body: "Månedens forbrug lægges sammen, og én enkelt faktura afregner det bagefter. Der trækkes intet, når du tilføjer et medlem."
      },
      {
        title: "Enheden: brugermåneden",
        body: "Enhver person, der har haft en plads, selv bare et øjeblik i måneden, tæller som én enhed til fuld pris (ingen forholdsmæssig beregning). Den samme bruger tæller kun én gang, selv hvis vedkommende tilføjes og fjernes flere gange."
      },
      {
        title: "De første 5 er gratis",
        body: "En friperiode på 5 brugere gælder for alle abonnementer: du betaler kun for brugere ud over den femte. Et team på 5 personer eller færre betaler ingenting."
      },
      {
        title: "Priserne",
        body: "Gratis: 0 €. PRO: 3 € pr. bruger og måned, ud over 5. BUSINESS: 6 € pr. bruger og måned, ud over 5."
      },
      {
        title: "Gratis abonnement",
        body: "Op til 5 medlemmer, uden nogen faktura. Ud over det skal du skifte til et betalt abonnement."
      },
      {
        title: "Lad dit team rotere",
        body: "Når du deaktiverer et medlem, frigøres en plads med det samme: du kan tilføje et andet uden at overskride dit loft."
      },
      {
        title: "Altid advaret, før du betaler",
        body: "Ved hver tilføjelse får du vist effekten på fakturaen og det resterende budget. En oversigt kan altid ses, og en e-mail advarer dig nogle dage før forfald."
      },
      {
        title: "Betaling",
        body: "Et gyldigt kort er påkrævet på betalte abonnementer. Hvis en betaling fejler, bliver du kontaktet og får en frist til at ordne det; dine data slettes aldrig."
      }
    ],
    notActive: "Fakturering er endnu ikke aktiveret: denne side beskriver, hvordan den fungerer.",
    estimateTitle: "Anslået pris for den igangværende måned",
    estimateAmount: "{amount} denne måned",
    estimateUsers: "{n} faktureret(e) bruger(e) indtil videre",
    estimateHint: "Skøn på nuværende tidspunkt; det kan stige, hvis nye medlemmer er aktive inden månedens udgang.",
    estimateFree: "Gratis abonnement: intet beløb faktureres.",
    paymentTitle: "Betalingsmetode",
    paymentNoCard: "Intet kort registreret til træk af de månedlige fakturaer.",
    paymentCardOnFile: "Et kort er registreret; de månedlige fakturaer trækkes automatisk på det.",
    paymentAdd: "Registrer et kort",
    paymentUpdate: "Skift kort",
    paymentHint: "Du omdirigeres til Stripes sikre side; ingen kortdata passerer gennem getRIDA.",
    paymentRemove: "Fjern kort",
    paymentRemoveWarning: "Hvis du fjerner kortet, kan området blive blokeret ved en ubetalt faktura (en ubetalt faktura suspenderer området)."
  },
  billing: {
    planChangePending: "Dit skift af abonnement tages i betragtning i nat."
  },
  invoices: {
    listTitle: "Fakturaer",
    currentCycleRow: "Igangværende måned",
    ongoing: "igangværende",
    usersCount: "{n} faktureret(e) bruger(e)",
    estimatedAmount: "{amount} anslået",
    viewDetail: "Se detaljer",
    backToBilling: "Tilbage til fakturering",
    currentCycleTitle: "Igangværende måned",
    invoiceTitle: "Faktura",
    planLabel: "Abonnement",
    amountLabel: "Beløb",
    amountEstimatedLabel: "Anslået beløb",
    usersLabel: "Fakturerede brugere",
    statusLabel: "Status",
    statusPending: "Afventer",
    statusPaid: "Betalt",
    statusOverdue: "Forsinket",
    due: "Forfald den {date}",
    pay: "Betal denne faktura",
    payPageTitle: "Betaling af fakturaen",
    paySimulation: "Demo: betalingen er simuleret. Intet beløb trækkes — kortbetaling kobles på Stripe senere.",
    payIntro: "Bekræft betalingen af denne faktura.",
    payConfirm: "Betal {amount}",
    payCancel: "Annuller",
    lateFeeNotice: "Enhver forsinket betaling medfører morarenter til den gældende lovsatte rente samt et fast gebyr på 40 € til dækning af inddrivelsesomkostninger (erhvervskunder).",
    currentEstimateNote: "Skøn på nuværende tidspunkt: det endelige beløb fastsættes ved månedens afslutning.",
    usersSectionTitle: "Aktive brugere i perioden",
    franchiseNote: "De første {free} brugere er gratis inkluderet: {billed} faktureret(e) ud af {active} aktiv(e).",
    empty: "Ingen aktive brugere i denne periode.",
    anonymized: "Anonymiseret konto",
    stillActive: "stadig aktiv"
  },
  suspended: {
    title: "Område suspenderet",
    adminLead: "Én eller flere månedlige fakturaer er forfaldne og ubetalte. Sidste måneds faktura skal betales for at genskabe dit teams adgang: betal den direkte nedenfor for at genaktivere området med det samme.",
    memberLead: "Adgangen til dette område er midlertidigt suspenderet: sidste måneds faktura er ikke betalt. En administrator af området skal betale den for at genskabe adgangen — kontakt en af dem nedenfor.",
    invoicesTitle: "Forfaldne fakturaer",
    overdueSince: "forfaldsdato overskredet den {date}",
    pay: "Betal",
    adminsTitle: "Administratorer at kontakte"
  },
  documents: {
    projectDocuments: "Projektdokumenter",
    taskDocuments: "Documents",
    emptyProject: "Ingen dokumenter i dette projekt.",
    emptyTask: "Ingen dokumenter knyttet til denne opgave.",
    upload: "Upload",
    attachFromProject: "Vedhæft et projektdokument",
    detach: "Frakobl",
    detachTitle: "Frakobl fra denne opgave",
    add: "Tilføj et dokument"
  },
  projectMembers: {
    title: "Projektmedlemmer",
    backToProject: "Tilbage til projektet",
    creator: "Opretter",
    creatorAccessNote: "Fuld adgang (projektets opretter).",
    membersTitle: "Medlemmer",
    roleAdmin: "Administrator",
    roleMember: "Medlem",
    promote: "Gør til admin",
    demote: "Fjern admin-rettigheder",
    remove: "Fjern",
    addTitle: "Tilføj medlemmer",
    addButton: "Tilføj",
    addEmpty: "Alle områdets medlemmer har allerede adgang til projektet.",
    visibilityTitle: "Adgang til projektet",
    currentlyRestricted: "Projektet er begrænset til medlemmerne nedenfor.",
    currentlyOpen: "Dette projekt er åbent for hele området.",
    openToWorkspace: "Åbn for hele området",
    restrict: "Begræns til medlemmer",
    ownerRescue: "Tilføj mig som administrator",
    ownerRescueHint: "Du er ejer af området, men ikke administrator af dette projekt."
  },
  decisions: {
    projectDecisions: "Projektets beslutninger",
    projectDecisionsDesc: "Beslutninger markeret som \"projektbeslutning\" på tværs af alle opgaver i dette projekt.",
    noProjectDecisions: "Ingen projektbeslutninger endnu.",
    inTask: "i",
    taskDecisionsTop: "Beslutninger i denne opgave",
    taskDecisions: "Beslutninger",
    add: "Tilføj",
    noDecisions: "Ingen beslutninger for denne opgave.",
    unmarkTitle: "Fjern opløftningen til projektniveau",
    markTitle: "Løft denne beslutning til projektniveau",
    projectDecision: "Projektbeslutning",
    markProjectDecision: "Markér som projektbeslutning",
    deleteTitle: "Slet denne beslutning",
    delete: "Slet"
  },
  comments: {
    placeholder: "Skriv en besked … @ for at nævne, $ for dokument.",
    save: "Gem",
    send: "Kommentér",
    cancel: "Annuller",
    edit: "Rediger",
    edited: "(redigeret)",
    editedOn: "Redigeret den"
  },
  followers: {
    none: "Ingen følger denne opgave i øjeblikket.",
    countOne: "1 person følger denne opgave.",
    countMany: "{n} personer følger denne opgave.",
    addPerson: "Tilføj en person …",
    add: "Tilføj",
    you: "dig"
  },
  activity: {
    none: "Ingen aktivitet i øjeblikket.",
    created: "oprettede denne opgave",
    statusChanged: "ændrede status:",
    priorityChanged: "ændrede prioriteten:",
    dueSet: "satte fristen til {date}",
    dueRemoved: "fjernede fristen",
    dueChanged: "ændrede fristen: {from} → {to}",
    unassigned: "fjernede tildelingen",
    reassigned: "omtildelte fra {from} til {to}",
    assigned: "tildelte opgaven til {name}",
    renamed: "omdøbte: \"{from}\" → \"{to}\"",
    descriptionChanged: "ændrede beskrivelsen",
    subtaskAdded: "tilføjede delopgaven \"{name}\"",
    subtaskRemoved: "slettede delopgaven \"{name}\"",
    commentAdded: "skrev en besked i diskussionen",
    mentioned: "nævnte {name} i diskussionen",
    someone: "nogen",
    modified: "ændrede opgaven",
    mentionedYou: "nævnte dig i diskussionen",
    updatedTask: "opdaterede denne opgave",
    updatedTaskWith: "opdaterede denne opgave:",
    and: "og",
    aspectStatus: "status",
    aspectPriority: "prioritet",
    aspectDueDate: "frist",
    aspectAssigned: "tildeling",
    aspectTitle: "titel",
    aspectDescription: "description",
    aspectSubtaskAdded: "delopgave tilføjet",
    aspectSubtaskRemoved: "delopgave slettet",
    followerAdded: "tilføjede dig som følger",
    decisionAdded: "tilføjede en beslutning",
    documentAdded: "tilføjede dokumentet \"{name}\"",
    reparented: "flyttede denne opgave: {from} → {to}",
    reparentedTo: "flyttede denne opgave under {to}",
    promotedToProject: "omdannede denne opgave til et projekt: {from} → {to}",
    promotedToProjectTo: "omdannede denne opgave til projektet {to}",
    attachedToProject: "knyttede dette projekt under et andet: {from} → {to}",
    attachedToProjectTo: "knyttede dette projekt under {to}"
  },
  hierarchy: {
    editToggle: "Rediger hierarkiet",
    editDone: "Færdig",
    editingBanner: "Redigeringstilstand for hierarkiet",
    promote: "Flyt et niveau op",
    promoteShort: "Flyt op",
    promoteToProjectTitle: "Omdan til projekt (opretter et nyt selvstændigt projekt)",
    promoteToProjectAdminOnly: "Kun en projektadministrator kan omdanne denne opgave til et projekt",
    attach: "Knyt under en anden opgave",
    attachShort: "Knyt",
    attachToProjectShort: "Flyt ned",
    attachNoSibling: "Ingen søskendeopgave tilgængelig",
    attachPickSibling: "Knyt under …",
    confirmTitle: "Flyt i hierarkiet",
    subtreeFollows: "Eventuelle delopgaver følger med flytningen.",
    confirmMove: "Flyt",
    moving: "Flytter …"
  },
  promoteToProject: {
    title: "Omdan til projekt",
    intro: "Denne opgave bliver et selvstændigt projekt. Dens delopgaver følger med og danner dette nye projekt. Personerne nedenfor bliver medlemmer af det; du kan tilføje flere bagefter.",
    backToTask: "Tilbage til opgaven",
    alertTitle: "Du opretter et nyt projekt",
    alertBody: "Denne opgave forlader projektet \"{project}\" og bliver et selvstændigt projekt med egne medlemmer og egne adgangsregler, som du styrer separat.",
    membersTitle: "Det nye projekts medlemmer",
    roleAdmin: "Administrator",
    roleMember: "Medlem",
    warningTitle: "Til din opmærksomhed",
    warningRestricted: "Personer, der kun så disse opgaver via det nuværende projekt uden at være ansvarlige for dem, får ikke længere adgang, når projektet er adskilt.",
    warningWorkspace: "Det nuværende projekt er åbent for hele området: efter omdannelsen vil kun personerne nævnt ovenfor se disse opgaver. Områdets øvrige medlemmer mister adgangen.",
    confirmButton: "Omdan til projekt",
    confirming: "Omdanner …"
  },
  attachToProject: {
    title: "Flyt dette projekt under et andet projekt",
    backToProject: "Tilbage til projektet",
    intro: "\"{source}\" bliver en del af \"{target}\". Adgangen afhænger ikke længere af dets egne medlemmer, men af værtsprojektets medlemmer.",
    pickIntro: "Vælg det projekt, som \"{project}\" skal placeres under. Kun projekter, du administrerer i dette område, vises.",
    pickEmpty: "Intet værtsprojekt tilgængeligt: du skal være administrator af et andet projekt i dette område.",
    pickSelect: "Vælg",
    targetLabel: "Værtsprojekt",
    changeTarget: "Skift værtsprojekt",
    workspaceNoticeTitle: "Til din opmærksomhed",
    workspaceNoticeBody: "\"{source}\" var åbent for hele området. Når det placeres under \"{target}\", er det ikke længere det: det følger nu adgangen til \"{target}\".",
    blockersTitle: "Flytning blokeret: personer ville miste adgang",
    blockersBody: "Personerne nedenfor har adgang til \"{source}\" (ansvarlige, medlemmer eller opretter), men ikke til \"{target}\". Denne flytning ville fjerne deres adgang. Tilføj dem først til \"{target}\", eller fjern dem fra \"{source}\", og prøv igen.",
    blockerReason: "uden adgang til \"{target}\"",
    exposureTitle: "Værtsprojektets team vil opdage dette projekt",
    exposureBody: "Når \"{source}\" placeres under \"{target}\", vil personerne nedenfor — som har adgang til \"{target}\", men endnu ikke til \"{source}\" — fremover se hele indholdet.",
    exposureEmpty: "Ingen får ny adgang: værtsprojektets team har allerede adgang til dette projekt.",
    confirmButton: "Flyt dette projekt",
    confirming: "Flytter …",
    blockedHint: "Knappen er deaktiveret, så længe der er personer, der ville miste adgang.",
    errNotAProject: "Kun et projekt (rodopgave) kan flyttes under et andet projekt.",
    errTargetNotProject: "Værtsprojektet blev ikke fundet eller er ikke et projekt.",
    errCycle: "Et projekt kan ikke flyttes under sig selv.",
    errCrossWorkspace: "De to projekter skal tilhøre det samme arbejdsområde.",
    errNotProjectAdmin: "Du skal være administrator af både det oprindelige projekt og værtsprojektet.",
    errBlocked: "Flytning ikke mulig: personer ville miste adgang. Løs blokeringerne, og prøv igen."
  },
  events: {
    title: "Begivenheder",
    desc: "De seneste ændringer i de opgaver, du følger (👁), fra den nyeste til den ældste. Følg en opgave for at se dens opdateringer vises her.",
    empty: "Ingen begivenheder i øjeblikket. Følg en opgave for at få besked om dens ændringer.",
    hideMine: "Skjul mine handlinger"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "Ingen diskussioner. Følg en opgave, eller skriv en besked for at se dem vises her."
  },
  filters: {
    reset: "Nulstil filtre"
  },
  sort: {
    by: "Sortér efter",
    asc: "Stigende",
    desc: "Faldende",
    task: {
      echeance: "Frist",
      priorite: "Prioritet",
      titre: "Titel",
      creation: "Oprettelsesdato",
      statut: "Status",
      assigne: "Tildelt"
    },
    discussion: {
      activite: "Seneste aktivitet",
      creation: "Oprettelsesdato",
      titre: "Titel"
    },
    event: {
      date: "Date",
      titre: "Titel"
    }
  },
  descriptionReveal: {
    show: "Vis beskrivelse",
    hide: "Skjul beskrivelse",
    more: "Vis mere",
    less: "Vis mindre"
  },
  newWorkspace: {
    back: "Forside",
    title: "Nyt arbejdsområde",
    nameLabel: "Områdets navn",
    namePlaceholder: "F.eks. Marketingteam",
    planLabel: "Abonnement",
    planHint: "Du kan ændre det senere i områdets administration.",
    planStep: "Vælg dit abonnement",
    create: "Opret området"
  },
  deleteWorkspace: {
    title: "Slet området",
    warning: "Denne handling kan ikke fortrydes. Sletning af \"{name}\" medfører permanent sletning af hele dets indhold:",
    projects: "Projekter",
    subtasks: "Delopgaver",
    members: "Medlemmer",
    pendingInvitations: "Afventende invitationer",
    lossWarning: "Alle ovenstående opgaver og projekter går tabt uden mulighed for gendannelse.",
    confirmPrompt: "For at bekræfte skal du skrive områdets navn:",
    deleting: "Sletter …",
    deleteButton: "Slet dette område permanent"
  },
  documentPage: {
    file: "Fil",
    maxSize: "Maks. 10 MB.",
    dropHint: "Træk en fil hertil, eller vælg en",
    simpleName: "Forenklet navn",
    optional: "(valgfrit)",
    namePlaceholder: "Standard: filens navn",
    upload: "Upload",
    rename: "Omdøb",
    deleteConfirm: "Slet dette dokument? Det fjernes fra alle tilknyttede opgaver.",
    delete: "Slet",
    download: "Download",
    uploadedBy: "Uploadet af",
    uploadedOn: "Uploaddato",
    size: "Størrelse",
    linkedTasks: "Tilknyttede opgaver",
    noLinks: "Dette dokument er ikke knyttet til nogen opgave.",
    cancel: "Annuller",
    newTitle: "Tilføj et dokument",
    tabFile: "Upload en fil",
    tabLink: "Tilføj et link",
    linkUrl: "Adresse (URL)",
    urlPlaceholder: "https://eksempel.dk/dokument",
    linkNamePlaceholder: "Standard: webstedets adresse",
    addLink: "Tilføj linket",
    openInNewTab: "Åbn",
    openLink: "Åbn linket",
    linkLabel: "Link",
    newDesc: "Dokumentet tilføjes til projektets dokumenter og knyttes til \"{title}\".",
    attachTitle: "Vedhæft et dokument",
    attachDesc: "Projektdokumenter, der skal knyttes til \"{title}\".",
    attachEmpty: "Intet dokument tilgængeligt i dette projekt. Upload et fra opgaven.",
    attach: "Vedhæft",
    unitBytes: "B",
    unitKb: "KB",
    unitMb: "MB"
  },
  profileForms: {
    save: "Gem",
    currentEmail: "Nuværende adresse:",
    newEmail: "Ny e-mailadresse",
    currentPassword: "Nuværende adgangskode",
    emailChangeHint: "En bekræftelses-e-mail sendes til den nye adresse; ændringen træder først i kraft, når du har klikket på det modtagne link.",
    sendConfirmation: "Send bekræftelse",
    newPassword: "Ny adgangskode",
    confirmNewPassword: "Bekræft den nye adgangskode",
    changePassword: "Skift adgangskode",
    confirmPassword: "Bekræft adgangskode",
    createAndJoin: "Opret min konto og tilmeld mig"
  },
  invitePage: {
    unavailable: "Invitation ikke tilgængelig",
    expired: "Dette invitationslink er udløbet. Bed personen om at sende dig en ny.",
    invalid: "Dette invitationslink er ugyldigt eller allerede brugt.",
    goToLogin: "Gå til login",
    invitesYou: "inviterer dig til at deltage i området",
    createToAccept: "Opret din konto for at acceptere.",
    alreadyAccount: "Du har allerede en getRIDA-konto — deltag i området, og log derefter ind.",
    join: "Deltag i området",
    loggedInAs: "Du er logget ind med kontoen {name}.",
    signOutToContinue: "For at deltage i \"{workspace}\" med {email} skal du først logge ud.",
    signOutAndContinue: "Log ud og fortsæt"
  },
  forgotPassword: {
    title: "Glemt adgangskode",
    desc: "Indtast din e-mailadresse: hvis der findes en konto, modtager du et link til at nulstille din adgangskode.",
    emailLabel: "Email",
    submit: "Send linket",
    sent: "Hvis der findes en konto for denne adresse, er der netop sendt en e-mail med et nulstillingslink. Husk at tjekke din spam.",
    backToLogin: "Tilbage til login",
    unavailable: "Linket er ikke tilgængeligt",
    invalid: "Dette nulstillingslink er ugyldigt eller allerede brugt.",
    expired: "Dette nulstillingslink er udløbet. Anmod om et nyt.",
    resetTitle: "Ny adgangskode",
    resetDesc: "Vælg en ny adgangskode til {email}.",
    newPassword: "Ny adgangskode",
    confirmPassword: "Bekræft adgangskode",
    resetSubmit: "Nulstil adgangskode"
  },
  confirmEmail: {
    unavailable: "Linket er ikke tilgængeligt",
    expired: "Dette bekræftelseslink er udløbet. Start anmodningen igen fra din profil.",
    invalid: "Dette link er ugyldigt eller allerede brugt.",
    prompt: "Bekræft ændringen af din e-mailadresse til",
    confirmButton: "Bekræft min nye e-mail"
  },
  membersPage: {
    title: "Medlemmer",
    invite: "Invitér et medlem",
    resent: "En invitations-e-mail er sendt igen til {email}.",
    you: "(dig)",
    owner: "Ejer",
    member: "Medlem",
    pendingInvitations: "Afventende invitationer",
    expired: "Udløbet",
    pendingExpires: "Afventer · udløber den",
    resend: "Send igen",
    cancel: "Annuller"
  },
  email: {
    changeSubject: "Bekræft din nye getRIDA-e-mailadresse",
    changeBody: "Hej {name},\r\n\r\nDer er anmodet om at ændre e-mailadressen på din getRIDA-konto til \"{newEmail}\". For at bekræfte det skal du klikke på linket nedenfor:\r\n\r\n{url}\r\n\r\nLinket udløber den {expires}.\r\n\r\nHvis det ikke er dig, der har anmodet om dette, skal du blot ignorere denne e-mail: din nuværende adresse forbliver uændret.\r\n\r\n— getRIDA-teamet",
    inviteSubject: "{inviter} inviterer dig til at deltage i \"{workspace}\" på getRIDA",
    inviteBody: "Hej,\r\n\r\n{inviter} inviterer dig til at samarbejde i arbejdsområdet \"{workspace}\" på getRIDA. For at oprette din konto og deltage skal du klikke på linket nedenfor:\r\n\r\n{url}\r\n\r\nLinket udløber den {expires}.\r\n\r\nHvis det ikke vedrører dig, skal du blot ignorere denne e-mail.\r\n\r\n— getRIDA-teamet",
    inviteAcceptedSubject: "{member} har tilsluttet sig \"{workspace}\" på getRIDA",
    inviteAcceptedBody: "Hej {inviter},\r\n\r\n{member} ({email}) har accepteret din invitation og er nu med i arbejdsområdet \"{workspace}\" på getRIDA.\r\n\r\nDu kan finde vedkommende blandt områdets medlemmer:\r\n\r\n{url}\r\n\r\n— getRIDA-teamet",
    addedSubject: "{inviter} har tilføjet dig til \"{workspace}\" på getRIDA",
    addedBody: "Hej,\r\n\r\n{inviter} har tilføjet dig til arbejdsområdet \"{workspace}\" på getRIDA. Du har adgang med det samme:\r\n\r\n{url}\r\n\r\nHvis det ikke vedrører dig, skal du blot ignorere denne e-mail.\r\n\r\n— getRIDA-teamet",
    resetSubject: "Nulstilling af din getRIDA-adgangskode",
    resetBody: "Hej {name},\r\n\r\nDer er anmodet om at nulstille adgangskoden til din getRIDA-konto. For at vælge en ny adgangskode skal du klikke på linket nedenfor:\r\n\r\n{url}\r\n\r\nLinket udløber den {expires}.\r\n\r\nHvis det ikke er dig, der har anmodet om dette, skal du blot ignorere denne e-mail: din nuværende adgangskode forbliver uændret.\r\n\r\n— getRIDA-teamet",
    notifyMentionSubject: "{actor} nævnte dig i \"{task}\"",
    notifyMentionBody: "Hej {name},\r\n\r\n{actor} nævnte dig i diskussionen i opgaven \"{task}\" ({workspace}) på getRIDA.",
    notifyAssignedSubject: "Du er blevet tildelt en opgave: \"{task}\"",
    notifyAssignedBody: "Hej {name},\r\n\r\n{actor} har tildelt dig opgaven \"{task}\" ({workspace}) på getRIDA.",
    notifyFollowerSubject: "Du følger nu \"{task}\"",
    notifyFollowerBody: "Hej {name},\r\n\r\n{actor} har tilføjet dig som følger af opgaven \"{task}\" ({workspace}) på getRIDA. Du modtager nu opdateringer om den.",
    notifyUpdateSubject: "Aktivitet på \"{task}\"",
    notifyUpdateBody: "Hej {name},\r\n\r\n{actor} {detail} — opgaven \"{task}\" ({workspace}) på getRIDA.",
    notifyFooter: "—\r\nAdministrér dine notifikationsindstillinger: {manage}\r\n\r\n— getRIDA-teamet",
    notifyCtaTask: "Se opgaven",
    notifyManageLabel: "Administrér dine notifikationsindstillinger",
    digestSubject: "Din getRIDA-aktivitetsoversigt",
    digestIntro: "Hej {name},\r\n\r\nHer er nyt om de opgaver, du følger, siden din sidste oversigt:",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "—\r\nDu modtager denne oversigt, fordi du følger disse opgaver.\r\nAdministrér dine notifikationsindstillinger: {manage}\r\n\r\n— getRIDA-teamet"
  },
  notifications: {
    intro: "Vælg, hvordan getRIDA giver dig besked via e-mail. Når du læser i applikationen, annulleres afventende e-mails: et aktivt medlem modtager næsten intet.",
    emailEnabled: "Modtag notifikationer via e-mail",
    channelInstant: "Med det samme",
    channelDigest: "Oversigt",
    channelOff: "Aldrig",
    digestCadence: "Oversigtens hyppighed",
    digestCadenceHint: "Samler \"Oversigt\"-notifikationerne i én enkelt e-mail.",
    digestDaily: "Én gang om dagen",
    digestHourly: "Hver time",
    categories: {
      mentions: {
        label: "Omtaler (@mig)",
        hint: "Når nogen nævner dig i en diskussion."
      },
      assignments: {
        label: "Opgaver, der vedrører mig",
        hint: "Tildeling eller tilføjelse som følger af en opgave."
      },
      discussions: {
        label: "Diskussioner i fulgte opgaver",
        hint: "Nye beskeder, undtagen omtaler."
      },
      taskChanges: {
        label: "Ændringer i fulgte opgaver",
        hint: "Status, frist, prioritet, titel, delopgaver …"
      },
      dueReminders: {
        label: "Påmindelser om frist",
        hint: "Når fristen nærmer sig for en opgave, der er tildelt dig."
      }
    }
  },
  theme: {
    darkMode: "Mørk tilstand"
  },
  shortcuts: {
    title: "Tastaturgenveje",
    primary: "Hovedhandling",
    edit: "Rediger",
    cancel: "Annuller / luk",
    close: "Luk"
  },
  appError: {
    title: "Der opstod en fejl",
    desc: "Siden kunne ikke vises. Det sker nogle gange lige efter en opdatering: genindlæs siden for at hente den nyeste version.",
    reload: "Genindlæs siden"
  },
  budgetCap: {
    title: "Månedligt budgetloft",
    hint: "På et betalt abonnement fastsætter du selv et maksimalt månedligt beløb. Tilladte pladser = dette loft ÷ prisen pr. bruger. Så længe det ikke er angivet, kan der ikke tilføjes medlemmer.",
    label: "Månedligt loft (€)",
    save: "Gem loftet",
    current: "Loft: {amount} / måned → {seats} tilladte pladser",
    active: "{n} aktivt/aktive medlem(mer)",
    unsetWarning: "Loft ikke angivet: angiv det for at kunne tilføje medlemmer.",
    unitNote: "Enhedspris: {price} pr. bruger og måned."
  },
  landing: {
    signIn: "Log ind på min konto",
    signUp: "Tilmeld dig",
    openApp: "Åbn mit område",
    nav: {
      advantages: "Fordele",
      comparatif: "Sammenligning",
      pricing: "Priser",
      faq: "FAQ"
    },
    heroTitle: "Dit samarbejdsværktøj til projektstyring",
    heroSubtitle: "Projekter, opgaver, diskussioner og beslutninger samme sted — for hele teamet, uden at betale topprisen.",
    heroPrimary: "Kom i gang gratis",
    heroNoCard: "Uden betalingskort",
    trustEu: "Hostet i Europa",
    trustLangs: "15 sprog",
    trustStorage: "Lagerplads inkluderet",
    advantagesTitle: "Hvorfor getRIDA",
    advFloorTitle: "Lav minimumspris",
    advFloorDesc: "En billig bruger og en afgrænset gratis lagerplads: en pris så tæt på de reelle omkostninger som muligt.",
    advSovTitle: "Suverænitet",
    advSovDesc: "Dine data er hostet i Europa, under din kontrol og kan eksporteres når som helst.",
    advSimpleTitle: "Enkelhed",
    advSimpleDesc: "Indlejrede delopgaver, liste- og tabelvisning, diskussioner og beslutninger samlet.",
    advMultiTitle: "Flersproget",
    advMultiDesc: "Grænseflade på fransk, engelsk, spansk, tysk og italiensk, med en præference pr. bruger.",
    offersTitle: "Enkle abonnementer",
    offersSubtitle: "Fast pris pr. bruger, uden mængderabat.",
    franchiseBanner: "Dine første {free} brugere er gratis — du betaler kun for de efterfølgende.",
    priceAboveFranchise: "pr. bruger ud over {free}",
    billingMonthly: "Månedlig",
    billingYearly: "Årlig",
    billingYearlyNote: "2 måneder gratis",
    perMonth: "/ bruger / måned",
    perYear: "/ bruger / år",
    upTo: "Op til",
    perUser: "/ bruger",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "Brugere",
    rowStorage: "Lagerplads",
    rowSpecifics: "Inkluderet",
    freePrice: "0 €",
    freeSeats: "op til 5",
    freeStorage: "2 GB",
    freeSpec: "Det væsentlige for at komme i gang",
    proSeats: "Ubegrænsede",
    proStorage: "5 GB / bruger",
    proSpec: "1 måneds gratis prøveperiode",
    businessSeats: "Ubegrænsede",
    businessStorage: "20 GB / bruger",
    businessSpec: "SSO, SLA, dedikeret support",
    freeCta: "Opret et område",
    proCta: "Prøv Pro",
    businessCta: "Kontakt os",
    offersFootnote: "Lagerplads inkluderet, med sikkerhedsgrænser ud over kvoten.",
    faqTitle: "Ofte stillede spørgsmål",
    faq1Q: "Hvad dækker den gratis lagerplads?",
    faq1A: "Hvert abonnement inkluderer en mængde lagerplads til dine dokumenter og vedhæftede filer. Ud over kvoten gælder sikkerhedsgrænser — dine data forbliver tilgængelige.",
    faq2Q: "Hvor er mine data hostet?",
    faq2A: "I Europa. Du bevarer kontrollen over dine data og kan eksportere dem når som helst.",
    faq3Q: "Kan jeg opsige når som helst?",
    faq3A: "Ja. Betalte abonnementer er uden binding; du kan vende tilbage til det gratis abonnement, når du vil.",
    faq4Q: "Kan jeg prøve uden at betale?",
    faq4A: "Ja: Free-abonnementet er gratis og uden betalingskort, og Pro-abonnementet tilbyder en gratis prøveperiode på en måned.",
    faq5Q: "Hvordan fungerer faktureringen?",
    faq5A: "Du betaler pr. aktiv bruger og måned — men dine første {free} brugere forbliver gratis på alle abonnementer. Ud over det faktureres kun de ekstra brugere til det valgte abonnements pris.",
    finalTitle: "Opret dit område på få minutter",
    finalSubtitle: "Gratis at starte med, uden betalingskort.",
    finalCta: "Kom i gang gratis",
    footerTagline: "Projektstyring til prisen for lagerplads.",
    footerLegal: "Juridiske oplysninger",
    footerTerms: "Vilkår",
    footerPrivacy: "Privatliv",
    footerCompare: "Sammenligninger",
    compareCta: "Sammenlign getRIDA med Asana, monday.com, Trello, Notion og ClickUp",
    footerRights: "Alle rettigheder forbeholdes."
  },
  emailDomains: {
    title: "Adgang via e-maildomæne",
    desc: "Begræns adgangen til dette område til personer, hvis e-mailadresse tilhører bestemte domæner (f.eks. medarbejdere i samme virksomhed). Lad feltet stå tomt for ingen begrænsning.",
    label: "Tilladte domæner",
    placeholder: "acme.com, acme.dk",
    hint: "Adskil domæner med komma. Kun delen efter \"@\" tæller (underdomæner er ikke dækket).",
    nonCompliantTitle: "Nuværende medlemmer, der ikke er omfattet",
    nonCompliantDesc: "Disse medlemmer har allerede tilsluttet sig området og fjernes ikke. Reglen gælder for nye invitationer og ændringer af e-mailadresse.",
    save: "Gem",
    saved: "Begrænsning gemt."
  },
  errors: {
    emailDomainNotAllowed: "Denne e-mailadresse tilhører ikke et domæne, der er tilladt for dette område.",
    emailDomainBlockedByWorkspace: "Ændring ikke mulig: området \"{workspace}\" tillader kun bestemte e-maildomæner, og denne nye adresse er ikke blandt dem.",
    emailDomainExcludesSelf: "Du kan ikke angive en domæneliste, der ville udelukke din egen e-mailadresse.",
    invalidData: "Ugyldige data.",
    firstNameMin: "Fornavnet skal være mindst 2 tegn.",
    emailInvalid: "Ugyldig e-mailadresse.",
    passwordMin8: "Adgangskoden skal være mindst 8 tegn.",
    accountExists: "Der findes allerede en konto med denne e-mailadresse.",
    passwordRequired: "Adgangskode påkrævet.",
    invalidCredentials: "Ugyldige loginoplysninger.",
    taskNotFoundOrDenied: "Opgaven blev ikke fundet, eller adgang er nægtet.",
    chooseFile: "Vælg en fil.",
    fileTooLarge: "Filen er for stor (maks. 10 MB).",
    nameRequired: "Navn er påkrævet.",
    documentNotFound: "Dokumentet blev ikke fundet.",
    accessDenied: "Adgang nægtet.",
    decisionEmpty: "Beslutningen må ikke være tom.",
    documentNotInProject: "Dokumentet blev ikke fundet i dette projekt.",
    imageFormat: "Formatet understøttes ikke (JPEG, PNG eller WebP).",
    imageTooLarge: "Billedet er for stort (maks. 2 MB).",
    noPhotoToCrop: "Intet billede at beskære. Vælg først et billede.",
    currentPasswordRequired: "Nuværende adgangskode påkrævet.",
    newPasswordMin8: "Den nye adgangskode skal være mindst 8 tegn.",
    passwordsMismatch: "De to adgangskoder stemmer ikke overens.",
    userNotFound: "Brugeren blev ikke fundet.",
    currentPasswordIncorrect: "Forkert nuværende adgangskode.",
    sameEmail: "Det er allerede din nuværende adresse.",
    passwordIncorrect: "Forkert adgangskode.",
    emailTaken: "Denne e-mailadresse er allerede i brug.",
    linkInvalid: "Ugyldigt link.",
    linkInvalidOrUsed: "Ugyldigt eller allerede brugt link.",
    linkExpired: "Dette link er udløbet.",
    emailNowUsed: "Denne e-mailadresse bruges nu af en anden konto.",
    titleRequired: "Titel er påkrævet.",
    cannotMoveProject: "Et projekt kan ikke flyttes i hierarkiet.",
    moveNoop: "Opgaven er allerede knyttet her.",
    moveInvalid: "Flytning ikke mulig.",
    moveCrossProject: "Flytning ikke mulig: den ville forlade projektet.",
    moveIntoDescendant: "En opgave kan ikke knyttes under en af sine egne delopgaver.",
    alreadyProject: "Denne opgave er allerede et projekt.",
    notFirstLevelTask: "Kun en opgave på første niveau kan omdannes til et projekt.",
    notProjectAdmin: "Kun en projektadministrator kan omdanne en af dets opgaver til et projekt.",
    pseudoRequired: "Kaldenavnet skal være mindst 2 tegn.",
    pseudoTooLong: "Kaldenavnet må ikke overstige 30 tegn.",
    parentNotFound: "Overordnet opgave blev ikke fundet.",
    accessDeniedProject: "Adgang nægtet til dette projekt.",
    workspaceMissing: "Arbejdsområde mangler.",
    noWorkspaceAccess: "Du har ikke adgang til dette arbejdsområde.",
    assigneeMustBeMember: "Den tildelte person skal være medlem af arbejdsområdet.",
    taskNotFound: "Opgaven blev ikke fundet.",
    nameMin2: "Navnet skal være mindst 2 tegn.",
    workspaceNameTooLong: "Navnet må ikke overstige 80 tegn.",
    ownerOnly: "Kun ejeren kan udføre denne handling.",
    adminOnly: "Kun en administrator kan udføre denne handling.",
    workspaceNotFound: "Arbejdsområdet blev ikke fundet.",
    archiveFirst: "Arkivér først området, før du sletter det.",
    nameMismatch: "Det indtastede navn stemmer ikke overens. Sletning annulleret.",
    legalNameMin: "Firmanavnet skal være mindst 2 tegn.",
    siretInvalid: "SIRET skal bestå af 14 cifre.",
    alreadyMember: "Denne person er allerede medlem af området.",
    seatLimitReached: "Budgetloftet er nået: det er ikke muligt at tilføje et medlem. Hæv loftet under fanen Fakturering.",
    budgetCapUnset: "Angiv først et månedligt budgetloft (fanen Fakturering), før du tilføjer medlemmer.",
    storageQuotaExceeded: "Lagerkvoten er nået for dette abonnement: filen kan ikke tilføjes.",
    invitationQuotaExceeded: "Det maksimale antal afventende invitationer er nået for dette abonnement.",
    urlRequired: "Angiv en adresse (URL).",
    urlInvalid: "Ugyldig adresse. Brug et http(s)-link.",
    urlTooLong: "Adressen er for lang (maks. 2048 tegn).",
    invitationInvalid: "Ugyldig eller allerede brugt invitation.",
    invitationExpired: "Denne invitation er udløbet.",
    cannotCloseOne: "Kan ikke afslutte: 1 delopgave er ikke færdig.",
    cannotCloseMany: "Kan ikke afslutte: {n} delopgaver er ikke færdige.",
    cannotDeleteOne: "Kan ikke slette: denne opgave har 1 delopgave. Slet den først.",
    cannotDeleteMany: "Kan ikke slette: denne opgave har {n} delopgaver. Slet dem først.",
    commentRequired: "Svaret må ikke være tomt.",
    commentTooLong: "Svaret må ikke overstige 2000 tegn.",
    reasonRequired: "Begrundelsen skal være mindst 3 tegn.",
    reasonTooLong: "Begrundelsen må ikke overstige 500 tegn."
  },
  ideas: {
    title: "Idéer",
    desc: "Foreslå en forbedringsidé, og stem på andres. Kun dit kaldenavn vises.",
    new: "Ny idé",
    empty: "Ingen idéer i øjeblikket. Foreslå den første!",
    titleField: "Titel",
    titlePlaceholder: "F.eks. Tilføj mørk tilstand til rapporterne",
    bodyField: "Description",
    bodyPlaceholder: "Forklar din idé med få ord …",
    optional: "(valgfrit)",
    pseudoField: "Kaldenavn",
    pseudoPrompt: "Vælg et kaldenavn: det er det, der vises, aldrig dit rigtige navn.",
    pseudoPlaceholder: "F.eks. Snu ræv",
    create: "Udgiv idéen",
    cancel: "Annuller",
    vote: "Giv en tommelfinger op",
    voted: "Fjern min tommelfinger",
    votesAria: "{n} tommelfinger/tommelfingre",
    showDescription: "Vis beskrivelse",
    hideDescription: "Skjul beskrivelse",
    by: "foreslået af {pseudo}",
    delete: "Slet",
    deleteConfirm: "Slette denne idé permanent?",
    sortLabel: "Sortér",
    sortVotes: "Tommelfingre",
    sortRecent: "Nyeste",
    sortOldest: "Ældste",
    filterLabel: "Vis",
    filterAll: "Alle",
    filterMine: "Mine idéer",
    filterOthers: "Alle undtagen mine",
    yourPseudo: "Dit kaldenavn: {pseudo}.",
    pseudoEditProfile: "Kan ændres fra din profil.",
    status: {
      EN_ATTENTE: "Afventer",
      A_LETUDE: "Under overvejelse",
      IMPLEMENTEE: "Implementeret",
      ECARTEE: "Afvist"
    },
    teamResponse: "Teamets svar"
  },
  superadmin: {
    title: "Platformadministration",
    desc: "Overordnet styring: brugernes idéer og statistik.",
    tabIdeas: "Idéer",
    tabStats: "Statistik",
    ideaGone: "Idéen blev ikke fundet.",
    ideasEmpty: "Ingen idéer i øjeblikket.",
    votesLabel: "{n} tommelfinger/tommelfingre",
    statusHeading: "Status",
    responsesHeading: "Teamets svar (offentlige)",
    noResponses: "Intet svar udgivet.",
    responsePlaceholder: "Officielt svar, synligt for alle brugere …",
    addResponse: "Udgiv svaret",
    deleteResponse: "Slet",
    deleteResponseConfirm: "Slette dette svar?",
    tabRecovery: "Inddrivelse",
    recoveryEmpty: "Intet område at inddrive.",
    recoveryActive: "Aktivt (forfalden faktura)",
    suspendedSince: "Suspenderet den {date}",
    unpaidInvoices: "Ubetalte fakturaer",
    noUnpaidInvoices: "Ingen ubetalte fakturaer.",
    overdue: "forfalden",
    dueAt: "forfald {date}",
    markPaid: "Markér som betalt",
    markPaidConfirm: "Bekræft: markere denne faktura som betalt?",
    reopenHeading: "Genåbn uden betaling",
    reopenReasonPlaceholder: "Begrundelse for genåbningen (påkrævet) …",
    reopenSubmit: "Genåbn området",
    reopenConfirm: "Genåbne dette område uden betaling?",
    workspaceGone: "Området blev ikke fundet.",
    notSuspended: "Dette område er ikke suspenderet.",
    statsUsersTotal: "Brugere i alt",
    statsWorkspacesTotal: "Arbejdsområder",
    statsUsersPerMonth: "Brugeroprettelser pr. måned",
    statsUsersPerMonthNote: "Efter tilmeldingsdato, seneste 12 måneder.",
    statsWorkspacesByPlan: "Områder pr. abonnement",
    statsMonthCol: "Måned",
    statsCountCol: "Antal",
    statsPlanCol: "Abonnement",
    statsEmpty: "Ingen data.",
    detailBack: "← Tilbage til statistik",
    detailEmpty: "Ingen resultater.",
    usersListTitle: "Brugere",
    usersListMonthTitle: "Tilmeldt i {month}",
    colName: "Navn",
    colEmail: "E-mail",
    colRegistered: "Tilmeldt den",
    colMembers: "Aktive medlemmer",
    colCreated: "Oprettet den"
  },
  discovery: {
    menuToggle: "Opdagelsestilstand",
    menuOpenSettings: "Indstillinger for opdagelsestilstand",
    settingsTitle: "Opdagelsestilstand",
    settingsIntro: "Hjælp til at komme i gang: en velkomsttur og derefter \"?\"-bobler ved nøglefunktionerne. Kan deaktiveres når som helst.",
    settingsToggle: "Aktivér opdagelsestilstand",
    replayTour: "Se velkomstturen igen",
    badgeLabel: "Hjælp",
    progress: "{current}/{total}",
    gotIt: "Forstået",
    dismiss: "Vis ikke igen",
    tour: {
      skip: "Spring over",
      next: "Næste",
      back: "Forrige",
      done: "Afslut",
      step: "Trin {current} af {total}",
      endNote: "Opdagelsestilstanden forbliver aktiv — find \"?\" for at få mere at vide.",
      steps: {
        welcome: {
          title: "Velkommen",
          body: "Her er dit getRIDA-område. Opdag det væsentlige i 4 trin."
        },
        create: {
          title: "Opret",
          body: "Opret et projekt og derefter opgaver — og delopgaver, uden begrænsning i dybden."
        },
        organize: {
          title: "Organisér",
          body: "Tildel, datosæt, prioritér. Opgavekortet samler alt."
        },
        visualize: {
          title: "Visualisér",
          body: "Skift mellem tabelvisning og listevisning; omarranger i hierarkiet."
        },
        collaborate: {
          title: "Samarbejd",
          body: "Invitér dine kolleger, og vælg, hvem der har adgang til hvert projekt."
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "Projekter og opgaver",
        body: "Et projekt indeholder opgaver; en opgave kan have delopgaver, uden begrænsning i dybden."
      },
      "nouvelle-tache": {
        title: "Tilføj en opgave",
        body: "Opret en opgave her, giv den en titel, og udfyld derefter dens kort."
      },
      "sous-tache": {
        title: "Delopgaver",
        body: "Opdel en opgave i delopgaver for at følge fremdriften trin for trin."
      },
      assigner: {
        title: "Tildel",
        body: "Tildel opgaven til et medlem: vedkommende finder den på sin liste."
      },
      echeance: {
        title: "Frist",
        body: "Angiv en slutdato; forsinkede opgaver markeres."
      },
      priorite: {
        title: "Prioritet",
        body: "Angiv vigtigheden, så teamet ved, hvad de skal starte med."
      },
      description: {
        title: "Description",
        body: "Den første linje ses med et enkelt blik; \"Vis mere\" folder resten ud."
      },
      vues: {
        title: "Skift visning",
        body: "Skift mellem tabelvisning (kanban) og listevisning, afhængigt af hvordan du arbejder."
      },
      reordonner: {
        title: "Omarranger",
        body: "I redigeringstilstand kan du trække en opgave for at omarrangere den eller ændre dens niveau med Flyt op / Flyt ned."
      },
      inviter: {
        title: "Invitér et medlem",
        body: "Tilføj dine kolleger via e-mail. Ud over 5 brugere skifter området til et betalt abonnement."
      },
      acces: {
        title: "Adgangskontrol",
        body: "Vælg, hvem der kan se dette projekt: hele området eller kun inviterede medlemmer."
      },
      idees: {
        title: "Idéer",
        body: "Foreslå og stem på forbedringsidéer, adskilt fra de daglige opgaver."
      },
      facturation: {
        title: "Abonnement og fakturering",
        body: "Følg dit abonnement, de fakturerede brugere og dine fakturaer."
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "Ekstern deling",
    sectionDesc: "Giv adgang til dette dokument uden for området via et sikkert link.",
    toggleLabel: "Del via et link",
    warning: "Enhver med dette link kan se og downloade dette dokument, uden en konto.",
    linkLabel: "Delingslink",
    copy: "Kopiér",
    copied: "Link kopieret",
    regenerate: "Generér igen",
    regenerateConfirm: "Generér linket igen? Det gamle link holder straks op med at virke.",
    publicTitle: "Delt dokument",
    publicSubtitle: "Delt dokument",
    publicView: "Åbn",
    publicDownload: "Download",
    publicFootnote: "Dette dokument er blevet delt med dig via getRIDA.",
  },
};

export default da;
