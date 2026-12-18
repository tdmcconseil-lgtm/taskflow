// Dictionnaire NL — généré depuis nl.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const nl: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "Taal",
    yes: "Ja",
    no: "Nee"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — Projectbeheer en taken voor teams",
        description: "getRIDA brengt projecten, taken, discussies en beslissingen samen voor het hele team. Hosting in Europa, 15 talen, laagste prijs. Begin gratis."
      },
      login: {
        title: "Inloggen — getRIDA",
        description: "Log in op uw getRIDA-omgeving om samen met uw team projecten, taken, discussies en beslissingen te beheren."
      },
      signup: {
        title: "Account aanmaken — getRIDA",
        description: "Maak gratis uw getRIDA-omgeving aan en breng de projecten, taken en beslissingen van uw team samen. Geen creditcard nodig."
      },
      comparatifAsana: {
        title: "getRIDA vs Asana — vergelijking",
        description: "getRIDA of Asana? Vergelijk prijs, hosting in Europa, functies en datasoevereiniteit. Probeer gratis, zonder creditcard."
      },
      comparatifMonday: {
        title: "getRIDA vs monday.com — vergelijking",
        description: "getRIDA of monday.com? Vergelijk de prijs per seat, hosting in Europa, functies en soevereiniteit. Probeer gratis, zonder creditcard."
      },
      comparatifTrello: {
        title: "getRIDA vs Trello — vergelijking",
        description: "getRIDA of Trello? Vergelijk prijs, hosting in Europa, subtaken, weergaven en soevereiniteit. Probeer gratis, zonder creditcard."
      },
      comparatifNotion: {
        title: "getRIDA vs Notion — vergelijking",
        description: "getRIDA of Notion? Vergelijk prijs, hosting in Europa, kant-en-klaar taakbeheer en soevereiniteit. Probeer gratis, zonder creditcard."
      },
      comparatifClickup: {
        title: "getRIDA vs ClickUp — vergelijking",
        description: "getRIDA of ClickUp? Vergelijk prijs, hosting in Europa, eenvoud en datasoevereiniteit. Probeer gratis, zonder creditcard."
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "Vergelijk getRIDA met Asana, monday.com, Trello, Notion en ClickUp: prijs, hosting in Europa, soevereiniteit en functies. Probeer gratis."
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "Vergelijkingen",
      otherTitle: "Andere vergelijkingen",
      eyebrow: "Vergelijking",
      heroTitle: "Projectbeheer tegen de prijs van opslag — en gehost in Europa.",
      ctaTry: "getRIDA gratis proberen",
      ctaSee: "Bekijk de vergelijking",
      trust: [
        "Gehost in Europa",
        "15 talen",
        "Geen creditcard nodig",
        "Opslag inbegrepen"
      ],
      tableEyebrow: "Punt voor punt",
      tableTitle: "getRIDA vs {rival}, criterium per criterium",
      colCriterion: "Criterium",
      colAdvantage: "Voordeel",
      advEqual: "Gelijk",
      rows: [
        {
          key: "prix",
          label: "Prijs per gebruiker",
          getrida: "Laagste prijs, uw eerste gebruikers gratis"
        },
        {
          key: "hebergement",
          label: "Hosting van gegevens",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "Soevereiniteit en export",
          getrida: "Gegevens onder uw controle, op elk moment te exporteren"
        },
        {
          key: "sousTaches",
          label: "Geneste subtaken",
          getrida: "Ja, onbeperkt genest"
        },
        {
          key: "discussions",
          label: "Discussies en beslissingen",
          getrida: "Standaard samengebracht in het project"
        },
        {
          key: "vues",
          label: "Geavanceerde weergaven (tijdlijn, portfolio's)",
          getrida: "Lijst- en tabelweergave"
        },
        {
          key: "automatisations",
          label: "Automatiseringen en integraties",
          getrida: "Beperkt ecosysteem"
        },
        {
          key: "langues",
          label: "Interfacetalen",
          getrida: "15 talen"
        }
      ],
      whyTitle: "Waarom kiezen voor getRIDA in plaats van {rival}?",

      pickGetridaTitle: "Kies getRIDA",
      pickIf: "als…",
      pickGetrida: [
        "U wilt de essentie zonder een hoge prijs te betalen, vanaf de eerste gebruikers.",
        "Hosting in Europa en datasoevereiniteit zijn belangrijk voor u.",
        "U geeft de voorkeur aan een eenvoudige tool die taken, discussies en beslissingen samenbrengt.",
        "Uw team werkt in meerdere talen (FR, EN, ES, DE, IT)."
      ],
      faqEyebrow: "Veelgestelde vragen",
      faqTitle: "Voordat u van tool wisselt",
      finalTitle: "Probeer getRIDA in een paar minuten",
      finalSub: "Gratis om te beginnen, zonder creditcard. Uw gegevens in Europa, uw team in zijn eigen taal.",
      finalCtaCreate: "Mijn omgeving aanmaken",
      finalCtaDiscover: "Ontdek getRIDA"
    },
    overview: {
      heroTitle: "getRIDA vergeleken met de grote projectbeheertools",
      heroSub: "Vergelijk getRIDA met Asana, monday.com, Trello, Notion en ClickUp op de criteria die ertoe doen: prijs, hosting in Europa, soevereiniteit, functies en talen.",
      intro: "Eén overzichtelijke tabel om getRIDA te plaatsen naast de belangrijkste tools op de markt. We spelen open kaart: waar een concurrent het beter doet, staat dat erbij. Voor details over een applicatie verwijst elke kolom naar de eigen pagina.",
      tableTitle: "getRIDA vs de belangrijkste tools",
      advLegend: "Amberkleurige markering: de concurrent wint op dit criterium.",
      selector: {
        label: "Vergelijk getRIDA met",
        slot2: "2e tool",
        slot3: "3e tool"
      },
      winBadge: "Voordeel",
      winLegend: "Groen: de best scorende tool op dit criterium.",
      footnote: "Vergelijking ter indicatie; feiten en prijzen opgenomen op 24 nov. 2026 uit de officiële bronnen van elke uitgever, onder voorbehoud van wijzigingen (aanbiedingen, valuta per regio). Elk genoemd product is een merk van het betreffende bedrijf."
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "Asana is een solide referentie. Maar als uw team de essentie wil zonder een hoge prijs te betalen, met uw gegevens in Europa en een interface in 15 talen, is getRIDA iets voor u.",
        intro: "getRIDA en Asana hebben hetzelfde doel: de projecten, taken en gesprekken van een team samenbrengen. Asana richt zich op grote organisaties en geavanceerde workflows; getRIDA richt zich op teams die een eenvoudige, soevereine tool tegen een beheersbare prijs willen. Hier ziet u eerlijk waar elk de beste is.",
        cells: {
          prix: "Gratis tot 2 gebruikers; daarna Starter $10,99 en Advanced $24,99 per gebruiker/maand (jaarlijks)",
          hebergement: "Standaard Verenigde Staten; EU-dataresidentie (Frankfurt) optioneel bij Enterprise+",
          souverainete: "Export mogelijk, gegevens standaard buiten de EU",
          sousTaches: "Ja",
          discussions: "Opmerkingen bij taken",
          vues: "Tijdlijn, Gantt, portfolio's, kalender",
          automatisations: "Geavanceerde regels en uitgebreide catalogus aan integraties",
          langues: "13 talen"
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
        h1: "getRIDA, het in Europa gehoste alternatief voor Asana",

        why: "Asana is gemaakt voor grote organisaties en geavanceerde workflows. Als je team vooral taken, discussies en beslissingen wil samenbrengen zonder de hoofdprijs te betalen, komt getRIDA meteen ter zake: je eerste gebruikers gratis, daarna een bodemprijs, subtaken met onbeperkte nesting en je gegevens gehost in Europa. Je wint aan eenvoud en soevereiniteit wat Asana aanrekent voor functies die veel teams nooit gebruiken.",

        pickRivalTitle: "Kies Asana",
        pickRival: [
          "U bent een grote organisatie met complexe workflows.",
          "U hebt tijdlijnen, portfolio's en geavanceerde werkbelastingweergaven nodig.",
          "Geavanceerde automatiseringen vormen de kern van uw processen.",
          "U bent afhankelijk van een uitgebreid ecosysteem van integraties van derden."
        ],
        faq: [
          {
            q: "Kan ik mijn projecten vanuit Asana migreren?",
            a: "Ja. U maakt uw projecten opnieuw aan en importeert uw taken, waarna u uw team uitnodigt. Uw gegevens blijven op elk moment exporteerbaar, zonder vendor lock-in."
          },
          {
            q: "Is getRIDA echt goedkoper?",
            a: "getRIDA hanteert een vast tarief per gebruiker en uw eerste gebruikers zijn gratis. Voor een klein team is de rekening aanzienlijk lager dan bij een betaald Asana-abonnement."
          },
          {
            q: "Wat verliest u door Asana te verlaten?",
            a: "De meest geavanceerde weergaven, bepaalde automatiseringen en de uitgebreide catalogus aan integraties. Als deze functies voor u essentieel zijn, blijft Asana een goede keuze — dat zeggen we liever eerlijk."
          }
        ],
        footnote: "Vergelijking ter indicatie; Asana-prijzen in USD, jaarlijkse facturering (bron asana.com). Asana is een merk van het betreffende bedrijf."
      },
      monday: {
        name: "monday.com",
        heroSub: "monday.com is een krachtig en zeer visueel platform. Maar als u de essentie zoekt zonder de hoofdprijs per seat te betalen, met uw gegevens in Europa en een voorspelbare factuur, gaat getRIDA recht op het doel af.",
        intro: "monday.com is een veelzijdig 'Work OS', via de marketplace eindeloos aan te passen. getRIDA kiest de omgekeerde weg: een eenvoudige, soevereine tool tegen de laagste prijs voor teams die vooruit willen zonder een doolhof van instellingen. Hier is de vergelijking, zonder omwegen.",
        cells: {
          prix: "Gratis tot 2 seats; daarna (Work Management) Basic €9, Standard €12 en Pro €19 per seat/maand (jaarlijks, vanaf 3 seats)",
          hebergement: "Standaard Verenigde Staten; EU-dataregio (Frankfurt) beschikbaar",
          souverainete: "Export mogelijk; strikte EU-residentie alleen bij EU-gehoste Enterprise (Standard/Pro: gegevens mogelijk buiten de EU)",
          sousTaches: "Ja, tot 4 niveaus van subitems",
          discussions: "Updatedraad en opmerkingen per item",
          vues: "Kanban en tabel; tijdlijn/Gantt en kalender vanaf Standard",
          automatisations: "Automatiseringen en integraties gemeten in acties/maand; 850+ apps",
          langues: "15 talen"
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
        h1: "getRIDA, het kostenbewuste alternatief voor monday.com",

        why: "monday.com overtuigt met zijn aanpasbaarheid, maar rekent per gebruiker af (minimaal drie) en de rekening loopt snel op. getRIDA geeft je je eerste gebruikers gratis, hanteert daarna een bodemprijs en brengt taken, discussies en beslissingen van nature samen, zonder een omslachtig bouwwerk. Je gegevens blijven in Europa en zijn altijd exporteerbaar, terwijl de strikte EU-opslag van monday.com afhangt van het abonnement.",

        pickRivalTitle: "Kies monday.com",
        pickRival: [
          "U wilt een zeer visueel en sterk aanpasbaar platform.",
          "U ondersteunt meerdere vakgebieden (project, CRM, marketing) op één plek.",
          "Tijdlijnen, dashboards en geavanceerde werkbelastingweergaven zijn cruciaal.",
          "U rekent op een grote marketplace van applicaties en integraties."
        ],
        faq: [
          {
            q: "Is monday.com niet completer?",
            a: "Ja, qua functionele breedte en aanpasbaarheid. getRIDA kiest bewust het omgekeerde: de essentie heel goed doen, zonder configuratie en zonder stijgende kosten per seat."
          },
          {
            q: "Betaal ik minder met getRIDA?",
            a: "Zeer waarschijnlijk. monday.com factureert per seat met een minimum van 3 seats; getRIDA biedt uw eerste gebruikers gratis aan en hanteert de laagste prijs."
          },
          {
            q: "En mijn gegevens?",
            a: "Bij getRIDA staan ze standaard in Europa en zijn ze op elk moment exporteerbaar. Bij monday.com bestaat de EU-regio, maar volledige residentie hangt af van het abonnement."
          }
        ],
        footnote: "Vergelijking ter indicatie; monday.com-prijzen opgenomen op 24 nov. 2026, jaarlijkse facturering, weergave afhankelijk van de regio (bron monday.com). monday.com is een merk van het betreffende bedrijf."
      },
      trello: {
        name: "Trello",
        heroSub: "Trello blinkt uit in kanban-eenvoud. Maar zodra u subtaken, gestructureerde discussies en gegevens in Europa wilt, neemt getRIDA het over zonder dat u een andere prijsklasse in hoeft.",
        intro: "Trello (Atlassian-groep) is de bekendste kanbantool: kaarten, lijsten, en verder niets — dat is de kracht ervan. getRIDA richt zich op teams die een stap meer nodig hebben (subtaken, beslissingen, soevereiniteit) zonder naar een complexe suite over te stappen. Hier ziet u waar elk de beste is.",
        cells: {
          prix: "Gratis tot 10 borden/10 medewerkers; daarna Standard $5, Premium $10 en Enterprise $17,50 per gebruiker/maand (jaarlijks)",
          hebergement: "Verenigde Staten; geen optie voor EU-dataresidentie",
          souverainete: "Export mogelijk; gegevens gehost in de Verenigde Staten",
          sousTaches: "Platte checklists, zonder native geneste subtaken",
          discussions: "Opmerkingen bij kaarten",
          vues: "Kanban voor iedereen; kalender, tijdlijn en tabel vanaf Premium",
          automatisations: "Butler-automatisering inbegrepen; 200+ Power-Ups en integraties",
          langues: "21 talen"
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
        h1: "getRIDA, het alternatief voor Trello met subtaken en soevereiniteit",

        why: "Trello is perfect voor een minimaal kanban, maar stoot op zijn grenzen zodra je geneste subtaken, gestructureerde discussies of gegevens in Europa nodig hebt. getRIDA is net zo eenvoudig in gebruik en biedt tegelijk onbeperkte nesting van subtaken, beslissingen gebundeld in het project en Europese hosting standaard, zonder naar een hogere prijsschijf te gaan.",

        pickRivalTitle: "Kies Trello",
        pickRival: [
          "Uw behoefte past volledig in een eenvoudig kanbanbord.",
          "U wilt binnen enkele minuten starten, zonder leercurve.",
          "U gebruikt al het Atlassian-ecosysteem (Jira, Confluence).",
          "U hecht aan de vele Power-Ups van de Trello-marketplace."
        ],
        faq: [
          {
            q: "Is Trello niet eenvoudiger?",
            a: "Voor pure kanban wel. getRIDA blijft eenvoudig, maar voegt toe wat Trello al snel mist: geneste subtaken, discussies en beslissingen samengebracht in het project."
          },
          {
            q: "Staan mijn gegevens in Europa?",
            a: "Bij getRIDA wel, standaard. Trello host de gegevens in de Verenigde Staten en biedt geen EU-residentie."
          },
          {
            q: "Kan ik mijn geavanceerde weergaven behouden?",
            a: "De kalender-, tijdlijn- en tabelweergaven van Trello zijn betaald (Premium). getRIDA biedt lijst- en tabelweergave; de meest geavanceerde weergaven blijven aan de kant van Trello."
          }
        ],
        footnote: "Vergelijking ter indicatie; Trello-prijzen opgenomen op 24 nov. 2026, jaarlijkse facturering, in USD, weergave afhankelijk van de regio (bron trello.com / atlassian.com). Trello is een merk van het betreffende bedrijf."
      },
      notion: {
        name: "Notion",
        heroSub: "Notion is een werkruimte met zeldzame flexibiliteit. Maar voor projectbeheer moet alles zelf worden opgebouwd. getRIDA doet het werk vanaf het openen, met uw gegevens in Europa en een interface in 15 talen.",
        intro: "Notion blinkt uit in documentatie en databases op maat. De keerzijde: projectbeheer moet er in elkaar worden geknutseld (subtaken, weergaven, opvolging zelf opzetten). getRIDA is kant-en-klaar voor taken en teams. Hier is de eerlijke vergelijking.",
        cells: {
          prix: "Gratis (onbeperkt aantal leden); daarna Plus €9,50 en Business €19,50 per lid/maand",
          hebergement: "Standaard Verenigde Staten; EU-residentie (Frankfurt) alleen bij Enterprise",
          souverainete: "Export mogelijk; EU-residentie alleen bij Enterprise",
          sousTaches: "Via een in te stellen database (subitems)",
          discussions: "Opmerkingen bij pagina's",
          vues: "Tabel, lijst, kanban, kalender, galerij, tijdlijn",
          automatisations: "Knoppen (alle abonnementen), basisautomatiseringen (betaald), openbare API",
          langues: "22 talen"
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
        h1: "getRIDA, het projectklare alternatief voor Notion",

        why: "Notion is een geweldige werkruimte, maar projectbeheer moet je er met de hand opbouwen. getRIDA doet het werk meteen: geneste subtaken, teamopvolging en kant-en-klare weergaven, zonder databases te bouwen. En je gegevens staan standaard in Europa, terwijl Notion EU-opslag voorbehoudt aan zijn Enterprise-abonnement.",

        pickRivalTitle: "Kies Notion",
        pickRival: [
          "U wilt een documentatieruimte en databases op maat.",
          "U bouwt graag alles zelf op, inclusief de lege pagina.",
          "De teamwiki is even belangrijk als taakopvolging.",
          "U bent bereid uw weergaven en projectopvolging zelf te configureren."
        ],
        faq: [
          {
            q: "Doet Notion dat niet al allemaal?",
            a: "Als u het zelf opbouwt, ja. getRIDA biedt kant-en-klaar taakbeheer, zonder databases of relaties op te zetten."
          },
          {
            q: "Het gratis abonnement van Notion is toch royaal?",
            a: "Ja, met onbeperkt aantal leden. Maar voor echte teamopvolging komen automatiseringen en EU-residentie al snel alleen met betaalde of Enterprise-abonnementen."
          },
          {
            q: "Staan mijn gegevens in Europa?",
            a: "Bij getRIDA standaard wel. Bij Notion is EU-residentie (Frankfurt) voorbehouden aan het Enterprise-abonnement."
          }
        ],
        footnote: "Vergelijking ter indicatie; Notion-prijzen opgenomen op 24 nov. 2026, weergegeven in euro (bron notion.com). Notion is een merk van het betreffende bedrijf."
      },
      clickup: {
        name: "ClickUp",
        heroSub: "ClickUp stapelt functies op. getRIDA gokt op het omgekeerde: de essentie, meteen, zonder leercurve, met uw gegevens in Europa en de laagste prijs.",
        intro: "ClickUp is een zeer complete alles-in-één-tool (taken, documenten, whiteboards, doelen, chat). De keerzijde van die rijkdom: een opstart die vaak als stroef wordt ervaren. getRIDA streeft naar soevereine eenvoud. Hier ziet u waar elk de beste is.",
        cells: {
          prix: "Gratis (onbeperkt aantal leden); daarna Core $12, Business $25 en Max $120 per gebruiker/maand (jaarlijks, USD), plus Enterprise op aanvraag",
          hebergement: "Gehost op AWS; EU-residentie (Ierland) alleen bij Enterprise, zonder meerprijs",
          souverainete: "Export mogelijk; EU-residentie alleen bij Enterprise",
          sousTaches: "Ja, tot 7 niveaus",
          discussions: "Opmerkingen en geïntegreerde chat",
          vues: "Zeer veel: lijst, tabel, kalender, Gantt, werkbelasting…",
          automatisations: "Native automatiseringen; 1000+ integraties",
          langues: "6 talen (waaronder FR, EN, ES, DE, IT)"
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
        h1: "getRIDA, het alternatief voor ClickUp zonder de complexiteit",

        why: "ClickUp stapelt functies op, ten koste van een leercurve die velen steil vinden. getRIDA kiest voor het omgekeerde: het essentiële meteen bruikbaar, subtaken met onbeperkte nesting, een interface in 15 talen en je gegevens vanaf dag één in Europa, zonder opeengestapelde niveaus of complexiteit.",

        pickRivalTitle: "Kies ClickUp",
        pickRival: [
          "U wilt een alles-in-één-tool die zoveel mogelijk situaties dekt.",
          "Zeer geavanceerde weergaven (Gantt, werkbelasting) zijn onmisbaar.",
          "U accepteert een langere opstart in ruil voor de rijkdom aan functies.",
          "U wilt documenten, whiteboards en doelen in dezelfde tool."
        ],
        faq: [
          {
            q: "Biedt ClickUp niet meer functies?",
            a: "Jazeker, duidelijk. getRIDA doet bewust minder, maar zonder de complexiteit: uw teams zijn meteen operationeel."
          },
          {
            q: "Is het goedkoper met getRIDA?",
            a: "Voor een klein team wel: uw eerste gebruikers zijn gratis en u betaalt de laagste prijs, zonder opgestapelde functiepakketten."
          },
          {
            q: "Waar worden mijn gegevens gehost?",
            a: "Bij getRIDA standaard in Europa. Bij ClickUp is EU-residentie (Ierland) voorbehouden aan het Enterprise-abonnement."
          }
        ],
        footnote: "Vergelijking ter indicatie; ClickUp-prijzen opgenomen op 24 nov. 2026, jaarlijkse facturering, onder voorbehoud van aanbiedingen (bron clickup.com). ClickUp is een merk van het betreffende bedrijf."
      }
    }
  },
  update: {
    available: "Er is een nieuwe versie beschikbaar.",
    reload: "Herladen",
    later: "Later"
  },
  auth: {
    loginSubtitle: "Log in",
    signupSubtitle: "Maak uw account aan",
    firstName: "Voornaam",
    lastName: "Achternaam",
    optional: "(optioneel)",
    email: "Email",
    password: "Wachtwoord",
    passwordHint: "Minimaal 8 tekens.",
    signIn: "Inloggen",
    createAccount: "Mijn account aanmaken",
    noAccount: "Nog geen account?",
    signUp: "Registreren",
    haveAccount: "Al een account?",
    forgotPassword: "Wachtwoord vergeten?",
    backHome: "Home"
  },
  nav: {
    home: "Home",
    tasks: "Taken",
    discussions: "Discussions",
    events: "Evenementen",
    ideas: "Ideeën",
    superadmin: "Platformbeheer",
    logout: "Uitloggen",
    myApps: "Mijn getRIDA-apps",
    spaces: "Omgevingen",
    newWorkspace: "Nieuwe werkomgeving",
    noProject: "Geen project"
  },
  pageTitles: {
    login: "Inloggen",
    signup: "Registreren",
    forgotPassword: "Wachtwoord vergeten",
    resetPassword: "Wachtwoord opnieuw instellen",
    confirmEmail: "E-mailadres wijzigen",
    invitation: "Invitation",
    profile: "Mijn profiel",
    tasks: "Mijn taken",
    discussions: "Discussions",
    events: "Evenementen",
    ideas: "Ideeën",
    newIdea: "Nieuw idee",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "Projecten",
    members: "Leden",
    followed: "Mijn gevolgde taken",
    events: "Evenementen",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "Subtaken",
    conversation: "Conversation",
    decisions: "Beslissingen",
    documents: "Documents",
    subscribers: "Abonnees",
    activity: "Activiteit"
  },
  task: {
    title: "Titel",
    titlePlaceholder: "Bijv. De startpagina schrijven",
    description: "Description",
    optional: "(optioneel)",
    assignee: "Toegewezen aan",
    nobody: "Niemand",
    priority: "Prioriteit",
    priorityLow: "Laag",
    priorityMedium: "Gemiddeld",
    priorityHigh: "Hoog",
    status: "Status",
    dueDate: "Deadline",
    cancel: "Annuleren",
    newProject: "Nieuw project",
    newSubtask: "Nieuwe subtaak",
    createProject: "Project aanmaken",
    createSubtask: "Subtaak aanmaken",
    access: "Toegang tot project",
    accessRestricted: "Beperkt",
    accessRestrictedDesc: "de maker, de beheerders en de hieronder gekozen leden.",
    accessWorkspace: "Hele omgeving",
    accessWorkspaceDesc: "alle leden van de omgeving.",
    allowedMembers: "Toegestane leden (indien beperkt):",
    projectsList: "Lijst van de projecten die bij deze omgeving horen.",
    noProjects: "Geen projecten. Maak er een aan om te beginnen.",
    subscribe: "Abonneren",
    subscribed: "Geabonneerd",
    edit: "Bewerken",
    projectMembers: "Projectleden",
    attachToProject: "Onder een project plaatsen…",
    unassigned: "Niet toegewezen",
    noDescription: "Geen beschrijving.",
    prefixProject: "Project",
    prefixTask: "Taak",
    viewBoard: "Kanban",
    viewList: "Lijst",
    viewTree: "Boomstructuur",
    viewStructure: "Structure",
    viewLabel: "Weergave",
    structureDepthLabel: "Weergegeven niveaus",
    goUp: "Omhoog",
    treeTaskCol: "Taak",
    treeOpenSubtasks: "Openstaande subtaken",
    treeOpenSubSubtasks: "Openstaande sub-subtaken",
    noTasks: "Geen taken",
    dropHere: "Zet hier een taak neer",
    subtaskWord: "subtaak",
    subtasksWord: "subtaken",
    dragToReorder: "Sleep om te herschikken",
    showMore: "Meer weergeven",
    showLess: "Minder weergeven",
    attachments: "Bijlagen",
    addSubtask: "Subtaak toevoegen",
    save: "Opslaan",
    deleteHint: "Deze taak definitief verwijderen.",
    subscribeTitle: "Abonneren",
    unsubscribeTitle: "Abonnement opzeggen",
    noTasksInProject: "Geen taken in dit project. Maak de eerste aan.",
    noSubtasks: "Geen subtaken.",
    chatEmpty: "Geen berichten. Start het gesprek.",
    deleteTaskTitle: "Taak verwijderen",
    confirmDelete: "Verwijderen?",
    delete: "Verwijderen"
  },
  status: {
    TODO: "Te doen",
    IN_PROGRESS: "Bezig",
    DONE: "Voltooid"
  },
  priority: {
    LOW: "Laag",
    MEDIUM: "Gemiddeld",
    HIGH: "Hoog"
  },
  export: {
    button: "Exporteren",
    colName: "Naam",
    colLevel: "Niveau",
    colPriority: "Importance",
    colDueDate: "Einddatum",
    colAssignee: "Verantwoordelijke",
    colStatus: "Status"
  },
  search: {
    open: "Zoeken",
    close: "Zoeken sluiten",
    placeholder: "Zoeken op trefwoord…",
    scope: "Zoeken in {task} en de onderliggende niveaus",
    scopeWorkspace: "Zoeken in omgeving {name} en alle inhoud ervan",
    history: "Recente zoekopdrachten",
    historyEmpty: "Geen recente zoekopdrachten",
    results: "{n} resultaat/resultaten",
    noResults: "Geen resultaten",
    loading: "Zoeken…",
    typeSubtask: "Subtaak",
    typeComment: "Discussion",
    typeDecision: "Beslissing",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "Goedendag",
    overview: "Hier is een overzicht van uw werk.",
    myTasks: "Mijn openstaande taken",
    noMyTasks: "Er zijn momenteel geen taken aan u toegewezen.",
    showProjects: "Mijn projecten tonen",
    myWorkspaces: "Mijn werkomgevingen",
    newWorkspace: "Nieuwe omgeving",
    noWorkspaces: "Geen actieve omgeving. Maak er een aan om te beginnen.",
    archivedWorkspaces: "Gearchiveerde omgevingen",
    archivedOn: "Gearchiveerd op",
    unarchive: "Dearchiveren",
    delete: "Verwijderen",
    projectWord: "project",
    projectsWord: "projecten",
    memberWord: "lid",
    membersWord: "leden",
    welcomeTitle: "Welkom bij getRIDA 🎉",
    welcomeDesc: "Maak om te beginnen uw eerste werkomgeving aan. U kiest eerst een abonnement en kunt daarna projecten, taken en medewerkers toevoegen.",
    createFirst: "Mijn omgeving aanmaken"
  },
  profile: {
    back: "Home",
    title: "Mijn profiel",
    photo: "Photo",
    identity: "Identiteit",
    tabLogin: "Inloggen",
    language: "Taal",
    email: "E-mailadres",
    password: "Wachtwoord",
    savedProfile: "Profiel bijgewerkt.",
    passwordChanged: "Wachtwoord gewijzigd.",
    emailSent: "Er is een bevestigingsmail naar het nieuwe adres verzonden. Klik op de ontvangen link om te bevestigen.",
    emailChanged: "Uw e-mailadres is gewijzigd.",
    notifications: "Notifications",
    notifSaved: "Meldingsvoorkeuren opgeslagen.",
    photoChoose: "Een foto kiezen",
    photoChange: "Foto wijzigen",
    photoHint: "JPEG, PNG of WebP. Maximaal 2 MB.",
    photoSave: "Opslaan",
    photoSaving: "Opslaan…",
    photoRemove: "Verwijderen",
    photoAlt: "Voorbeeld van de foto"
  },
  members: {
    list: "Lijst van de leden van deze omgeving.",
    listAdminNote: "Alleen beheerders van de omgeving kunnen leden toevoegen",
    seatUsage: "{used} / {max} seats gereserveerd",
    perMemberCost: "Elk actief lid: {price} / maand",
    billedUserMonthWarning: "De eerste {free} gebruikers zijn gratis. Daarboven telt elk toegevoegd lid als een gefactureerde gebruikersmaand tegen de volle prijs, ook als het lid maar even actief was en direct daarna wordt gedeactiveerd.",
    invite: "Een lid uitnodigen",
    you: "(u)",
    deactivated: "gedeactiveerd",
    creator: "(maker)",
    modify: "Bewerken",
    doneEditing: "Klaar",
    back: "Terug",
    roleUser: "Gebruiker",
    roleAdmin: "Beheerder",
    pendingInvitations: "Openstaande uitnodigingen",
    expired: "Verlopen",
    pendingExpires: "In afwachting · verloopt op",
    cancel: "Annuleren",
    resend: "Opnieuw verzenden",
    invitationSent: "Er is een uitnodigingsmail verzonden naar",
    memberAdded: "Lid rechtstreeks aan de omgeving toegevoegd:",
    emailLabel: "E-mailadres van de persoon",
    emailPlaceholder: "persoon@voorbeeld.nl",
    emailHint: "Heeft de persoon al een account, dan wordt die direct toegevoegd. Anders ontvangt de persoon een e-mail met de uitnodiging om een account aan te maken.",
    roleLabel: "Rol",
    roleHint: "Een beheerder kan leden uitnodigen, deactiveren en hun rollen beheren.",
    sendInvitation: "Uitnodiging verzenden",
    reactivate: "Opnieuw activeren",
    deactivate: "Deactiveren"
  },
  workspace: {
    prefix: "Omgeving:",
    archive: "Archiveren",
    administration: "Administration",
    administrationDesc: "Deze werkomgeving beheren.",
    adminEnoughAdmins: "Zorg voor meerdere beheerders in deze omgeving: zo blijft ze beheerbaar, ook als een van hen niet beschikbaar is.",
    tabPlan: "Abonnement",
    tabAccess: "Toegang",
    tabIdentity: "Identiteit",
    tabUsage: "Verbruik",
    tabBilling: "Facturering",
    tabGuide: "Handleiding",
    adminMode: "Beheermodus",
    exitAdmin: "Beheermodus verlaten",
    exit: "Verlaten",
    archiveSectionTitle: "Archivering",
    archiveSectionDesc: "Archiveren verbergt de omgeving zonder de gegevens te verwijderen. Eenmaal gearchiveerd kan ze worden hersteld of definitief verwijderd.",
    archivedBanner: "Deze omgeving is gearchiveerd — verborgen in uw actieve lijst.",
    archiveWarning: "Gearchiveerde omgevingen worden na een maand verwijderd.",
    archiveConfirmQuestion: "Archivering van deze omgeving bevestigen?",
    archiveConfirm: "Ja, archiveren",
    archiveCancel: "Annuleren",
    archivedConfirmation: "Deze omgeving is gearchiveerd. U vindt en heractiveert ze op de startpagina.",
    unarchive: "Dearchiveren",
    deletePermanently: "Definitief verwijderen",
    followedDesc: "De taken in deze omgeving waarop u bent geabonneerd (👁).",
    followedEmpty: "U volgt geen taken in deze omgeving.",
    eventsDesc: "De recente wijzigingen aan taken in deze omgeving waarop u bent geabonneerd, van nieuw naar oud.",
    eventsEmpty: "Geen evenementen in deze omgeving.",
    discussionsDesc: "De discussies van taken in deze omgeving waarin een bericht is ontvangen terwijl u was geabonneerd.",
    discussionsEmpty: "Geen discussies in deze omgeving.",
    notFollowing: "(niet meer gevolgd)",
    rename: "Omgeving hernoemen",
    renameSave: "Bevestigen",
    renameCancel: "Annuleren",
    renameEmpty: "Voer een naam in."
  },
  identity: {
    desc: "Gegevens van het bedrijf dat aan deze omgeving is gekoppeld.",
    legalName: "Bedrijfsnaam",
    siret: "SIRET",
    vatNumber: "Btw-identificatienummer",
    addressLine1: "Adres",
    postalCode: "Postcode",
    city: "Plaats",
    country: "Land",
    contactEmail: "Contact-e-mailadres",
    phone: "Telefoon",
    optional: "(optioneel)",
    save: "Opslaan",
    saved: "Gegevens opgeslagen."
  },
  usage: {
    desc: "Gebruik van deze omgeving ten opzichte van de limieten van het abonnement.",
    plan: "Abonnement",
    changePlan: "Abonnement wijzigen",
    applyChange: "Wijziging bevestigen",
    cancel: "Annuleren",
    maxSeatsLive: "Maximaal toegestane seats: {seats}",
    currentMembersLive: "Actieve leden: {n}",
    capRequired: "Geef een budgetplafond op voor dit betaalde abonnement.",
    seatsOverWarning: "Met uw {m} momenteel actieve lid/leden zou uw minimale plafond {min} moeten zijn voor het geselecteerde abonnement. Verhoog het plafond, kies een lager abonnement of verwijder actieve gebruikers.",
    seatsOverWarningFree: "Het FREE-abonnement is beperkt tot {seats} gebruiker(s), maar u hebt {m} actieve lid/leden. Kies een betaald abonnement of verwijder actieve gebruikers.",
    seatsOk: "Geldige instellingen — {seats} seats toegestaan voor {m} actieve lid/leden.",
    planErrorCapUnset: "Om over te stappen naar {plan} moet u eerst hieronder een budgetplafond instellen dat uw {n} lid/leden dekt.",
    planErrorSeatLimit: "Uw {n} lid/leden zouden het huidige plafond voor {plan} overschrijden. Verhoog hieronder het plafond (of verminder het aantal leden).",
    planRecapDesc: "Uw huidige abonnement en wat daarin is inbegrepen.",
    capChosen: "U hebt het volgende plafond gekozen: {cap} per maand.",
    capChosenEditPrefix: "U hebt het volgende plafond gekozen:",
    capChosenEditSuffix: "€ per maand",
    capMonthlyLabel: "Maandelijks betalingsplafond",
    perMonth: "per maand",
    usersMax: "Maximaal {n} gebruikers",
    usersMaxUnlimited: "Onbeperkt aantal gebruikers",
    includes: "Inbegrepen in dit abonnement",
    members: "Leden",
    projects: "Projecten",
    storage: "Opslag",
    perUser: "per gebruiker",
    pendingInvites: "Openstaande uitnodigingen",
    unlimited: "onbeperkt",
    nearLimit: "U nadert de limiet van uw abonnement voor: {items}. Overweeg een upgrade van uw abonnement.",
    pendingPlanNotice: "Wijziging naar {plan} geregistreerd: deze wordt bij de volgende nachtelijke verwerking doorgevoerd.",
    activatePlan: "Abonnement activeren",
    activateImmediateNote: "Het abonnement gaat meteen in, zodra het plafond is ingesteld en de kaart is geregistreerd.",
    planErrorNoCard: "Registreer eerst hieronder een betaalkaart om {plan} te activeren."
  },
  billingInfo: {
    title: "Hoe de facturering werkt",
    intro: "Uw omgeving wordt op basis van gebruik gefactureerd: u betaalt alleen voor de mensen die ze gebruiken en houdt zelf de regie over het bedrag.",
    budgetTitle: "U stelt uw budgetplafond in",
    budgetBody: "Bij een betaald abonnement geldt geen limiet op het aantal seats. Om onaangename verrassingen te voorkomen, stelt u zelf een maximaal maandbedrag in: dit wordt omgerekend naar een maximaal aantal gefactureerde seats. Zolang dit plafond niet is ingesteld, kunnen er geen nieuwe leden worden toegevoegd. U kunt het op elk moment verhogen of verlagen.",
    points: [
      {
        title: "Eén factuur per maand",
        body: "Uw verbruik van de maand wordt opgeteld en achteraf met één factuur afgerekend. Er wordt niets afgeschreven op het moment dat u een lid toevoegt."
      },
      {
        title: "De eenheid: de gebruikersmaand",
        body: "Iedereen die een seat had, al was het maar even in de maand, telt voor één eenheid tegen de volle prijs (geen pro rata). Eenzelfde gebruiker telt slechts één keer, ook als die meerdere keren is toegevoegd en verwijderd."
      },
      {
        title: "De eerste 5 zijn gratis",
        body: "Een vrijstelling van 5 gebruikers geldt voor alle abonnementen: u betaalt alleen voor de gebruikers vanaf de zesde. Een team van 5 personen of minder betaalt niets."
      },
      {
        title: "De prijzen",
        body: "Gratis: €0. PRO: €3 per gebruiker per maand, boven de 5. BUSINESS: €6 per gebruiker per maand, boven de 5."
      },
      {
        title: "Gratis abonnement",
        body: "Tot 5 leden, zonder enige factuur. Daarboven stapt u over op een betaald abonnement."
      },
      {
        title: "Uw team laten rouleren",
        body: "Een lid deactiveren maakt meteen een seat vrij: u kunt een ander lid toevoegen zonder uw plafond te overschrijden."
      },
      {
        title: "Altijd gewaarschuwd voordat u betaalt",
        body: "Bij elke toevoeging ziet u wat de impact is op de factuur en het resterende budget. Een overzicht blijft doorlopend raadpleegbaar en een e-mail waarschuwt u enkele dagen voor de vervaldatum."
      },
      {
        title: "Betaling",
        body: "Voor betaalde abonnementen is een geldige kaart vereist. Bij een mislukte betaling ontvangt u een herinnering en hebt u een termijn om dit te herstellen; uw gegevens worden nooit verwijderd."
      }
    ],
    notActive: "De facturering is nog niet geactiveerd: deze pagina beschrijft hoe ze werkt.",
    estimateTitle: "Geschatte kosten van de lopende maand",
    estimateAmount: "{amount} deze maand",
    estimateUsers: "{n} gebruiker(s) tot nu toe gefactureerd",
    estimateHint: "Schatting van dit moment; deze kan oplopen als er tot het einde van de maand nieuwe leden actief worden.",
    estimateFree: "Gratis abonnement: er wordt geen bedrag gefactureerd.",
    paymentTitle: "Betaalmethode",
    paymentNoCard: "Er is geen kaart geregistreerd voor het incasseren van de maandelijkse facturen.",
    paymentCardOnFile: "Er is een kaart geregistreerd; de maandelijkse facturen worden hier automatisch van afgeschreven.",
    paymentAdd: "Een kaart registreren",
    paymentUpdate: "Kaart wijzigen",
    paymentHint: "U wordt doorgestuurd naar de beveiligde pagina van Stripe; er gaan geen kaartgegevens via getRIDA.",
    paymentRemove: "Kaart verwijderen",
    paymentRemoveWarning: "Als u de kaart verwijdert, kan de omgeving worden geblokkeerd bij een onbetaalde factuur (een onbetaalde factuur schort de omgeving op)."
  },
  billing: {
    planChangePending: "Uw abonnementswijziging wordt vannacht doorgevoerd."
  },
  invoices: {
    listTitle: "Facturen",
    currentCycleRow: "Lopende maand",
    ongoing: "lopend",
    usersCount: "{n} gebruiker(s) gefactureerd",
    estimatedAmount: "{amount} geschat",
    viewDetail: "Details bekijken",
    backToBilling: "Terug naar facturering",
    currentCycleTitle: "Lopende maand",
    invoiceTitle: "Factuur",
    planLabel: "Abonnement",
    amountLabel: "Bedrag",
    amountEstimatedLabel: "Geschat bedrag",
    usersLabel: "Gefactureerde gebruikers",
    statusLabel: "Status",
    statusPending: "In afwachting",
    statusPaid: "Betaald",
    statusOverdue: "Achterstallig",
    due: "Vervaldatum: {date}",
    pay: "Deze factuur betalen",
    payPageTitle: "Factuurbetaling",
    paySimulation: "Demonstratie: de betaling wordt gesimuleerd. Er wordt geen bedrag afgeschreven — betaling per kaart wordt later via Stripe gekoppeld.",
    payIntro: "Bevestig de betaling van deze factuur.",
    payConfirm: "{amount} betalen",
    payCancel: "Annuleren",
    lateFeeNotice: "Bij te late betaling zijn wettelijke vertragingsrente en een vast bedrag van €40 aan incassokosten verschuldigd (zakelijke klanten).",
    currentEstimateNote: "Schatting van dit moment: het definitieve bedrag wordt vastgesteld bij het afsluiten van de maand.",
    usersSectionTitle: "Actieve gebruikers in de periode",
    franchiseNote: "De eerste {free} gebruikers zijn gratis inbegrepen: {billed} gefactureerd van {active} actief.",
    empty: "Geen actieve gebruikers in deze periode.",
    anonymized: "Geanonimiseerd account",
    stillActive: "nog actief"
  },
  suspended: {
    title: "Omgeving opgeschort",
    adminLead: "Een of meer maandfacturen zijn vervallen en onbetaald. De factuur van de vorige maand moet worden voldaan om de toegang van uw team te herstellen: betaal deze hieronder direct om de omgeving meteen te heractiveren.",
    memberLead: "De toegang tot deze omgeving is tijdelijk opgeschort: de factuur van de vorige maand is niet betaald. Een beheerder van de omgeving moet deze voldoen om de toegang te herstellen — neem hieronder contact op met een van hen.",
    invoicesTitle: "Vervallen facturen",
    overdueSince: "vervaldatum overschreden op {date}",
    pay: "Betalen",
    adminsTitle: "Beheerders om contact mee op te nemen"
  },
  documents: {
    projectDocuments: "Projectdocumenten",
    taskDocuments: "Documents",
    emptyProject: "Geen documenten in dit project.",
    emptyTask: "Geen documenten gekoppeld aan deze taak.",
    upload: "Uploaden",
    attachFromProject: "Een projectdocument toevoegen",
    detach: "Ontkoppelen",
    detachTitle: "Van deze taak ontkoppelen",
    add: "Een document toevoegen"
  },
  projectMembers: {
    title: "Projectleden",
    backToProject: "Terug naar het project",
    creator: "Maker",
    creatorAccessNote: "Volledige toegang (maker van het project).",
    membersTitle: "Leden",
    roleAdmin: "Beheerder",
    roleMember: "Lid",
    promote: "Beheerder maken",
    demote: "Beheerder intrekken",
    remove: "Verwijderen",
    addTitle: "Leden toevoegen",
    addButton: "Toevoegen",
    addEmpty: "Alle leden van de omgeving hebben al toegang tot het project.",
    visibilityTitle: "Toegang tot project",
    currentlyRestricted: "Project beperkt tot de onderstaande leden.",
    currentlyOpen: "Dit project is open voor de hele omgeving.",
    openToWorkspace: "Openstellen voor de hele omgeving",
    restrict: "Beperken tot leden",
    ownerRescue: "Mezelf als beheerder toevoegen",
    ownerRescueHint: "U bent eigenaar van de omgeving maar geen beheerder van dit project."
  },
  decisions: {
    projectDecisions: "Projectbeslissingen",
    projectDecisionsDesc: "De beslissingen die als 'projectbeslissing' zijn gemarkeerd in alle taken van dit project.",
    noProjectDecisions: "Nog geen projectbeslissingen.",
    inTask: "in",
    taskDecisionsTop: "Beslissingen van deze taak",
    taskDecisions: "Beslissingen",
    add: "Toevoegen",
    noDecisions: "Geen beslissingen voor deze taak.",
    unmarkTitle: "Niet meer naar projectniveau laten doorwerken",
    markTitle: "Deze beslissing naar projectniveau laten doorwerken",
    projectDecision: "Projectbeslissing",
    markProjectDecision: "Markeren als projectbeslissing",
    deleteTitle: "Deze beslissing verwijderen",
    delete: "Verwijderen"
  },
  comments: {
    placeholder: "Schrijf een bericht… @ vermelding, $ document.",
    save: "Opslaan",
    send: "Reageren",
    cancel: "Annuleren",
    edit: "Bewerken",
    edited: "(bewerkt)",
    editedOn: "Bewerkt op"
  },
  followers: {
    none: "Niemand volgt deze taak op dit moment.",
    countOne: "1 persoon volgt deze taak.",
    countMany: "{n} personen volgen deze taak.",
    addPerson: "Een persoon toevoegen…",
    add: "Toevoegen",
    you: "u"
  },
  activity: {
    none: "Nog geen activiteit.",
    created: "heeft deze taak aangemaakt",
    statusChanged: "heeft de status gewijzigd:",
    priorityChanged: "heeft de prioriteit gewijzigd:",
    dueSet: "heeft de deadline ingesteld op {date}",
    dueRemoved: "heeft de deadline verwijderd",
    dueChanged: "heeft de deadline gewijzigd: {from} → {to}",
    unassigned: "heeft de toewijzing verwijderd",
    reassigned: "heeft de toewijzing gewijzigd van {from} naar {to}",
    assigned: "heeft de taak toegewezen aan {name}",
    renamed: "heeft hernoemd: \"{from}\" → \"{to}\"",
    descriptionChanged: "heeft de beschrijving gewijzigd",
    subtaskAdded: "heeft de subtaak \"{name}\" toegevoegd",
    subtaskRemoved: "heeft de subtaak \"{name}\" verwijderd",
    commentAdded: "heeft een bericht in de discussie geschreven",
    mentioned: "heeft {name} in de discussie vermeld",
    someone: "iemand",
    modified: "heeft de taak gewijzigd",
    mentionedYou: "heeft u in de discussie vermeld",
    updatedTask: "heeft deze taak bijgewerkt",
    updatedTaskWith: "heeft deze taak bijgewerkt:",
    and: "en",
    aspectStatus: "status",
    aspectPriority: "prioriteit",
    aspectDueDate: "deadline",
    aspectAssigned: "toewijzing",
    aspectTitle: "titel",
    aspectDescription: "description",
    aspectSubtaskAdded: "subtaak toegevoegd",
    aspectSubtaskRemoved: "subtaak verwijderd",
    followerAdded: "heeft u als volger toegevoegd",
    decisionAdded: "heeft een beslissing toegevoegd",
    documentAdded: "heeft het document \"{name}\" toegevoegd",
    reparented: "heeft deze taak verplaatst: {from} → {to}",
    reparentedTo: "heeft deze taak onder {to} geplaatst",
    promotedToProject: "heeft deze taak omgezet in een project: {from} → {to}",
    promotedToProjectTo: "heeft deze taak omgezet in het project {to}",
    attachedToProject: "heeft dit project onder een ander project geplaatst: {from} → {to}",
    attachedToProjectTo: "heeft dit project onder {to} geplaatst"
  },
  hierarchy: {
    editToggle: "Hiërarchie bewerken",
    editDone: "Klaar",
    editingBanner: "Hiërarchie wordt bewerkt",
    promote: "Een niveau omhoog",
    promoteShort: "Omhoog",
    promoteToProjectTitle: "Omzetten in project (maakt een nieuw zelfstandig project aan)",
    promoteToProjectAdminOnly: "Alleen een projectbeheerder kan deze taak omzetten in een project",
    attach: "Onder een andere taak plaatsen",
    attachShort: "Plaatsen",
    attachToProjectShort: "Omlaag",
    attachNoSibling: "Geen zustertaak beschikbaar",
    attachPickSibling: "Plaatsen onder…",
    confirmTitle: "Verplaatsen in de hiërarchie",
    subtreeFollows: "Eventuele subtaken worden meeverplaatst.",
    confirmMove: "Verplaatsen",
    moving: "Verplaatsen…"
  },
  promoteToProject: {
    title: "Omzetten in project",
    intro: "Deze taak wordt een zelfstandig project. De subtaken gaan mee en vormen dit nieuwe project. De onderstaande personen worden er lid van; u kunt er daarna nog anderen aan toevoegen.",
    backToTask: "Terug naar de taak",
    alertTitle: "U maakt een nieuw project aan",
    alertBody: "Deze taak verlaat het project \"{project}\" en wordt een zelfstandig project, met eigen leden en eigen toegangsregels die u afzonderlijk beheert.",
    membersTitle: "Leden van het nieuwe project",
    roleAdmin: "Beheerder",
    roleMember: "Lid",
    warningTitle: "Let op",
    warningRestricted: "Personen die deze taken alleen via het huidige project zagen, zonder er verantwoordelijk voor te zijn, hebben er geen toegang meer toe zodra het project is gescheiden.",
    warningWorkspace: "Het huidige project is open voor de hele omgeving: na de omzetting zien alleen de hierboven vermelde personen deze taken. De andere leden van de omgeving verliezen het zicht erop.",
    confirmButton: "Omzetten in project",
    confirming: "Omzetten…"
  },
  attachToProject: {
    title: "Dit project onder een ander project plaatsen",
    backToProject: "Terug naar het project",
    intro: "\"{source}\" wordt een onderdeel van \"{target}\". De toegang is dan niet meer afhankelijk van de eigen leden, maar van die van het hoofdproject.",
    pickIntro: "Kies het project waaronder \"{project}\" moet worden geplaatst. Alleen projecten die u in deze omgeving beheert, worden aangeboden.",
    pickEmpty: "Geen hoofdproject beschikbaar: u moet beheerder zijn van een ander project in deze omgeving.",
    pickSelect: "Kiezen",
    targetLabel: "Hoofdproject",
    changeTarget: "Ander hoofdproject kiezen",
    workspaceNoticeTitle: "Let op",
    workspaceNoticeBody: "\"{source}\" was open voor de hele omgeving. Eenmaal onder \"{target}\" geplaatst is dat niet meer zo: het volgt voortaan de toegang van \"{target}\".",
    blockersTitle: "Verplaatsing geblokkeerd: personen zouden hun toegang verliezen",
    blockersBody: "De onderstaande personen hebben toegang tot \"{source}\" (verantwoordelijken, leden of maker) maar niet tot \"{target}\". Deze verplaatsing zou hun toegang intrekken. Voeg hen eerst toe aan \"{target}\" of verwijder hen uit \"{source}\" en probeer het opnieuw.",
    blockerReason: "geen toegang tot \"{target}\"",
    exposureTitle: "Het team van het hoofdproject krijgt zicht op dit project",
    exposureBody: "Door \"{source}\" onder \"{target}\" te plaatsen, zien de onderstaande personen — die wel toegang hebben tot \"{target}\" maar nog niet tot \"{source}\" — voortaan alle inhoud.",
    exposureEmpty: "Niemand krijgt nieuwe toegang: het team van het hoofdproject heeft al toegang tot dit project.",
    confirmButton: "Dit project plaatsen",
    confirming: "Verplaatsen…",
    blockedHint: "Knop uitgeschakeld zolang er personen zijn die hun toegang zouden verliezen.",
    errNotAProject: "Alleen een project (hoofdtaak) kan onder een ander project worden geplaatst.",
    errTargetNotProject: "Het hoofdproject is niet gevonden of is geen project.",
    errCycle: "Een project kan niet onder zichzelf worden geplaatst.",
    errCrossWorkspace: "Beide projecten moeten tot dezelfde werkomgeving behoren.",
    errNotProjectAdmin: "U moet beheerder zijn van het oorspronkelijke project en van het hoofdproject.",
    errBlocked: "Verplaatsen niet mogelijk: personen zouden hun toegang verliezen. Los de blokkades op en probeer het opnieuw."
  },
  events: {
    title: "Evenementen",
    desc: "De recente wijzigingen aan taken die u volgt (👁), van nieuw naar oud. Volg een taak om de updates hier te zien verschijnen.",
    empty: "Nog geen evenementen. Volg een taak om op de hoogte te blijven van de wijzigingen.",
    hideMine: "Mijn acties verbergen"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "Geen discussies. Volg een taak of schrijf een bericht om ze hier te zien verschijnen."
  },
  filters: {
    reset: "Filters resetten"
  },
  sort: {
    by: "Sorteren op",
    asc: "Oplopend",
    desc: "Aflopend",
    task: {
      echeance: "Deadline",
      priorite: "Prioriteit",
      titre: "Titel",
      creation: "Aanmaakdatum",
      statut: "Status",
      assigne: "Toegewezen aan"
    },
    discussion: {
      activite: "Laatste activiteit",
      creation: "Aanmaakdatum",
      titre: "Titel"
    },
    event: {
      date: "Date",
      titre: "Titel"
    }
  },
  descriptionReveal: {
    show: "Beschrijving tonen",
    hide: "Beschrijving verbergen",
    more: "Meer weergeven",
    less: "Minder weergeven"
  },
  newWorkspace: {
    back: "Home",
    title: "Nieuwe werkomgeving",
    nameLabel: "Naam van de omgeving",
    namePlaceholder: "Bijv. Marketingteam",
    planLabel: "Abonnement",
    planHint: "U kunt het later wijzigen in het beheer van de omgeving.",
    planStep: "Kies uw abonnement",
    create: "Omgeving aanmaken"
  },
  deleteWorkspace: {
    title: "Omgeving verwijderen",
    warning: "Deze actie is onomkeerbaar. Door \"{name}\" te verwijderen wordt alle inhoud definitief verwijderd:",
    projects: "Projecten",
    subtasks: "Subtaken",
    members: "Leden",
    pendingInvitations: "Openstaande uitnodigingen",
    lossWarning: "Alle bovenstaande taken en projecten gaan verloren, zonder mogelijkheid tot herstel.",
    confirmPrompt: "Typ ter bevestiging de naam van de omgeving:",
    deleting: "Verwijderen…",
    deleteButton: "Deze omgeving definitief verwijderen"
  },
  documentPage: {
    file: "Bestand",
    maxSize: "Maximaal 10 MB.",
    dropHint: "Sleep een bestand hierheen of kies er een",
    simpleName: "Eenvoudige naam",
    optional: "(optioneel)",
    namePlaceholder: "Standaard: de bestandsnaam",
    upload: "Uploaden",
    rename: "Hernoemen",
    deleteConfirm: "Dit document verwijderen? Het wordt uit alle gekoppelde taken verwijderd.",
    delete: "Verwijderen",
    download: "Downloaden",
    uploadedBy: "Geüpload door",
    uploadedOn: "Uploaddatum",
    size: "Grootte",
    linkedTasks: "Gekoppelde taken",
    noLinks: "Dit document is aan geen enkele taak gekoppeld.",
    cancel: "Annuleren",
    newTitle: "Een document toevoegen",
    tabFile: "Een bestand uploaden",
    tabLink: "Een link toevoegen",
    linkUrl: "Adres (URL)",
    urlPlaceholder: "https://voorbeeld.nl/document",
    linkNamePlaceholder: "Standaard: het adres van de site",
    addLink: "Link toevoegen",
    openInNewTab: "Openen",
    openLink: "Link openen",
    linkLabel: "Link",
    newDesc: "Het document wordt toegevoegd aan de projectdocumenten en gekoppeld aan \"{title}\".",
    attachTitle: "Een document toevoegen",
    attachDesc: "Projectdocumenten om aan \"{title}\" te koppelen.",
    attachEmpty: "Geen documenten beschikbaar in dit project. Upload er een vanuit de taak.",
    attach: "Toevoegen",
    unitBytes: "B",
    unitKb: "KB",
    unitMb: "MB"
  },
  profileForms: {
    save: "Opslaan",
    currentEmail: "Huidig adres:",
    newEmail: "Nieuw e-mailadres",
    currentPassword: "Huidig wachtwoord",
    emailChangeHint: "Er wordt een bevestigingsmail naar het nieuwe adres verzonden; de wijziging gaat pas in nadat u op de ontvangen link hebt geklikt.",
    sendConfirmation: "Bevestiging verzenden",
    newPassword: "Nieuw wachtwoord",
    confirmNewPassword: "Nieuw wachtwoord bevestigen",
    changePassword: "Wachtwoord wijzigen",
    confirmPassword: "Wachtwoord bevestigen",
    createAndJoin: "Mijn account aanmaken en deelnemen"
  },
  invitePage: {
    unavailable: "Uitnodiging niet beschikbaar",
    expired: "Deze uitnodigingslink is verlopen. Vraag de persoon om u een nieuwe te sturen.",
    invalid: "Deze uitnodigingslink is ongeldig of is al gebruikt.",
    goToLogin: "Naar inloggen",
    invitesYou: "nodigt u uit om deel te nemen aan de omgeving",
    createToAccept: "Maak uw account aan om te accepteren.",
    alreadyAccount: "U hebt al een getRIDA-account — neem deel aan de omgeving en log daarna in.",
    join: "Deelnemen aan de omgeving",
    loggedInAs: "U bent ingelogd met het account {name}.",
    signOutToContinue: "Om met {email} deel te nemen aan \"{workspace}\", moet u eerst uitloggen.",
    signOutAndContinue: "Uitloggen en doorgaan"
  },
  forgotPassword: {
    title: "Wachtwoord vergeten",
    desc: "Voer uw e-mailadres in: als er een account bestaat, ontvangt u een link om uw wachtwoord opnieuw in te stellen.",
    emailLabel: "Email",
    submit: "Link verzenden",
    sent: "Als er voor dit adres een account bestaat, is er zojuist een e-mail met een resetlink verzonden. Controleer ook uw spammap.",
    backToLogin: "Terug naar inloggen",
    unavailable: "Link niet beschikbaar",
    invalid: "Deze resetlink is ongeldig of is al gebruikt.",
    expired: "Deze resetlink is verlopen. Vraag een nieuwe aan.",
    resetTitle: "Nieuw wachtwoord",
    resetDesc: "Kies een nieuw wachtwoord voor {email}.",
    newPassword: "Nieuw wachtwoord",
    confirmPassword: "Wachtwoord bevestigen",
    resetSubmit: "Wachtwoord opnieuw instellen"
  },
  confirmEmail: {
    unavailable: "Link niet beschikbaar",
    expired: "Deze bevestigingslink is verlopen. Vraag de wijziging opnieuw aan via uw profiel.",
    invalid: "Deze link is ongeldig of is al gebruikt.",
    prompt: "Bevestig de wijziging van uw e-mailadres naar",
    confirmButton: "Mijn nieuwe e-mailadres bevestigen"
  },
  membersPage: {
    title: "Leden",
    invite: "Een lid uitnodigen",
    resent: "Er is opnieuw een uitnodigingsmail verzonden naar {email}.",
    you: "(u)",
    owner: "Eigenaar",
    member: "Lid",
    pendingInvitations: "Openstaande uitnodigingen",
    expired: "Verlopen",
    pendingExpires: "In afwachting · verloopt op",
    resend: "Opnieuw verzenden",
    cancel: "Annuleren"
  },
  email: {
    changeSubject: "Bevestig uw nieuwe getRIDA-e-mailadres",
    changeBody: "Beste {name},\n\nEr is voor uw getRIDA-account een verzoek ingediend om uw e-mailadres te wijzigen naar \"{newEmail}\". Klik op onderstaande link om dit te bevestigen:\n\n{url}\n\nDeze link verloopt op {expires}.\n\nAls u dit verzoek niet hebt gedaan, kunt u deze e-mail negeren: uw huidige adres blijft ongewijzigd.\n\n— Het getRIDA-team",
    inviteSubject: "{inviter} nodigt u uit voor \"{workspace}\" op getRIDA",
    inviteBody: "Hallo,\n\n{inviter} nodigt u uit om samen te werken in de werkomgeving \"{workspace}\" op getRIDA. Klik op onderstaande link om uw account aan te maken en deel te nemen:\n\n{url}\n\nDeze link verloopt op {expires}.\n\nAls dit niet voor u bedoeld is, kunt u deze e-mail gewoon negeren.\n\n— Het getRIDA-team",
    inviteAcceptedSubject: "{member} is lid geworden van \"{workspace}\" op getRIDA",
    inviteAcceptedBody: "Beste {inviter},\n\n{member} ({email}) heeft uw uitnodiging geaccepteerd en is lid geworden van de werkomgeving \"{workspace}\" op getRIDA.\n\nU vindt deze persoon terug bij de leden van de omgeving:\n\n{url}\n\n— Het getRIDA-team",
    addedSubject: "{inviter} heeft u toegevoegd aan \"{workspace}\" op getRIDA",
    addedBody: "Hallo,\n\n{inviter} heeft u toegevoegd aan de werkomgeving \"{workspace}\" op getRIDA. U hebt er nu toegang toe:\n\n{url}\n\nAls dit niet voor u bedoeld is, kunt u deze e-mail gewoon negeren.\n\n— Het getRIDA-team",
    resetSubject: "Uw getRIDA-wachtwoord opnieuw instellen",
    resetBody: "Beste {name},\n\nEr is een verzoek ingediend om het wachtwoord van uw getRIDA-account opnieuw in te stellen. Klik op onderstaande link om een nieuw wachtwoord te kiezen:\n\n{url}\n\nDeze link verloopt op {expires}.\n\nAls u dit verzoek niet hebt gedaan, kunt u deze e-mail negeren: uw huidige wachtwoord blijft ongewijzigd.\n\n— Het getRIDA-team",
    notifyMentionSubject: "{actor} heeft u vermeld in \"{task}\"",
    notifyMentionBody: "Beste {name},\n\n{actor} heeft u vermeld in de discussie van de taak \"{task}\" ({workspace}) op getRIDA.",
    notifyAssignedSubject: "Er is een taak aan u toegewezen: \"{task}\"",
    notifyAssignedBody: "Beste {name},\n\n{actor} heeft u de taak \"{task}\" ({workspace}) toegewezen op getRIDA.",
    notifyFollowerSubject: "U volgt nu \"{task}\"",
    notifyFollowerBody: "Beste {name},\n\n{actor} heeft u toegevoegd als volger van de taak \"{task}\" ({workspace}) op getRIDA. U ontvangt voortaan de updates.",
    notifyUpdateSubject: "Activiteit op \"{task}\"",
    notifyUpdateBody: "Beste {name},\n\n{actor} {detail} — taak \"{task}\" ({workspace}) op getRIDA.",
    notifyFooter: "—\nUw meldingsvoorkeuren beheren: {manage}\n\n— Het getRIDA-team",
    notifyCtaTask: "Taak bekijken",
    notifyManageLabel: "Uw meldingsvoorkeuren beheren",
    digestSubject: "Uw getRIDA-activiteitsoverzicht",
    digestIntro: "Beste {name},\n\nHier ziet u wat er nieuw is bij de taken die u volgt sinds uw laatste overzicht:",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "—\nU ontvangt dit overzicht omdat u deze taken volgt.\nUw meldingsvoorkeuren beheren: {manage}\n\n— Het getRIDA-team"
  },
  notifications: {
    intro: "Kies hoe getRIDA u per e-mail op de hoogte houdt. Lezen in de applicatie annuleert wachtende e-mails: een actief lid ontvangt vrijwel niets.",
    emailEnabled: "E-mailmeldingen ontvangen",
    channelInstant: "Direct",
    channelDigest: "Overzicht",
    channelOff: "Nooit",
    digestCadence: "Frequentie van het overzicht",
    digestCadenceHint: "Bundelt de meldingen met \"Overzicht\" in één e-mail.",
    digestDaily: "Eén keer per dag",
    digestHourly: "Elk uur",
    categories: {
      mentions: {
        label: "Vermeldingen (@mij)",
        hint: "Wanneer iemand u in een discussie vermeldt."
      },
      assignments: {
        label: "Taken die mij aangaan",
        hint: "Toewijzing of toevoeging als volger van een taak."
      },
      discussions: {
        label: "Discussies van gevolgde taken",
        hint: "Nieuwe berichten, behalve vermeldingen."
      },
      taskChanges: {
        label: "Wijzigingen aan gevolgde taken",
        hint: "Status, deadline, prioriteit, titel, subtaken…"
      },
      dueReminders: {
        label: "Herinneringen voor deadlines",
        hint: "Wanneer de deadline van een aan u toegewezen taak nadert."
      }
    }
  },
  theme: {
    darkMode: "Donkere modus"
  },
  shortcuts: {
    title: "Sneltoetsen",
    primary: "Hoofdactie",
    edit: "Bewerken",
    cancel: "Annuleren / sluiten",
    close: "Sluiten"
  },
  appError: {
    title: "Er is een fout opgetreden",
    desc: "De pagina kon niet worden weergegeven. Dit gebeurt soms vlak na een update: laad de pagina opnieuw om de nieuwste versie te krijgen.",
    reload: "Pagina herladen"
  },
  budgetCap: {
    title: "Maandelijks budgetplafond",
    hint: "Bij een betaald abonnement stelt u zelf een maximaal maandbedrag in. Toegestane seats = dit plafond ÷ de prijs per gebruiker. Zolang het niet is ingesteld, kunnen er geen leden worden toegevoegd.",
    label: "Maandplafond (€)",
    save: "Plafond opslaan",
    current: "Plafond: {amount} / maand → {seats} seats toegestaan",
    active: "{n} actief lid/leden",
    unsetWarning: "Plafond niet ingesteld: stel het in om leden te kunnen toevoegen.",
    unitNote: "Eenheidsprijs: {price} per gebruiker per maand."
  },
  landing: {
    signIn: "Naar mijn account",
    signUp: "Registreren",
    openApp: "Mijn omgeving openen",
    nav: {
      advantages: "Voordelen",
      comparatif: "Vergelijking",
      pricing: "Prijzen",
      faq: "FAQ"
    },
    heroTitle: "Uw collaboratieve tool voor projectbeheer",
    heroSubtitle: "Projecten, taken, discussies en beslissingen op één plek — voor het hele team, zonder de hoofdprijs te betalen.",
    heroPrimary: "Gratis beginnen",
    heroNoCard: "Geen creditcard nodig",
    trustEu: "Gehost in Europa",
    trustLangs: "15 talen",
    trustStorage: "Opslag inbegrepen",
    advantagesTitle: "Waarom getRIDA",
    advFloorTitle: "Laagste prijs",
    advFloorDesc: "Een goedkope gebruiker en begrensde gratis opslag: een tarief zo dicht mogelijk bij de werkelijke kosten.",
    advSovTitle: "Soevereiniteit",
    advSovDesc: "Uw gegevens worden in Europa gehost, blijven onder uw controle en zijn op elk moment te exporteren.",
    advSimpleTitle: "Eenvoud",
    advSimpleDesc: "Geneste subtaken, lijst- en tabelweergave, discussies en beslissingen samengebracht.",
    advMultiTitle: "Meertalig",
    advMultiDesc: "Interface in het Frans, Engels, Spaans, Duits en Italiaans, met een voorkeur per gebruiker.",
    offersTitle: "Eenvoudige abonnementen",
    offersSubtitle: "Vast tarief per gebruiker, zonder staffelkorting.",
    franchiseBanner: "Uw eerste {free} gebruikers zijn gratis — u betaalt alleen voor de volgende.",
    priceAboveFranchise: "per gebruiker boven de {free}",
    billingMonthly: "Maandelijks",
    billingYearly: "Jaarlijks",
    billingYearlyNote: "2 maanden gratis",
    perMonth: "/ gebruiker / maand",
    perYear: "/ gebruiker / jaar",
    upTo: "Tot",
    perUser: "/ gebruiker",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "Gebruikers",
    rowStorage: "Opslag",
    rowSpecifics: "Inbegrepen",
    freePrice: "0 €",
    freeSeats: "tot 5",
    freeStorage: "2 GB",
    freeSpec: "De essentie om te beginnen",
    proSeats: "Onbeperkt",
    proStorage: "5 GB / gebruiker",
    proSpec: "1 maand gratis proberen",
    businessSeats: "Onbeperkt",
    businessStorage: "20 GB / gebruiker",
    businessSpec: "SSO, SLA, toegewijde support",
    freeCta: "Een omgeving aanmaken",
    proCta: "Pro proberen",
    businessCta: "Neem contact met ons op",
    offersFootnote: "Opslag inbegrepen, met begrenzingen boven het quotum.",
    faqTitle: "Veelgestelde vragen",
    faq1Q: "Wat dekt de gratis opslag?",
    faq1A: "Elk abonnement bevat opslagruimte voor uw documenten en bijlagen. Boven het quotum gelden begrenzingen — uw gegevens blijven toegankelijk.",
    faq2Q: "Waar worden mijn gegevens gehost?",
    faq2A: "In Europa. U houdt de controle over uw gegevens en kunt ze op elk moment exporteren.",
    faq3Q: "Kan ik op elk moment opzeggen?",
    faq3A: "Ja. Betaalde abonnementen zijn zonder verplichting; u kunt wanneer u wilt terugkeren naar het gratis abonnement.",
    faq4Q: "Kan ik het proberen zonder te betalen?",
    faq4A: "Ja: het Free-abonnement is gratis en zonder creditcard, en het Pro-abonnement biedt een gratis proefperiode van een maand.",
    faq5Q: "Hoe werkt de facturering?",
    faq5A: "U betaalt per actieve gebruiker per maand — maar uw eerste {free} gebruikers blijven gratis bij alle abonnementen. Daarboven worden alleen de extra gebruikers gefactureerd, tegen het tarief van het gekozen abonnement.",
    finalTitle: "Maak uw omgeving aan in een paar minuten",
    finalSubtitle: "Gratis om te beginnen, zonder creditcard.",
    finalCta: "Gratis beginnen",
    footerTagline: "Projectbeheer tegen de prijs van opslag.",
    footerLegal: "Juridische vermeldingen",
    footerTerms: "Gebruiksvoorwaarden",
    footerPrivacy: "Privacy",
    footerCompare: "Vergelijkingen",
    compareCta: "Vergelijk getRIDA met Asana, monday.com, Trello, Notion en ClickUp",
    footerRights: "Alle rechten voorbehouden."
  },
  emailDomains: {
    title: "Toegang op basis van e-maildomein",
    desc: "Beperk de toegang tot deze omgeving tot personen van wie het e-mailadres bij bepaalde domeinen hoort (bijvoorbeeld de medewerkers van één bedrijf). Laat leeg om geen beperking op te leggen.",
    label: "Toegestane domeinen",
    placeholder: "acme.com, acme.nl",
    hint: "Scheid domeinen met een komma. Alleen het deel na de \"@\" telt (subdomeinen worden niet gedekt).",
    nonCompliantTitle: "Huidige leden die hier niet onder vallen",
    nonCompliantDesc: "Deze leden zijn al lid van de omgeving en worden niet verwijderd. De regel geldt voor nieuwe uitnodigingen en wijzigingen van e-mailadres.",
    save: "Opslaan",
    saved: "Beperking opgeslagen."
  },
  errors: {
    emailDomainNotAllowed: "Dit e-mailadres hoort niet bij een voor deze omgeving toegestaan domein.",
    emailDomainBlockedByWorkspace: "Wijziging niet mogelijk: de omgeving \"{workspace}\" staat slechts bepaalde e-maildomeinen toe en dit nieuwe adres hoort daar niet bij.",
    emailDomainExcludesSelf: "U kunt geen domeinlijst instellen die uw eigen e-mailadres zou uitsluiten.",
    invalidData: "Ongeldige gegevens.",
    firstNameMin: "De voornaam moet minstens 2 tekens bevatten.",
    emailInvalid: "Ongeldig e-mailadres.",
    passwordMin8: "Het wachtwoord moet minstens 8 tekens bevatten.",
    accountExists: "Er bestaat al een account met dit e-mailadres.",
    passwordRequired: "Wachtwoord vereist.",
    invalidCredentials: "Ongeldige inloggegevens.",
    taskNotFoundOrDenied: "Taak niet gevonden of toegang geweigerd.",
    chooseFile: "Kies een bestand.",
    fileTooLarge: "Bestand te groot (maximaal 10 MB).",
    nameRequired: "De naam is vereist.",
    documentNotFound: "Document niet gevonden.",
    accessDenied: "Toegang geweigerd.",
    decisionEmpty: "De beslissing mag niet leeg zijn.",
    documentNotInProject: "Document niet gevonden in dit project.",
    imageFormat: "Niet-ondersteund formaat (JPEG, PNG of WebP).",
    imageTooLarge: "Afbeelding te groot (maximaal 2 MB).",
    noPhotoToCrop: "Geen foto om bij te snijden. Kies eerst een afbeelding.",
    currentPasswordRequired: "Huidig wachtwoord vereist.",
    newPasswordMin8: "Het nieuwe wachtwoord moet minstens 8 tekens bevatten.",
    passwordsMismatch: "De twee wachtwoorden komen niet overeen.",
    userNotFound: "Gebruiker niet gevonden.",
    currentPasswordIncorrect: "Huidig wachtwoord onjuist.",
    sameEmail: "Dit is al uw huidige adres.",
    passwordIncorrect: "Onjuist wachtwoord.",
    emailTaken: "Dit e-mailadres is al in gebruik.",
    linkInvalid: "Ongeldige link.",
    linkInvalidOrUsed: "Ongeldige of al gebruikte link.",
    linkExpired: "Deze link is verlopen.",
    emailNowUsed: "Dit e-mailadres wordt inmiddels door een ander account gebruikt.",
    titleRequired: "De titel is vereist.",
    cannotMoveProject: "Een project kan niet in de hiërarchie worden verplaatst.",
    moveNoop: "De taak is al op deze plek geplaatst.",
    moveInvalid: "Verplaatsen niet mogelijk.",
    moveCrossProject: "Verplaatsen niet mogelijk: de taak zou het project verlaten.",
    moveIntoDescendant: "Een taak kan niet onder een van zijn eigen subtaken worden geplaatst.",
    alreadyProject: "Deze taak is al een project.",
    notFirstLevelTask: "Alleen een taak op het eerste niveau kan in een project worden omgezet.",
    notProjectAdmin: "Alleen een projectbeheerder kan een van de taken in een project omzetten.",
    pseudoRequired: "De bijnaam moet minstens 2 tekens bevatten.",
    pseudoTooLong: "De bijnaam mag niet langer zijn dan 30 tekens.",
    parentNotFound: "Bovenliggende taak niet gevonden.",
    accessDeniedProject: "Toegang tot dit project geweigerd.",
    workspaceMissing: "Werkomgeving ontbreekt.",
    noWorkspaceAccess: "U hebt geen toegang tot deze werkomgeving.",
    assigneeMustBeMember: "De toegewezen persoon moet lid zijn van de werkomgeving.",
    taskNotFound: "Taak niet gevonden.",
    nameMin2: "De naam moet minstens 2 tekens bevatten.",
    workspaceNameTooLong: "De naam mag niet langer zijn dan 80 tekens.",
    ownerOnly: "Alleen de eigenaar kan deze actie uitvoeren.",
    adminOnly: "Alleen een beheerder kan deze actie uitvoeren.",
    workspaceNotFound: "Werkomgeving niet gevonden.",
    archiveFirst: "Archiveer de omgeving eerst voordat u deze verwijdert.",
    nameMismatch: "De ingevoerde naam komt niet overeen. Verwijdering geannuleerd.",
    legalNameMin: "De bedrijfsnaam moet minstens 2 tekens bevatten.",
    siretInvalid: "Het SIRET-nummer moet uit 14 cijfers bestaan.",
    alreadyMember: "Deze persoon is al lid van de omgeving.",
    seatLimitReached: "Het budgetplafond is bereikt: er kan geen lid worden toegevoegd. Verhoog het plafond op het tabblad Facturering.",
    budgetCapUnset: "Stel eerst een maandelijks budgetplafond in (tabblad Facturering) voordat u leden toevoegt.",
    storageQuotaExceeded: "Opslagquotum voor dit abonnement bereikt: dit bestand kan niet worden toegevoegd.",
    invitationQuotaExceeded: "Het maximale aantal openstaande uitnodigingen voor dit abonnement is bereikt.",
    urlRequired: "Geef een adres (URL) op.",
    urlInvalid: "Ongeldig adres. Gebruik een http(s)-link.",
    urlTooLong: "Adres te lang (maximaal 2048 tekens).",
    invitationInvalid: "Ongeldige of al gebruikte uitnodiging.",
    invitationExpired: "Deze uitnodiging is verlopen.",
    cannotCloseOne: "Afsluiten niet mogelijk: 1 onvoltooide subtaak.",
    cannotCloseMany: "Afsluiten niet mogelijk: {n} onvoltooide subtaken.",
    cannotDeleteOne: "Verwijderen niet mogelijk: deze taak heeft 1 subtaak. Verwijder die eerst.",
    cannotDeleteMany: "Verwijderen niet mogelijk: deze taak heeft {n} subtaken. Verwijder die eerst.",
    commentRequired: "Het antwoord mag niet leeg zijn.",
    commentTooLong: "Het antwoord mag niet langer zijn dan 2000 tekens.",
    reasonRequired: "De reden moet minstens 3 tekens bevatten.",
    reasonTooLong: "De reden mag niet langer zijn dan 500 tekens."
  },
  ideas: {
    title: "Ideeën",
    desc: "Stel een verbeteridee voor en stem op die van anderen. Alleen uw bijnaam wordt getoond.",
    new: "Nieuw idee",
    empty: "Nog geen ideeën. Doe het eerste voorstel!",
    titleField: "Titel",
    titlePlaceholder: "Bijv. Een donkere modus toevoegen aan rapporten",
    bodyField: "Description",
    bodyPlaceholder: "Leg uw idee in een paar woorden uit…",
    optional: "(optioneel)",
    pseudoField: "Bijnaam",
    pseudoPrompt: "Kies een bijnaam: die wordt getoond, nooit uw echte naam.",
    pseudoPlaceholder: "Bijv. Slimme vos",
    create: "Idee publiceren",
    cancel: "Annuleren",
    vote: "Een duim geven",
    voted: "Mijn duim intrekken",
    votesAria: "{n} duim(en)",
    showDescription: "Beschrijving tonen",
    hideDescription: "Beschrijving verbergen",
    by: "voorgesteld door {pseudo}",
    delete: "Verwijderen",
    deleteConfirm: "Dit idee definitief verwijderen?",
    sortLabel: "Sorteren",
    sortVotes: "Duimen",
    sortRecent: "Nieuwste",
    sortOldest: "Oudste",
    filterLabel: "Tonen",
    filterAll: "Alle",
    filterMine: "Mijn ideeën",
    filterOthers: "Behalve de mijne",
    yourPseudo: "Uw bijnaam: {pseudo}.",
    pseudoEditProfile: "Te wijzigen via uw profiel.",
    status: {
      EN_ATTENTE: "In afwachting",
      A_LETUDE: "In onderzoek",
      IMPLEMENTEE: "Geïmplementeerd",
      ECARTEE: "Afgewezen"
    },
    teamResponse: "Reactie van het team"
  },
  superadmin: {
    title: "Platformbeheer",
    desc: "Overkoepelende sturing: ideeën van gebruikers en statistieken.",
    tabIdeas: "Ideeën",
    tabStats: "Statistieken",
    ideaGone: "Idee niet gevonden.",
    ideasEmpty: "Nog geen ideeën.",
    votesLabel: "{n} duim(en)",
    statusHeading: "Status",
    responsesHeading: "Reacties van het team (openbaar)",
    noResponses: "Geen reactie gepubliceerd.",
    responsePlaceholder: "Officiële reactie, zichtbaar voor alle gebruikers…",
    addResponse: "Reactie publiceren",
    deleteResponse: "Verwijderen",
    deleteResponseConfirm: "Deze reactie verwijderen?",
    tabRecovery: "Incasso",
    recoveryEmpty: "Geen omgevingen om te incasseren.",
    recoveryActive: "Actief (factuur vervallen)",
    suspendedSince: "Opgeschort op {date}",
    unpaidInvoices: "Onbetaalde facturen",
    noUnpaidInvoices: "Geen onbetaalde facturen.",
    overdue: "vervallen",
    dueAt: "vervaldatum {date}",
    markPaid: "Markeren als betaald",
    markPaidConfirm: "Bevestigen: deze factuur als betaald markeren?",
    reopenHeading: "Heropenen zonder betaling",
    reopenReasonPlaceholder: "Reden voor het heropenen (verplicht)…",
    reopenSubmit: "Omgeving heropenen",
    reopenConfirm: "Deze omgeving heropenen zonder betaling?",
    workspaceGone: "Omgeving niet gevonden.",
    notSuspended: "Deze omgeving is niet opgeschort.",
    statsUsersTotal: "Totaal aantal gebruikers",
    statsWorkspacesTotal: "Werkomgevingen",
    statsUsersPerMonth: "Nieuwe gebruikers per maand",
    statsUsersPerMonthNote: "Op registratiedatum, laatste 12 maanden.",
    statsWorkspacesByPlan: "Omgevingen per abonnement",
    statsMonthCol: "Maand",
    statsCountCol: "Aantal",
    statsPlanCol: "Abonnement",
    statsEmpty: "Geen gegevens.",
    detailBack: "← Terug naar statistieken",
    detailEmpty: "Geen resultaten.",
    usersListTitle: "Gebruikers",
    usersListMonthTitle: "Geregistreerd in {month}",
    colName: "Naam",
    colEmail: "E-mail",
    colRegistered: "Geregistreerd op",
    colMembers: "Actieve leden",
    colCreated: "Aangemaakt op"
  },
  discovery: {
    menuToggle: "Ontdekkingsmodus",
    menuOpenSettings: "Instellingen van de ontdekkingsmodus",
    settingsTitle: "Ontdekkingsmodus",
    settingsIntro: "Hulp bij de eerste stappen: een welkomstrondleiding en daarna \"?\"-bolletjes bij de belangrijkste functies. Op elk moment uit te schakelen.",
    settingsToggle: "Ontdekkingsmodus activeren",
    replayTour: "De welkomstrondleiding opnieuw bekijken",
    badgeLabel: "Hulp",
    progress: "{current}/{total}",
    gotIt: "Begrepen",
    dismiss: "Niet meer tonen",
    tour: {
      skip: "Overslaan",
      next: "Volgende",
      back: "Vorige",
      done: "Voltooien",
      step: "Stap {current} van {total}",
      endNote: "De ontdekkingsmodus blijft actief — let op de ?-bolletjes voor meer uitleg.",
      steps: {
        welcome: {
          title: "Welkom",
          body: "Dit is uw getRIDA-omgeving. Ontdek de essentie in 4 stappen."
        },
        create: {
          title: "Aanmaken",
          body: "Maak een project aan, daarna taken — en subtaken, zonder limiet aan de diepte."
        },
        organize: {
          title: "Organiseren",
          body: "Wijs toe, stel een datum in, geef prioriteit. De taakkaart bundelt alles."
        },
        visualize: {
          title: "Visualiseren",
          body: "Schakel tussen bord- en lijstweergave; herschik binnen de hiërarchie."
        },
        collaborate: {
          title: "Samenwerken",
          body: "Nodig uw collega's uit en kies wie toegang heeft tot elk project."
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "Projecten en taken",
        body: "Een project bevat taken; een taak kan subtaken hebben, zonder limiet aan de diepte."
      },
      "nouvelle-tache": {
        title: "Een taak toevoegen",
        body: "Maak hier een taak aan, geef hem een titel en vul daarna de taakkaart aan."
      },
      "sous-tache": {
        title: "Subtaken",
        body: "Verdeel een taak in subtaken om de voortgang stap voor stap te volgen."
      },
      assigner: {
        title: "Toewijzen",
        body: "Wijs de taak toe aan een lid: die vindt hem terug in de eigen lijst."
      },
      echeance: {
        title: "Deadline",
        body: "Stel een uiterste datum in; taken die te laat zijn, worden aangegeven."
      },
      priorite: {
        title: "Prioriteit",
        body: "Geef het belang aan zodat het team weet waar te beginnen."
      },
      description: {
        title: "Description",
        body: "De eerste regel is in één oogopslag zichtbaar; met \"Meer weergeven\" klapt u de rest uit."
      },
      vues: {
        title: "Van weergave wisselen",
        body: "Schakel tussen bordweergave (kanban) en lijstweergave, al naargelang uw manier van werken."
      },
      reordonner: {
        title: "Herschikken",
        body: "Sleep in de bewerkingsmodus een taak om hem te herschikken, of wijzig zijn niveau met Omhoog / Omlaag."
      },
      inviter: {
        title: "Een lid uitnodigen",
        body: "Voeg uw collega's toe via e-mail. Boven de 5 gebruikers gaat de omgeving over op een betaald abonnement."
      },
      acces: {
        title: "Toegangsbeheer",
        body: "Kies wie dit project ziet: de hele omgeving of alleen de uitgenodigde leden."
      },
      idees: {
        title: "Ideeën",
        body: "Stel verbeterideeën voor en stem erop, los van de dagelijkse taken."
      },
      facturation: {
        title: "Abonnement en facturering",
        body: "Volg uw abonnement, de gefactureerde gebruikers en uw facturen."
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "Extern delen",
    sectionDesc: "Geef toegang tot dit document buiten de werkruimte, via een beveiligde link.",
    toggleLabel: "Delen via een link",
    warning: "Iedereen met deze link kan dit document bekijken en downloaden, zonder account.",
    linkLabel: "Deellink",
    copy: "Kopiëren",
    copied: "Link gekopieerd",
    regenerate: "Opnieuw genereren",
    regenerateConfirm: "Link opnieuw genereren? De oude link stopt onmiddellijk met werken.",
    publicTitle: "Gedeeld document",
    publicSubtitle: "Gedeeld document",
    publicView: "Openen",
    publicDownload: "Downloaden",
    publicFootnote: "Dit document is met u gedeeld via getRIDA.",
  },
};

export default nl;
