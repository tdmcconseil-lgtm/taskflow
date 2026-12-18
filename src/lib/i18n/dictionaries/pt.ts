// Dictionnaire PT — généré depuis pt.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const pt: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "Idioma",
    yes: "Sim",
    no: "Não"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — Gestão de projetos e tarefas em equipa",
        description: "O getRIDA reúne projetos, tarefas, discussões e decisões para toda a equipa. Alojamento na Europa, 15 idiomas, preço mínimo. Comece gratuitamente."
      },
      login: {
        title: "Iniciar sessão — getRIDA",
        description: "Inicie sessão no seu espaço getRIDA para gerir os seus projetos, tarefas, discussões e decisões com a sua equipa."
      },
      signup: {
        title: "Criar conta — getRIDA",
        description: "Crie gratuitamente o seu espaço getRIDA e reúna os projetos, tarefas e decisões da sua equipa. Sem cartão bancário."
      },
      comparatifAsana: {
        title: "getRIDA vs Asana — comparação",
        description: "getRIDA ou Asana? Compare o preço, o alojamento na Europa, as funcionalidades e a soberania dos dados. Experimente gratuitamente, sem cartão."
      },
      comparatifMonday: {
        title: "getRIDA vs monday.com — comparação",
        description: "getRIDA ou monday.com? Compare o preço por licença, o alojamento na Europa, as funcionalidades e a soberania. Experimente gratuitamente, sem cartão."
      },
      comparatifTrello: {
        title: "getRIDA vs Trello — comparação",
        description: "getRIDA ou Trello? Compare o preço, o alojamento na Europa, as subtarefas, as vistas e a soberania. Experimente gratuitamente, sem cartão."
      },
      comparatifNotion: {
        title: "getRIDA vs Notion — comparação",
        description: "getRIDA ou Notion? Compare o preço, o alojamento na Europa, a gestão de tarefas pronta a usar e a soberania. Experimente gratuitamente, sem cartão."
      },
      comparatifClickup: {
        title: "getRIDA vs ClickUp — comparação",
        description: "getRIDA ou ClickUp? Compare o preço, o alojamento na Europa, a simplicidade e a soberania dos dados. Experimente gratuitamente, sem cartão."
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "Compare o getRIDA com Asana, monday.com, Trello, Notion e ClickUp: preço, alojamento na Europa, soberania e funcionalidades. Experimente gratuitamente."
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "Comparativos",
      otherTitle: "Outros comparativos",
      eyebrow: "Comparação",
      heroTitle: "A gestão de projetos ao preço do armazenamento — e alojada na Europa.",
      ctaTry: "Experimentar o getRIDA gratuitamente",
      ctaSee: "Ver a comparação",
      trust: [
        "Alojado na Europa",
        "15 idiomas",
        "Sem cartão bancário",
        "Armazenamento incluído"
      ],
      tableEyebrow: "Ponto por ponto",
      tableTitle: "getRIDA vs {rival}, critério a critério",
      colCriterion: "Critério",
      colAdvantage: "Vantagem",
      advEqual: "Empate",
      rows: [
        {
          key: "prix",
          label: "Preço por utilizador",
          getrida: "Preço mínimo, primeiros utilizadores gratuitos"
        },
        {
          key: "hebergement",
          label: "Alojamento dos dados",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "Soberania e exportação",
          getrida: "Dados sob o seu controlo, exportáveis a qualquer momento"
        },
        {
          key: "sousTaches",
          label: "Subtarefas aninhadas",
          getrida: "Sim, aninhamento ilimitado"
        },
        {
          key: "discussions",
          label: "Discussões e decisões",
          getrida: "Integradas nativamente no projeto"
        },
        {
          key: "vues",
          label: "Vistas avançadas (cronograma, portefólios)",
          getrida: "Vistas de lista e quadro"
        },
        {
          key: "automatisations",
          label: "Automatizações e integrações",
          getrida: "Ecossistema reduzido"
        },
        {
          key: "langues",
          label: "Idiomas da interface",
          getrida: "15 idiomas"
        }
      ],
      whyTitle: "Porquê escolher o getRIDA em vez do {rival}?",

      pickGetridaTitle: "Escolha o getRIDA",
      pickIf: "se…",
      pickGetrida: [
        "Quer o essencial sem pagar o preço máximo, desde os primeiros utilizadores.",
        "O alojamento na Europa e a soberania dos dados são importantes para si.",
        "Prefere uma ferramenta simples que reúna tarefas, discussões e decisões.",
        "A sua equipa trabalha em vários idiomas (FR, EN, ES, DE, IT)."
      ],
      faqEyebrow: "Perguntas frequentes",
      faqTitle: "Antes de mudar de ferramenta",
      finalTitle: "Experimente o getRIDA em poucos minutos",
      finalSub: "Gratuito para começar, sem cartão bancário. Os seus dados na Europa, a sua equipa no seu idioma.",
      finalCtaCreate: "Criar o meu espaço",
      finalCtaDiscover: "Descobrir o getRIDA"
    },
    overview: {
      heroTitle: "O getRIDA face às grandes ferramentas de gestão de projetos",
      heroSub: "Compare o getRIDA com Asana, monday.com, Trello, Notion e ClickUp nos critérios que contam: preço, alojamento na Europa, soberania, funcionalidades e idiomas.",
      intro: "Uma única tabela para situar o getRIDA face às principais ferramentas do mercado. Jogamos limpo: onde um concorrente faz melhor, isso é indicado. Para o detalhe de uma aplicação, cada coluna remete para a respetiva página dedicada.",
      tableTitle: "getRIDA vs as principais ferramentas",
      advLegend: "Selo âmbar: o concorrente leva vantagem neste critério.",
      selector: {
        label: "Comparar o getRIDA com",
        slot2: "2.ª ferramenta",
        slot3: "3.ª ferramenta"
      },
      winBadge: "Vantagem",
      winLegend: "Verde: a ferramenta mais bem posicionada neste critério.",
      footnote: "Comparação meramente indicativa; factos e preços apurados a 24 de nov. de 2026 junto das fontes oficiais de cada editor, sujeitos a alteração (promoções, moedas consoante a região). Cada produto citado é uma marca da respetiva empresa."
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "O Asana é uma referência sólida. Mas se a sua equipa quer o essencial sem pagar o preço máximo, com os seus dados na Europa e uma interface em 15 idiomas, o getRIDA foi feito para si.",
        intro: "O getRIDA e o Asana têm o mesmo objetivo: reunir os projetos, as tarefas e as conversas de uma equipa. O Asana destina-se a grandes organizações e fluxos de trabalho avançados; o getRIDA destina-se a equipas que querem uma ferramenta simples, soberana e a preço controlado. Eis onde cada um leva vantagem, com franqueza.",
        cells: {
          prix: "Gratuito até 2 utilizadores; depois Starter 10,99 $ e Advanced 24,99 $ por utilizador/mês (anual)",
          hebergement: "Estados Unidos por predefinição; residência na UE (Frankfurt) opcional no Enterprise+",
          souverainete: "Exportação possível, dados fora da UE por predefinição",
          sousTaches: "Sim",
          discussions: "Comentários nas tarefas",
          vues: "Cronograma, Gantt, portefólios, calendário",
          automatisations: "Regras avançadas e vasto catálogo de integrações",
          langues: "13 idiomas"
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
        h1: "getRIDA, a alternativa ao Asana alojada na Europa",

        why: "O Asana é feito para grandes organizações e fluxos de trabalho avançados. Se a sua equipa quer sobretudo reunir tarefas, discussões e decisões sem pagar caro, o getRIDA vai ao essencial: os primeiros utilizadores grátis, depois um preço mínimo, subtarefas com aninhamento ilimitado e os seus dados alojados na Europa. Ganha em simplicidade e soberania aquilo que o Asana cobra em funcionalidades que muitas equipas nunca utilizam.",

        pickRivalTitle: "Escolha o Asana",
        pickRival: [
          "É uma grande organização com fluxos de trabalho complexos.",
          "Precisa de cronogramas, portefólios e vistas de carga avançadas.",
          "As automatizações avançadas estão no centro dos seus processos.",
          "Depende de um vasto ecossistema de integrações de terceiros."
        ],
        faq: [
          {
            q: "Posso migrar os meus projetos do Asana?",
            a: "Sim. Recrie os seus projetos, importe as suas tarefas e, depois, convide a sua equipa. Os seus dados permanecem exportáveis a qualquer momento, sem restrições."
          },
          {
            q: "O getRIDA é mesmo mais barato?",
            a: "O getRIDA aplica um preço fixo por utilizador e os seus primeiros utilizadores são gratuitos. Para uma pequena equipa, a fatura é claramente inferior à de um plano pago do Asana."
          },
          {
            q: "O que se perde ao deixar o Asana?",
            a: "As vistas mais avançadas, algumas automatizações e o vasto catálogo de integrações. Se estas funcionalidades forem essenciais para si, o Asana continua a ser uma boa escolha — preferimos dizê-lo."
          }
        ],
        footnote: "Comparação meramente indicativa; preços do Asana em USD, faturação anual (fonte: asana.com). O Asana é uma marca da respetiva empresa."
      },
      monday: {
        name: "monday.com",
        heroSub: "O monday.com é uma plataforma poderosa e muito visual. Mas se procura o essencial sem pagar o preço máximo por licença, com os seus dados na Europa e uma fatura previsível, o getRIDA vai direto ao assunto.",
        intro: "O monday.com é um «Work OS» versátil, personalizável até ao infinito através do seu marketplace. O getRIDA faz a escolha oposta: uma ferramenta simples, soberana e a preço mínimo para equipas que querem avançar sem montar uma máquina complicada. Eis a comparação, sem rodeios.",
        cells: {
          prix: "Gratuito até 2 licenças; depois (plano Work Management) Basic 9 €, Standard 12 € e Pro 19 € por licença/mês (anual, a partir de 3 licenças)",
          hebergement: "Estados Unidos por predefinição; região de dados na UE (Frankfurt) disponível",
          souverainete: "Exportação possível; residência estrita na UE reservada ao Enterprise alojado na UE (Standard/Pro: dados possivelmente fora da UE)",
          sousTaches: "Sim, até 4 níveis de subitens",
          discussions: "Fio de atualizações e comentários por item",
          vues: "Kanban e tabela; cronograma/Gantt e calendário a partir do Standard",
          automatisations: "Automatizações e integrações medidas em ações/mês; mais de 850 apps",
          langues: "15 idiomas"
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
        h1: "getRIDA, a alternativa ao monday.com com os custos controlados",

        why: "O monday.com seduz pela personalização, mas cobra por lugar (mínimo de três) e a fatura sobe depressa. O getRIDA oferece-lhe os primeiros utilizadores grátis, aplica depois um preço mínimo e reúne de forma nativa tarefas, discussões e decisões, sem montar uma engrenagem complicada. Os seus dados ficam na Europa e exportáveis a qualquer momento, ao passo que a residência rigorosa na UE do monday.com depende do plano.",

        pickRivalTitle: "Escolha o monday.com",
        pickRival: [
          "Quer uma plataforma muito visual e altamente personalizável.",
          "Quer gerir várias áreas (projeto, CRM, marketing) no mesmo local.",
          "Cronogramas, painéis de controlo e vistas de carga avançadas são fundamentais.",
          "Aposta num vasto marketplace de aplicações e integrações."
        ],
        faq: [
          {
            q: "O monday.com não é mais completo?",
            a: "Sim, em amplitude funcional e personalização. O getRIDA assume o oposto: fazer muito bem o essencial, sem configuração nem aumento de custo por licença."
          },
          {
            q: "Vou pagar menos com o getRIDA?",
            a: "Muito provavelmente. O monday.com cobra por licença com um mínimo de 3 licenças; o getRIDA oferece os seus primeiros utilizadores e aplica um preço mínimo."
          },
          {
            q: "E os meus dados?",
            a: "Com o getRIDA, estão na Europa por predefinição e são exportáveis a qualquer momento. No monday.com, a região UE existe, mas a residência completa depende do plano."
          }
        ],
        footnote: "Comparação indicativa; preços do monday.com apurados a 24 de nov. de 2026, faturação anual, apresentação consoante a região (fonte: monday.com). O monday.com é uma marca da respetiva empresa."
      },
      trello: {
        name: "Trello",
        heroSub: "O Trello destaca-se pela simplicidade em kanban. Mas assim que quiser subtarefas, discussões estruturadas e dados na Europa, o getRIDA dá continuidade sem o obrigar a mudar de escalão de preços.",
        intro: "O Trello (grupo Atlassian) é a ferramenta kanban mais conhecida: cartões, listas e pouco mais — e é essa a sua força. O getRIDA destina-se a equipas que precisam de um nível adicional (subtarefas, decisões, soberania) sem passar para uma suite complexa. Eis onde cada um leva vantagem.",
        cells: {
          prix: "Gratuito até 10 quadros/10 colaboradores; depois Standard 5 $, Premium 10 $ e Enterprise 17,50 $ por utilizador/mês (anual)",
          hebergement: "Estados Unidos; sem opção de residência de dados na UE",
          souverainete: "Exportação possível; dados alojados nos Estados Unidos",
          sousTaches: "Listas de verificação simples, sem subtarefas aninhadas nativas",
          discussions: "Comentários nos cartões",
          vues: "Kanban para todos; calendário, cronograma e tabela a partir do Premium",
          automatisations: "Automatização Butler incluída; mais de 200 Power-Ups e integrações",
          langues: "21 idiomas"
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
        h1: "getRIDA, a alternativa ao Trello com subtarefas e soberania",

        why: "O Trello é perfeito para um kanban mínimo, mas mostra os seus limites assim que precisa de subtarefas aninhadas, discussões estruturadas ou dados na Europa. O getRIDA é igualmente fácil de usar e oferece ao mesmo tempo aninhamento ilimitado de subtarefas, as decisões reunidas no projeto e alojamento europeu por predefinição, sem mudar de escalão de preço.",

        pickRivalTitle: "Escolha o Trello",
        pickRival: [
          "A sua necessidade cabe inteiramente num quadro kanban simples.",
          "Quer começar em poucos minutos, sem curva de aprendizagem.",
          "Já utiliza o ecossistema Atlassian (Jira, Confluence).",
          "Valoriza os numerosos Power-Ups do marketplace do Trello."
        ],
        faq: [
          {
            q: "O Trello não é mais simples?",
            a: "Para kanban puro, sim. O getRIDA continua simples, mas acrescenta o que rapidamente falta no Trello: subtarefas aninhadas, discussões e decisões integradas no projeto."
          },
          {
            q: "Os meus dados ficarão na Europa?",
            a: "Com o getRIDA, sim, por predefinição. O Trello aloja os dados nos Estados Unidos e não oferece residência na UE."
          },
          {
            q: "Posso manter as minhas vistas avançadas?",
            a: "As vistas de calendário, cronograma e tabela do Trello são pagas (Premium). O getRIDA oferece as vistas de lista e quadro; as mais avançadas continuam a ser do lado do Trello."
          }
        ],
        footnote: "Comparação indicativa; preços do Trello apurados a 24 de nov. de 2026, faturação anual, em USD, apresentação consoante a região (fonte: trello.com / atlassian.com). O Trello é uma marca da respetiva empresa."
      },
      notion: {
        name: "Notion",
        heroSub: "O Notion é um espaço de trabalho de rara flexibilidade. Mas, para gerir projetos, tudo está por construir. O getRIDA faz o trabalho logo à abertura, com os seus dados na Europa e uma interface em 15 idiomas.",
        intro: "O Notion brilha na documentação e nas bases de dados à medida. A contrapartida: a gestão de projetos é improvisada (subtarefas, vistas e acompanhamento a montar por si). O getRIDA está pronto a usar para tarefas e equipas. Eis a comparação honesta.",
        cells: {
          prix: "Gratuito (membros ilimitados); depois Plus 9,50 € e Business 19,50 € por membro/mês",
          hebergement: "Estados Unidos por predefinição; residência na UE (Frankfurt) reservada ao Enterprise",
          souverainete: "Exportação possível; residência na UE apenas no Enterprise",
          sousTaches: "Através de uma base de dados a configurar (subitens)",
          discussions: "Comentários nas páginas",
          vues: "Tabela, lista, kanban, calendário, galeria, cronograma",
          automatisations: "Botões (todos os planos), automatizações básicas (pago), API pública",
          langues: "22 idiomas"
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
        h1: "getRIDA, a alternativa ao Notion pronta para a gestão de projetos",

        why: "O Notion é um espaço de trabalho notável, mas a gestão de projetos tem de ser construída à mão. O getRIDA faz o trabalho logo à partida: subtarefas aninhadas, acompanhamento da equipa e vistas prontas a usar, sem montar bases de dados. E os seus dados estão na Europa por predefinição, enquanto o Notion reserva a residência na UE para o seu plano Enterprise.",

        pickRivalTitle: "Escolha o Notion",
        pickRival: [
          "Quer um espaço documental e bases de dados à medida.",
          "Gosta de moldar tudo por si, incluindo a página em branco.",
          "A wiki da equipa conta tanto como o acompanhamento de tarefas.",
          "Aceita configurar as suas vistas e o acompanhamento de projetos."
        ],
        faq: [
          {
            q: "O Notion já não faz tudo isso?",
            a: "Construindo-o, sim. O getRIDA oferece a gestão de tarefas pronta a usar, sem montar bases de dados nem relações."
          },
          {
            q: "O plano gratuito do Notion é generoso, não é?",
            a: "Sim, com membros ilimitados. Mas, para um verdadeiro acompanhamento de equipa, as automatizações e a residência na UE chegam rapidamente nos planos pagos ou Enterprise."
          },
          {
            q: "Os meus dados estão na Europa?",
            a: "Com o getRIDA, por predefinição. No Notion, a residência na UE (Frankfurt) está reservada ao plano Enterprise."
          }
        ],
        footnote: "Comparação indicativa; preços do Notion apurados a 24 de nov. de 2026, apresentação em euros (fonte: notion.com). O Notion é uma marca da respetiva empresa."
      },
      clickup: {
        name: "ClickUp",
        heroSub: "O ClickUp acumula funcionalidades. O getRIDA aposta no oposto: o essencial, de imediato, sem curva de aprendizagem, com os seus dados na Europa e um preço mínimo.",
        intro: "O ClickUp é uma ferramenta tudo-em-um muito completa (tarefas, documentos, quadros brancos, objetivos, chat). A sua riqueza tem um reverso: uma adaptação frequentemente considerada difícil. O getRIDA aposta na simplicidade soberana. Eis onde cada um leva vantagem.",
        cells: {
          prix: "Gratuito (membros ilimitados); depois Core 12 $, Business 25 $ e Max 120 $ por utilizador/mês (anual, USD), mais Enterprise sob orçamento",
          hebergement: "Alojado na AWS; residência na UE (Irlanda) reservada ao Enterprise, sem custo adicional",
          souverainete: "Exportação possível; residência na UE apenas no Enterprise",
          sousTaches: "Sim, até 7 níveis",
          discussions: "Comentários e chat integrado",
          vues: "Muitíssimas: lista, quadro, calendário, Gantt, carga de trabalho…",
          automatisations: "Automatizações nativas; mais de 1000 integrações",
          langues: "6 idiomas (incluindo FR, EN, ES, DE, IT)"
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
        h1: "getRIDA, a alternativa ao ClickUp sem a complexidade",

        why: "O ClickUp acumula funcionalidades à custa de uma curva de aprendizagem que muitos consideram acentuada. O getRIDA aposta no contrário: o essencial logo operacional, subtarefas com aninhamento ilimitado, uma interface em 15 idiomas e os seus dados na Europa desde o primeiro dia, sem acumular níveis nem complexidade.",

        pickRivalTitle: "Escolha o ClickUp",
        pickRival: [
          "Quer uma ferramenta tudo-em-um que cubra o máximo de casos.",
          "As vistas muito avançadas (Gantt, carga de trabalho) são indispensáveis.",
          "Aceita uma adaptação mais longa em troca da riqueza funcional.",
          "Quer documentos, quadros brancos e objetivos na mesma ferramenta."
        ],
        faq: [
          {
            q: "O ClickUp não oferece mais funcionalidades?",
            a: "Oferece, claramente. O getRIDA assume fazer menos, mas sem a complexidade: as suas equipas ficam operacionais de imediato."
          },
          {
            q: "Fica mais barato com o getRIDA?",
            a: "Para uma pequena equipa, sim: os seus primeiros utilizadores são gratuitos e o preço mantém-se mínimo, sem acumular escalões de funcionalidades."
          },
          {
            q: "Onde ficam alojados os meus dados?",
            a: "Com o getRIDA, na Europa por predefinição. No ClickUp, a residência na UE (Irlanda) está reservada ao plano Enterprise."
          }
        ],
        footnote: "Comparação indicativa; preços do ClickUp apurados a 24 de nov. de 2026, faturação anual, sujeitos a promoções (fonte: clickup.com). O ClickUp é uma marca da respetiva empresa."
      }
    }
  },
  update: {
    available: "Está disponível uma nova versão.",
    reload: "Recarregar",
    later: "Mais tarde"
  },
  auth: {
    loginSubtitle: "Inicie sessão",
    signupSubtitle: "Crie a sua conta",
    firstName: "Nome próprio",
    lastName: "Apelido",
    optional: "(opcional)",
    email: "Email",
    password: "Palavra-passe",
    passwordHint: "Mínimo de 8 caracteres.",
    signIn: "Iniciar sessão",
    createAccount: "Criar a minha conta",
    noAccount: "Ainda não tem conta?",
    signUp: "Registar-se",
    haveAccount: "Já tem conta?",
    forgotPassword: "Esqueceu-se da palavra-passe?",
    backHome: "Início"
  },
  nav: {
    home: "Início",
    tasks: "Tarefas",
    discussions: "Discussions",
    events: "Eventos",
    ideas: "Ideias",
    superadmin: "Administração da plataforma",
    logout: "Terminar sessão",
    myApps: "As minhas apps getRIDA",
    spaces: "Espaços",
    newWorkspace: "Novo espaço de trabalho",
    noProject: "Nenhum projeto"
  },
  pageTitles: {
    login: "Iniciar sessão",
    signup: "Registo",
    forgotPassword: "Palavra-passe esquecida",
    resetPassword: "Redefinição da palavra-passe",
    confirmEmail: "Alteração de email",
    invitation: "Invitation",
    profile: "O meu perfil",
    tasks: "As minhas tarefas",
    discussions: "Discussions",
    events: "Eventos",
    ideas: "Ideias",
    newIdea: "Nova ideia",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "Projetos",
    members: "Membros",
    followed: "As minhas tarefas seguidas",
    events: "Eventos",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "Subtarefas",
    conversation: "Conversation",
    decisions: "Decisões",
    documents: "Documents",
    subscribers: "Subscritores",
    activity: "Atividade"
  },
  task: {
    title: "Título",
    titlePlaceholder: "Ex.: Redigir a página inicial",
    description: "Description",
    optional: "(opcional)",
    assignee: "Atribuído a",
    nobody: "Ninguém",
    priority: "Prioridade",
    priorityLow: "Baixa",
    priorityMedium: "Média",
    priorityHigh: "Alta",
    status: "Estado",
    dueDate: "Prazo",
    cancel: "Cancelar",
    newProject: "Novo projeto",
    newSubtask: "Nova subtarefa",
    createProject: "Criar projeto",
    createSubtask: "Criar subtarefa",
    access: "Acesso ao projeto",
    accessRestricted: "Restrito",
    accessRestrictedDesc: "o criador, os administradores e os membros escolhidos abaixo.",
    accessWorkspace: "Todo o espaço",
    accessWorkspaceDesc: "todos os membros do espaço.",
    allowedMembers: "Membros autorizados (se restrito):",
    projectsList: "Lista dos projetos associados a este espaço.",
    noProjects: "Nenhum projeto. Crie um para começar.",
    subscribe: "Subscrever",
    subscribed: "Subscrito",
    edit: "Editar",
    projectMembers: "Membros do projeto",
    attachToProject: "Mover para dentro de um projeto…",
    unassigned: "Não atribuída",
    noDescription: "Sem descrição.",
    prefixProject: "Projeto",
    prefixTask: "Tarefa",
    viewBoard: "Kanban",
    viewList: "Lista",
    viewTree: "Árvore",
    viewStructure: "Structure",
    viewLabel: "Vista",
    structureDepthLabel: "Níveis apresentados",
    goUp: "Subir",
    treeTaskCol: "Tarefa",
    treeOpenSubtasks: "Subtarefas por concluir",
    treeOpenSubSubtasks: "Sub-subtarefas por concluir",
    noTasks: "Nenhuma tarefa",
    dropHere: "Largue uma tarefa aqui",
    subtaskWord: "subtarefa",
    subtasksWord: "subtarefas",
    dragToReorder: "Arraste para reordenar",
    showMore: "Mostrar mais",
    showLess: "Mostrar menos",
    attachments: "Anexos",
    addSubtask: "Adicionar uma subtarefa",
    save: "Guardar",
    deleteHint: "Eliminar esta tarefa definitivamente.",
    subscribeTitle: "Subscrever",
    unsubscribeTitle: "Cancelar subscrição",
    noTasksInProject: "Nenhuma tarefa neste projeto. Crie a primeira.",
    noSubtasks: "Nenhuma subtarefa.",
    chatEmpty: "Nenhuma mensagem. Inicie a conversa.",
    deleteTaskTitle: "Eliminar a tarefa",
    confirmDelete: "Eliminar?",
    delete: "Eliminar"
  },
  status: {
    TODO: "Por fazer",
    IN_PROGRESS: "Em curso",
    DONE: "Concluído"
  },
  priority: {
    LOW: "Baixa",
    MEDIUM: "Média",
    HIGH: "Alta"
  },
  export: {
    button: "Exportar",
    colName: "Nome",
    colLevel: "Nível",
    colPriority: "Importance",
    colDueDate: "Data de conclusão",
    colAssignee: "Responsável",
    colStatus: "Estado"
  },
  search: {
    open: "Pesquisar",
    close: "Fechar pesquisa",
    placeholder: "Pesquisar por palavra-chave…",
    scope: "Pesquisa em {task} e nos seus subníveis",
    scopeWorkspace: "Pesquisa no espaço {name} e em todo o seu conteúdo",
    history: "Pesquisas recentes",
    historyEmpty: "Nenhuma pesquisa recente",
    results: "{n} resultado(s)",
    noResults: "Nenhum resultado",
    loading: "A pesquisar…",
    typeSubtask: "Subtarefa",
    typeComment: "Discussion",
    typeDecision: "Decisão",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "Olá",
    overview: "Eis uma visão geral do seu trabalho.",
    myTasks: "As minhas tarefas por fazer",
    noMyTasks: "Não tem nenhuma tarefa atribuída de momento.",
    showProjects: "Mostrar os meus projetos",
    myWorkspaces: "Os meus espaços de trabalho",
    newWorkspace: "Novo espaço",
    noWorkspaces: "Nenhum espaço ativo. Crie um para começar.",
    archivedWorkspaces: "Espaços arquivados",
    archivedOn: "Arquivado em",
    unarchive: "Desarquivar",
    delete: "Eliminar",
    projectWord: "projeto",
    projectsWord: "projetos",
    memberWord: "membro",
    membersWord: "membros",
    welcomeTitle: "Bem-vindo ao getRIDA 🎉",
    welcomeDesc: "Para começar, crie o seu primeiro espaço de trabalho. Escolherá primeiro um plano e, depois, poderá adicionar projetos, tarefas e colaboradores.",
    createFirst: "Criar o meu espaço"
  },
  profile: {
    back: "Início",
    title: "O meu perfil",
    photo: "Photo",
    identity: "Identidade",
    tabLogin: "Início de sessão",
    language: "Idioma",
    email: "Endereço de email",
    password: "Palavra-passe",
    savedProfile: "Perfil atualizado.",
    passwordChanged: "Palavra-passe alterada.",
    emailSent: "Email de confirmação enviado para o novo endereço. Clique na ligação recebida para validar.",
    emailChanged: "O seu endereço de email foi alterado com sucesso.",
    notifications: "Notifications",
    notifSaved: "Preferências de notificação guardadas.",
    photoChoose: "Escolher uma foto",
    photoChange: "Alterar a foto",
    photoHint: "JPEG, PNG ou WebP. Máximo de 2 MB.",
    photoSave: "Guardar",
    photoSaving: "A guardar…",
    photoRemove: "Remover",
    photoAlt: "Pré-visualização da foto"
  },
  members: {
    list: "Lista dos membros associados a este espaço.",
    listAdminNote: "Apenas os administradores do espaço podem adicionar membros",
    seatUsage: "{used} / {max} licenças reservadas",
    perMemberCost: "Cada membro ativo: {price} / mês",
    billedUserMonthWarning: "Os primeiros {free} utilizadores são gratuitos. A partir daí, cada membro adicionado conta como um utilizador-mês faturado ao preço normal, mesmo que fique ativo apenas por um breve momento e mesmo que seja desativado logo a seguir.",
    invite: "Convidar um membro",
    you: "(você)",
    deactivated: "desativado",
    creator: "(criador)",
    modify: "Editar",
    doneEditing: "Concluir",
    back: "Voltar",
    roleUser: "Utilizador",
    roleAdmin: "Administrador",
    pendingInvitations: "Convites pendentes",
    expired: "Expirado",
    pendingExpires: "Pendente · expira em",
    cancel: "Cancelar",
    resend: "Reenviar",
    invitationSent: "Foi enviado um email de convite para",
    memberAdded: "Membro adicionado diretamente ao espaço:",
    emailLabel: "Email da pessoa",
    emailPlaceholder: "pessoa@exemplo.pt",
    emailHint: "Se já tiver conta, é adicionada de imediato. Caso contrário, recebe um email a convidá-la a criar a sua conta.",
    roleLabel: "Função",
    roleHint: "Um administrador pode convidar, desativar e gerir as funções dos membros.",
    sendInvitation: "Enviar o convite",
    reactivate: "Reativar",
    deactivate: "Desativar"
  },
  workspace: {
    prefix: "Espaço:",
    archive: "Arquivar",
    administration: "Administration",
    administrationDesc: "Gerir este espaço de trabalho.",
    adminEnoughAdmins: "Considere manter vários administradores neste espaço: assim, continua a poder ser gerido mesmo que um deles fique indisponível.",
    tabPlan: "Plano",
    tabAccess: "Acesso",
    tabIdentity: "Identidade",
    tabUsage: "Consumo",
    tabBilling: "Faturação",
    tabGuide: "Manual de utilização",
    adminMode: "Modo de administração",
    exitAdmin: "Sair do modo de administração",
    exit: "Sair",
    archiveSectionTitle: "Arquivo",
    archiveSectionDesc: "Arquivar oculta o espaço sem eliminar os seus dados. Depois de arquivado, pode ser restaurado ou eliminado definitivamente.",
    archivedBanner: "Este espaço está arquivado — oculto da sua lista ativa.",
    archiveWarning: "Os espaços arquivados serão eliminados ao fim de um mês.",
    archiveConfirmQuestion: "Confirmar o arquivo deste espaço?",
    archiveConfirm: "Sim, arquivar",
    archiveCancel: "Cancelar",
    archivedConfirmation: "Este espaço está arquivado; pode encontrá-lo e reativá-lo na página inicial.",
    unarchive: "Desarquivar",
    deletePermanently: "Eliminar definitivamente",
    followedDesc: "As tarefas deste espaço que subscreveu (👁).",
    followedEmpty: "Não segue nenhuma tarefa neste espaço.",
    eventsDesc: "As alterações recentes nas tarefas deste espaço que subscreveu, da mais recente para a mais antiga.",
    eventsEmpty: "Nenhum evento neste espaço.",
    discussionsDesc: "As discussões das tarefas deste espaço com uma mensagem recebida enquanto estava subscrito.",
    discussionsEmpty: "Nenhuma discussão neste espaço.",
    notFollowing: "(já não seguida)",
    rename: "Mudar o nome do espaço",
    renameSave: "Validar",
    renameCancel: "Cancelar",
    renameEmpty: "Introduza um nome."
  },
  identity: {
    desc: "Informações da empresa associada a este espaço.",
    legalName: "Denominação social",
    siret: "SIRET",
    vatNumber: "N.º de IVA intracomunitário",
    addressLine1: "Morada",
    postalCode: "Código postal",
    city: "Cidade",
    country: "País",
    contactEmail: "Email de contacto",
    phone: "Telefone",
    optional: "(opcional)",
    save: "Guardar",
    saved: "Informações guardadas."
  },
  usage: {
    desc: "Utilização deste espaço em comparação com os limites do respetivo plano.",
    plan: "Plano",
    changePlan: "Alterar a subscrição",
    applyChange: "Validar a alteração",
    cancel: "Cancelar",
    maxSeatsLive: "Máximo de licenças permitidas: {seats}",
    currentMembersLive: "Membros ativos: {n}",
    capRequired: "Indique um limite de orçamento para este plano pago.",
    seatsOverWarning: "Com os seus {m} membro(s) atualmente ativos, o seu limite mínimo deveria ser de {min} para o plano selecionado. Aumente o limite, reduza o plano ou remova utilizadores ativos.",
    seatsOverWarningFree: "O plano FREE está limitado a {seats} utilizador(es), mas tem {m} membro(s) ativo(s). Mude para um plano pago ou remova utilizadores ativos.",
    seatsOk: "Definições válidas — {seats} licenças permitidas para {m} membro(s) ativo(s).",
    planErrorCapUnset: "Para mudar para {plan}, defina primeiro um limite de orçamento que cubra os seus {n} membro(s), abaixo.",
    planErrorSeatLimit: "Os seus {n} membro(s) excederiam o limite atual no plano {plan}. Aumente o limite abaixo (ou reduza o número de membros).",
    planRecapDesc: "O seu plano atual e o que inclui.",
    capChosen: "Escolheu o seguinte limite: {cap} por mês.",
    capChosenEditPrefix: "Escolheu o seguinte limite:",
    capChosenEditSuffix: "€ por mês",
    capMonthlyLabel: "Limite mensal de pagamento",
    perMonth: "por mês",
    usersMax: "{n} utilizadores no máximo",
    usersMaxUnlimited: "Utilizadores ilimitados",
    includes: "Incluído neste plano",
    members: "Membros",
    projects: "Projetos",
    storage: "Armazenamento",
    perUser: "por utilizador",
    pendingInvites: "Convites pendentes",
    unlimited: "ilimitado",
    nearLimit: "Está a aproximar-se do limite do seu plano para: {items}. Considere atualizar a subscrição.",
    pendingPlanNotice: "Alteração para {plan} registada: será tida em conta no próximo processamento noturno.",
    activatePlan: "Ativar o plano",
    activateImmediateNote: "O plano entra em vigor imediatamente, assim que o limite estiver definido e o cartão registado.",
    planErrorNoCard: "Para ativar {plan}, registe primeiro um cartão de pagamento abaixo."
  },
  billingInfo: {
    title: "Como funciona a faturação",
    intro: "O seu espaço é faturado consoante a utilização: só paga pelas pessoas que o utilizam e mantém o controlo do montante.",
    budgetTitle: "Define o seu limite de orçamento",
    budgetBody: "Num plano pago, não é imposto nenhum limite de licenças. Para evitar surpresas, define você próprio um montante mensal máximo: este traduz-se num número máximo de licenças faturadas. Enquanto este limite não estiver definido, não é possível adicionar novos membros. Pode aumentá-lo ou reduzi-lo a qualquer momento.",
    points: [
      {
        title: "Uma fatura por mês",
        body: "Somamos o seu consumo do mês e uma única fatura liquida-o posteriormente. Nada é debitado no momento em que adiciona um membro."
      },
      {
        title: "A unidade: o utilizador-mês",
        body: "Qualquer pessoa que tenha tido uma licença, ainda que por um instante no mês, conta como uma unidade, ao preço normal (sem proporcionalidade). Um mesmo utilizador conta apenas uma vez, mesmo que seja adicionado e removido várias vezes."
      },
      {
        title: "Os 5 primeiros são gratuitos",
        body: "Uma franquia de 5 utilizadores aplica-se a todos os planos: só paga os utilizadores a partir do sexto. Uma equipa de 5 pessoas ou menos não paga nada."
      },
      {
        title: "Os preços",
        body: "Gratuito: 0 €. PRO: 3 € por utilizador e por mês, acima do 5.º. BUSINESS: 6 € por utilizador e por mês, acima do 5.º."
      },
      {
        title: "Plano gratuito",
        body: "Até 5 membros, sem qualquer fatura. Acima disso, mude para um plano pago."
      },
      {
        title: "Rodar a sua equipa",
        body: "Desativar um membro liberta imediatamente uma licença: pode adicionar outro sem exceder o seu limite."
      },
      {
        title: "Sempre avisado antes de pagar",
        body: "A cada adição, indicamos o impacto na fatura e o orçamento restante. Um resumo está sempre disponível para consulta e um email avisa-o alguns dias antes do vencimento."
      },
      {
        title: "Pagamento",
        body: "É necessário um cartão válido nos planos pagos. Em caso de falha de pagamento, será lembrado e dispõe de um prazo para regularizar; os seus dados nunca são eliminados."
      }
    ],
    notActive: "A faturação ainda não está ativada: esta página descreve o seu funcionamento.",
    estimateTitle: "Custo estimado do mês em curso",
    estimateAmount: "{amount} este mês",
    estimateUsers: "{n} utilizador(es) faturado(s) até ao momento",
    estimateHint: "Estimativa neste momento; pode aumentar se novos membros ficarem ativos até ao fim do mês.",
    estimateFree: "Plano gratuito: nenhum montante é faturado.",
    paymentTitle: "Método de pagamento",
    paymentNoCard: "Nenhum cartão registado para o débito das faturas mensais.",
    paymentCardOnFile: "Há um cartão registado; as faturas mensais são debitadas automaticamente nesse cartão.",
    paymentAdd: "Registar um cartão",
    paymentUpdate: "Alterar o cartão",
    paymentHint: "É redirecionado para a página segura do Stripe; nenhum dado do cartão passa pelo getRIDA.",
    paymentRemove: "Remover o cartão",
    paymentRemoveWarning: "Se remover o cartão, o espaço poderá ser bloqueado em caso de fatura por pagar (uma fatura não paga suspende o espaço)."
  },
  billing: {
    planChangePending: "A alteração do seu plano será tida em conta esta noite."
  },
  invoices: {
    listTitle: "Faturas",
    currentCycleRow: "Mês em curso",
    ongoing: "em curso",
    usersCount: "{n} utilizador(es) faturado(s)",
    estimatedAmount: "{amount} estimado",
    viewDetail: "Ver detalhe",
    backToBilling: "Voltar à faturação",
    currentCycleTitle: "Mês em curso",
    invoiceTitle: "Fatura",
    planLabel: "Plano",
    amountLabel: "Montante",
    amountEstimatedLabel: "Montante estimado",
    usersLabel: "Utilizadores faturados",
    statusLabel: "Estado",
    statusPending: "Pendente",
    statusPaid: "Paga",
    statusOverdue: "Em atraso",
    due: "Vencimento em {date}",
    pay: "Pagar esta fatura",
    payPageTitle: "Pagamento da fatura",
    paySimulation: "Demonstração: o pagamento é simulado. Nenhum montante é debitado — o pagamento por cartão será ligado ao Stripe posteriormente.",
    payIntro: "Confirme o pagamento desta fatura.",
    payConfirm: "Pagar {amount}",
    payCancel: "Cancelar",
    lateFeeNotice: "Qualquer atraso de pagamento implica juros de mora à taxa legal em vigor, bem como uma indemnização fixa de 40 € por custos de cobrança (clientes profissionais).",
    currentEstimateNote: "Estimativa neste momento: o montante definitivo é apurado no fecho do mês.",
    usersSectionTitle: "Utilizadores ativos no período",
    franchiseNote: "Os primeiros {free} utilizadores estão incluídos gratuitamente: {billed} faturado(s) em {active} ativo(s).",
    empty: "Nenhum utilizador ativo neste período.",
    anonymized: "Conta anonimizada",
    stillActive: "ainda ativo"
  },
  suspended: {
    title: "Espaço suspenso",
    adminLead: "Uma ou mais faturas mensais estão vencidas e por pagar. A fatura do mês anterior tem de ser liquidada para restabelecer o acesso da sua equipa: pague-a diretamente abaixo para reativar o espaço de imediato.",
    memberLead: "O acesso a este espaço está temporariamente suspenso: a fatura do mês anterior não foi paga. Um administrador do espaço tem de a liquidar para restabelecer o acesso — contacte um deles abaixo.",
    invoicesTitle: "Faturas vencidas",
    overdueSince: "vencida desde {date}",
    pay: "Pagar",
    adminsTitle: "Administradores a contactar"
  },
  documents: {
    projectDocuments: "Documentos do projeto",
    taskDocuments: "Documents",
    emptyProject: "Nenhum documento neste projeto.",
    emptyTask: "Nenhum documento associado a esta tarefa.",
    upload: "Carregar",
    attachFromProject: "Anexar um documento do projeto",
    detach: "Desanexar",
    detachTitle: "Desanexar desta tarefa",
    add: "Adicionar um documento"
  },
  projectMembers: {
    title: "Membros do projeto",
    backToProject: "Voltar ao projeto",
    creator: "Criador",
    creatorAccessNote: "Acesso total (criador do projeto).",
    membersTitle: "Membros",
    roleAdmin: "Administrador",
    roleMember: "Membro",
    promote: "Promover a administrador",
    demote: "Despromover",
    remove: "Remover",
    addTitle: "Adicionar membros",
    addButton: "Adicionar",
    addEmpty: "Todos os membros do espaço já têm acesso ao projeto.",
    visibilityTitle: "Acesso ao projeto",
    currentlyRestricted: "Projeto restrito aos membros abaixo.",
    currentlyOpen: "Este projeto está aberto a todo o espaço.",
    openToWorkspace: "Abrir a todo o espaço",
    restrict: "Restringir aos membros",
    ownerRescue: "Adicionar-me como administrador",
    ownerRescueHint: "É proprietário do espaço, mas não administrador deste projeto."
  },
  decisions: {
    projectDecisions: "Decisões do projeto",
    projectDecisionsDesc: "As decisões marcadas como «decisão de projeto» em todas as tarefas deste projeto.",
    noProjectDecisions: "Ainda não há decisões de projeto.",
    inTask: "em",
    taskDecisionsTop: "Decisões desta tarefa",
    taskDecisions: "Decisões",
    add: "Adicionar",
    noDecisions: "Nenhuma decisão para esta tarefa.",
    unmarkTitle: "Remover a elevação ao nível do projeto",
    markTitle: "Elevar esta decisão ao nível do projeto",
    projectDecision: "Decisão de projeto",
    markProjectDecision: "Marcar como decisão de projeto",
    deleteTitle: "Eliminar esta decisão",
    delete: "Eliminar"
  },
  comments: {
    placeholder: "Escreva uma mensagem… @ menção, $ documento.",
    save: "Guardar",
    send: "Comentar",
    cancel: "Cancelar",
    edit: "Editar",
    edited: "(editado)",
    editedOn: "Editado em"
  },
  followers: {
    none: "Ninguém segue esta tarefa de momento.",
    countOne: "1 pessoa segue esta tarefa.",
    countMany: "{n} pessoas seguem esta tarefa.",
    addPerson: "Adicionar uma pessoa…",
    add: "Adicionar",
    you: "você"
  },
  activity: {
    none: "Nenhuma atividade de momento.",
    created: "criou esta tarefa",
    statusChanged: "alterou o estado:",
    priorityChanged: "alterou a prioridade:",
    dueSet: "definiu o prazo para {date}",
    dueRemoved: "removeu o prazo",
    dueChanged: "alterou o prazo: {from} → {to}",
    unassigned: "removeu a atribuição",
    reassigned: "reatribuiu de {from} para {to}",
    assigned: "atribuiu a {name}",
    renamed: "mudou o nome: «{from}» → «{to}»",
    descriptionChanged: "alterou a descrição",
    subtaskAdded: "adicionou a subtarefa «{name}»",
    subtaskRemoved: "eliminou a subtarefa «{name}»",
    commentAdded: "escreveu uma mensagem na discussão",
    mentioned: "mencionou {name} na discussão",
    someone: "alguém",
    modified: "alterou a tarefa",
    mentionedYou: "mencionou-o na discussão",
    updatedTask: "atualizou esta tarefa",
    updatedTaskWith: "atualizou esta tarefa:",
    and: "e",
    aspectStatus: "estado",
    aspectPriority: "prioridade",
    aspectDueDate: "prazo",
    aspectAssigned: "atribuição",
    aspectTitle: "título",
    aspectDescription: "description",
    aspectSubtaskAdded: "subtarefa adicionada",
    aspectSubtaskRemoved: "subtarefa eliminada",
    followerAdded: "adicionou-o como seguidor",
    decisionAdded: "adicionou uma decisão",
    documentAdded: "adicionou o documento «{name}»",
    reparented: "moveu esta tarefa: {from} → {to}",
    reparentedTo: "moveu esta tarefa para debaixo de {to}",
    promotedToProject: "transformou esta tarefa em projeto: {from} → {to}",
    promotedToProjectTo: "transformou esta tarefa no projeto {to}",
    attachedToProject: "subordinou este projeto a outro: {from} → {to}",
    attachedToProjectTo: "subordinou este projeto a {to}"
  },
  hierarchy: {
    editToggle: "Editar a hierarquia",
    editDone: "Concluir",
    editingBanner: "Modo de edição da hierarquia",
    promote: "Subir um nível",
    promoteShort: "Subir",
    promoteToProjectTitle: "Transformar em projeto (cria um novo projeto autónomo)",
    promoteToProjectAdminOnly: "Apenas um administrador do projeto pode transformar esta tarefa em projeto",
    attach: "Subordinar a outra tarefa",
    attachShort: "Subordinar",
    attachToProjectShort: "Descer",
    attachNoSibling: "Nenhuma tarefa do mesmo nível disponível",
    attachPickSibling: "Subordinar a…",
    confirmTitle: "Mover na hierarquia",
    subtreeFollows: "As eventuais subtarefas acompanham a mudança.",
    confirmMove: "Mover",
    moving: "A mover…"
  },
  promoteToProject: {
    title: "Transformar em projeto",
    intro: "Esta tarefa passa a ser um projeto autónomo. As suas subtarefas acompanham-na e formam esse novo projeto. As pessoas abaixo tornam-se membros do mesmo; poderá adicionar outras depois.",
    backToTask: "Voltar à tarefa",
    alertTitle: "Está a criar um novo projeto",
    alertBody: "Esta tarefa sai do projeto «{project}» e passa a ser um projeto autónomo, com os seus próprios membros e as suas próprias regras de acesso, que gerirá separadamente.",
    membersTitle: "Membros do novo projeto",
    roleAdmin: "Administrador",
    roleMember: "Membro",
    warningTitle: "Nota",
    warningRestricted: "As pessoas que viam estas tarefas apenas através do projeto atual, sem serem responsáveis por elas, deixarão de ter acesso depois de o projeto ser separado.",
    warningWorkspace: "O projeto atual está aberto a todo o espaço: após a transformação, só as pessoas listadas acima verão estas tarefas. Os outros membros do espaço perderão a visibilidade das mesmas.",
    confirmButton: "Transformar em projeto",
    confirming: "A transformar…"
  },
  attachToProject: {
    title: "Mover este projeto para debaixo de outro projeto",
    backToProject: "Voltar ao projeto",
    intro: "«{source}» passará a ser uma subparte de «{target}». O seu acesso deixará de depender dos seus próprios membros e passará a depender dos do projeto de destino.",
    pickIntro: "Escolha o projeto sob o qual colocar «{project}». Só são propostos os projetos que administra neste espaço.",
    pickEmpty: "Nenhum projeto de destino disponível: tem de ser administrador de outro projeto deste espaço.",
    pickSelect: "Escolher",
    targetLabel: "Projeto de destino",
    changeTarget: "Alterar o projeto de destino",
    workspaceNoticeTitle: "Nota",
    workspaceNoticeBody: "«{source}» estava aberto a todo o espaço. Depois de colocado sob «{target}», deixa de estar: passa a seguir o acesso de «{target}».",
    blockersTitle: "Mudança bloqueada: algumas pessoas perderiam o acesso",
    blockersBody: "As pessoas abaixo têm acesso a «{source}» (responsáveis, membros ou criador), mas não a «{target}». Esta mudança retirar-lhes-ia o acesso. Adicione-as primeiro a «{target}» ou remova-as de «{source}» e tente novamente.",
    blockerReason: "sem acesso a «{target}»",
    exposureTitle: "A equipa do projeto de destino vai descobrir este projeto",
    exposureBody: "Ao colocar «{source}» sob «{target}», as pessoas abaixo — que têm acesso a «{target}», mas ainda não a «{source}» — passarão a ver todo o seu conteúdo.",
    exposureEmpty: "Ninguém novo ganhará acesso: a equipa do projeto de destino já tem acesso a este projeto.",
    confirmButton: "Mover este projeto",
    confirming: "A mover…",
    blockedHint: "Botão desativado enquanto houver pessoas que perderiam o acesso.",
    errNotAProject: "Apenas um projeto (tarefa raiz) pode ser colocado sob outro projeto.",
    errTargetNotProject: "O projeto de destino não foi encontrado ou não é um projeto.",
    errCycle: "Não é possível colocar um projeto sob si próprio.",
    errCrossWorkspace: "Os dois projetos têm de pertencer ao mesmo espaço de trabalho.",
    errNotProjectAdmin: "Tem de ser administrador do projeto de origem e do projeto de destino.",
    errBlocked: "Mudança impossível: algumas pessoas perderiam o acesso. Resolva os bloqueios e tente novamente."
  },
  events: {
    title: "Eventos",
    desc: "As alterações recentes nas tarefas que segue (👁), da mais recente para a mais antiga. Siga uma tarefa para ver as suas atualizações aparecerem aqui.",
    empty: "Nenhum evento de momento. Siga uma tarefa para ser informado das suas alterações.",
    hideMine: "Ocultar as minhas ações"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "Nenhuma discussão. Siga uma tarefa ou escreva uma mensagem para ver discussões aparecerem aqui."
  },
  filters: {
    reset: "Repor os filtros"
  },
  sort: {
    by: "Ordenar por",
    asc: "Crescente",
    desc: "Decrescente",
    task: {
      echeance: "Prazo",
      priorite: "Prioridade",
      titre: "Título",
      creation: "Data de criação",
      statut: "Estado",
      assigne: "Atribuído a"
    },
    discussion: {
      activite: "Última atividade",
      creation: "Data de criação",
      titre: "Título"
    },
    event: {
      date: "Date",
      titre: "Título"
    }
  },
  descriptionReveal: {
    show: "Mostrar a descrição",
    hide: "Ocultar a descrição",
    more: "Mostrar mais",
    less: "Mostrar menos"
  },
  newWorkspace: {
    back: "Início",
    title: "Novo espaço de trabalho",
    nameLabel: "Nome do espaço",
    namePlaceholder: "Ex.: Equipa de Marketing",
    planLabel: "Plano",
    planHint: "Poderá alterá-lo mais tarde na administração do espaço.",
    planStep: "Escolha o seu plano",
    create: "Criar o espaço"
  },
  deleteWorkspace: {
    title: "Eliminar o espaço",
    warning: "Esta ação é irreversível. A eliminação de «{name}» implica a eliminação definitiva de todo o seu conteúdo:",
    projects: "Projetos",
    subtasks: "Subtarefas",
    members: "Membros",
    pendingInvitations: "Convites pendentes",
    lossWarning: "Todas as tarefas e todos os projetos acima serão perdidos, sem possibilidade de recuperação.",
    confirmPrompt: "Para confirmar, escreva o nome do espaço:",
    deleting: "A eliminar…",
    deleteButton: "Eliminar este espaço definitivamente"
  },
  documentPage: {
    file: "Ficheiro",
    maxSize: "Máximo de 10 MB.",
    dropHint: "Arraste um ficheiro para aqui ou escolha um",
    simpleName: "Nome simplificado",
    optional: "(opcional)",
    namePlaceholder: "Por predefinição: o nome do ficheiro",
    upload: "Carregar",
    rename: "Mudar o nome",
    deleteConfirm: "Eliminar este documento? Será removido de todas as tarefas associadas.",
    delete: "Eliminar",
    download: "Transferir",
    uploadedBy: "Carregado por",
    uploadedOn: "Data de carregamento",
    size: "Tamanho",
    linkedTasks: "Ações associadas",
    noLinks: "Este documento não está associado a nenhuma tarefa.",
    cancel: "Cancelar",
    newTitle: "Adicionar um documento",
    tabFile: "Carregar um ficheiro",
    tabLink: "Adicionar uma ligação",
    linkUrl: "Endereço (URL)",
    urlPlaceholder: "https://exemplo.com/documento",
    linkNamePlaceholder: "Por predefinição: o endereço do site",
    addLink: "Adicionar a ligação",
    openInNewTab: "Abrir",
    openLink: "Abrir a ligação",
    linkLabel: "Ligação",
    newDesc: "O documento será adicionado aos documentos do projeto e associado a «{title}».",
    attachTitle: "Anexar um documento",
    attachDesc: "Documentos do projeto a associar a «{title}».",
    attachEmpty: "Nenhum documento disponível neste projeto. Carregue um a partir da tarefa.",
    attach: "Anexar",
    unitBytes: "B",
    unitKb: "KB",
    unitMb: "MB"
  },
  profileForms: {
    save: "Guardar",
    currentEmail: "Endereço atual:",
    newEmail: "Novo endereço de email",
    currentPassword: "Palavra-passe atual",
    emailChangeHint: "Será enviado um email de confirmação para o novo endereço; a alteração só produz efeito depois de clicar na ligação recebida.",
    sendConfirmation: "Enviar a confirmação",
    newPassword: "Nova palavra-passe",
    confirmNewPassword: "Confirmar a nova palavra-passe",
    changePassword: "Alterar a palavra-passe",
    confirmPassword: "Confirmar a palavra-passe",
    createAndJoin: "Criar a minha conta e aderir"
  },
  invitePage: {
    unavailable: "Convite indisponível",
    expired: "Esta ligação de convite expirou. Peça à pessoa que lhe envie outra.",
    invalid: "Esta ligação de convite é inválida ou já foi utilizada.",
    goToLogin: "Ir para o início de sessão",
    invitesYou: "convida-o a aderir ao espaço",
    createToAccept: "Crie a sua conta para aceitar.",
    alreadyAccount: "Já tem uma conta getRIDA — adira ao espaço e, depois, inicie sessão.",
    join: "Aderir ao espaço",
    loggedInAs: "Tem sessão iniciada com a conta {name}.",
    signOutToContinue: "Para aderir a «{workspace}» com {email}, termine primeiro a sessão.",
    signOutAndContinue: "Terminar sessão e continuar"
  },
  forgotPassword: {
    title: "Palavra-passe esquecida",
    desc: "Introduza o seu endereço de email: se existir uma conta, receberá uma ligação para redefinir a sua palavra-passe.",
    emailLabel: "Email",
    submit: "Enviar a ligação",
    sent: "Se existir uma conta para este endereço, acabou de ser enviado um email com uma ligação de redefinição. Não se esqueça de verificar a pasta de spam.",
    backToLogin: "Voltar ao início de sessão",
    unavailable: "Ligação indisponível",
    invalid: "Esta ligação de redefinição é inválida ou já foi utilizada.",
    expired: "Esta ligação de redefinição expirou. Peça uma nova.",
    resetTitle: "Nova palavra-passe",
    resetDesc: "Escolha uma nova palavra-passe para {email}.",
    newPassword: "Nova palavra-passe",
    confirmPassword: "Confirmar a palavra-passe",
    resetSubmit: "Redefinir a palavra-passe"
  },
  confirmEmail: {
    unavailable: "Ligação indisponível",
    expired: "Esta ligação de confirmação expirou. Repita o pedido a partir do seu perfil.",
    invalid: "Esta ligação é inválida ou já foi utilizada.",
    prompt: "Confirme a alteração do seu endereço de email para",
    confirmButton: "Confirmar o meu novo email"
  },
  membersPage: {
    title: "Membros",
    invite: "Convidar um membro",
    resent: "Foi reenviado um email de convite para {email}.",
    you: "(você)",
    owner: "Proprietário",
    member: "Membro",
    pendingInvitations: "Convites pendentes",
    expired: "Expirado",
    pendingExpires: "Pendente · expira em",
    resend: "Reenviar",
    cancel: "Cancelar"
  },
  email: {
    changeSubject: "Confirme o seu novo endereço de email getRIDA",
    changeBody: "Olá {name},\n\nFoi feito, na sua conta getRIDA, um pedido de alteração do endereço de email para «{newEmail}». Para o validar, clique na ligação abaixo:\n\n{url}\n\nEsta ligação expira em {expires}.\n\nSe não foi você que fez este pedido, ignore este email: o seu endereço atual permanece inalterado.\n\n— A equipa getRIDA",
    inviteSubject: "{inviter} convida-o a aderir a «{workspace}» no getRIDA",
    inviteBody: "Olá,\n\n{inviter} convida-o a colaborar no espaço de trabalho «{workspace}» no getRIDA. Para criar a sua conta e aderir, clique na ligação abaixo:\n\n{url}\n\nEsta ligação expira em {expires}.\n\nSe não é a pessoa em causa, ignore simplesmente este email.\n\n— A equipa getRIDA",
    inviteAcceptedSubject: "{member} aderiu a «{workspace}» no getRIDA",
    inviteAcceptedBody: "Olá {inviter},\n\n{member} ({email}) aceitou o seu convite e aderiu ao espaço de trabalho «{workspace}» no getRIDA.\n\nPode encontrá-lo entre os membros do espaço:\n\n{url}\n\n— A equipa getRIDA",
    addedSubject: "{inviter} adicionou-o a «{workspace}» no getRIDA",
    addedBody: "Olá,\n\n{inviter} adicionou-o ao espaço de trabalho «{workspace}» no getRIDA. Já tem acesso:\n\n{url}\n\nSe não é a pessoa em causa, ignore simplesmente este email.\n\n— A equipa getRIDA",
    resetSubject: "Redefinição da sua palavra-passe getRIDA",
    resetBody: "Olá {name},\n\nFoi feito um pedido de redefinição da palavra-passe da sua conta getRIDA. Para escolher uma nova palavra-passe, clique na ligação abaixo:\n\n{url}\n\nEsta ligação expira em {expires}.\n\nSe não foi você que fez este pedido, ignore este email: a sua palavra-passe atual permanece inalterada.\n\n— A equipa getRIDA",
    notifyMentionSubject: "{actor} mencionou-o em «{task}»",
    notifyMentionBody: "Olá {name},\n\n{actor} mencionou-o na discussão da tarefa «{task}» ({workspace}) no getRIDA.",
    notifyAssignedSubject: "Foi-lhe atribuída uma tarefa: «{task}»",
    notifyAssignedBody: "Olá {name},\n\n{actor} atribuiu-lhe a tarefa «{task}» ({workspace}) no getRIDA.",
    notifyFollowerSubject: "Passou a seguir «{task}»",
    notifyFollowerBody: "Olá {name},\n\n{actor} adicionou-o como seguidor da tarefa «{task}» ({workspace}) no getRIDA. A partir de agora, receberá as respetivas atualizações.",
    notifyUpdateSubject: "Atividade em «{task}»",
    notifyUpdateBody: "Olá {name},\n\n{actor} {detail} — tarefa «{task}» ({workspace}) no getRIDA.",
    notifyFooter: "—\nGerir as suas preferências de notificação: {manage}\n\n— A equipa getRIDA",
    notifyCtaTask: "Ver a tarefa",
    notifyManageLabel: "Gerir as suas preferências de notificação",
    digestSubject: "O seu resumo de atividade getRIDA",
    digestIntro: "Olá {name},\n\nEis as novidades nas tarefas que segue desde o seu último resumo:",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "—\nRecebe este resumo porque segue estas tarefas.\nGerir as suas preferências de notificação: {manage}\n\n— A equipa getRIDA"
  },
  notifications: {
    intro: "Escolha como o getRIDA o avisa por email. A leitura na aplicação cancela os emails pendentes: um membro ativo quase não recebe nada.",
    emailEnabled: "Receber notificações por email",
    channelInstant: "Imediato",
    channelDigest: "Resumo",
    channelOff: "Nunca",
    digestCadence: "Frequência do resumo",
    digestCadenceHint: "Agrupa as notificações «Resumo» num único email.",
    digestDaily: "Uma vez por dia",
    digestHourly: "De hora a hora",
    categories: {
      mentions: {
        label: "Menções (@eu)",
        hint: "Quando é mencionado numa discussão."
      },
      assignments: {
        label: "Tarefas que me dizem respeito",
        hint: "Atribuição ou adição como seguidor de uma tarefa."
      },
      discussions: {
        label: "Discussões das tarefas seguidas",
        hint: "Novas mensagens, exceto menções."
      },
      taskChanges: {
        label: "Alterações das tarefas seguidas",
        hint: "Estado, prazo, prioridade, título, subtarefas…"
      },
      dueReminders: {
        label: "Lembretes de prazo",
        hint: "À aproximação do prazo de uma tarefa que lhe está atribuída."
      }
    }
  },
  theme: {
    darkMode: "Modo escuro"
  },
  shortcuts: {
    title: "Atalhos de teclado",
    primary: "Ação principal",
    edit: "Editar",
    cancel: "Cancelar / fechar",
    close: "Fechar"
  },
  appError: {
    title: "Ocorreu um erro",
    desc: "Não foi possível apresentar a página. Isto acontece por vezes logo após uma atualização: recarregue a página para obter a versão mais recente.",
    reload: "Recarregar a página"
  },
  budgetCap: {
    title: "Limite de orçamento mensal",
    hint: "Num plano pago, define você próprio um montante mensal máximo. Licenças permitidas = este limite ÷ preço por utilizador. Enquanto não estiver definido, não é possível adicionar membros.",
    label: "Limite mensal (€)",
    save: "Guardar o limite",
    current: "Limite: {amount} / mês → {seats} licenças permitidas",
    active: "{n} membro(s) ativo(s)",
    unsetWarning: "Limite não definido: defina-o para poder adicionar membros.",
    unitNote: "Preço unitário: {price} por utilizador e por mês."
  },
  landing: {
    signIn: "Aceder à minha conta",
    signUp: "Registar-se",
    openApp: "Abrir o meu espaço",
    nav: {
      advantages: "Vantagens",
      comparatif: "Comparação",
      pricing: "Preços",
      faq: "FAQ"
    },
    heroTitle: "A sua ferramenta colaborativa de gestão de projetos",
    heroSubtitle: "Projetos, tarefas, discussões e decisões no mesmo local — para toda a equipa, sem pagar o preço máximo.",
    heroPrimary: "Começar gratuitamente",
    heroNoCard: "Sem cartão bancário",
    trustEu: "Alojado na Europa",
    trustLangs: "15 idiomas",
    trustStorage: "Armazenamento incluído",
    advantagesTitle: "Porquê o getRIDA",
    advFloorTitle: "Preço mínimo",
    advFloorDesc: "Utilizadores a baixo custo e armazenamento incluído, dentro de limites: um preço o mais próximo possível do custo real.",
    advSovTitle: "Soberania",
    advSovDesc: "Os seus dados são alojados na Europa, sob o seu controlo e exportáveis a qualquer momento.",
    advSimpleTitle: "Simplicidade",
    advSimpleDesc: "Subtarefas aninhadas, vistas de lista e quadro, discussões e decisões reunidas.",
    advMultiTitle: "Multilingue",
    advMultiDesc: "Interface em francês, inglês, espanhol, alemão e italiano, com uma preferência por utilizador.",
    offersTitle: "Planos simples",
    offersSubtitle: "Preço fixo por utilizador, sem descontos por volume.",
    franchiseBanner: "Os seus primeiros {free} utilizadores são gratuitos — só paga os seguintes.",
    priceAboveFranchise: "por utilizador acima de {free}",
    billingMonthly: "Mensal",
    billingYearly: "Anual",
    billingYearlyNote: "2 meses oferecidos",
    perMonth: "/ utilizador / mês",
    perYear: "/ utilizador / ano",
    upTo: "Até",
    perUser: "/ utilizador",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "Utilizadores",
    rowStorage: "Armazenamento",
    rowSpecifics: "Incluído",
    freePrice: "0 €",
    freeSeats: "até 5",
    freeStorage: "2 GB",
    freeSpec: "O essencial para começar",
    proSeats: "Ilimitados",
    proStorage: "5 GB / utilizador",
    proSpec: "Teste gratuito de 1 mês",
    businessSeats: "Ilimitados",
    businessStorage: "20 GB / utilizador",
    businessSpec: "SSO, SLA, suporte dedicado",
    freeCta: "Criar um espaço",
    proCta: "Experimentar o Pro",
    businessCta: "Contacte-nos",
    offersFootnote: "Armazenamento incluído, com salvaguardas além da quota.",
    faqTitle: "Perguntas frequentes",
    faq1Q: "O que cobre o armazenamento gratuito?",
    faq1A: "Cada plano inclui um volume de armazenamento para os seus documentos e anexos. Além da quota, aplicam-se salvaguardas — os seus dados continuam acessíveis.",
    faq2Q: "Onde são alojados os meus dados?",
    faq2A: "Na Europa. Mantém o controlo dos seus dados e pode exportá-los a qualquer momento.",
    faq3Q: "Posso cancelar a qualquer momento?",
    faq3A: "Sim. Os planos pagos não têm fidelização; pode voltar ao plano gratuito quando quiser.",
    faq4Q: "Posso experimentar sem pagar?",
    faq4A: "Sim: o plano Free é gratuito e sem cartão bancário, e o plano Pro oferece um teste gratuito de um mês.",
    faq5Q: "Como funciona a faturação?",
    faq5A: "Paga por utilizador ativo e por mês — mas os seus primeiros {free} utilizadores continuam gratuitos em todos os planos. Além disso, só os utilizadores adicionais são faturados, ao preço do plano escolhido.",
    finalTitle: "Crie o seu espaço em poucos minutos",
    finalSubtitle: "Gratuito para começar, sem cartão bancário.",
    finalCta: "Começar gratuitamente",
    footerTagline: "A gestão de projetos ao preço do armazenamento.",
    footerLegal: "Aviso legal",
    footerTerms: "Termos de utilização",
    footerPrivacy: "Privacidade",
    footerCompare: "Comparações",
    compareCta: "Compare o getRIDA com Asana, monday.com, Trello, Notion e ClickUp",
    footerRights: "Todos os direitos reservados."
  },
  emailDomains: {
    title: "Acesso por domínio de email",
    desc: "Limite o acesso a este espaço às pessoas cujo endereço de email pertença a determinados domínios (por exemplo, os colaboradores de uma mesma empresa). Deixe em branco para não impor qualquer restrição.",
    label: "Domínios autorizados",
    placeholder: "acme.com, acme.pt",
    hint: "Separe os domínios por vírgula. Apenas conta a parte depois do «@» (os subdomínios não estão incluídos).",
    nonCompliantTitle: "Membros atuais não abrangidos",
    nonCompliantDesc: "Estes membros já aderiram ao espaço e não são removidos. A regra aplica-se a novos convites e a alterações de endereço de email.",
    save: "Guardar",
    saved: "Restrição guardada."
  },
  errors: {
    emailDomainNotAllowed: "Este endereço de email não pertence a um domínio autorizado para este espaço.",
    emailDomainBlockedByWorkspace: "Alteração impossível: o espaço «{workspace}» só autoriza determinados domínios de email e este novo endereço não faz parte deles.",
    emailDomainExcludesSelf: "Não pode definir uma lista de domínios que exclua o seu próprio endereço de email.",
    invalidData: "Dados inválidos.",
    firstNameMin: "O nome próprio deve ter pelo menos 2 caracteres.",
    emailInvalid: "Endereço de email inválido.",
    passwordMin8: "A palavra-passe deve ter pelo menos 8 caracteres.",
    accountExists: "Já existe uma conta com este endereço de email.",
    passwordRequired: "Palavra-passe obrigatória.",
    invalidCredentials: "Credenciais inválidas.",
    taskNotFoundOrDenied: "Tarefa não encontrada ou acesso negado.",
    chooseFile: "Escolha um ficheiro.",
    fileTooLarge: "Ficheiro demasiado grande (máximo de 10 MB).",
    nameRequired: "O nome é obrigatório.",
    documentNotFound: "Documento não encontrado.",
    accessDenied: "Acesso negado.",
    decisionEmpty: "A decisão não pode estar vazia.",
    documentNotInProject: "Documento não encontrado neste projeto.",
    imageFormat: "Formato não suportado (JPEG, PNG ou WebP).",
    imageTooLarge: "Imagem demasiado pesada (máximo de 2 MB).",
    noPhotoToCrop: "Nenhuma foto para recortar. Escolha primeiro uma imagem.",
    currentPasswordRequired: "Palavra-passe atual obrigatória.",
    newPasswordMin8: "A nova palavra-passe deve ter pelo menos 8 caracteres.",
    passwordsMismatch: "As duas palavras-passe não coincidem.",
    userNotFound: "Utilizador não encontrado.",
    currentPasswordIncorrect: "Palavra-passe atual incorreta.",
    sameEmail: "Este já é o seu endereço atual.",
    passwordIncorrect: "Palavra-passe incorreta.",
    emailTaken: "Este endereço de email já está a ser utilizado.",
    linkInvalid: "Ligação inválida.",
    linkInvalidOrUsed: "Ligação inválida ou já utilizada.",
    linkExpired: "Esta ligação expirou.",
    emailNowUsed: "Este endereço de email está agora a ser utilizado por outra conta.",
    titleRequired: "O título é obrigatório.",
    cannotMoveProject: "Um projeto não pode ser movido na hierarquia.",
    moveNoop: "A tarefa já se encontra neste local.",
    moveInvalid: "Mudança impossível.",
    moveCrossProject: "Mudança impossível: sairia do projeto.",
    moveIntoDescendant: "Não é possível subordinar uma tarefa a uma das suas próprias subtarefas.",
    alreadyProject: "Esta tarefa já é um projeto.",
    notFirstLevelTask: "Apenas uma tarefa de primeiro nível pode ser transformada em projeto.",
    notProjectAdmin: "Apenas um administrador do projeto pode transformar uma das suas tarefas em projeto.",
    pseudoRequired: "O pseudónimo deve ter pelo menos 2 caracteres.",
    pseudoTooLong: "O pseudónimo não deve exceder 30 caracteres.",
    parentNotFound: "Tarefa principal não encontrada.",
    accessDeniedProject: "Acesso negado a este projeto.",
    workspaceMissing: "Espaço de trabalho em falta.",
    noWorkspaceAccess: "Não tem acesso a este espaço de trabalho.",
    assigneeMustBeMember: "A pessoa atribuída deve ser membro do espaço de trabalho.",
    taskNotFound: "Tarefa não encontrada.",
    nameMin2: "O nome deve ter pelo menos 2 caracteres.",
    workspaceNameTooLong: "O nome não deve exceder 80 caracteres.",
    ownerOnly: "Apenas o proprietário pode efetuar esta ação.",
    adminOnly: "Apenas um administrador pode efetuar esta ação.",
    workspaceNotFound: "Espaço de trabalho não encontrado.",
    archiveFirst: "Arquive primeiro o espaço antes de o eliminar.",
    nameMismatch: "O nome introduzido não corresponde. Eliminação cancelada.",
    legalNameMin: "A denominação social deve ter pelo menos 2 caracteres.",
    siretInvalid: "O SIRET deve ter 14 dígitos.",
    alreadyMember: "Esta pessoa já é membro do espaço.",
    seatLimitReached: "O limite de orçamento foi atingido: não é possível adicionar um membro. Aumente o limite no separador Faturação.",
    budgetCapUnset: "Defina primeiro um limite de orçamento mensal (separador Faturação) antes de adicionar membros.",
    storageQuotaExceeded: "Quota de armazenamento atingida para este plano: não é possível adicionar este ficheiro.",
    invitationQuotaExceeded: "Número máximo de convites pendentes atingido para este plano.",
    urlRequired: "Indique um endereço (URL).",
    urlInvalid: "Endereço inválido. Utilize uma ligação http(s).",
    urlTooLong: "Endereço demasiado longo (máximo de 2048 caracteres).",
    invitationInvalid: "Convite inválido ou já utilizado.",
    invitationExpired: "Este convite expirou.",
    cannotCloseOne: "Não é possível concluir: 1 subtarefa por concluir.",
    cannotCloseMany: "Não é possível concluir: {n} subtarefas por concluir.",
    cannotDeleteOne: "Não é possível eliminar: esta tarefa tem 1 subtarefa. Elimine-a primeiro.",
    cannotDeleteMany: "Não é possível eliminar: esta tarefa tem {n} subtarefas. Elimine-as primeiro.",
    commentRequired: "A resposta não pode estar vazia.",
    commentTooLong: "A resposta não deve exceder 2000 caracteres.",
    reasonRequired: "O motivo deve ter pelo menos 3 caracteres.",
    reasonTooLong: "O motivo não deve exceder 500 caracteres."
  },
  ideas: {
    title: "Ideias",
    desc: "Proponha uma ideia de melhoria e vote nas dos outros. Apenas o seu pseudónimo é apresentado.",
    new: "Nova ideia",
    empty: "Ainda não há ideias. Proponha a primeira!",
    titleField: "Título",
    titlePlaceholder: "Ex.: Adicionar um modo escuro aos relatórios",
    bodyField: "Description",
    bodyPlaceholder: "Explique a sua ideia em poucas palavras…",
    optional: "(opcional)",
    pseudoField: "Pseudónimo",
    pseudoPrompt: "Escolha um pseudónimo: é este que é apresentado, nunca o seu nome real.",
    pseudoPlaceholder: "Ex.: Raposa Esperta",
    create: "Publicar a ideia",
    cancel: "Cancelar",
    vote: "Dar um gosto",
    voted: "Retirar o meu gosto",
    votesAria: "{n} gosto(s)",
    showDescription: "Mostrar a descrição",
    hideDescription: "Ocultar a descrição",
    by: "proposto por {pseudo}",
    delete: "Eliminar",
    deleteConfirm: "Eliminar esta ideia definitivamente?",
    sortLabel: "Ordenar",
    sortVotes: "Gostos",
    sortRecent: "Mais recentes",
    sortOldest: "Mais antigas",
    filterLabel: "Mostrar",
    filterAll: "Todas",
    filterMine: "As minhas ideias",
    filterOthers: "Exceto as minhas",
    yourPseudo: "O seu pseudónimo: {pseudo}.",
    pseudoEditProfile: "Pode ser alterado no seu perfil.",
    status: {
      EN_ATTENTE: "Pendente",
      A_LETUDE: "Em análise",
      IMPLEMENTEE: "Implementada",
      ECARTEE: "Rejeitada"
    },
    teamResponse: "Resposta da equipa"
  },
  superadmin: {
    title: "Administração da plataforma",
    desc: "Gestão transversal: ideias dos utilizadores e estatísticas.",
    tabIdeas: "Ideias",
    tabStats: "Estatísticas",
    ideaGone: "Ideia não encontrada.",
    ideasEmpty: "Ainda não há ideias.",
    votesLabel: "{n} gosto(s)",
    statusHeading: "Estado",
    responsesHeading: "Respostas da equipa (públicas)",
    noResponses: "Nenhuma resposta publicada.",
    responsePlaceholder: "Resposta oficial, visível para todos os utilizadores…",
    addResponse: "Publicar a resposta",
    deleteResponse: "Eliminar",
    deleteResponseConfirm: "Eliminar esta resposta?",
    tabRecovery: "Cobrança",
    recoveryEmpty: "Nenhum espaço a cobrar.",
    recoveryActive: "Ativo (fatura vencida)",
    suspendedSince: "Suspenso em {date}",
    unpaidInvoices: "Faturas por pagar",
    noUnpaidInvoices: "Nenhuma fatura por pagar.",
    overdue: "vencida",
    dueAt: "vencimento {date}",
    markPaid: "Marcar como paga",
    markPaidConfirm: "Confirmar: marcar esta fatura como paga?",
    reopenHeading: "Reabrir sem pagamento",
    reopenReasonPlaceholder: "Motivo da reabertura (obrigatório)…",
    reopenSubmit: "Reabrir o espaço",
    reopenConfirm: "Reabrir este espaço sem pagamento?",
    workspaceGone: "Espaço não encontrado.",
    notSuspended: "Este espaço não está suspenso.",
    statsUsersTotal: "Total de utilizadores",
    statsWorkspacesTotal: "Espaços de trabalho",
    statsUsersPerMonth: "Criações de utilizadores por mês",
    statsUsersPerMonthNote: "Por data de registo, últimos 12 meses.",
    statsWorkspacesByPlan: "Espaços por plano",
    statsMonthCol: "Mês",
    statsCountCol: "Número",
    statsPlanCol: "Plano",
    statsEmpty: "Sem dados.",
    detailBack: "← Voltar às estatísticas",
    detailEmpty: "Nenhum resultado.",
    usersListTitle: "Utilizadores",
    usersListMonthTitle: "Registados em {month}",
    colName: "Nome",
    colEmail: "Email",
    colRegistered: "Registado em",
    colMembers: "Membros ativos",
    colCreated: "Criado em"
  },
  discovery: {
    menuToggle: "Modo de descoberta",
    menuOpenSettings: "Definições do modo de descoberta",
    settingsTitle: "Modo de descoberta",
    settingsIntro: "A ajuda à primeira utilização: uma visita guiada de boas-vindas e, depois, balões «?» nas funcionalidades principais. Pode ser desativado a qualquer momento.",
    settingsToggle: "Ativar o modo de descoberta",
    replayTour: "Rever a visita de boas-vindas",
    badgeLabel: "Ajuda",
    progress: "{current}/{total}",
    gotIt: "Percebi",
    dismiss: "Não mostrar novamente",
    tour: {
      skip: "Saltar",
      next: "Seguinte",
      back: "Anterior",
      done: "Concluir",
      step: "Passo {current} de {total}",
      endNote: "O modo de descoberta continua ativo — procure os «?» para saber mais.",
      steps: {
        welcome: {
          title: "Bem-vindo",
          body: "Este é o seu espaço getRIDA. Em 4 passos, descubra o essencial."
        },
        create: {
          title: "Criar",
          body: "Crie um projeto e, depois, tarefas — e subtarefas, sem limite de profundidade."
        },
        organize: {
          title: "Organizar",
          body: "Atribua, defina prazos, estabeleça prioridades. A ficha da tarefa reúne tudo."
        },
        visualize: {
          title: "Visualizar",
          body: "Alterne entre a vista de Quadro e a vista de Lista; reordene na hierarquia."
        },
        collaborate: {
          title: "Colaborar",
          body: "Convide os seus colegas e escolha quem tem acesso a cada projeto."
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "Projetos e tarefas",
        body: "Um projeto contém tarefas; uma tarefa pode ter subtarefas, sem limite de profundidade."
      },
      "nouvelle-tache": {
        title: "Adicionar uma tarefa",
        body: "Crie uma tarefa aqui, dê-lhe um título e, depois, preencha a respetiva ficha."
      },
      "sous-tache": {
        title: "Subtarefas",
        body: "Divida uma tarefa em subtarefas para acompanhar o progresso passo a passo."
      },
      assigner: {
        title: "Atribuir",
        body: "Atribua a tarefa a um membro: ele encontra-a na sua lista."
      },
      echeance: {
        title: "Prazo",
        body: "Defina uma data limite; as tarefas em atraso são assinaladas."
      },
      priorite: {
        title: "Prioridade",
        body: "Indique a importância para que a equipa saiba por onde começar."
      },
      description: {
        title: "Description",
        body: "A primeira linha é apresentada num relance; «Mostrar mais» revela o resto."
      },
      vues: {
        title: "Mudar de vista",
        body: "Alterne entre a vista de Quadro (kanban) e a vista de Lista, consoante a sua forma de trabalhar."
      },
      reordonner: {
        title: "Reorganizar",
        body: "No modo de edição, arraste uma tarefa para a reordenar ou altere o seu nível com Subir / Descer."
      },
      inviter: {
        title: "Convidar um membro",
        body: "Adicione os seus colegas por email. Acima de 5 utilizadores, o espaço passa para um plano pago."
      },
      acces: {
        title: "Controlo de acesso",
        body: "Escolha quem vê este projeto: todo o espaço ou apenas os membros convidados."
      },
      idees: {
        title: "Ideias",
        body: "Proponha e vote em ideias de melhoria, separadas das tarefas do dia a dia."
      },
      facturation: {
        title: "Plano e faturação",
        body: "Acompanhe o seu plano, os utilizadores faturados e as suas faturas."
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "Partilha externa",
    sectionDesc: "Dê acesso a este documento fora do espaço, através de uma ligação segura.",
    toggleLabel: "Partilhar através de uma ligação",
    warning: "Qualquer pessoa com esta ligação poderá ver e transferir este documento, sem conta.",
    linkLabel: "Ligação de partilha",
    copy: "Copiar",
    copied: "Ligação copiada",
    regenerate: "Regenerar",
    regenerateConfirm: "Regenerar a ligação? A ligação anterior deixará de funcionar imediatamente.",
    publicTitle: "Documento partilhado",
    publicSubtitle: "Documento partilhado",
    publicView: "Abrir",
    publicDownload: "Transferir",
    publicFootnote: "Este documento foi partilhado consigo através do getRIDA.",
  },
};

export default pt;
