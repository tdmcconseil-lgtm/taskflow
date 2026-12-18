// Dictionnaire SV — généré depuis sv.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const sv: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "Språk",
    yes: "Ja",
    no: "Nej"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — Projekt- och uppgiftshantering för hela teamet",
        description: "getRIDA samlar projekt, uppgifter, diskussioner och beslut för hela teamet. Hostat i Europa, 15 språk, lågt pris. Kom igång gratis."
      },
      login: {
        title: "Logga in — getRIDA",
        description: "Logga in på ditt getRIDA-utrymme för att hantera projekt, uppgifter, diskussioner och beslut tillsammans med ditt team."
      },
      signup: {
        title: "Skapa konto — getRIDA",
        description: "Skapa ditt getRIDA-utrymme gratis och samla teamets projekt, uppgifter och beslut. Inget bankkort krävs."
      },
      comparatifAsana: {
        title: "getRIDA vs Asana — jämförelse",
        description: "getRIDA eller Asana? Jämför pris, hosting i Europa, funktioner och datasuveränitet. Testa gratis, utan kort."
      },
      comparatifMonday: {
        title: "getRIDA vs monday.com — jämförelse",
        description: "getRIDA eller monday.com? Jämför pris per plats, hosting i Europa, funktioner och suveränitet. Testa gratis, utan kort."
      },
      comparatifTrello: {
        title: "getRIDA vs Trello — jämförelse",
        description: "getRIDA eller Trello? Jämför pris, hosting i Europa, deluppgifter, vyer och suveränitet. Testa gratis, utan kort."
      },
      comparatifNotion: {
        title: "getRIDA vs Notion — jämförelse",
        description: "getRIDA eller Notion? Jämför pris, hosting i Europa, färdig uppgiftshantering och suveränitet. Testa gratis, utan kort."
      },
      comparatifClickup: {
        title: "getRIDA vs ClickUp — jämförelse",
        description: "getRIDA eller ClickUp? Jämför pris, hosting i Europa, enkelhet och datasuveränitet. Testa gratis, utan kort."
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "Jämför getRIDA med Asana, monday.com, Trello, Notion och ClickUp: pris, hosting i Europa, suveränitet och funktioner. Testa gratis."
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "Jämförelser",
      otherTitle: "Andra jämförelser",
      eyebrow: "Jämförelse",
      heroTitle: "Projekthantering till lagringspris — och hostad i Europa.",
      ctaTry: "Testa getRIDA gratis",
      ctaSee: "Se jämförelsen",
      trust: [
        "Hostat i Europa",
        "15 språk",
        "Inget bankkort",
        "Lagring ingår"
      ],
      tableEyebrow: "Punkt för punkt",
      tableTitle: "getRIDA vs {rival}, kriterium för kriterium",
      colCriterion: "Kriterium",
      colAdvantage: "Fördel",
      advEqual: "Lika",
      rows: [
        {
          key: "prix",
          label: "Pris per användare",
          getrida: "Lågt pris, dina första användare är gratis"
        },
        {
          key: "hebergement",
          label: "Datahosting",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "Suveränitet och export",
          getrida: "Du kontrollerar dina data, som kan exporteras när som helst"
        },
        {
          key: "sousTaches",
          label: "Nästlade deluppgifter",
          getrida: "Ja, obegränsad nästling"
        },
        {
          key: "discussions",
          label: "Diskussioner och beslut",
          getrida: "Inbyggt i projektet"
        },
        {
          key: "vues",
          label: "Avancerade vyer (tidslinje, portföljer)",
          getrida: "Lista- och tabellvyer"
        },
        {
          key: "automatisations",
          label: "Automatiseringar och integrationer",
          getrida: "Begränsat ekosystem"
        },
        {
          key: "langues",
          label: "Gränssnittsspråk",
          getrida: "15 språk"
        }
      ],
      whyTitle: "Varför välja getRIDA framför {rival}?",

      pickGetridaTitle: "Välj getRIDA",
      pickIf: "om…",
      pickGetrida: [
        "Du vill ha det väsentliga utan att betala fullt pris, redan från de första användarna.",
        "Hosting i Europa och datasuveränitet är viktigt för dig.",
        "Du föredrar ett enkelt verktyg som samlar uppgifter, diskussioner och beslut.",
        "Ditt team arbetar på flera språk (FR, EN, ES, DE, IT)."
      ],
      faqEyebrow: "Vanliga frågor",
      faqTitle: "Innan du byter verktyg",
      finalTitle: "Testa getRIDA på några minuter",
      finalSub: "Gratis att börja med, inget bankkort. Din data i Europa, ditt team på sitt eget språk.",
      finalCtaCreate: "Skapa mitt utrymme",
      finalCtaDiscover: "Upptäck getRIDA"
    },
    overview: {
      heroTitle: "getRIDA mot de stora projekthanteringsverktygen",
      heroSub: "Jämför getRIDA med Asana, monday.com, Trello, Notion och ClickUp utifrån det som räknas: pris, hosting i Europa, suveränitet, funktioner och språk.",
      intro: "En enda tabell som placerar getRIDA bland marknadens främsta verktyg. Vi spelar med öppna kort: där en konkurrent är bättre anges det. För detaljer om en applikation hänvisar varje kolumn till sin egen sida.",
      tableTitle: "getRIDA vs de främsta verktygen",
      advLegend: "Bärnstensfärgad markering: konkurrenten vinner på detta kriterium.",
      selector: {
        label: "Jämför getRIDA med",
        slot2: "2:a verktyget",
        slot3: "3:e verktyget"
      },
      winBadge: "Fördel",
      winLegend: "Grönt: det bäst placerade verktyget på detta kriterium.",
      footnote: "Jämförelsen är vägledande; fakta och priser hämtade den 24 nov. 2026 från respektive leverantörs officiella källor och kan ändras (kampanjer, valutor beroende på region). Varje nämnd produkt är ett varumärke som tillhör respektive företag."
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "Asana är en stabil referens. Men om ditt team vill ha det väsentliga utan att betala fullt pris, med din data i Europa och ett gränssnitt på 15 språk, är getRIDA gjort för dig.",
        intro: "getRIDA och Asana har samma syfte: att samla ett teams projekt, uppgifter och diskussioner. Asana riktar sig till stora organisationer och avancerade arbetsflöden; getRIDA riktar sig till team som vill ha ett enkelt, suveränt verktyg till kontrollerat pris. Här är var vardera vinner, ärligt talat.",
        cells: {
          prix: "Gratis upp till 2 användare; därefter Starter 10,99 $ och Advanced 24,99 $ per användare/månad (årligen)",
          hebergement: "USA som standard; EU-lagring (Frankfurt) som tillval i Enterprise+",
          souverainete: "Export möjlig, data utanför EU som standard",
          sousTaches: "Ja",
          discussions: "Kommentarer på uppgifter",
          vues: "Tidslinje, Gantt, portföljer, kalender",
          automatisations: "Avancerade regler och stort utbud av integrationer",
          langues: "13 språk"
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
        h1: "getRIDA, Europabaserade alternativet till Asana",

        why: "Asana är byggt för stora organisationer och avancerade arbetsflöden. Om ditt team främst vill samla uppgifter, diskussioner och beslut utan att betala överpris går getRIDA rakt på sak: dina första användare gratis, därefter ett golvpris, obegränsat nästlade deluppgifter och dina data lagrade i Europa. Du vinner i enkelhet och självbestämmande det som Asana tar betalt för i funktioner som många team aldrig använder.",

        pickRivalTitle: "Välj Asana",
        pickRival: [
          "Du är en stor organisation med komplexa arbetsflöden.",
          "Du behöver avancerade tidslinjer, portföljer och arbetsbelastningsvyer.",
          "Avancerade automatiseringar är centrala i dina processer.",
          "Du är beroende av ett stort ekosystem av tredjepartsintegrationer."
        ],
        faq: [
          {
            q: "Kan jag flytta mina projekt från Asana?",
            a: "Ja. Du återskapar dina projekt och importerar dina uppgifter och bjuder sedan in ditt team. Dina data kan exporteras när som helst, utan inlåsning."
          },
          {
            q: "Är getRIDA verkligen billigare?",
            a: "getRIDA har ett fast pris per användare och dina första användare är gratis. För ett litet team blir fakturan klart lägre än ett betalt Asana-abonnemang."
          },
          {
            q: "Vad förlorar man när man lämnar Asana?",
            a: "De mest avancerade vyerna, vissa automatiseringar och det stora utbudet av integrationer. Om de funktionerna är avgörande för dig är Asana fortfarande ett bra val — vi säger hellre det."
          }
        ],
        footnote: "Jämförelsen är vägledande; Asana-priser i USD, årlig fakturering (källa asana.com). Asana är ett varumärke som tillhör respektive företag."
      },
      monday: {
        name: "monday.com",
        heroSub: "monday.com är en kraftfull och mycket visuell plattform. Men om du vill ha det väsentliga utan att betala fullt pris per plats, med din data i Europa och en förutsägbar faktura, kommer getRIDA direkt till saken.",
        intro: "monday.com är ett mångsidigt ”Work OS” som kan anpassas oändligt via sin marketplace. getRIDA gör det motsatta valet: ett enkelt, suveränt verktyg till lågt pris för team som vill komma framåt utan att bygga ett enormt maskineri. Här är jämförelsen, rakt på sak.",
        cells: {
          prix: "Gratis upp till 2 platser; därefter (Work Management) Basic 9 €, Standard 12 € och Pro 19 € per plats/månad (årligen, från 3 platser)",
          hebergement: "USA som standard; EU-dataregion (Frankfurt) tillgänglig",
          souverainete: "Export möjlig; strikt EU-lagring förbehållen Enterprise hostat i EU (Standard/Pro: data kan ligga utanför EU)",
          sousTaches: "Ja, upp till 4 nivåer av underobjekt",
          discussions: "Uppdateringstråd och kommentarer per objekt",
          vues: "Kanban och tabell; tidslinje/Gantt och kalender från Standard",
          automatisations: "Automatiseringar och integrationer mäts i åtgärder/månad; 850+ appar",
          langues: "15 språk"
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
        h1: "getRIDA, det kostnadsmedvetna alternativet till monday.com",

        why: "monday.com övertygar med sin anpassningsbarhet, men fakturerar per plats (minst tre) och notan växer snabbt. getRIDA ger dig dina första användare gratis, tillämpar sedan ett golvpris och samlar uppgifter, diskussioner och beslut direkt, utan att bygga ett krångligt maskineri. Dina data stannar i Europa och kan exporteras när som helst, medan monday.coms strikta EU-datalagring beror på abonnemanget.",

        pickRivalTitle: "Välj monday.com",
        pickRival: [
          "Du vill ha en mycket visuell och mycket anpassningsbar plattform.",
          "Du vill stödja flera verksamheter (projekt, CRM, marknadsföring) på samma ställe.",
          "Tidslinjer, instrumentpaneler och avancerade arbetsbelastningsvyer är avgörande.",
          "Du satsar på en stor marketplace med appar och integrationer."
        ],
        faq: [
          {
            q: "Är inte monday.com mer komplett?",
            a: "Ja, när det gäller funktionsbredd och anpassning. getRIDA står för motsatsen: att göra det väsentliga riktigt bra, utan konfiguration och utan kostnader som växer per plats."
          },
          {
            q: "Betalar jag mindre med getRIDA?",
            a: "Mycket troligt. monday.com fakturerar per plats med minst 3 platser; getRIDA ger dig dina första användare gratis och har ett lågt pris."
          },
          {
            q: "Och min data?",
            a: "Med getRIDA ligger den i Europa som standard och kan exporteras när som helst. Hos monday.com finns EU-regionen, men fullständig lagring beror på abonnemanget."
          }
        ],
        footnote: "Vägledande jämförelse; monday.com-priser hämtade den 24 nov. 2026, årlig fakturering, visning beroende på region (källa monday.com). monday.com är ett varumärke som tillhör respektive företag."
      },
      trello: {
        name: "Trello",
        heroSub: "Trello utmärker sig genom sin enkelhet i kanban. Men så fort du vill ha deluppgifter, strukturerade diskussioner och data i Europa tar getRIDA över utan att du byter prisnivå.",
        intro: "Trello (Atlassian-koncernen) är det mest kända kanban-verktyget: kort, listor och inget mer — och det är dess styrka. getRIDA riktar sig till team som behöver ett steg till (deluppgifter, beslut, suveränitet) utan att gå över till en komplex svit. Här är var vardera vinner.",
        cells: {
          prix: "Gratis upp till 10 tavlor/10 medarbetare; därefter Standard 5 $, Premium 10 $ och Enterprise 17,50 $ per användare/månad (årligen)",
          hebergement: "USA; inget alternativ för EU-lagring av data",
          souverainete: "Export möjlig; data hostas i USA",
          sousTaches: "Platta checklistor, utan inbyggda nästlade deluppgifter",
          discussions: "Kommentarer på korten",
          vues: "Kanban för alla; kalender, tidslinje och tabell från Premium",
          automatisations: "Butler-automatisering ingår; 200+ Power-Ups och integrationer",
          langues: "21 språk"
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
        h1: "getRIDA, alternativet till Trello med deluppgifter och självbestämmande",

        why: "Trello är perfekt för en minimal kanban, men visar sina gränser så snart du behöver nästlade deluppgifter, strukturerade diskussioner eller data i Europa. getRIDA är precis lika enkelt att komma igång med och erbjuder samtidigt obegränsat nästlade deluppgifter, beslut samlade i projektet och europeisk lagring som standard, utan att byta prisnivå.",

        pickRivalTitle: "Välj Trello",
        pickRival: [
          "Ditt behov ryms helt i en enkel kanban-tavla.",
          "Du vill komma igång på några minuter, utan inlärningskurva.",
          "Du använder redan Atlassians ekosystem (Jira, Confluence).",
          "Du gillar de många Power-Ups i Trellos marketplace."
        ],
        faq: [
          {
            q: "Är inte Trello enklare?",
            a: "För ren kanban, ja. getRIDA förblir enkelt men lägger till det som snabbt saknas i Trello: nästlade deluppgifter, diskussioner och beslut samlade i projektet."
          },
          {
            q: "Kommer min data att ligga i Europa?",
            a: "Med getRIDA, ja, som standard. Trello hostar data i USA och erbjuder ingen EU-lagring."
          },
          {
            q: "Kan jag behålla mina avancerade vyer?",
            a: "Trellos kalender-, tidslinje- och tabellvyer är betalda (Premium). getRIDA erbjuder lista- och tabellvyer; de mest avancerade finns fortfarande hos Trello."
          }
        ],
        footnote: "Vägledande jämförelse; Trello-priser hämtade den 24 nov. 2026, årlig fakturering, i USD, visning beroende på region (källa trello.com / atlassian.com). Trello är ett varumärke som tillhör respektive företag."
      },
      notion: {
        name: "Notion",
        heroSub: "Notion är ett arbetsutrymme med sällsynt flexibilitet. Men för att hantera projekt måste allt byggas upp. getRIDA fungerar direkt när du öppnar det, med din data i Europa och ett gränssnitt på 15 språk.",
        intro: "Notion glänser för dokumentation och skräddarsydda databaser. Baksidan: projekthantering blir hemmabygge (deluppgifter, vyer, uppföljning som du får sätta upp själv). getRIDA är färdigt för uppgifter och team. Här är den ärliga jämförelsen.",
        cells: {
          prix: "Gratis (obegränsat antal medlemmar); därefter Plus 9,50 € och Business 19,50 € per medlem/månad",
          hebergement: "USA som standard; EU-lagring (Frankfurt) förbehållen Enterprise",
          souverainete: "Export möjlig; EU-lagring endast i Enterprise",
          sousTaches: "Via en databas som måste konfigureras (underobjekt)",
          discussions: "Kommentarer på sidor",
          vues: "Tabell, lista, kanban, kalender, galleri, tidslinje",
          automatisations: "Knappar (alla planer), enkla automatiseringar (betalt), öppet API",
          langues: "22 språk"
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
        h1: "getRIDA, det projektklara alternativet till Notion",

        why: "Notion är en fantastisk arbetsyta, men projekthanteringen måste byggas för hand. getRIDA gör jobbet direkt: nästlade deluppgifter, teamuppföljning och färdiga vyer, utan att du behöver bygga databaser. Och dina data finns i Europa som standard, medan Notion förbehåller EU-datalagring åt sitt Enterprise-abonnemang.",

        pickRivalTitle: "Välj Notion",
        pickRival: [
          "Du vill ha ett dokumentutrymme och skräddarsydda databaser.",
          "Du gillar att forma allt själv, med tom sida som utgångspunkt.",
          "Teamets wiki är lika viktig som uppföljningen av uppgifter.",
          "Du är beredd att konfigurera dina vyer och din projektuppföljning."
        ],
        faq: [
          {
            q: "Gör inte Notion redan allt det där?",
            a: "Genom att bygga det, ja. getRIDA erbjuder färdig uppgiftshantering, utan att du behöver sätta upp databaser eller relationer."
          },
          {
            q: "Notions gratisplan är generös, eller hur?",
            a: "Ja, med obegränsat antal medlemmar. Men för verklig teamuppföljning kommer automatiseringar och EU-lagring snabbt in i de betalda planerna eller Enterprise."
          },
          {
            q: "Ligger min data i Europa?",
            a: "Med getRIDA, som standard. Hos Notion är EU-lagring (Frankfurt) förbehållen Enterprise-planen."
          }
        ],
        footnote: "Vägledande jämförelse; Notion-priser hämtade den 24 nov. 2026, visade i euro (källa notion.com). Notion är ett varumärke som tillhör respektive företag."
      },
      clickup: {
        name: "ClickUp",
        heroSub: "ClickUp staplar funktioner på varandra. getRIDA satsar på det motsatta: det väsentliga, direkt, utan inlärningskurva, med din data i Europa och lågt pris.",
        intro: "ClickUp är ett mycket komplett allt-i-ett-verktyg (uppgifter, dokument, whiteboards, mål, chatt). Rikedomen har en baksida: det upplevs ofta som svårt att komma igång med. getRIDA siktar på suverän enkelhet. Här är var vardera vinner.",
        cells: {
          prix: "Gratis (obegränsat antal medlemmar); därefter Core 12 $, Business 25 $ och Max 120 $ per användare/månad (årligen, USD), samt Enterprise på offert",
          hebergement: "Hostat på AWS; EU-lagring (Irland) förbehållen Enterprise, utan extra kostnad",
          souverainete: "Export möjlig; EU-lagring endast i Enterprise",
          sousTaches: "Ja, upp till 7 nivåer",
          discussions: "Kommentarer och inbyggd chatt",
          vues: "Mycket många: lista, tabell, kalender, Gantt, arbetsbelastning…",
          automatisations: "Inbyggda automatiseringar; 1000+ integrationer",
          langues: "6 språk (inklusive FR, EN, ES, DE, IT)"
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
        h1: "getRIDA, alternativet till ClickUp utan komplexiteten",

        why: "ClickUp staplar funktioner på varandra till priset av en inlärningskurva som många upplever som brant. getRIDA satsar på motsatsen: det väsentliga användbart direkt, obegränsat nästlade deluppgifter, ett gränssnitt på 15 språk och dina data i Europa från dag ett, utan att stapla nivåer eller komplexitet.",

        pickRivalTitle: "Välj ClickUp",
        pickRival: [
          "Du vill ha ett allt-i-ett-verktyg som täcker så många fall som möjligt.",
          "Mycket avancerade vyer (Gantt, arbetsbelastning) är oumbärliga.",
          "Du accepterar en längre upplärning i utbyte mot rikedomen.",
          "Du vill ha dokument, whiteboards och mål i samma verktyg."
        ],
        faq: [
          {
            q: "Erbjuder inte ClickUp fler funktioner?",
            a: "Jo, klart. getRIDA står för att göra mindre, men utan komplexiteten: dina team är i gång direkt."
          },
          {
            q: "Är det billigare med getRIDA?",
            a: "För ett litet team, ja: dina första användare är gratis och priset förblir lågt, utan en stapel av funktionsnivåer."
          },
          {
            q: "Var hostas min data?",
            a: "Med getRIDA i Europa som standard. Hos ClickUp är EU-lagring (Irland) förbehållen Enterprise-planen."
          }
        ],
        footnote: "Vägledande jämförelse; ClickUp-priser hämtade den 24 nov. 2026, årlig fakturering, kan förändras med kampanjer (källa clickup.com). ClickUp är ett varumärke som tillhör respektive företag."
      }
    }
  },
  update: {
    available: "En ny version är tillgänglig.",
    reload: "Ladda om",
    later: "Senare"
  },
  auth: {
    loginSubtitle: "Logga in",
    signupSubtitle: "Skapa ditt konto",
    firstName: "Förnamn",
    lastName: "Efternamn",
    optional: "(valfritt)",
    email: "Email",
    password: "Lösenord",
    passwordHint: "Minst 8 tecken.",
    signIn: "Logga in",
    createAccount: "Skapa mitt konto",
    noAccount: "Har du inget konto än?",
    signUp: "Registrera dig",
    haveAccount: "Har du redan ett konto?",
    forgotPassword: "Glömt lösenordet?",
    backHome: "Startsida"
  },
  nav: {
    home: "Startsida",
    tasks: "Uppgifter",
    discussions: "Discussions",
    events: "Händelser",
    ideas: "Idéer",
    superadmin: "Plattformsadministration",
    logout: "Logga ut",
    myApps: "Mina getRIDA-appar",
    spaces: "Utrymmen",
    newWorkspace: "Nytt arbetsutrymme",
    noProject: "Inget projekt"
  },
  pageTitles: {
    login: "Inloggning",
    signup: "Registrering",
    forgotPassword: "Glömt lösenordet",
    resetPassword: "Återställ lösenord",
    confirmEmail: "Ändring av e-postadress",
    invitation: "Invitation",
    profile: "Min profil",
    tasks: "Mina uppgifter",
    discussions: "Discussions",
    events: "Händelser",
    ideas: "Idéer",
    newIdea: "Ny idé",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "Projekt",
    members: "Medlemmar",
    followed: "Mina följda uppgifter",
    events: "Händelser",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "Deluppgifter",
    conversation: "Conversation",
    decisions: "Beslut",
    documents: "Documents",
    subscribers: "Prenumeranter",
    activity: "Aktivitet"
  },
  task: {
    title: "Titel",
    titlePlaceholder: "T.ex. Skriva startsidan",
    description: "Description",
    optional: "(valfritt)",
    assignee: "Tilldelad till",
    nobody: "Ingen",
    priority: "Prioritet",
    priorityLow: "Låg",
    priorityMedium: "Medel",
    priorityHigh: "Hög",
    status: "Status",
    dueDate: "Förfallodatum",
    cancel: "Avbryt",
    newProject: "Nytt projekt",
    newSubtask: "Ny deluppgift",
    createProject: "Skapa projektet",
    createSubtask: "Skapa deluppgiften",
    access: "Åtkomst till projektet",
    accessRestricted: "Begränsad",
    accessRestrictedDesc: "skaparen, administratörerna och de medlemmar som väljs nedan.",
    accessWorkspace: "Hela utrymmet",
    accessWorkspaceDesc: "alla medlemmar i utrymmet.",
    allowedMembers: "Behöriga medlemmar (om begränsad):",
    projectsList: "Lista över projekt som hör till detta utrymme.",
    noProjects: "Inga projekt. Skapa ett för att komma igång.",
    subscribe: "Prenumerera",
    subscribed: "Prenumererar",
    edit: "Redigera",
    projectMembers: "Projektmedlemmar",
    attachToProject: "Flytta under ett projekt…",
    unassigned: "Ej tilldelad",
    noDescription: "Ingen beskrivning.",
    prefixProject: "Projekt",
    prefixTask: "Uppgift",
    viewBoard: "Kanban",
    viewList: "Lista",
    viewTree: "Trädvy",
    viewStructure: "Structure",
    viewLabel: "Vy",
    structureDepthLabel: "Visade nivåer",
    goUp: "Gå upp",
    treeTaskCol: "Uppgift",
    treeOpenSubtasks: "Olösta deluppgifter",
    treeOpenSubSubtasks: "Olösta deluppgifter på nivå 2",
    noTasks: "Inga uppgifter",
    dropHere: "Släpp en uppgift här",
    subtaskWord: "deluppgift",
    subtasksWord: "deluppgifter",
    dragToReorder: "Dra för att ändra ordning",
    showMore: "Visa mer",
    showLess: "Visa mindre",
    attachments: "Bilagor",
    addSubtask: "Lägg till en deluppgift",
    save: "Spara",
    deleteHint: "Ta bort den här uppgiften permanent.",
    subscribeTitle: "Prenumerera",
    unsubscribeTitle: "Avsluta prenumeration",
    noTasksInProject: "Inga uppgifter i det här projektet. Skapa den första.",
    noSubtasks: "Inga deluppgifter.",
    chatEmpty: "Inga meddelanden. Starta konversationen.",
    deleteTaskTitle: "Ta bort uppgiften",
    confirmDelete: "Ta bort?",
    delete: "Ta bort"
  },
  status: {
    TODO: "Att göra",
    IN_PROGRESS: "Pågår",
    DONE: "Klar"
  },
  priority: {
    LOW: "Låg",
    MEDIUM: "Medel",
    HIGH: "Hög"
  },
  export: {
    button: "Exportera",
    colName: "Namn",
    colLevel: "Nivå",
    colPriority: "Importance",
    colDueDate: "Slutdatum",
    colAssignee: "Ansvarig",
    colStatus: "Status"
  },
  search: {
    open: "Sök",
    close: "Stäng sökningen",
    placeholder: "Sök med nyckelord…",
    scope: "Sökning i {task} och dess underliggande nivåer",
    scopeWorkspace: "Sökning i utrymmet {name} och allt dess innehåll",
    history: "Senaste sökningar",
    historyEmpty: "Inga senaste sökningar",
    results: "{n} resultat",
    noResults: "Inga resultat",
    loading: "Söker…",
    typeSubtask: "Deluppgift",
    typeComment: "Discussion",
    typeDecision: "Beslut",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "Hej",
    overview: "Här är en översikt över ditt arbete.",
    myTasks: "Mina uppgifter att göra",
    noMyTasks: "Inga uppgifter är tilldelade till dig just nu.",
    showProjects: "Visa mina projekt",
    myWorkspaces: "Mina arbetsutrymmen",
    newWorkspace: "Nytt utrymme",
    noWorkspaces: "Inga aktiva utrymmen. Skapa ett för att komma igång.",
    archivedWorkspaces: "Arkiverade utrymmen",
    archivedOn: "Arkiverat den",
    unarchive: "Avarkivera",
    delete: "Ta bort",
    projectWord: "projekt",
    projectsWord: "projekt",
    memberWord: "medlem",
    membersWord: "medlemmar",
    welcomeTitle: "Välkommen till getRIDA 🎉",
    welcomeDesc: "Skapa ditt första arbetsutrymme för att komma igång. Du väljer först en plan och kan sedan lägga till projekt, uppgifter och medarbetare.",
    createFirst: "Skapa mitt utrymme"
  },
  profile: {
    back: "Startsida",
    title: "Min profil",
    photo: "Photo",
    identity: "Identitet",
    tabLogin: "Inloggning",
    language: "Språk",
    email: "E-postadress",
    password: "Lösenord",
    savedProfile: "Profilen har uppdaterats.",
    passwordChanged: "Lösenordet har ändrats.",
    emailSent: "Ett bekräftelsemejl har skickats till den nya adressen. Klicka på länken du fått för att bekräfta.",
    emailChanged: "Din e-postadress har ändrats.",
    notifications: "Notifications",
    notifSaved: "Aviseringsinställningarna har sparats.",
    photoChoose: "Välj ett foto",
    photoChange: "Byt foto",
    photoHint: "JPEG, PNG eller WebP. Max 2 MB.",
    photoSave: "Spara",
    photoSaving: "Sparar…",
    photoRemove: "Ta bort",
    photoAlt: "Förhandsvisning av fotot"
  },
  members: {
    list: "Lista över medlemmar som hör till detta utrymme.",
    listAdminNote: "Endast utrymmets administratörer kan lägga till medlemmar",
    seatUsage: "{used} / {max} reserverade platser",
    perMemberCost: "Varje aktiv medlem: {price} / månad",
    billedUserMonthWarning: "De {free} första användarna är gratis. Därefter räknas varje tillagd medlem som en fakturerad användarmånad till fullt pris, även om medlemmen bara är aktiv en kort stund och inaktiveras direkt efteråt.",
    invite: "Bjud in en medlem",
    you: "(du)",
    deactivated: "inaktiverad",
    creator: "(skapare)",
    modify: "Redigera",
    doneEditing: "Klar",
    back: "Tillbaka",
    roleUser: "Användare",
    roleAdmin: "Administratör",
    pendingInvitations: "Väntande inbjudningar",
    expired: "Utgången",
    pendingExpires: "Väntar · går ut den",
    cancel: "Avbryt",
    resend: "Skicka igen",
    invitationSent: "Ett inbjudningsmejl har skickats till",
    memberAdded: "Medlem tillagd direkt i utrymmet:",
    emailLabel: "Personens e-postadress",
    emailPlaceholder: "person@exempel.se",
    emailHint: "Om personen redan har ett konto läggs hen till direkt. Annars får hen ett mejl med en inbjudan att skapa sitt konto.",
    roleLabel: "Roll",
    roleHint: "En administratör kan bjuda in, inaktivera och hantera medlemmarnas roller.",
    sendInvitation: "Skicka inbjudan",
    reactivate: "Återaktivera",
    deactivate: "Inaktivera"
  },
  workspace: {
    prefix: "Utrymme:",
    archive: "Arkivera",
    administration: "Administration",
    administrationDesc: "Hantera det här arbetsutrymmet.",
    adminEnoughAdmins: "Se till att ha flera administratörer i det här utrymmet: då går det fortfarande att hantera även om en av dem blir otillgänglig.",
    tabPlan: "Plan",
    tabAccess: "Åtkomst",
    tabIdentity: "Identitet",
    tabUsage: "Förbrukning",
    tabBilling: "Fakturering",
    tabGuide: "Bruksanvisning",
    adminMode: "Administrationsläge",
    exitAdmin: "Lämna administrationsläget",
    exit: "Lämna",
    archiveSectionTitle: "Arkivering",
    archiveSectionDesc: "Arkivering döljer utrymmet utan att ta bort dess data. När det är arkiverat kan det återställas eller tas bort permanent.",
    archivedBanner: "Det här utrymmet är arkiverat — dolt från din aktiva lista.",
    archiveWarning: "Arkiverade utrymmen tas bort efter en månad.",
    archiveConfirmQuestion: "Bekräfta arkiveringen av det här utrymmet?",
    archiveConfirm: "Ja, arkivera",
    archiveCancel: "Avbryt",
    archivedConfirmation: "Det här utrymmet är arkiverat. Du hittar och återaktiverar det på startsidan.",
    unarchive: "Avarkivera",
    deletePermanently: "Ta bort permanent",
    followedDesc: "De uppgifter i det här utrymmet som du prenumererar på (👁).",
    followedEmpty: "Du följer inga uppgifter i det här utrymmet.",
    eventsDesc: "De senaste ändringarna i de uppgifter i det här utrymmet som du prenumererar på, från den senaste till den äldsta.",
    eventsEmpty: "Inga händelser i det här utrymmet.",
    discussionsDesc: "Diskussioner i uppgifter i det här utrymmet med ett meddelande som kommit in medan du prenumererar.",
    discussionsEmpty: "Inga diskussioner i det här utrymmet.",
    notFollowing: "(följs inte längre)",
    rename: "Byt namn på utrymmet",
    renameSave: "Bekräfta",
    renameCancel: "Avbryt",
    renameEmpty: "Ange ett namn."
  },
  identity: {
    desc: "Uppgifter om företaget som hör till det här utrymmet.",
    legalName: "Firmanamn",
    siret: "SIRET",
    vatNumber: "Momsregistreringsnummer (EU)",
    addressLine1: "Adress",
    postalCode: "Postnummer",
    city: "Ort",
    country: "Land",
    contactEmail: "Kontakt-e-post",
    phone: "Telefon",
    optional: "(valfritt)",
    save: "Spara",
    saved: "Uppgifterna har sparats."
  },
  usage: {
    desc: "Användningen av det här utrymmet jämfört med gränserna för dess plan.",
    plan: "Plan",
    changePlan: "Ändra abonnemang",
    applyChange: "Bekräfta ändringen",
    cancel: "Avbryt",
    maxSeatsLive: "Högsta tillåtna antal platser: {seats}",
    currentMembersLive: "Aktiva medlemmar: {n}",
    capRequired: "Ange ett budgettak för det här betalda abonnemanget.",
    seatsOverWarning: "Med dina {m} för närvarande aktiva medlemmar bör ditt lägsta tak vara {min} för det valda abonnemanget. Höj taket, välj ett lägre abonnemang eller ta bort aktiva användare.",
    seatsOverWarningFree: "FREE-planen är begränsad till {seats} användare, men du har {m} aktiva medlemmar. Gå över till ett betalt abonnemang eller ta bort aktiva användare.",
    seatsOk: "Giltiga inställningar — {seats} platser tillåtna för {m} aktiva medlemmar.",
    planErrorCapUnset: "För att byta till {plan}, ange först ett budgettak som täcker dina {n} medlemmar nedan.",
    planErrorSeatLimit: "Dina {n} medlemmar skulle överskrida nuvarande tak på {plan}. Höj taket nedan (eller minska antalet medlemmar).",
    planRecapDesc: "Din nuvarande plan och vad den omfattar.",
    capChosen: "Du har valt följande tak: {cap} per månad.",
    capChosenEditPrefix: "Du har valt följande tak:",
    capChosenEditSuffix: "€ per månad",
    capMonthlyLabel: "Månatligt betalningstak",
    perMonth: "per månad",
    usersMax: "Högst {n} användare",
    usersMaxUnlimited: "Obegränsat antal användare",
    includes: "Ingår i denna plan",
    members: "Medlemmar",
    projects: "Projekt",
    storage: "Lagring",
    perUser: "per användare",
    pendingInvites: "Väntande inbjudningar",
    unlimited: "obegränsat",
    nearLimit: "Du närmar dig gränsen för din plan för: {items}. Överväg att uppgradera ditt abonnemang.",
    pendingPlanNotice: "Ändringen till {plan} har registrerats: den träder i kraft vid nästa nattliga körning.",
    activatePlan: "Aktivera planen",
    activateImmediateNote: "Planen träder i kraft direkt, så snart taket är angivet och ett kort är registrerat.",
    planErrorNoCard: "Registrera först ett betalkort nedan för att aktivera {plan}."
  },
  billingInfo: {
    title: "Så fungerar faktureringen",
    intro: "Ditt utrymme faktureras efter användning: du betalar bara för de personer som använder det, och du har kontroll över beloppet.",
    budgetTitle: "Du anger ditt budgettak",
    budgetBody: "I ett betalt abonnemang finns ingen gräns för antalet platser. För att undvika obehagliga överraskningar anger du själv ett högsta månadsbelopp: det omsätts i ett högsta antal fakturerade platser. Så länge taket inte är angivet kan inga nya medlemmar läggas till. Du kan höja eller sänka det när som helst.",
    points: [
      {
        title: "En faktura per månad",
        body: "Månadens förbrukning summeras och regleras med en enda faktura i efterhand. Ingenting debiteras när du lägger till en medlem."
      },
      {
        title: "Enheten: användarmånad",
        body: "Varje person som haft en plats, om så bara en kort stund under månaden, räknas som en enhet, till fullt pris (ingen proportionell uträkning). En och samma användare räknas bara en gång, även om hen läggs till och tas bort flera gånger."
      },
      {
        title: "De 5 första är gratis",
        body: "En friplats på 5 användare gäller för alla abonnemang: du betalar bara för användare utöver den femte. Ett team på 5 personer eller färre betalar ingenting."
      },
      {
        title: "Priserna",
        body: "Gratis: 0 €. PRO: 3 € per användare och månad, utöver 5. BUSINESS: 6 € per användare och månad, utöver 5."
      },
      {
        title: "Gratisabonnemang",
        body: "Upp till 5 medlemmar, utan någon faktura. Utöver det går du över till ett betalt abonnemang."
      },
      {
        title: "Låt ditt team växla",
        body: "Att inaktivera en medlem frigör omedelbart en plats: du kan lägga till en annan utan att överskrida ditt tak."
      },
      {
        title: "Alltid förvarnad innan du betalar",
        body: "Vid varje tillägg visas effekten på fakturan och återstående budget. En sammanfattning finns alltid tillgänglig, och ett mejl påminner dig några dagar före förfallodagen."
      },
      {
        title: "Betalning",
        body: "Ett giltigt kort krävs för betalda abonnemang. Vid misslyckad betalning får du en påminnelse och en frist för att åtgärda det; dina data raderas aldrig."
      }
    ],
    notActive: "Faktureringen är ännu inte aktiverad: den här sidan beskriver hur den fungerar.",
    estimateTitle: "Beräknad kostnad för innevarande månad",
    estimateAmount: "{amount} denna månad",
    estimateUsers: "{n} fakturerade användare hittills",
    estimateHint: "Uppskattning för tillfället; den kan öka om nya medlemmar blir aktiva före månadens slut.",
    estimateFree: "Gratisabonnemang: inget belopp faktureras.",
    paymentTitle: "Betalningsmetod",
    paymentNoCard: "Inget kort registrerat för debitering av månadsfakturor.",
    paymentCardOnFile: "Ett kort är registrerat; månadsfakturorna debiteras automatiskt på det.",
    paymentAdd: "Registrera ett kort",
    paymentUpdate: "Byt kort",
    paymentHint: "Du skickas till Stripes säkra sida; inga kortuppgifter passerar genom getRIDA.",
    paymentRemove: "Ta bort kort",
    paymentRemoveWarning: "Om du tar bort kortet kan utrymmet blockeras vid en obetald faktura (en obetald faktura pausar utrymmet)."
  },
  billing: {
    planChangePending: "Din abonnemangsändring registreras i natt."
  },
  invoices: {
    listTitle: "Fakturor",
    currentCycleRow: "Innevarande månad",
    ongoing: "pågår",
    usersCount: "{n} fakturerade användare",
    estimatedAmount: "{amount} beräknat",
    viewDetail: "Visa detaljer",
    backToBilling: "Tillbaka till faktureringen",
    currentCycleTitle: "Innevarande månad",
    invoiceTitle: "Faktura",
    planLabel: "Plan",
    amountLabel: "Belopp",
    amountEstimatedLabel: "Beräknat belopp",
    usersLabel: "Fakturerade användare",
    statusLabel: "Status",
    statusPending: "Väntar",
    statusPaid: "Betald",
    statusOverdue: "Försenad",
    due: "Förfaller den {date}",
    pay: "Betala fakturan",
    payPageTitle: "Betalning av fakturan",
    paySimulation: "Demo: betalningen är simulerad. Inget belopp debiteras — kortbetalning kopplas till Stripe senare.",
    payIntro: "Bekräfta betalningen av den här fakturan.",
    payConfirm: "Betala {amount}",
    payCancel: "Avbryt",
    lateFeeNotice: "Vid försenad betalning utgår dröjsmålsränta enligt gällande lag samt en fast ersättning på 40 € för inkassokostnader (företagskunder).",
    currentEstimateNote: "Uppskattning för tillfället: det slutliga beloppet fastställs när månaden avslutas.",
    usersSectionTitle: "Aktiva användare under perioden",
    franchiseNote: "De {free} första användarna ingår gratis: {billed} fakturerade av {active} aktiva.",
    empty: "Inga aktiva användare under den här perioden.",
    anonymized: "Anonymiserat konto",
    stillActive: "fortfarande aktiv"
  },
  suspended: {
    title: "Utrymmet är avstängt",
    adminLead: "En eller flera månadsfakturor har förfallit och är obetalda. Fakturan för föregående månad måste betalas för att ditt team ska få tillbaka åtkomsten: betala den direkt nedan för att omedelbart återaktivera utrymmet.",
    memberLead: "Åtkomsten till det här utrymmet är tillfälligt avstängd: fakturan för föregående månad har inte betalats. En administratör för utrymmet måste betala den för att återställa åtkomsten — kontakta någon av dem nedan.",
    invoicesTitle: "Förfallna fakturor",
    overdueSince: "förfallodagen passerade den {date}",
    pay: "Betala",
    adminsTitle: "Administratörer att kontakta"
  },
  documents: {
    projectDocuments: "Projektets dokument",
    taskDocuments: "Documents",
    emptyProject: "Inga dokument i det här projektet.",
    emptyTask: "Inga dokument kopplade till den här uppgiften.",
    upload: "Ladda upp",
    attachFromProject: "Bifoga ett dokument från projektet",
    detach: "Koppla bort",
    detachTitle: "Koppla bort från den här uppgiften",
    add: "Lägg till ett dokument"
  },
  projectMembers: {
    title: "Projektmedlemmar",
    backToProject: "Tillbaka till projektet",
    creator: "Skapare",
    creatorAccessNote: "Full åtkomst (projektets skapare).",
    membersTitle: "Medlemmar",
    roleAdmin: "Administratör",
    roleMember: "Medlem",
    promote: "Gör till admin",
    demote: "Degradera",
    remove: "Ta bort",
    addTitle: "Lägg till medlemmar",
    addButton: "Lägg till",
    addEmpty: "Alla medlemmar i utrymmet har redan åtkomst till projektet.",
    visibilityTitle: "Åtkomst till projektet",
    currentlyRestricted: "Projektet är begränsat till medlemmarna nedan.",
    currentlyOpen: "Det här projektet är öppet för hela utrymmet.",
    openToWorkspace: "Öppna för hela utrymmet",
    restrict: "Begränsa till medlemmar",
    ownerRescue: "Lägg till mig som administratör",
    ownerRescueHint: "Du är ägare till utrymmet men inte administratör för det här projektet."
  },
  decisions: {
    projectDecisions: "Projektets beslut",
    projectDecisionsDesc: "Beslut markerade som ”projektbeslut” i alla uppgifter i det här projektet.",
    noProjectDecisions: "Inga projektbeslut ännu.",
    inTask: "i",
    taskDecisionsTop: "Den här uppgiftens beslut",
    taskDecisions: "Beslut",
    add: "Lägg till",
    noDecisions: "Inga beslut för den här uppgiften.",
    unmarkTitle: "Ta bort från projektnivå",
    markTitle: "Lyft det här beslutet till projektnivå",
    projectDecision: "Projektbeslut",
    markProjectDecision: "Markera som projektbeslut",
    deleteTitle: "Ta bort det här beslutet",
    delete: "Ta bort"
  },
  comments: {
    placeholder: "Skriv ett meddelande… @ för att nämna, $ för dokument.",
    save: "Spara",
    send: "Kommentera",
    cancel: "Avbryt",
    edit: "Redigera",
    edited: "(redigerad)",
    editedOn: "Redigerad den"
  },
  followers: {
    none: "Ingen följer den här uppgiften just nu.",
    countOne: "1 person följer den här uppgiften.",
    countMany: "{n} personer följer den här uppgiften.",
    addPerson: "Lägg till en person…",
    add: "Lägg till",
    you: "du"
  },
  activity: {
    none: "Ingen aktivitet för tillfället.",
    created: "skapade den här uppgiften",
    statusChanged: "ändrade status:",
    priorityChanged: "ändrade prioritet:",
    dueSet: "angav förfallodatum {date}",
    dueRemoved: "tog bort förfallodatumet",
    dueChanged: "ändrade förfallodatumet: {from} → {to}",
    unassigned: "tog bort tilldelningen",
    reassigned: "ändrade tilldelning från {from} till {to}",
    assigned: "tilldelade {name}",
    renamed: "bytte namn: ”{from}” → ”{to}”",
    descriptionChanged: "ändrade beskrivningen",
    subtaskAdded: "lade till deluppgiften ”{name}”",
    subtaskRemoved: "tog bort deluppgiften ”{name}”",
    commentAdded: "skrev ett meddelande i diskussionen",
    mentioned: "nämnde {name} i diskussionen",
    someone: "någon",
    modified: "ändrade uppgiften",
    mentionedYou: "nämnde dig i diskussionen",
    updatedTask: "uppdaterade den här uppgiften",
    updatedTaskWith: "uppdaterade den här uppgiften:",
    and: "och",
    aspectStatus: "status",
    aspectPriority: "prioritet",
    aspectDueDate: "förfallodatum",
    aspectAssigned: "tilldelning",
    aspectTitle: "titel",
    aspectDescription: "description",
    aspectSubtaskAdded: "deluppgift tillagd",
    aspectSubtaskRemoved: "deluppgift borttagen",
    followerAdded: "lade till dig som följare",
    decisionAdded: "lade till ett beslut",
    documentAdded: "lade till dokumentet ”{name}”",
    reparented: "flyttade den här uppgiften: {from} → {to}",
    reparentedTo: "flyttade den här uppgiften under {to}",
    promotedToProject: "gjorde om den här uppgiften till ett projekt: {from} → {to}",
    promotedToProjectTo: "gjorde om den här uppgiften till projektet {to}",
    attachedToProject: "placerade det här projektet under ett annat: {from} → {to}",
    attachedToProjectTo: "placerade det här projektet under {to}"
  },
  hierarchy: {
    editToggle: "Redigera hierarkin",
    editDone: "Klar",
    editingBanner: "Redigeringsläge för hierarkin",
    promote: "Flytta upp en nivå",
    promoteShort: "Flytta upp",
    promoteToProjectTitle: "Gör om till projekt (skapar ett nytt, fristående projekt)",
    promoteToProjectAdminOnly: "Endast en projektadministratör kan göra om den här uppgiften till ett projekt",
    attach: "Placera under en annan uppgift",
    attachShort: "Placera under",
    attachToProjectShort: "Flytta ned",
    attachNoSibling: "Ingen syskonuppgift tillgänglig",
    attachPickSibling: "Placera under…",
    confirmTitle: "Flytta i hierarkin",
    subtreeFollows: "Eventuella deluppgifter följer med i flytten.",
    confirmMove: "Flytta",
    moving: "Flyttar…"
  },
  promoteToProject: {
    title: "Gör om till projekt",
    intro: "Den här uppgiften blir ett fristående projekt. Dess deluppgifter följer med och utgör det nya projektet. Personerna nedan blir medlemmar i det; du kan lägga till fler efteråt.",
    backToTask: "Tillbaka till uppgiften",
    alertTitle: "Du skapar ett nytt projekt",
    alertBody: "Den här uppgiften lämnar projektet ”{project}” och blir ett fristående projekt, med egna medlemmar och egna åtkomstregler som du hanterar separat.",
    membersTitle: "Det nya projektets medlemmar",
    roleAdmin: "Administratör",
    roleMember: "Medlem",
    warningTitle: "Observera",
    warningRestricted: "Personer som såg de här uppgifterna enbart via det nuvarande projektet, utan att vara ansvariga för dem, får inte längre åtkomst när projektet har delats upp.",
    warningWorkspace: "Det nuvarande projektet är öppet för hela utrymmet: efter omvandlingen ser bara de personer som listas ovan de här uppgifterna. Övriga medlemmar i utrymmet förlorar sin insyn.",
    confirmButton: "Gör om till projekt",
    confirming: "Omvandlar…"
  },
  attachToProject: {
    title: "Flytta det här projektet under ett annat projekt",
    backToProject: "Tillbaka till projektet",
    intro: "”{source}” blir en del av ”{target}”. Åtkomsten styrs inte längre av dess egna medlemmar utan av det mottagande projektets.",
    pickIntro: "Välj projektet som ”{project}” ska placeras under. Endast projekt som du administrerar i det här utrymmet visas.",
    pickEmpty: "Inget mottagande projekt tillgängligt: du måste vara administratör för ett annat projekt i det här utrymmet.",
    pickSelect: "Välj",
    targetLabel: "Mottagande projekt",
    changeTarget: "Byt mottagande projekt",
    workspaceNoticeTitle: "Observera",
    workspaceNoticeBody: "”{source}” var öppet för hela utrymmet. När det placeras under ”{target}” är det inte längre det: det följer nu åtkomsten för ”{target}”.",
    blockersTitle: "Flytten blockerad: personer skulle förlora åtkomst",
    blockersBody: "Personerna nedan har åtkomst till ”{source}” (ansvariga, medlemmar eller skapare) men inte till ”{target}”. Flytten skulle ta bort deras åtkomst. Lägg först till dem i ”{target}” eller ta bort dem från ”{source}” och försök sedan igen.",
    blockerReason: "saknar åtkomst till ”{target}”",
    exposureTitle: "Det mottagande projektets team kommer att upptäcka det här projektet",
    exposureBody: "När ”{source}” placeras under ”{target}” kommer personerna nedan — som har åtkomst till ”{target}” men ännu inte till ”{source}” — att se allt dess innehåll.",
    exposureEmpty: "Ingen får ny åtkomst: det mottagande projektets team har redan åtkomst till det här projektet.",
    confirmButton: "Flytta det här projektet",
    confirming: "Flyttar…",
    blockedHint: "Knappen är inaktiverad så länge det finns personer som skulle förlora åtkomst.",
    errNotAProject: "Endast ett projekt (rotuppgift) kan flyttas under ett annat projekt.",
    errTargetNotProject: "Det mottagande projektet hittades inte eller är inte ett projekt.",
    errCycle: "Ett projekt kan inte flyttas under sig självt.",
    errCrossWorkspace: "Båda projekten måste tillhöra samma arbetsutrymme.",
    errNotProjectAdmin: "Du måste vara administratör för både det ursprungliga och det mottagande projektet.",
    errBlocked: "Flytten är inte möjlig: personer skulle förlora åtkomst. Lös blockeringarna och försök igen."
  },
  events: {
    title: "Händelser",
    desc: "De senaste ändringarna i uppgifter som du följer (👁), från den senaste till den äldsta. Följ en uppgift för att se dess uppdateringar här.",
    empty: "Inga händelser för tillfället. Följ en uppgift för att få veta när den ändras.",
    hideMine: "Dölj mina åtgärder"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "Inga diskussioner. Följ en uppgift eller skriv ett meddelande så dyker de upp här."
  },
  filters: {
    reset: "Återställ filter"
  },
  sort: {
    by: "Sortera efter",
    asc: "Stigande",
    desc: "Fallande",
    task: {
      echeance: "Förfallodatum",
      priorite: "Prioritet",
      titre: "Titel",
      creation: "Skapandedatum",
      statut: "Status",
      assigne: "Tilldelad till"
    },
    discussion: {
      activite: "Senaste aktivitet",
      creation: "Skapandedatum",
      titre: "Titel"
    },
    event: {
      date: "Date",
      titre: "Titel"
    }
  },
  descriptionReveal: {
    show: "Visa beskrivningen",
    hide: "Dölj beskrivningen",
    more: "Visa mer",
    less: "Visa mindre"
  },
  newWorkspace: {
    back: "Startsida",
    title: "Nytt arbetsutrymme",
    nameLabel: "Utrymmets namn",
    namePlaceholder: "T.ex. Marknadsföringsteamet",
    planLabel: "Plan",
    planHint: "Du kan ändra den senare i utrymmets administration.",
    planStep: "Välj din plan",
    create: "Skapa utrymmet"
  },
  deleteWorkspace: {
    title: "Ta bort utrymmet",
    warning: "Den här åtgärden går inte att ångra. Borttagningen av ”{name}” innebär att allt innehåll tas bort permanent:",
    projects: "Projekt",
    subtasks: "Deluppgifter",
    members: "Medlemmar",
    pendingInvitations: "Väntande inbjudningar",
    lossWarning: "Alla uppgifter och projekt ovan går förlorade, utan möjlighet att återställa dem.",
    confirmPrompt: "För att bekräfta, skriv utrymmets namn:",
    deleting: "Tar bort…",
    deleteButton: "Ta bort det här utrymmet permanent"
  },
  documentPage: {
    file: "Fil",
    maxSize: "Max 10 MB.",
    dropHint: "Dra en fil hit eller välj en",
    simpleName: "Förenklat namn",
    optional: "(valfritt)",
    namePlaceholder: "Som standard: filnamnet",
    upload: "Ladda upp",
    rename: "Byt namn",
    deleteConfirm: "Ta bort det här dokumentet? Det tas bort från alla kopplade uppgifter.",
    delete: "Ta bort",
    download: "Ladda ned",
    uploadedBy: "Uppladdat av",
    uploadedOn: "Uppladdningsdatum",
    size: "Storlek",
    linkedTasks: "Kopplade uppgifter",
    noLinks: "Det här dokumentet är inte kopplat till någon uppgift.",
    cancel: "Avbryt",
    newTitle: "Lägg till ett dokument",
    tabFile: "Ladda upp en fil",
    tabLink: "Lägg till en länk",
    linkUrl: "Adress (URL)",
    urlPlaceholder: "https://exempel.se/dokument",
    linkNamePlaceholder: "Som standard: webbplatsens adress",
    addLink: "Lägg till länken",
    openInNewTab: "Öppna",
    openLink: "Öppna länken",
    linkLabel: "Länk",
    newDesc: "Dokumentet läggs till bland projektets dokument och kopplas till ”{title}”.",
    attachTitle: "Bifoga ett dokument",
    attachDesc: "Projektdokument att koppla till ”{title}”.",
    attachEmpty: "Inga dokument tillgängliga i det här projektet. Ladda upp ett från uppgiften.",
    attach: "Bifoga",
    unitBytes: "B",
    unitKb: "kB",
    unitMb: "MB"
  },
  profileForms: {
    save: "Spara",
    currentEmail: "Nuvarande adress:",
    newEmail: "Ny e-postadress",
    currentPassword: "Nuvarande lösenord",
    emailChangeHint: "Ett bekräftelsemejl skickas till den nya adressen; ändringen träder i kraft först när du klickat på länken du får.",
    sendConfirmation: "Skicka bekräftelse",
    newPassword: "Nytt lösenord",
    confirmNewPassword: "Bekräfta det nya lösenordet",
    changePassword: "Ändra lösenord",
    confirmPassword: "Bekräfta lösenordet",
    createAndJoin: "Skapa mitt konto och gå med"
  },
  invitePage: {
    unavailable: "Inbjudan är inte tillgänglig",
    expired: "Den här inbjudningslänken har gått ut. Be personen att skicka en ny.",
    invalid: "Den här inbjudningslänken är ogiltig eller har redan använts.",
    goToLogin: "Gå till inloggningen",
    invitesYou: "bjuder in dig att gå med i utrymmet",
    createToAccept: "Skapa ditt konto för att tacka ja.",
    alreadyAccount: "Du har redan ett getRIDA-konto — gå med i utrymmet och logga sedan in.",
    join: "Gå med i utrymmet",
    loggedInAs: "Du är inloggad med kontot {name}.",
    signOutToContinue: "För att gå med i ”{workspace}” med {email}, logga först ut.",
    signOutAndContinue: "Logga ut och fortsätt"
  },
  forgotPassword: {
    title: "Glömt lösenordet",
    desc: "Ange din e-postadress: om ett konto finns får du en länk för att återställa ditt lösenord.",
    emailLabel: "Email",
    submit: "Skicka länken",
    sent: "Om det finns ett konto för den här adressen har ett mejl med en återställningslänk just skickats. Kom ihåg att kontrollera skräpposten.",
    backToLogin: "Tillbaka till inloggningen",
    unavailable: "Länken är inte tillgänglig",
    invalid: "Den här återställningslänken är ogiltig eller har redan använts.",
    expired: "Den här återställningslänken har gått ut. Begär en ny.",
    resetTitle: "Nytt lösenord",
    resetDesc: "Välj ett nytt lösenord för {email}.",
    newPassword: "Nytt lösenord",
    confirmPassword: "Bekräfta lösenordet",
    resetSubmit: "Återställ lösenordet"
  },
  confirmEmail: {
    unavailable: "Länken är inte tillgänglig",
    expired: "Den här bekräftelselänken har gått ut. Gör en ny begäran från din profil.",
    invalid: "Den här länken är ogiltig eller har redan använts.",
    prompt: "Bekräfta ändringen av din e-postadress till",
    confirmButton: "Bekräfta min nya e-postadress"
  },
  membersPage: {
    title: "Medlemmar",
    invite: "Bjud in en medlem",
    resent: "Ett inbjudningsmejl har skickats igen till {email}.",
    you: "(du)",
    owner: "Ägare",
    member: "Medlem",
    pendingInvitations: "Väntande inbjudningar",
    expired: "Utgången",
    pendingExpires: "Väntar · går ut den",
    resend: "Skicka igen",
    cancel: "Avbryt"
  },
  email: {
    changeSubject: "Bekräfta din nya e-postadress för getRIDA",
    changeBody: "Hej {name},\n\nDet har gjorts en begäran om att ändra e-postadressen till ”{newEmail}” på ditt getRIDA-konto. Klicka på länken nedan för att bekräfta:\n\n{url}\n\nLänken går ut den {expires}.\n\nOm det inte var du som gjorde begäran kan du bortse från det här mejlet: din nuvarande adress förblir oförändrad.\n\n— getRIDA-teamet",
    inviteSubject: "{inviter} bjuder in dig att gå med i ”{workspace}” på getRIDA",
    inviteBody: "Hej,\n\n{inviter} bjuder in dig att samarbeta i arbetsutrymmet ”{workspace}” på getRIDA. Klicka på länken nedan för att skapa ditt konto och gå med:\n\n{url}\n\nLänken går ut den {expires}.\n\nOm detta inte berör dig kan du helt enkelt bortse från det här mejlet.\n\n— getRIDA-teamet",
    inviteAcceptedSubject: "{member} har gått med i ”{workspace}” på getRIDA",
    inviteAcceptedBody: "Hej {inviter},\n\n{member} ({email}) har tackat ja till din inbjudan och har gått med i arbetsutrymmet ”{workspace}” på getRIDA.\n\nDu hittar personen bland utrymmets medlemmar:\n\n{url}\n\n— getRIDA-teamet",
    addedSubject: "{inviter} har lagt till dig i ”{workspace}” på getRIDA",
    addedBody: "Hej,\n\n{inviter} har lagt till dig i arbetsutrymmet ”{workspace}” på getRIDA. Du har åtkomst redan nu:\n\n{url}\n\nOm detta inte berör dig kan du helt enkelt bortse från det här mejlet.\n\n— getRIDA-teamet",
    resetSubject: "Återställning av ditt getRIDA-lösenord",
    resetBody: "Hej {name},\n\nDet har gjorts en begäran om att återställa lösenordet för ditt getRIDA-konto. Klicka på länken nedan för att välja ett nytt lösenord:\n\n{url}\n\nLänken går ut den {expires}.\n\nOm det inte var du som gjorde begäran kan du bortse från det här mejlet: ditt nuvarande lösenord förblir oförändrat.\n\n— getRIDA-teamet",
    notifyMentionSubject: "{actor} nämnde dig i ”{task}”",
    notifyMentionBody: "Hej {name},\n\n{actor} nämnde dig i diskussionen för uppgiften ”{task}” ({workspace}) på getRIDA.",
    notifyAssignedSubject: "En uppgift har tilldelats dig: ”{task}”",
    notifyAssignedBody: "Hej {name},\n\n{actor} har tilldelat dig uppgiften ”{task}” ({workspace}) på getRIDA.",
    notifyFollowerSubject: "Du följer nu ”{task}”",
    notifyFollowerBody: "Hej {name},\n\n{actor} har lagt till dig som följare av uppgiften ”{task}” ({workspace}) på getRIDA. Du får nu uppdateringar om den.",
    notifyUpdateSubject: "Aktivitet i ”{task}”",
    notifyUpdateBody: "Hej {name},\n\n{actor} {detail} — uppgiften ”{task}” ({workspace}) på getRIDA.",
    notifyFooter: "—\nHantera dina aviseringsinställningar: {manage}\n\n— getRIDA-teamet",
    notifyCtaTask: "Visa uppgiften",
    notifyManageLabel: "Hantera dina aviseringsinställningar",
    digestSubject: "Din aktivitetssammanfattning från getRIDA",
    digestIntro: "Hej {name},\n\nHär är det nya i de uppgifter du följer sedan din senaste sammanfattning:",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "—\nDu får den här sammanfattningen eftersom du följer de här uppgifterna.\nHantera dina aviseringsinställningar: {manage}\n\n— getRIDA-teamet"
  },
  notifications: {
    intro: "Välj hur getRIDA aviserar dig via e-post. Att läsa i appen avbryter väntande mejl: en aktiv medlem får nästan ingenting.",
    emailEnabled: "Ta emot aviseringar via e-post",
    channelInstant: "Direkt",
    channelDigest: "Sammanfattning",
    channelOff: "Aldrig",
    digestCadence: "Sammanfattningens frekvens",
    digestCadenceHint: "Samlar aviseringarna ”Sammanfattning” i ett enda mejl.",
    digestDaily: "En gång per dag",
    digestHourly: "Varje timme",
    categories: {
      mentions: {
        label: "Omnämnanden (@jag)",
        hint: "När någon nämner dig i en diskussion."
      },
      assignments: {
        label: "Uppgifter som rör mig",
        hint: "Tilldelning eller tillägg som följare av en uppgift."
      },
      discussions: {
        label: "Diskussioner i följda uppgifter",
        hint: "Nya meddelanden, utöver omnämnanden."
      },
      taskChanges: {
        label: "Ändringar i följda uppgifter",
        hint: "Status, förfallodatum, prioritet, titel, deluppgifter…"
      },
      dueReminders: {
        label: "Påminnelser om förfallodatum",
        hint: "När förfallodatumet närmar sig för en uppgift som är tilldelad till dig."
      }
    }
  },
  theme: {
    darkMode: "Mörkt läge"
  },
  shortcuts: {
    title: "Kortkommandon",
    primary: "Huvudåtgärd",
    edit: "Redigera",
    cancel: "Avbryt / stäng",
    close: "Stäng"
  },
  appError: {
    title: "Ett fel har uppstått",
    desc: "Sidan kunde inte visas. Det händer ibland strax efter en uppdatering: ladda om sidan för att hämta den senaste versionen.",
    reload: "Ladda om sidan"
  },
  budgetCap: {
    title: "Månatligt budgettak",
    hint: "I ett betalt abonnemang anger du själv ett högsta månadsbelopp. Tillåtna platser = detta tak ÷ priset per användare. Så länge det inte är angivet kan inga medlemmar läggas till.",
    label: "Månatligt tak (€)",
    save: "Spara taket",
    current: "Tak: {amount} / månad → {seats} tillåtna platser",
    active: "{n} aktiva medlemmar",
    unsetWarning: "Taket är inte angivet: ange det för att kunna lägga till medlemmar.",
    unitNote: "Enhetspris: {price} per användare och månad."
  },
  landing: {
    signIn: "Gå till mitt konto",
    signUp: "Registrera dig",
    openApp: "Öppna mitt utrymme",
    nav: {
      advantages: "Fördelar",
      comparatif: "Jämförelse",
      pricing: "Priser",
      faq: "FAQ"
    },
    heroTitle: "Ditt samarbetsverktyg för projekthantering",
    heroSubtitle: "Projekt, uppgifter, diskussioner och beslut på samma ställe — för hela teamet, utan att betala fullt pris.",
    heroPrimary: "Kom igång gratis",
    heroNoCard: "Inget bankkort",
    trustEu: "Hostat i Europa",
    trustLangs: "15 språk",
    trustStorage: "Lagring ingår",
    advantagesTitle: "Därför getRIDA",
    advFloorTitle: "Lågt pris",
    advFloorDesc: "En billig användare och ett avgränsat, gratis lagringsutrymme: ett pris så nära den verkliga kostnaden som möjligt.",
    advSovTitle: "Suveränitet",
    advSovDesc: "Dina data hostas i Europa, du har kontroll över dem och de kan exporteras när som helst.",
    advSimpleTitle: "Enkelhet",
    advSimpleDesc: "Nästlade deluppgifter, lista- och tabellvyer, diskussioner och beslut samlade.",
    advMultiTitle: "Flerspråkigt",
    advMultiDesc: "Gränssnitt på franska, engelska, spanska, tyska och italienska, med en inställning per användare.",
    offersTitle: "Enkla abonnemang",
    offersSubtitle: "Fast pris per användare, utan volymrabatt.",
    franchiseBanner: "Dina första {free} användare är gratis — du betalar bara för de följande.",
    priceAboveFranchise: "per användare utöver {free}",
    billingMonthly: "Månadsvis",
    billingYearly: "Årsvis",
    billingYearlyNote: "2 månader gratis",
    perMonth: "/ användare / månad",
    perYear: "/ användare / år",
    upTo: "Upp till",
    perUser: "/ användare",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "Användare",
    rowStorage: "Lagring",
    rowSpecifics: "Ingår",
    freePrice: "0 €",
    freeSeats: "upp till 5",
    freeStorage: "2 GB",
    freeSpec: "Det väsentliga för att komma igång",
    proSeats: "Obegränsat",
    proStorage: "5 GB / användare",
    proSpec: "1 månads gratis provperiod",
    businessSeats: "Obegränsat",
    businessStorage: "20 GB / användare",
    businessSpec: "SSO, SLA, dedikerad support",
    freeCta: "Skapa ett utrymme",
    proCta: "Testa Pro",
    businessCta: "Kontakta oss",
    offersFootnote: "Lagring ingår, med skyddsgränser utöver kvoten.",
    faqTitle: "Vanliga frågor",
    faq1Q: "Vad omfattar den kostnadsfria lagringen?",
    faq1A: "Varje abonnemang inkluderar ett lagringsutrymme för dina dokument och bilagor. Utöver kvoten gäller skyddsgränser — dina data förblir tillgängliga.",
    faq2Q: "Var hostas min data?",
    faq2A: "I Europa. Du behåller kontrollen över dina data och kan exportera dem när som helst.",
    faq3Q: "Kan jag säga upp när som helst?",
    faq3A: "Ja. Betalda abonnemang har ingen bindningstid; du kan gå tillbaka till gratisabonnemanget när du vill.",
    faq4Q: "Kan jag testa utan att betala?",
    faq4A: "Ja: Free-abonnemanget är gratis och kräver inget bankkort, och Pro-abonnemanget har en gratis provperiod på en månad.",
    faq5Q: "Hur fungerar faktureringen?",
    faq5A: "Du betalar per aktiv användare och månad — men dina första {free} användare förblir gratis i alla abonnemang. Utöver det faktureras bara de extra användarna, till priset för det valda abonnemanget.",
    finalTitle: "Skapa ditt utrymme på några minuter",
    finalSubtitle: "Gratis att börja med, inget bankkort.",
    finalCta: "Kom igång gratis",
    footerTagline: "Projekthantering till lagringspris.",
    footerLegal: "Juridisk information",
    footerTerms: "Användarvillkor",
    footerPrivacy: "Integritet",
    footerCompare: "Jämförelser",
    compareCta: "Jämför getRIDA med Asana, monday.com, Trello, Notion och ClickUp",
    footerRights: "Alla rättigheter förbehållna."
  },
  emailDomains: {
    title: "Åtkomst via e-postdomän",
    desc: "Begränsa åtkomsten till det här utrymmet till personer vars e-postadress tillhör vissa domäner (till exempel anställda i samma företag). Lämna tomt för att inte ha någon begränsning.",
    label: "Tillåtna domäner",
    placeholder: "acme.com, acme.se",
    hint: "Separera domänerna med kommatecken. Endast delen efter ”@” räknas (underdomäner ingår inte).",
    nonCompliantTitle: "Nuvarande medlemmar som inte berörs",
    nonCompliantDesc: "De här medlemmarna har redan gått med i utrymmet och tas inte bort. Regeln gäller nya inbjudningar och ändringar av e-postadress.",
    save: "Spara",
    saved: "Begränsningen har sparats."
  },
  errors: {
    emailDomainNotAllowed: "Den här e-postadressen tillhör inte en domän som är tillåten för det här utrymmet.",
    emailDomainBlockedByWorkspace: "Ändringen är inte möjlig: utrymmet ”{workspace}” tillåter bara vissa e-postdomäner, och den nya adressen hör inte till dem.",
    emailDomainExcludesSelf: "Du kan inte ange en domänlista som utesluter din egen e-postadress.",
    invalidData: "Ogiltiga data.",
    firstNameMin: "Förnamnet måste vara minst 2 tecken.",
    emailInvalid: "Ogiltig e-postadress.",
    passwordMin8: "Lösenordet måste vara minst 8 tecken.",
    accountExists: "Det finns redan ett konto med den här e-postadressen.",
    passwordRequired: "Lösenord krävs.",
    invalidCredentials: "Ogiltiga inloggningsuppgifter.",
    taskNotFoundOrDenied: "Uppgiften hittades inte eller åtkomst nekad.",
    chooseFile: "Välj en fil.",
    fileTooLarge: "Filen är för stor (max 10 MB).",
    nameRequired: "Namn krävs.",
    documentNotFound: "Dokumentet hittades inte.",
    accessDenied: "Åtkomst nekad.",
    decisionEmpty: "Beslutet får inte vara tomt.",
    documentNotInProject: "Dokumentet hittades inte i det här projektet.",
    imageFormat: "Formatet stöds inte (JPEG, PNG eller WebP).",
    imageTooLarge: "Bilden är för stor (max 2 MB).",
    noPhotoToCrop: "Inget foto att beskära. Välj först en bild.",
    currentPasswordRequired: "Nuvarande lösenord krävs.",
    newPasswordMin8: "Det nya lösenordet måste vara minst 8 tecken.",
    passwordsMismatch: "De två lösenorden matchar inte.",
    userNotFound: "Användaren hittades inte.",
    currentPasswordIncorrect: "Fel nuvarande lösenord.",
    sameEmail: "Det här är redan din nuvarande adress.",
    passwordIncorrect: "Fel lösenord.",
    emailTaken: "Den här e-postadressen används redan.",
    linkInvalid: "Ogiltig länk.",
    linkInvalidOrUsed: "Länken är ogiltig eller har redan använts.",
    linkExpired: "Den här länken har gått ut.",
    emailNowUsed: "Den här e-postadressen används nu av ett annat konto.",
    titleRequired: "Titel krävs.",
    cannotMoveProject: "Ett projekt kan inte flyttas i hierarkin.",
    moveNoop: "Uppgiften är redan placerad här.",
    moveInvalid: "Flytten är inte möjlig.",
    moveCrossProject: "Flytten är inte möjlig: den skulle hamna utanför projektet.",
    moveIntoDescendant: "Det går inte att placera en uppgift under en av sina egna deluppgifter.",
    alreadyProject: "Den här uppgiften är redan ett projekt.",
    notFirstLevelTask: "Endast en uppgift på första nivån kan göras om till ett projekt.",
    notProjectAdmin: "Endast en projektadministratör kan göra om en av projektets uppgifter till ett projekt.",
    pseudoRequired: "Pseudonymen måste vara minst 2 tecken.",
    pseudoTooLong: "Pseudonymen får inte vara längre än 30 tecken.",
    parentNotFound: "Överordnad uppgift hittades inte.",
    accessDeniedProject: "Åtkomst nekad till det här projektet.",
    workspaceMissing: "Arbetsutrymme saknas.",
    noWorkspaceAccess: "Du har inte åtkomst till det här arbetsutrymmet.",
    assigneeMustBeMember: "Den tilldelade personen måste vara medlem i arbetsutrymmet.",
    taskNotFound: "Uppgiften hittades inte.",
    nameMin2: "Namnet måste vara minst 2 tecken.",
    workspaceNameTooLong: "Namnet får inte vara längre än 80 tecken.",
    ownerOnly: "Endast ägaren kan utföra den här åtgärden.",
    adminOnly: "Endast en administratör kan utföra den här åtgärden.",
    workspaceNotFound: "Arbetsutrymmet hittades inte.",
    archiveFirst: "Arkivera utrymmet först innan du tar bort det.",
    nameMismatch: "Det angivna namnet stämmer inte. Borttagningen avbröts.",
    legalNameMin: "Firmanamnet måste vara minst 2 tecken.",
    siretInvalid: "SIRET måste bestå av 14 siffror.",
    alreadyMember: "Personen är redan medlem i utrymmet.",
    seatLimitReached: "Budgettaket är nått: det går inte att lägga till en medlem. Höj taket under fliken Fakturering.",
    budgetCapUnset: "Ange först ett månatligt budgettak (fliken Fakturering) innan du lägger till medlemmar.",
    storageQuotaExceeded: "Lagringskvoten för den här planen är nådd: filen kan inte läggas till.",
    invitationQuotaExceeded: "Maximalt antal väntande inbjudningar för den här planen är nått.",
    urlRequired: "Ange en adress (URL).",
    urlInvalid: "Ogiltig adress. Använd en http(s)-länk.",
    urlTooLong: "Adressen är för lång (max 2048 tecken).",
    invitationInvalid: "Inbjudan är ogiltig eller har redan använts.",
    invitationExpired: "Den här inbjudan har gått ut.",
    cannotCloseOne: "Kan inte avslutas: 1 deluppgift är inte klar.",
    cannotCloseMany: "Kan inte avslutas: {n} deluppgifter är inte klara.",
    cannotDeleteOne: "Kan inte tas bort: den här uppgiften har 1 deluppgift. Ta bort den först.",
    cannotDeleteMany: "Kan inte tas bort: den här uppgiften har {n} deluppgifter. Ta bort dem först.",
    commentRequired: "Svaret får inte vara tomt.",
    commentTooLong: "Svaret får inte vara längre än 2000 tecken.",
    reasonRequired: "Skälet måste vara minst 3 tecken.",
    reasonTooLong: "Skälet får inte vara längre än 500 tecken."
  },
  ideas: {
    title: "Idéer",
    desc: "Föreslå en idé till förbättring och rösta på andras. Endast din pseudonym visas.",
    new: "Ny idé",
    empty: "Inga idéer för tillfället. Föreslå den första!",
    titleField: "Titel",
    titlePlaceholder: "T.ex. Lägga till mörkt läge i rapporterna",
    bodyField: "Description",
    bodyPlaceholder: "Förklara din idé med några ord…",
    optional: "(valfritt)",
    pseudoField: "Pseudonym",
    pseudoPrompt: "Välj en pseudonym: det är den som visas, aldrig ditt riktiga namn.",
    pseudoPlaceholder: "T.ex. Smart räv",
    create: "Publicera idén",
    cancel: "Avbryt",
    vote: "Ge en tumme upp",
    voted: "Ta bort min tumme",
    votesAria: "{n} tummar",
    showDescription: "Visa beskrivningen",
    hideDescription: "Dölj beskrivningen",
    by: "föreslagen av {pseudo}",
    delete: "Ta bort",
    deleteConfirm: "Ta bort den här idén permanent?",
    sortLabel: "Sortera",
    sortVotes: "Tummar",
    sortRecent: "Senaste",
    sortOldest: "Äldsta",
    filterLabel: "Visa",
    filterAll: "Alla",
    filterMine: "Mina idéer",
    filterOthers: "Alla utom mina",
    yourPseudo: "Din pseudonym: {pseudo}.",
    pseudoEditProfile: "Kan ändras från din profil.",
    status: {
      EN_ATTENTE: "Väntar",
      A_LETUDE: "Under utredning",
      IMPLEMENTEE: "Genomförd",
      ECARTEE: "Avvisad"
    },
    teamResponse: "Teamets svar"
  },
  superadmin: {
    title: "Plattformsadministration",
    desc: "Övergripande styrning: användarnas idéer och statistik.",
    tabIdeas: "Idéer",
    tabStats: "Statistik",
    ideaGone: "Idén hittades inte.",
    ideasEmpty: "Inga idéer för tillfället.",
    votesLabel: "{n} tummar",
    statusHeading: "Status",
    responsesHeading: "Teamets svar (offentliga)",
    noResponses: "Inget svar publicerat.",
    responsePlaceholder: "Officiellt svar, synligt för alla användare…",
    addResponse: "Publicera svaret",
    deleteResponse: "Ta bort",
    deleteResponseConfirm: "Ta bort det här svaret?",
    tabRecovery: "Inkasso",
    recoveryEmpty: "Inga utrymmen att driva in.",
    recoveryActive: "Aktivt (förfallen faktura)",
    suspendedSince: "Avstängt sedan {date}",
    unpaidInvoices: "Obetalda fakturor",
    noUnpaidInvoices: "Inga obetalda fakturor.",
    overdue: "förfallen",
    dueAt: "förfaller {date}",
    markPaid: "Markera som betald",
    markPaidConfirm: "Bekräfta: markera den här fakturan som betald?",
    reopenHeading: "Öppna igen utan betalning",
    reopenReasonPlaceholder: "Skäl för att öppna igen (obligatoriskt)…",
    reopenSubmit: "Öppna utrymmet igen",
    reopenConfirm: "Öppna det här utrymmet igen utan betalning?",
    workspaceGone: "Utrymmet hittades inte.",
    notSuspended: "Det här utrymmet är inte avstängt.",
    statsUsersTotal: "Totalt antal användare",
    statsWorkspacesTotal: "Arbetsutrymmen",
    statsUsersPerMonth: "Nya användare per månad",
    statsUsersPerMonthNote: "Efter registreringsdatum, senaste 12 månaderna.",
    statsWorkspacesByPlan: "Utrymmen per plan",
    statsMonthCol: "Månad",
    statsCountCol: "Antal",
    statsPlanCol: "Plan",
    statsEmpty: "Inga data.",
    detailBack: "← Tillbaka till statistiken",
    detailEmpty: "Inga resultat.",
    usersListTitle: "Användare",
    usersListMonthTitle: "Registrerade i {month}",
    colName: "Namn",
    colEmail: "E-post",
    colRegistered: "Registrerad den",
    colMembers: "Aktiva medlemmar",
    colCreated: "Skapad den"
  },
  discovery: {
    menuToggle: "Upptäcktsläge",
    menuOpenSettings: "Inställningar för upptäcktsläget",
    settingsTitle: "Upptäcktsläge",
    settingsIntro: "Hjälp att komma igång: en välkomstrundtur och sedan ”?”-bubblor vid nyckelfunktionerna. Kan stängas av när som helst.",
    settingsToggle: "Aktivera upptäcktsläget",
    replayTour: "Se välkomstrundturen igen",
    badgeLabel: "Hjälp",
    progress: "{current}/{total}",
    gotIt: "Uppfattat",
    dismiss: "Visa inte igen",
    tour: {
      skip: "Hoppa över",
      next: "Nästa",
      back: "Föregående",
      done: "Klar",
      step: "Steg {current} av {total}",
      endNote: "Upptäcktsläget förblir aktivt — leta efter ? för att veta mer.",
      steps: {
        welcome: {
          title: "Välkommen",
          body: "Här är ditt getRIDA-utrymme. På 4 steg upptäcker du det väsentliga."
        },
        create: {
          title: "Skapa",
          body: "Skapa ett projekt och sedan uppgifter — och deluppgifter, utan begränsning av djupet."
        },
        organize: {
          title: "Organisera",
          body: "Tilldela, datera, prioritera. Uppgiftskortet samlar allt."
        },
        visualize: {
          title: "Visualisera",
          body: "Växla mellan tavelvy och listvy; ändra ordning i hierarkin."
        },
        collaborate: {
          title: "Samarbeta",
          body: "Bjud in dina kollegor och välj vem som har åtkomst till varje projekt."
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "Projekt och uppgifter",
        body: "Ett projekt innehåller uppgifter; en uppgift kan ha deluppgifter, utan begränsning av djupet."
      },
      "nouvelle-tache": {
        title: "Lägg till en uppgift",
        body: "Skapa en uppgift här, ge den en titel och fyll sedan i dess kort."
      },
      "sous-tache": {
        title: "Deluppgifter",
        body: "Dela upp en uppgift i deluppgifter för att följa framstegen steg för steg."
      },
      assigner: {
        title: "Tilldela",
        body: "Tilldela uppgiften till en medlem: hen hittar den i sin lista."
      },
      echeance: {
        title: "Förfallodatum",
        body: "Ange ett slutdatum; försenade uppgifter markeras."
      },
      priorite: {
        title: "Prioritet",
        body: "Ange hur viktig den är så att teamet vet vad de ska börja med."
      },
      description: {
        title: "Description",
        body: "Den första raden visas direkt; ”Visa mer” fäller ut resten."
      },
      vues: {
        title: "Byt vy",
        body: "Växla mellan tavelvy (kanban) och listvy beroende på hur du arbetar."
      },
      reordonner: {
        title: "Ändra ordning",
        body: "I redigeringsläget drar du en uppgift för att ändra ordning, eller ändrar dess nivå med Flytta upp / Flytta ned."
      },
      inviter: {
        title: "Bjud in en medlem",
        body: "Lägg till dina kollegor via e-post. Utöver 5 användare går utrymmet över till ett betalt abonnemang."
      },
      acces: {
        title: "Åtkomstkontroll",
        body: "Välj vem som ser det här projektet: hela utrymmet eller bara de inbjudna medlemmarna."
      },
      idees: {
        title: "Idéer",
        body: "Föreslå och rösta på förbättringsidéer, åtskilda från de dagliga uppgifterna."
      },
      facturation: {
        title: "Plan och fakturering",
        body: "Håll koll på ditt abonnemang, fakturerade användare och dina fakturor."
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "Extern delning",
    sectionDesc: "Ge åtkomst till detta dokument utanför utrymmet, via en säker länk.",
    toggleLabel: "Dela via en länk",
    warning: "Vem som helst med den här länken kan visa och ladda ned detta dokument, utan konto.",
    linkLabel: "Delningslänk",
    copy: "Kopiera",
    copied: "Länk kopierad",
    regenerate: "Generera om",
    regenerateConfirm: "Generera om länken? Den gamla länken slutar genast att fungera.",
    publicTitle: "Delat dokument",
    publicSubtitle: "Delat dokument",
    publicView: "Öppna",
    publicDownload: "Ladda ned",
    publicFootnote: "Detta dokument har delats med dig via getRIDA.",
  },
};

export default sv;
