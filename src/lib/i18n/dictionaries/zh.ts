// Dictionnaire ZH — généré depuis zh.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const zh: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "语言",
    yes: "是",
    no: "否"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — 团队项目与任务管理",
        description: "getRIDA 将项目、任务、讨论与决策汇聚一处，服务整个团队。数据托管于欧洲，支持 15 种语言，价格亲民。免费开始使用。"
      },
      login: {
        title: "登录 — getRIDA",
        description: "登录你的 getRIDA 工作区，与团队一起管理项目、任务、讨论和决策。"
      },
      signup: {
        title: "创建账户 — getRIDA",
        description: "免费创建你的 getRIDA 工作区，把团队的项目、任务与决策汇聚一处。无需信用卡。"
      },
      comparatifAsana: {
        title: "getRIDA 对比 Asana",
        description: "选 getRIDA 还是 Asana？比较价格、欧洲托管、功能与数据主权。免费试用，无需信用卡。"
      },
      comparatifMonday: {
        title: "getRIDA 对比 monday.com",
        description: "选 getRIDA 还是 monday.com？比较每席位价格、欧洲托管、功能与数据主权。免费试用，无需信用卡。"
      },
      comparatifTrello: {
        title: "getRIDA 对比 Trello",
        description: "选 getRIDA 还是 Trello？比较价格、欧洲托管、子任务、视图与数据主权。免费试用，无需信用卡。"
      },
      comparatifNotion: {
        title: "getRIDA 对比 Notion",
        description: "选 getRIDA 还是 Notion？比较价格、欧洲托管、开箱即用的任务管理与数据主权。免费试用，无需信用卡。"
      },
      comparatifClickup: {
        title: "getRIDA 对比 ClickUp",
        description: "选 getRIDA 还是 ClickUp？比较价格、欧洲托管、易用性与数据主权。免费试用，无需信用卡。"
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "将 getRIDA 与 Asana、monday.com、Trello、Notion 和 ClickUp 对比：价格、欧洲托管、数据主权与功能。免费开始使用。"
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "对比",
      otherTitle: "其他对比",
      eyebrow: "对比",
      heroTitle: "项目管理，只需存储的价格——且托管于欧洲。",
      ctaTry: "免费试用 getRIDA",
      ctaSee: "查看对比",
      trust: [
        "托管于欧洲",
        "15 种语言",
        "无需信用卡",
        "含存储空间"
      ],
      tableEyebrow: "逐项对比",
      tableTitle: "getRIDA 对比 {rival}，逐项分析",
      colCriterion: "对比项",
      colAdvantage: "优势方",
      advEqual: "持平",
      rows: [
        {
          key: "prix",
          label: "每用户价格",
          getrida: "价格亲民，前几位用户免费"
        },
        {
          key: "hebergement",
          label: "数据托管",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "数据主权与导出",
          getrida: "数据由你掌控，随时可导出"
        },
        {
          key: "sousTaches",
          label: "嵌套子任务",
          getrida: "支持，可无限嵌套"
        },
        {
          key: "discussions",
          label: "讨论与决策",
          getrida: "原生集成到项目中"
        },
        {
          key: "vues",
          label: "高级视图（时间线、项目组合）",
          getrida: "列表视图与看板视图"
        },
        {
          key: "automatisations",
          label: "自动化与集成",
          getrida: "生态较小"
        },
        {
          key: "langues",
          label: "界面语言",
          getrida: "15种语言"
        }
      ],
      whyTitle: "为什么选择 getRIDA 而不是 {rival}？",

      pickGetridaTitle: "选择 getRIDA",
      pickIf: "如果……",
      pickGetrida: [
        "你想要核心功能而不付高价，从第一位用户起就是如此。",
        "你看重欧洲托管与数据主权。",
        "你更喜欢一款把任务、讨论与决策汇聚一处的简洁工具。",
        "你的团队使用多种语言（法语、英语、西班牙语、德语、意大利语）。"
      ],
      faqEyebrow: "常见问题",
      faqTitle: "换工具之前",
      finalTitle: "几分钟即可试用 getRIDA",
      finalSub: "免费开始，无需信用卡。数据在欧洲，团队用自己的语言。",
      finalCtaCreate: "创建我的工作区",
      finalCtaDiscover: "了解 getRIDA"
    },
    overview: {
      heroTitle: "getRIDA 与主流项目管理工具的较量",
      heroSub: "在真正重要的方面比较 getRIDA 与 Asana、monday.com、Trello、Notion 和 ClickUp：价格、欧洲托管、数据主权、功能与语言。",
      intro: "用一张表让 getRIDA 与市场主流工具同台对比。我们秉持公正：竞品更出色的地方，我们照实标注。想了解某款应用的细节，点击各列即可前往其专属页面。",
      tableTitle: "getRIDA 对比主流工具",
      advLegend: "琥珀色圆点：竞品在该项上胜出。",
      selector: {
        label: "将 getRIDA 对比",
        slot2: "第 2 款工具",
        slot3: "第 3 款工具"
      },
      winBadge: "优势",
      winLegend: "绿色：该项上表现最佳的工具。",
      footnote: "本对比仅供参考；事实与价格于 2026 年 11 月 24 日对照各厂商官方信息核实，可能会发生变化（促销、按地区显示的币种）。所列各产品均为其所属公司的商标。"
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "Asana 是一个扎实的选择。但如果你的团队想要核心功能而不付高价，希望数据在欧洲，并拥有 15 种语言的界面，那么 getRIDA 正适合你。",
        intro: "getRIDA 与 Asana 目标一致：把团队的项目、任务和交流汇聚一处。Asana 面向大型组织和高级工作流；getRIDA 面向想要一款简洁、自主、价格可控工具的团队。下面坦诚地说说各自的胜处。",
        cells: {
          prix: "最多 2 位用户免费；之后 Starter 每用户每月 10.99 美元、Advanced 24.99 美元（按年计费）",
          hebergement: "默认在美国；欧盟数据驻留（法兰克福）为 Enterprise+ 的可选项",
          souverainete: "可导出，数据默认在欧盟之外",
          sousTaches: "支持",
          discussions: "任务上的评论",
          vues: "时间线、甘特图、项目组合、日历",
          automatisations: "高级规则与庞大的集成目录",
          langues: "13种语言"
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
        h1: "getRIDA，托管于欧洲的 Asana 替代方案",

        why: "Asana 是为大型组织和高级工作流而打造的。如果你的团队主要想把任务、讨论和决策汇聚在一起，又不愿支付高昂费用，getRIDA 直奔重点：首批用户免费，之后采用保底价格，子任务支持无限层级嵌套，数据托管于欧洲。你在简洁和数据主权上的所得，正是 Asana 用许多团队从不使用的功能来收费的部分。",

        pickRivalTitle: "选择 Asana",
        pickRival: [
          "你是拥有复杂工作流的大型组织。",
          "你需要高级的时间线、项目组合和工作量视图。",
          "强大的自动化是你流程的核心。",
          "你依赖庞大的第三方集成生态。"
        ],
        faq: [
          {
            q: "我能从 Asana 迁移我的项目吗？",
            a: "可以。你重建项目、导入任务，再邀请团队。你的数据始终可随时导出，没有锁定。"
          },
          {
            q: "getRIDA 真的更便宜吗？",
            a: "getRIDA 按用户统一计价，且前几位用户免费。对小团队而言，账单明显低于 Asana 的付费套餐。"
          },
          {
            q: "离开 Asana 会失去什么？",
            a: "最高级的视图、部分自动化和庞大的集成目录。如果这些对你至关重要，Asana 仍是不错的选择——我们宁愿如实相告。"
          }
        ],
        footnote: "本对比仅供参考；Asana 价格以美元计、按年计费（来源 asana.com）。Asana 为其所属公司的商标。"
      },
      monday: {
        name: "monday.com",
        heroSub: "monday.com 是一个功能强大、极其可视化的平台。但如果你想要核心功能而不按席位付高价，希望数据在欧洲、账单可预期，那么 getRIDA 直奔重点。",
        intro: "monday.com 是一款多面手式的「Work OS」，可通过其市场无限定制。getRIDA 走的是相反路线：一款简洁、自主、价格亲民的工具，面向想要高效推进、不愿搭建复杂系统的团队。下面直接上对比。",
        cells: {
          prix: "最多 2 个席位免费；之后（Work Management 套餐）Basic 每席位每月 9 欧元、Standard 12 欧元、Pro 19 欧元（按年计费，3 席位起）",
          hebergement: "默认在美国；提供欧盟数据区域（法兰克福）",
          souverainete: "可导出；严格的欧盟数据驻留仅限托管于欧盟的 Enterprise（Standard/Pro：数据可能离开欧盟）",
          sousTaches: "支持，最多 4 级子项",
          discussions: "更新动态与每个条目的评论",
          vues: "看板与表格；Standard 起提供时间线/甘特图和日历",
          automatisations: "自动化与集成按每月操作次数计量；850+ 应用",
          langues: "15种语言"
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
        h1: "getRIDA，成本可控的 monday.com 替代方案",

        why: "monday.com 以其可定制性吸引人，但按席位计费（最少三个），账单很快就会攀升。getRIDA 让你的首批用户免费，之后采用保底价格，并原生地把任务、讨论和决策汇聚在一起，无需搭建繁复的体系。你的数据始终留在欧洲，可随时导出，而 monday.com 严格的欧盟数据驻留则取决于所选套餐。",

        pickRivalTitle: "选择 monday.com",
        pickRival: [
          "你想要一个极其可视化、高度可定制的平台。",
          "你在同一处为多个业务（项目、CRM、市场营销）提供工具。",
          "高级的时间线、仪表盘和工作量视图是关键。",
          "你倚重庞大的应用与集成市场。"
        ],
        faq: [
          {
            q: "monday.com 不是更全面吗？",
            a: "是的，在功能广度和可定制性上如此。getRIDA 则反其道而行：把核心功能做到极好，无需配置，也没有按席位攀升的成本。"
          },
          {
            q: "用 getRIDA 我会花更少吗？",
            a: "很可能。monday.com 按席位计费且最低 3 席位；getRIDA 前几位用户免费，并采用亲民价格。"
          },
          {
            q: "那我的数据呢？",
            a: "使用 getRIDA，数据默认在欧洲且可随时导出。在 monday.com，欧盟区域虽存在，但完整驻留取决于套餐。"
          }
        ],
        footnote: "本对比仅供参考；monday.com 价格于 2026 年 11 月 24 日核实，按年计费，显示因地区而异（来源 monday.com）。monday.com 为其所属公司的商标。"
      },
      trello: {
        name: "Trello",
        heroSub: "Trello 以看板的简洁见长。但一旦你需要子任务、结构化讨论和欧洲数据，getRIDA 便能接棒，而不会让你升到更高价格档。",
        intro: "Trello（Atlassian 旗下）是最知名的看板工具：卡片、列表，仅此而已——这正是它的优势。getRIDA 面向需要再进一步（子任务、决策、数据主权）、又不想切换到复杂套件的团队。下面说说各自的胜处。",
        cells: {
          prix: "最多 10 个看板/10 位协作者免费；之后 Standard 每用户每月 5 美元、Premium 10 美元、Enterprise 17.50 美元（按年计费）",
          hebergement: "美国；无欧盟数据驻留选项",
          souverainete: "可导出；数据托管于美国",
          sousTaches: "扁平清单，无原生嵌套子任务",
          discussions: "卡片上的评论",
          vues: "人人可用看板；Premium 起提供日历、时间线和表格",
          automatisations: "含 Butler 自动化；200+ Power-Ups 与集成",
          langues: "21种语言"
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
        h1: "getRIDA，兼具子任务与数据主权的 Trello 替代方案",

        why: "Trello 非常适合极简看板，但一旦需要嵌套子任务、结构化讨论或数据留在欧洲，它就显出局限。getRIDA 同样易于上手，同时提供无限层级的子任务嵌套、汇聚于项目中的决策，以及默认的欧洲托管，而且无需提升价格档位。",

        pickRivalTitle: "选择 Trello",
        pickRival: [
          "你的需求完全可用一个简单看板满足。",
          "你想在几分钟内上手，没有学习曲线。",
          "你已经在使用 Atlassian 生态（Jira、Confluence）。",
          "你看重 Trello 市场中众多的 Power-Ups。"
        ],
        faq: [
          {
            q: "Trello 不是更简单吗？",
            a: "就纯看板而言，是的。getRIDA 同样简洁，但补上了 Trello 很快会缺的东西：嵌套子任务，以及汇聚到项目中的讨论与决策。"
          },
          {
            q: "我的数据会在欧洲吗？",
            a: "使用 getRIDA，是的，默认如此。Trello 将数据托管在美国，且不提供欧盟数据驻留。"
          },
          {
            q: "我还能保留我的高级视图吗？",
            a: "Trello 的日历、时间线和表格视图需付费（Premium）。getRIDA 提供列表与看板视图；最高级的视图仍是 Trello 的强项。"
          }
        ],
        footnote: "本对比仅供参考；Trello 价格于 2026 年 11 月 24 日核实，按年计费，以美元计，显示因地区而异（来源 trello.com / atlassian.com）。Trello 为其所属公司的商标。"
      },
      notion: {
        name: "Notion",
        heroSub: "Notion 是一个灵活度罕见的工作空间。但要管理项目，一切都得自己搭建。getRIDA 则一打开就能干活，数据在欧洲，界面支持 15 种语言。",
        intro: "Notion 在文档和自定义数据库方面出色。代价是：项目管理得自己拼凑（子任务、视图、跟踪都要自建）。getRIDA 则在任务和团队方面开箱即用。下面是坦诚的对比。",
        cells: {
          prix: "免费（成员不限）；之后 Plus 每成员每月 9.50 欧元、Business 19.50 欧元",
          hebergement: "默认在美国；欧盟数据驻留（法兰克福）仅限 Enterprise",
          souverainete: "可导出；欧盟数据驻留仅限 Enterprise",
          sousTaches: "需自行配置数据库（子项）",
          discussions: "页面上的评论",
          vues: "表格、列表、看板、日历、画廊、时间线",
          automatisations: "按钮（所有套餐）、基础自动化（付费）、公开 API",
          langues: "22种语言"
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
        h1: "getRIDA，可直接用于项目管理的 Notion 替代方案",

        why: "Notion 是一个出色的工作空间，但项目管理需要你亲手搭建。getRIDA 开箱即用：嵌套子任务、团队跟踪和现成视图，无需自行构建数据库。而且你的数据默认位于欧洲，而 Notion 则把欧盟数据驻留保留给其 Enterprise 套餐。",

        pickRivalTitle: "选择 Notion",
        pickRival: [
          "你想要一个文档空间和自定义数据库。",
          "你喜欢一切自己打造，包括从空白页开始。",
          "团队 wiki 和任务跟踪同样重要。",
          "你愿意自行配置视图和项目跟踪。"
        ],
        faq: [
          {
            q: "Notion 不是已经能做这一切了吗？",
            a: "通过自己搭建，是的。getRIDA 提供开箱即用的任务管理，无需建立数据库或关联关系。"
          },
          {
            q: "Notion 的免费套餐很慷慨，不是吗？",
            a: "是的，成员不限。但要做真正的团队跟踪，自动化和 EU 驻留很快就要升到付费或 Enterprise 套餐。"
          },
          {
            q: "我的数据在欧洲吗？",
            a: "使用 getRIDA，默认如此。在 Notion，欧盟数据驻留（法兰克福）仅限 Enterprise 套餐。"
          }
        ],
        footnote: "本对比仅供参考；Notion 价格于 2026 年 11 月 24 日核实，以欧元显示（来源 notion.com）。Notion 为其所属公司的商标。"
      },
      clickup: {
        name: "ClickUp",
        heroSub: "ClickUp 堆砌功能。getRIDA 则反其道而行：核心功能，立即可用，没有学习曲线，数据在欧洲，价格亲民。",
        intro: "ClickUp 是一款非常完整的一体化工具（任务、文档、白板、目标、聊天）。其丰富也有代价：上手常被认为偏陡。getRIDA 追求自主的简洁。下面说说各自的胜处。",
        cells: {
          prix: "免费（成员不限）；之后 Core 每用户每月 12 美元、Business 25 美元、Max 120 美元（按年计费，美元），另有 Enterprise 按需报价",
          hebergement: "托管于 AWS；欧盟数据驻留（爱尔兰）仅限 Enterprise，不额外收费",
          souverainete: "可导出；欧盟数据驻留仅限 Enterprise",
          sousTaches: "支持，最多 7 级",
          discussions: "评论与内置聊天",
          vues: "非常丰富：列表、看板、日历、甘特图、工作量……",
          automatisations: "原生自动化；1000+ 集成",
          langues: "6种语言（含法语、英语、西班牙语、德语、意大利语）"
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
        h1: "getRIDA，没有复杂度的 ClickUp 替代方案",

        why: "ClickUp 堆叠了大量功能，代价是许多人觉得陡峭的学习曲线。getRIDA 则反其道而行：核心功能即刻可用，子任务支持无限层级嵌套，界面支持 15 种语言，数据从第一天起便留在欧洲，无需层层叠加的档位，也没有复杂度。",

        pickRivalTitle: "选择 ClickUp",
        pickRival: [
          "你想要一款覆盖尽可能多场景的一体化工具。",
          "非常高级的视图（甘特图、工作量）必不可少。",
          "你愿意为功能的丰富而接受更长的上手过程。",
          "你想在同一工具里拥有文档、白板和目标。"
        ],
        faq: [
          {
            q: "ClickUp 不是功能更多吗？",
            a: "是的，多得多。getRIDA 甘于做得更少，但没有复杂性：你的团队可以立即投入使用。"
          },
          {
            q: "用 getRIDA 更便宜吗？",
            a: "对小团队而言，是的：前几位用户免费，价格保持在最低档，不堆叠功能层级。"
          },
          {
            q: "我的数据托管在哪里？",
            a: "使用 getRIDA，默认在欧洲。在 ClickUp，欧盟数据驻留（爱尔兰）仅限 Enterprise 套餐。"
          }
        ],
        footnote: "本对比仅供参考；ClickUp 价格于 2026 年 11 月 24 日核实，按年计费，可能有促销（来源 clickup.com）。ClickUp 为其所属公司的商标。"
      }
    }
  },
  update: {
    available: "有新版本可用。",
    reload: "重新加载",
    later: "稍后"
  },
  auth: {
    loginSubtitle: "登录",
    signupSubtitle: "创建账户",
    firstName: "名字",
    lastName: "姓氏",
    optional: "（可选）",
    email: "Email",
    password: "密码",
    passwordHint: "至少 8 个字符。",
    signIn: "登录",
    createAccount: "创建我的账户",
    noAccount: "还没有账户？",
    signUp: "注册",
    haveAccount: "已有账户？",
    forgotPassword: "忘记密码？",
    backHome: "首页"
  },
  nav: {
    home: "首页",
    tasks: "任务",
    discussions: "Discussions",
    events: "动态",
    ideas: "想法",
    superadmin: "平台管理",
    logout: "退出登录",
    myApps: "我的 getRIDA 应用",
    spaces: "工作区",
    newWorkspace: "新建工作区",
    noProject: "暂无项目"
  },
  pageTitles: {
    login: "登录",
    signup: "注册",
    forgotPassword: "忘记密码",
    resetPassword: "重置密码",
    confirmEmail: "更改邮箱",
    invitation: "Invitation",
    profile: "我的资料",
    tasks: "我的任务",
    discussions: "Discussions",
    events: "动态",
    ideas: "想法",
    newIdea: "新想法",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "项目",
    members: "成员",
    followed: "我关注的任务",
    events: "动态",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "子任务",
    conversation: "Conversation",
    decisions: "决策",
    documents: "Documents",
    subscribers: "关注者",
    activity: "活动"
  },
  task: {
    title: "标题",
    titlePlaceholder: "例如：撰写主页",
    description: "Description",
    optional: "（可选）",
    assignee: "指派给",
    nobody: "无人",
    priority: "优先级",
    priorityLow: "低",
    priorityMedium: "中",
    priorityHigh: "高",
    status: "状态",
    dueDate: "截止日期",
    cancel: "取消",
    newProject: "新建项目",
    newSubtask: "新建子任务",
    createProject: "创建项目",
    createSubtask: "创建子任务",
    access: "项目访问权限",
    accessRestricted: "受限",
    accessRestrictedDesc: "创建者、管理员及下方选定的成员。",
    accessWorkspace: "整个工作区",
    accessWorkspaceDesc: "工作区的所有成员。",
    allowedMembers: "允许的成员（若受限）：",
    projectsList: "本工作区中的项目。",
    noProjects: "暂无项目。创建一个以开始使用。",
    subscribe: "关注",
    subscribed: "已关注",
    edit: "编辑",
    projectMembers: "项目成员",
    attachToProject: "移到某个项目下……",
    unassigned: "未指派",
    noDescription: "暂无描述。",
    prefixProject: "项目",
    prefixTask: "任务",
    viewBoard: "Kanban",
    viewList: "列表",
    viewTree: "树状视图",
    viewStructure: "Structure",
    viewLabel: "视图",
    structureDepthLabel: "显示层级",
    goUp: "返回上级",
    treeTaskCol: "任务",
    treeOpenSubtasks: "未完成的子任务",
    treeOpenSubSubtasks: "未完成的子子任务",
    noTasks: "暂无任务",
    dropHere: "将任务拖放到此处",
    subtaskWord: "子任务",
    subtasksWord: "子任务",
    dragToReorder: "拖动以重新排序",
    showMore: "显示更多",
    showLess: "收起",
    attachments: "附件",
    addSubtask: "添加子任务",
    save: "保存",
    deleteHint: "永久删除此任务。",
    subscribeTitle: "关注",
    unsubscribeTitle: "取消关注",
    noTasksInProject: "此项目中暂无任务。创建第一个吧。",
    noSubtasks: "暂无子任务。",
    chatEmpty: "暂无消息。开始对话吧。",
    deleteTaskTitle: "删除任务",
    confirmDelete: "删除？",
    delete: "删除"
  },
  status: {
    TODO: "待办",
    IN_PROGRESS: "进行中",
    DONE: "已完成"
  },
  priority: {
    LOW: "低",
    MEDIUM: "中",
    HIGH: "高"
  },
  export: {
    button: "导出",
    colName: "名称",
    colLevel: "层级",
    colPriority: "Importance",
    colDueDate: "截止日期",
    colAssignee: "负责人",
    colStatus: "状态"
  },
  search: {
    open: "搜索",
    close: "关闭搜索",
    placeholder: "按关键词搜索……",
    scope: "在 {task} 及其下级中搜索",
    scopeWorkspace: "在 {name} 工作区及其全部内容中搜索",
    history: "最近搜索",
    historyEmpty: "暂无最近搜索",
    results: "{n} 条结果",
    noResults: "无结果",
    loading: "搜索中……",
    typeSubtask: "子任务",
    typeComment: "Discussion",
    typeDecision: "决策",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "你好",
    overview: "这是你工作的概览。",
    myTasks: "我的待办任务",
    noMyTasks: "目前没有指派给你的任务。",
    showProjects: "显示我的项目",
    myWorkspaces: "我的工作区",
    newWorkspace: "新建工作区",
    noWorkspaces: "暂无活跃工作区。创建一个以开始使用。",
    archivedWorkspaces: "已归档工作区",
    archivedOn: "归档于",
    unarchive: "取消归档",
    delete: "删除",
    projectWord: "个项目",
    projectsWord: "个项目",
    memberWord: "位成员",
    membersWord: "位成员",
    welcomeTitle: "欢迎使用 getRIDA 🎉",
    welcomeDesc: "首先，创建你的第一个工作区。你会先选择一个套餐，然后就能添加项目、任务和协作者。",
    createFirst: "创建我的工作区"
  },
  profile: {
    back: "首页",
    title: "我的资料",
    photo: "Photo",
    identity: "身份信息",
    tabLogin: "登录",
    language: "语言",
    email: "电子邮箱",
    password: "密码",
    savedProfile: "资料已更新。",
    passwordChanged: "密码已修改。",
    emailSent: "确认邮件已发送至新邮箱。请点击收到的链接以验证。",
    emailChanged: "你的电子邮箱已成功修改。",
    notifications: "Notifications",
    notifSaved: "通知偏好已保存。",
    photoChoose: "选择照片",
    photoChange: "更换照片",
    photoHint: "JPEG、PNG 或 WebP。最大 2 MB。",
    photoSave: "保存",
    photoSaving: "保存中……",
    photoRemove: "删除",
    photoAlt: "照片预览"
  },
  members: {
    list: "本工作区的成员。",
    listAdminNote: "只有工作区管理员可以添加成员",
    seatUsage: "已占用 {used} / {max} 个席位",
    perMemberCost: "每位活跃成员：{price} / 月",
    billedUserMonthWarning: "前 {free} 位用户免费。超出后，每添加一位成员都计为一个按全价计费的用户月，即便只活跃片刻、即便随后立即停用。",
    invite: "邀请成员",
    you: "（你）",
    deactivated: "已停用",
    creator: "（创建者）",
    modify: "编辑",
    doneEditing: "完成",
    back: "返回",
    roleUser: "用户",
    roleAdmin: "管理员",
    pendingInvitations: "待处理的邀请",
    expired: "已过期",
    pendingExpires: "待处理 · 过期于",
    cancel: "取消",
    resend: "重新发送",
    invitationSent: "邀请邮件已发送至",
    memberAdded: "成员已直接添加到工作区：",
    emailLabel: "该成员的邮箱",
    emailPlaceholder: "person@example.com",
    emailHint: "如果对方已有账户，将立即加入。否则会收到一封邀请邮件，引导其创建账户。",
    roleLabel: "角色",
    roleHint: "管理员可以邀请、停用成员并管理成员角色。",
    sendInvitation: "发送邀请",
    reactivate: "重新启用",
    deactivate: "停用"
  },
  workspace: {
    prefix: "工作区：",
    archive: "归档",
    administration: "Administration",
    administrationDesc: "管理此工作区。",
    adminEnoughAdmins: "请记得为此工作区保留多名管理员：这样即使其中一人无法处理，工作区仍可管理。",
    tabPlan: "套餐",
    tabAccess: "访问权限",
    tabIdentity: "身份信息",
    tabUsage: "用量",
    tabBilling: "计费",
    tabGuide: "使用指南",
    adminMode: "管理模式",
    exitAdmin: "退出管理模式",
    exit: "退出",
    archiveSectionTitle: "归档",
    archiveSectionDesc: "归档会隐藏工作区但不删除其数据。归档后，可将其恢复或永久删除。",
    archivedBanner: "此工作区已归档——已从你的活跃列表中隐藏。",
    archiveWarning: "已归档的工作区将在一个月后被删除。",
    archiveConfirmQuestion: "确认归档此工作区？",
    archiveConfirm: "是，归档",
    archiveCancel: "取消",
    archivedConfirmation: "此工作区已归档，你可以在首页找到并重新启用它。",
    unarchive: "取消归档",
    deletePermanently: "永久删除",
    followedDesc: "此工作区中你已关注（👁）的任务。",
    followedEmpty: "你在此工作区中没有关注任何任务。",
    eventsDesc: "此工作区中你已关注任务的近期变更，从最新到最早。",
    eventsEmpty: "此工作区暂无动态。",
    discussionsDesc: "此工作区中，在你关注期间收到过消息的任务讨论。",
    discussionsEmpty: "此工作区暂无讨论。",
    notFollowing: "（已取消关注）",
    rename: "重命名工作区",
    renameSave: "确定",
    renameCancel: "取消",
    renameEmpty: "请输入名称。"
  },
  identity: {
    desc: "与此工作区关联的公司信息。",
    legalName: "公司名称",
    siret: "SIRET",
    vatNumber: "欧盟增值税号",
    addressLine1: "地址",
    postalCode: "邮政编码",
    city: "城市",
    country: "国家/地区",
    contactEmail: "联系邮箱",
    phone: "电话",
    optional: "（可选）",
    save: "保存",
    saved: "信息已保存。"
  },
  usage: {
    desc: "此工作区的用量与其套餐限额的对比。",
    plan: "套餐",
    changePlan: "更改订阅",
    applyChange: "应用更改",
    cancel: "取消",
    maxSeatsLive: "最大允许席位数：{seats}",
    currentMembersLive: "活跃成员：{n}",
    capRequired: "请为此付费套餐设置预算上限。",
    seatsOverWarning: "以你当前 {m} 位活跃成员计，所选套餐的最低上限应为 {min}。请提高上限、降级套餐或移除活跃用户。",
    seatsOverWarningFree: "FREE 套餐最多 {seats} 位用户，而你有 {m} 位活跃成员。请升级到付费套餐或移除活跃用户。",
    seatsOk: "设置有效——{seats} 个允许席位可容纳 {m} 位活跃成员。",
    planErrorCapUnset: "要切换到 {plan}，请先在下方设置一个可覆盖 {n} 位成员的预算上限。",
    planErrorSeatLimit: "你的 {n} 位成员将超出 {plan} 当前的上限。请在下方提高上限（或减少成员数量）。",
    planRecapDesc: "你当前的套餐及其包含的内容。",
    capChosen: "你已选择以下上限：每月 {cap}。",
    capChosenEditPrefix: "你已选择以下上限：",
    capChosenEditSuffix: "欧元 / 月",
    capMonthlyLabel: "每月付款上限",
    perMonth: "每月",
    usersMax: "最多 {n} 位用户",
    usersMaxUnlimited: "用户数不限",
    includes: "此套餐包含",
    members: "成员",
    projects: "项目",
    storage: "存储空间",
    perUser: "每用户",
    pendingInvites: "待处理的邀请",
    unlimited: "不限",
    nearLimit: "你的套餐在以下方面即将达到限额：{items}。请考虑升级订阅。",
    pendingPlanNotice: "切换到 {plan} 已保存：将在下次夜间处理时生效。",
    activatePlan: "启用套餐",
    activateImmediateNote: "设定预算上限并绑定银行卡后，套餐立即生效。",
    planErrorNoCard: "如需启用 {plan}，请先在下方绑定一张银行卡。"
  },
  billingInfo: {
    title: "计费如何运作",
    intro: "你的工作区按用量计费：你只为使用它的人付费，且金额由你掌控。",
    budgetTitle: "你设定预算上限",
    budgetBody: "付费套餐不设席位限制。为避免任何意外，你可自行设置每月最高金额：它会换算成可计费的最大席位数。在该上限设定之前，无法添加任何新成员。你可以随时提高或降低它。",
    points: [
      {
        title: "每月一张发票",
        body: "我们汇总你当月的用量，并由单张发票事后结算。添加成员的那一刻不会产生任何扣费。"
      },
      {
        title: "计费单位：用户月",
        body: "任何在当月哪怕只占用过片刻席位的人都计为一个单位，按全价计（不按比例折算）。同一用户只计一次，即便多次添加再移除也是如此。"
      },
      {
        title: "前 5 位免费",
        body: "所有套餐均享 5 位用户的免费额度：你只为第 5 位之后的用户付费。5 人及以内的团队无需付费。"
      },
      {
        title: "价格",
        body: "免费：0 欧元。PRO：每用户每月 3 欧元，第 5 位之后。BUSINESS：每用户每月 6 欧元，第 5 位之后。"
      },
      {
        title: "免费套餐",
        body: "最多 5 位成员，完全无发票。超出后，请升级到付费套餐。"
      },
      {
        title: "轮换你的团队",
        body: "停用一位成员会立即释放一个席位：你可以再添加一位而不超出上限。"
      },
      {
        title: "付费前始终有提醒",
        body: "每次添加时，我们都会告知对发票的影响和剩余预算。概要随时可查，并会在到期前几天通过邮件提醒你。"
      },
      {
        title: "付款",
        body: "付费套餐需绑定有效的银行卡。如付款失败，你会收到提醒并有一定时限补缴；你的数据绝不会被删除。"
      }
    ],
    notActive: "计费尚未启用：本页介绍其运作方式。",
    estimateTitle: "本月预计费用",
    estimateAmount: "本月 {amount}",
    estimateUsers: "至今已计费 {n} 位用户",
    estimateHint: "此为当前估算；如本月底前有新成员活跃，金额可能上升。",
    estimateFree: "免费套餐：不收取任何费用。",
    paymentTitle: "支付方式",
    paymentNoCard: "暂无用于扣缴每月发票的绑定银行卡。",
    paymentCardOnFile: "已绑定银行卡；每月发票将自动扣款。",
    paymentAdd: "绑定银行卡",
    paymentUpdate: "更换银行卡",
    paymentHint: "你将被跳转至 Stripe 的安全页面；任何银行卡信息都不会经过 getRIDA。",
    paymentRemove: "解绑银行卡",
    paymentRemoveWarning: "如果解绑银行卡，工作区在账单逾期未付时可能被冻结（未付账单会暂停工作区）。"
  },
  billing: {
    planChangePending: "你的套餐变更将在今晚生效。"
  },
  invoices: {
    listTitle: "发票",
    currentCycleRow: "本月",
    ongoing: "进行中",
    usersCount: "已计费 {n} 位用户",
    estimatedAmount: "预计 {amount}",
    viewDetail: "查看详情",
    backToBilling: "返回计费",
    currentCycleTitle: "本月",
    invoiceTitle: "发票",
    planLabel: "套餐",
    amountLabel: "金额",
    amountEstimatedLabel: "预计金额",
    usersLabel: "已计费用户",
    statusLabel: "状态",
    statusPending: "待处理",
    statusPaid: "已付款",
    statusOverdue: "逾期",
    due: "到期日 {date}",
    pay: "支付此发票",
    payPageTitle: "发票付款",
    paySimulation: "演示：此付款为模拟，不会实际扣款——银行卡付款将在后续接入 Stripe。",
    payIntro: "请确认支付此发票。",
    payConfirm: "支付 {amount}",
    payCancel: "取消",
    lateFeeNotice: "任何逾期付款都将按现行法定利率产生滞纳金，并加收 40 欧元的固定催收费用（企业客户）。",
    currentEstimateNote: "此为当前估算：最终金额在月底结算时确定。",
    usersSectionTitle: "本期活跃用户",
    franchiseNote: "前 {free} 位用户免费包含：{active} 位活跃用户中有 {billed} 位计费。",
    empty: "本期无活跃用户。",
    anonymized: "已匿名化账户",
    stillActive: "仍活跃"
  },
  suspended: {
    title: "工作区已暂停",
    adminLead: "有一张或多张每月发票已到期且未付。必须结清上月发票才能恢复团队的访问：在下方直接付款即可立即重新启用工作区。",
    memberLead: "此工作区的访问已临时暂停：上月发票尚未结清。需由工作区管理员结清才能恢复访问——请在下方联系其中一位。",
    invoicesTitle: "到期发票",
    overdueSince: "自 {date} 起逾期",
    pay: "支付",
    adminsTitle: "可联系的管理员"
  },
  documents: {
    projectDocuments: "项目文档",
    taskDocuments: "Documents",
    emptyProject: "此项目中暂无文档。",
    emptyTask: "此任务未关联任何文档。",
    upload: "上传",
    attachFromProject: "关联项目中的文档",
    detach: "解除关联",
    detachTitle: "从此任务解除关联",
    add: "添加文档"
  },
  projectMembers: {
    title: "项目成员",
    backToProject: "返回项目",
    creator: "创建者",
    creatorAccessNote: "作为项目创建者享有完整访问权限。",
    membersTitle: "成员",
    roleAdmin: "管理员",
    roleMember: "成员",
    promote: "设为管理员",
    demote: "降级",
    remove: "移除",
    addTitle: "添加成员",
    addButton: "添加",
    addEmpty: "工作区的所有成员都已拥有此项目的访问权限。",
    visibilityTitle: "项目访问权限",
    currentlyRestricted: "项目仅限下方成员访问。",
    currentlyOpen: "此项目对整个工作区开放。",
    openToWorkspace: "向整个工作区开放",
    restrict: "仅限指定成员",
    ownerRescue: "将我添加为管理员",
    ownerRescueHint: "你是工作区所有者，但不是此项目的管理员。"
  },
  decisions: {
    projectDecisions: "项目决策",
    projectDecisionsDesc: "此项目所有任务中标记为「项目决策」的决策。",
    noProjectDecisions: "暂无项目决策。",
    inTask: "位于",
    taskDecisionsTop: "此任务的决策",
    taskDecisions: "决策",
    add: "添加",
    noDecisions: "此任务暂无决策。",
    unmarkTitle: "取消提升至项目层级",
    markTitle: "将此决策提升至项目层级",
    projectDecision: "项目决策",
    markProjectDecision: "标记为项目决策",
    deleteTitle: "删除此决策",
    delete: "删除"
  },
  comments: {
    placeholder: "写一条消息…… @ 提及，$ 文档。",
    save: "保存",
    send: "评论",
    cancel: "取消",
    edit: "编辑",
    edited: "（已编辑）",
    editedOn: "编辑于"
  },
  followers: {
    none: "目前还没有人关注此任务。",
    countOne: "1 人正在关注此任务。",
    countMany: "{n} 人正在关注此任务。",
    addPerson: "添加一个人……",
    add: "添加",
    you: "你"
  },
  activity: {
    none: "暂无活动。",
    created: "创建了此任务",
    statusChanged: "更改了状态：",
    priorityChanged: "更改了优先级：",
    dueSet: "将截止日期设为 {date}",
    dueRemoved: "移除了截止日期",
    dueChanged: "修改了截止日期：{from} → {to}",
    unassigned: "取消了指派",
    reassigned: "将指派从 {from} 改为 {to}",
    assigned: "指派给了 {name}",
    renamed: "重命名：「{from}」→「{to}」",
    descriptionChanged: "编辑了描述",
    subtaskAdded: "添加了子任务「{name}」",
    subtaskRemoved: "删除了子任务「{name}」",
    commentAdded: "在讨论中写了一条消息",
    mentioned: "在讨论中提及了 {name}",
    someone: "某人",
    modified: "修改了此任务",
    mentionedYou: "在讨论中提及了你",
    updatedTask: "更新了此任务",
    updatedTaskWith: "更新了此任务：",
    and: "和",
    aspectStatus: "状态",
    aspectPriority: "优先级",
    aspectDueDate: "截止日期",
    aspectAssigned: "指派",
    aspectTitle: "标题",
    aspectDescription: "description",
    aspectSubtaskAdded: "新增子任务",
    aspectSubtaskRemoved: "删除子任务",
    followerAdded: "将你添加为关注者",
    decisionAdded: "添加了一条决策",
    documentAdded: "添加了文档「{name}」",
    reparented: "移动了此任务：{from} → {to}",
    reparentedTo: "将此任务移到了 {to} 下",
    promotedToProject: "将此任务转为项目：{from} → {to}",
    promotedToProjectTo: "将此任务转为项目 {to}",
    attachedToProject: "将此项目归入另一个项目：{from} → {to}",
    attachedToProjectTo: "将此项目归入 {to} 之下"
  },
  hierarchy: {
    editToggle: "编辑层级",
    editDone: "完成",
    editingBanner: "层级编辑模式",
    promote: "上移一级",
    promoteShort: "上移",
    promoteToProjectTitle: "转为项目（创建一个新的独立项目）",
    promoteToProjectAdminOnly: "只有项目管理员才能将此任务转为项目",
    attach: "归入另一个任务下",
    attachShort: "归入",
    attachToProjectShort: "下移",
    attachNoSibling: "没有可用的同级任务",
    attachPickSibling: "归入……之下",
    confirmTitle: "在层级中移动",
    subtreeFollows: "若有子任务，将一并移动。",
    confirmMove: "移动",
    moving: "移动中……"
  },
  promoteToProject: {
    title: "转为项目",
    intro: "此任务将成为一个独立项目。其子任务会随之转移并构成这个新项目。下方的人将成为其成员；你之后还可添加更多。",
    backToTask: "返回任务",
    alertTitle: "你正在创建一个新项目",
    alertBody: "此任务将离开项目「{project}」并成为一个独立项目，拥有自己的成员和自己的访问规则，由你单独管理。",
    membersTitle: "新项目的成员",
    roleAdmin: "管理员",
    roleMember: "成员",
    warningTitle: "请注意",
    warningRestricted: "那些仅通过当前项目查看这些任务、但并不负责它们的人，在项目分离后将不再有访问权限。",
    warningWorkspace: "当前项目对整个工作区开放：转换后，只有上方列出的人才能看到这些任务。工作区的其他成员将失去这一视图。",
    confirmButton: "转为项目",
    confirming: "转换中……"
  },
  attachToProject: {
    title: "将此项目移到另一个项目下",
    backToProject: "返回项目",
    intro: "「{source}」将成为「{target}」的一个组成部分。其访问权限将不再取决于自身成员，而是取决于承接项目的成员。",
    pickIntro: "请选择将「{project}」移至其下的项目。此处仅列出你在本工作区中管理的项目。",
    pickEmpty: "没有可用的承接项目：你必须是本工作区中另一个项目的管理员。",
    pickSelect: "选择",
    targetLabel: "承接项目",
    changeTarget: "更换承接项目",
    workspaceNoticeTitle: "请注意",
    workspaceNoticeBody: "「{source}」原本对整个工作区开放。移到「{target}」之下后便不再如此：它将改为遵循「{target}」的访问权限。",
    blockersTitle: "移动被阻止：部分人员将失去访问权限",
    blockersBody: "下方人员拥有「{source}」的访问权限（负责人、成员或创建者），但没有「{target}」的访问权限。此次移动将使他们失去访问。请先将他们添加到「{target}」，或将其从「{source}」移除，然后重试。",
    blockerReason: "无「{target}」访问权限",
    exposureTitle: "承接项目的团队将看到此项目",
    exposureBody: "将「{source}」移到「{target}」之下后，下方人员——拥有「{target}」访问权限但尚无「{source}」访问权限——将能看到其全部内容。",
    exposureEmpty: "不会有新的人获得访问权限：承接项目的团队已拥有此项目的访问权限。",
    confirmButton: "移动此项目",
    confirming: "移动中……",
    blockedHint: "只要仍有人员将失去访问权限，此按钮即被禁用。",
    errNotAProject: "只有项目（根任务）才能移到另一个项目之下。",
    errTargetNotProject: "承接项目不存在或不是一个项目。",
    errCycle: "无法将项目移到其自身之下。",
    errCrossWorkspace: "两个项目必须属于同一个工作区。",
    errNotProjectAdmin: "你必须同时是源项目和承接项目的管理员。",
    errBlocked: "无法移动：部分人员将失去访问权限。请解决阻止项后重试。"
  },
  events: {
    title: "动态",
    desc: "你所关注（👁）任务的近期变更，从最新到最早。关注一个任务，即可在此看到它的更新。",
    empty: "暂无动态。关注一个任务，以便了解它的变更。",
    hideMine: "隐藏我的操作"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "暂无讨论。关注一个任务或写一条消息，即可在此看到它们。"
  },
  filters: {
    reset: "重置筛选"
  },
  sort: {
    by: "排序方式",
    asc: "升序",
    desc: "降序",
    task: {
      echeance: "截止日期",
      priorite: "优先级",
      titre: "标题",
      creation: "创建日期",
      statut: "状态",
      assigne: "指派给"
    },
    discussion: {
      activite: "最近活动",
      creation: "创建日期",
      titre: "标题"
    },
    event: {
      date: "Date",
      titre: "标题"
    }
  },
  descriptionReveal: {
    show: "显示描述",
    hide: "隐藏描述",
    more: "显示更多",
    less: "收起"
  },
  newWorkspace: {
    back: "首页",
    title: "新建工作区",
    nameLabel: "工作区名称",
    namePlaceholder: "例如：市场营销团队",
    planLabel: "套餐",
    planHint: "你之后可在工作区管理中更改它。",
    planStep: "选择你的套餐",
    create: "创建工作区"
  },
  deleteWorkspace: {
    title: "删除工作区",
    warning: "此操作不可撤销。删除「{name}」将永久删除其全部内容：",
    projects: "项目",
    subtasks: "子任务",
    members: "成员",
    pendingInvitations: "待处理的邀请",
    lossWarning: "上述所有任务和项目都将丢失，无法恢复。",
    confirmPrompt: "请输入工作区名称以确认：",
    deleting: "删除中……",
    deleteButton: "永久删除此工作区"
  },
  documentPage: {
    file: "文件",
    maxSize: "最大 10 MB。",
    dropHint: "将文件拖到此处，或选择一个",
    simpleName: "简化名称",
    optional: "（可选）",
    namePlaceholder: "默认：文件名",
    upload: "上传",
    rename: "重命名",
    deleteConfirm: "删除此文档？它将从所有关联的任务中移除。",
    delete: "删除",
    download: "下载",
    uploadedBy: "上传者",
    uploadedOn: "上传日期",
    size: "大小",
    linkedTasks: "关联的任务",
    noLinks: "此文档未关联任何任务。",
    cancel: "取消",
    newTitle: "添加文档",
    tabFile: "上传文件",
    tabLink: "添加链接",
    linkUrl: "网址（URL）",
    urlPlaceholder: "https://example.com/document",
    linkNamePlaceholder: "默认：网站地址",
    addLink: "添加链接",
    openInNewTab: "打开",
    openLink: "打开链接",
    linkLabel: "链接",
    newDesc: "文档将被添加到项目文档中，并关联到「{title}」。",
    attachTitle: "关联文档",
    attachDesc: "可关联到「{title}」的项目文档。",
    attachEmpty: "此项目中没有可用文档。请从任务中上传一个。",
    attach: "关联",
    unitBytes: "B",
    unitKb: "KB",
    unitMb: "MB"
  },
  profileForms: {
    save: "保存",
    currentEmail: "当前地址：",
    newEmail: "新电子邮箱",
    currentPassword: "当前密码",
    emailChangeHint: "一封确认邮件将发送至新邮箱；更改需在你点击收到的链接后才生效。",
    sendConfirmation: "发送确认",
    newPassword: "新密码",
    confirmNewPassword: "确认新密码",
    changePassword: "修改密码",
    confirmPassword: "确认密码",
    createAndJoin: "创建账户并加入"
  },
  invitePage: {
    unavailable: "邀请不可用",
    expired: "此邀请链接已过期。请对方重新给你发送一份。",
    invalid: "此邀请链接无效或已被使用。",
    goToLogin: "前往登录",
    invitesYou: "邀请你加入工作区",
    createToAccept: "创建你的账户以接受邀请。",
    alreadyAccount: "你已有 getRIDA 账户——加入工作区后登录即可。",
    join: "加入工作区",
    loggedInAs: "你当前以账户 {name} 登录。",
    signOutToContinue: "要以 {email} 加入「{workspace}」，请先退出登录。",
    signOutAndContinue: "退出登录并继续"
  },
  forgotPassword: {
    title: "忘记密码",
    desc: "请输入你的电子邮箱：如果账户存在，你将收到一个用于重置密码的链接。",
    emailLabel: "Email",
    submit: "发送链接",
    sent: "如果此邮箱对应的账户存在，一封含有重置链接的邮件刚刚已发出。请记得查看垃圾邮件。",
    backToLogin: "返回登录",
    unavailable: "链接不可用",
    invalid: "此重置链接无效或已被使用。",
    expired: "此重置链接已过期。请重新申请一个。",
    resetTitle: "新密码",
    resetDesc: "为 {email} 设置一个新密码。",
    newPassword: "新密码",
    confirmPassword: "确认密码",
    resetSubmit: "重置密码"
  },
  confirmEmail: {
    unavailable: "链接不可用",
    expired: "此确认链接已过期。请从你的资料页重新发起请求。",
    invalid: "此链接无效或已被使用。",
    prompt: "请确认将你的电子邮箱更改为",
    confirmButton: "确认我的新邮箱"
  },
  membersPage: {
    title: "成员",
    invite: "邀请成员",
    resent: "邀请邮件已重新发送至 {email}。",
    you: "（你）",
    owner: "所有者",
    member: "成员",
    pendingInvitations: "待处理的邀请",
    expired: "已过期",
    pendingExpires: "待处理 · 过期于",
    resend: "重新发送",
    cancel: "取消"
  },
  email: {
    changeSubject: "确认你的新 getRIDA 电子邮箱",
    changeBody: "你好 {name}，\r\n\r\n你的 getRIDA 账户收到一项将电子邮箱更改为「{newEmail}」的请求。要确认此更改，请点击下方链接：\r\n\r\n{url}\r\n\r\n此链接将于 {expires} 过期。\r\n\r\n如果此请求并非你本人发起，请忽略此邮件：你当前的邮箱保持不变。\r\n\r\n—— getRIDA 团队",
    inviteSubject: "{inviter} 邀请你加入 getRIDA 上的「{workspace}」",
    inviteBody: "你好，\r\n\r\n{inviter} 邀请你在 getRIDA 的工作区「{workspace}」中协作。要创建账户并加入，请点击下方链接：\r\n\r\n{url}\r\n\r\n此链接将于 {expires} 过期。\r\n\r\n如果与你无关，请直接忽略此邮件。\r\n\r\n—— getRIDA 团队",
    inviteAcceptedSubject: "{member} 已加入 getRIDA 上的「{workspace}」",
    inviteAcceptedBody: "你好 {inviter}，\r\n\r\n{member}（{email}）已接受你的邀请，并成功加入 getRIDA 的工作区「{workspace}」。\r\n\r\n你可以在工作区成员中找到他：\r\n\r\n{url}\r\n\r\n—— getRIDA 团队",
    addedSubject: "{inviter} 已将你添加到 getRIDA 上的「{workspace}」",
    addedBody: "你好，\r\n\r\n{inviter} 已将你添加到 getRIDA 的工作区「{workspace}」。你现在即可访问：\r\n\r\n{url}\r\n\r\n如果与你无关，请直接忽略此邮件。\r\n\r\n—— getRIDA 团队",
    resetSubject: "重置你的 getRIDA 密码",
    resetBody: "你好 {name}，\r\n\r\n你的 getRIDA 账户收到一项密码重置请求。要设置新密码，请点击下方链接：\r\n\r\n{url}\r\n\r\n此链接将于 {expires} 过期。\r\n\r\n如果此请求并非你本人发起，请忽略此邮件：你当前的密码保持不变。\r\n\r\n—— getRIDA 团队",
    notifyMentionSubject: "{actor} 在「{task}」中提及了你",
    notifyMentionBody: "你好 {name}，\r\n\r\n{actor} 在 getRIDA 上任务「{task}」（{workspace}）的讨论中提及了你。",
    notifyAssignedSubject: "有一个任务已指派给你：「{task}」",
    notifyAssignedBody: "你好 {name}，\r\n\r\n{actor} 在 getRIDA 上将任务「{task}」（{workspace}）指派给了你。",
    notifyFollowerSubject: "你现在正在关注「{task}」",
    notifyFollowerBody: "你好 {name}，\r\n\r\n{actor} 在 getRIDA 上将你添加为任务「{task}」（{workspace}）的关注者。你今后将收到它的更新。",
    notifyUpdateSubject: "「{task}」上有新活动",
    notifyUpdateBody: "你好 {name}，\r\n\r\n{actor} {detail} —— getRIDA 上任务「{task}」（{workspace}）。",
    notifyFooter: "——\r\n管理你的通知偏好：{manage}\r\n\r\n—— getRIDA 团队",
    notifyCtaTask: "查看任务",
    notifyManageLabel: "管理你的通知偏好",
    digestSubject: "你的 getRIDA 活动摘要",
    digestIntro: "你好 {name}，\r\n\r\n以下是自上次摘要以来，你所关注任务上的新动态：",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "——\r\n你收到此摘要是因为你关注了这些任务。\r\n管理你的通知偏好：{manage}\r\n\r\n—— getRIDA 团队"
  },
  notifications: {
    intro: "选择 getRIDA 以邮件通知你的方式。在应用内查看会取消待发的邮件：活跃的成员几乎不会收到邮件。",
    emailEnabled: "接收邮件通知",
    channelInstant: "即时",
    channelDigest: "摘要",
    channelOff: "从不",
    digestCadence: "摘要频率",
    digestCadenceHint: "将「摘要」类通知汇总为一封邮件。",
    digestDaily: "每天一次",
    digestHourly: "每小时一次",
    categories: {
      mentions: {
        label: "提及（@我）",
        hint: "当有人在讨论中提及你时。"
      },
      assignments: {
        label: "与我相关的任务",
        hint: "被指派任务或被添加为任务的关注者。"
      },
      discussions: {
        label: "已关注任务的讨论",
        hint: "新消息，不含提及。"
      },
      taskChanges: {
        label: "已关注任务的变更",
        hint: "状态、截止日期、优先级、标题、子任务……"
      },
      dueReminders: {
        label: "截止日期提醒",
        hint: "当指派给你的任务临近截止日期时。"
      }
    }
  },
  theme: {
    darkMode: "深色模式"
  },
  shortcuts: {
    title: "键盘快捷键",
    primary: "主要操作",
    edit: "编辑",
    cancel: "取消 / 关闭",
    close: "关闭"
  },
  appError: {
    title: "出了点问题",
    desc: "页面无法显示。这有时会在更新后立即发生：请重新加载页面以获取最新版本。",
    reload: "重新加载页面"
  },
  budgetCap: {
    title: "每月预算上限",
    hint: "付费套餐中，你自行设定每月最高金额。允许席位数 = 该上限 ÷ 每用户价格。在其设定之前，无法添加任何成员。",
    label: "每月上限（€）",
    save: "保存上限",
    current: "上限：{amount} / 月 → 允许 {seats} 个席位",
    active: "{n} 位活跃成员",
    unsetWarning: "未设置上限：设置后才能添加成员。",
    unitNote: "单价：每用户每月 {price}。"
  },
  landing: {
    signIn: "访问我的账户",
    signUp: "注册",
    openApp: "打开我的工作区",
    nav: {
      advantages: "优势",
      comparatif: "对比",
      pricing: "价格",
      faq: "FAQ"
    },
    heroTitle: "你的协作式项目管理工具",
    heroSubtitle: "项目、任务、讨论与决策汇聚一处——服务整个团队，无需付高价。",
    heroPrimary: "免费开始",
    heroNoCard: "无需信用卡",
    trustEu: "托管于欧洲",
    trustLangs: "15 种语言",
    trustStorage: "含存储空间",
    advantagesTitle: "为什么选择 getRIDA",
    advFloorTitle: "价格亲民",
    advFloorDesc: "每用户价格低廉，并附带有额度上限的免费存储：价格最大限度贴近真实成本。",
    advSovTitle: "数据主权",
    advSovDesc: "你的数据托管于欧洲，由你掌控，并可随时导出。",
    advSimpleTitle: "简洁",
    advSimpleDesc: "嵌套子任务、列表与看板视图，讨论与决策汇聚一处。",
    advMultiTitle: "多语言",
    advMultiDesc: "界面支持法语、英语、西班牙语、德语和意大利语，每位用户可设置自己的偏好。",
    offersTitle: "简单的套餐",
    offersSubtitle: "按用户统一计价，无阶梯折扣。",
    franchiseBanner: "你的前 {free} 位用户免费——你只为其余用户付费。",
    priceAboveFranchise: "第 {free} 位之后每用户",
    billingMonthly: "按月",
    billingYearly: "按年",
    billingYearlyNote: "赠 2 个月",
    perMonth: "/ 用户 / 月",
    perYear: "/ 用户 / 年",
    upTo: "最多",
    perUser: "/ 用户",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "用户",
    rowStorage: "存储空间",
    rowSpecifics: "包含",
    freePrice: "0 €",
    freeSeats: "最多 5 位",
    freeStorage: "2 GB",
    freeSpec: "入门所需的核心功能",
    proSeats: "不限",
    proStorage: "5 GB / 用户",
    proSpec: "1 个月免费试用",
    businessSeats: "不限",
    businessStorage: "20 GB / 用户",
    businessSpec: "SSO、SLA、专属支持",
    freeCta: "创建工作区",
    proCta: "试用 Pro",
    businessCta: "联系我们",
    offersFootnote: "含存储空间，超出配额后设有保护机制。",
    faqTitle: "常见问题",
    faq1Q: "免费存储涵盖哪些内容？",
    faq1A: "每个套餐都包含一定的存储额度，用于你的文档和附件。超出配额后将启用保护机制——你的数据仍可访问。",
    faq2Q: "我的数据托管在哪里？",
    faq2A: "在欧洲。你始终掌控自己的数据，并可随时导出。",
    faq3Q: "我可以随时取消吗？",
    faq3A: "可以。付费套餐无任何约束；你可以随时回到免费套餐。",
    faq4Q: "我可以免费试用吗？",
    faq4A: "可以：Free 套餐免费且无需信用卡，Pro 套餐提供 1 个月免费试用。",
    faq5Q: "计费是如何运作的？",
    faq5A: "你按每位活跃用户每月付费——但你的前 {free} 位用户在所有套餐中始终免费。超出后，仅对额外用户按所选套餐的费率计费。",
    finalTitle: "几分钟即可创建你的工作区",
    finalSubtitle: "免费开始，无需信用卡。",
    finalCta: "免费开始",
    footerTagline: "项目管理，只需存储的价格。",
    footerLegal: "法律声明",
    footerTerms: "使用条款",
    footerPrivacy: "隐私",
    footerCompare: "对比",
    compareCta: "将 getRIDA 与 Asana、monday.com、Trello、Notion 和 ClickUp 对比",
    footerRights: "保留所有权利。"
  },
  emailDomains: {
    title: "按邮箱域名访问",
    desc: "将此工作区的访问限制为邮箱地址属于特定域名的人（例如同一公司的员工）。留空则不作任何限制。",
    label: "允许的域名",
    placeholder: "acme.com, acme.co",
    hint: "域名之间用逗号分隔。只有「@」之后的部分有效（不涵盖子域名）。",
    nonCompliantTitle: "不符合规则的现有成员",
    nonCompliantDesc: "这些成员已加入工作区，不会被移除。此规则适用于新的邀请和邮箱更改。",
    save: "保存",
    saved: "限制已保存。"
  },
  errors: {
    emailDomainNotAllowed: "此邮箱地址不属于此工作区允许的域名。",
    emailDomainBlockedByWorkspace: "无法更改：工作区「{workspace}」仅允许特定邮箱域名，而此新地址不在其中。",
    emailDomainExcludesSelf: "你不能设置一个会把你自己邮箱地址排除在外的域名列表。",
    invalidData: "数据无效。",
    firstNameMin: "名字至少需要 2 个字符。",
    emailInvalid: "邮箱地址无效。",
    passwordMin8: "密码至少需要 8 个字符。",
    accountExists: "此邮箱地址已存在一个账户。",
    passwordRequired: "需要填写密码。",
    invalidCredentials: "凭据无效。",
    taskNotFoundOrDenied: "任务不存在或访问被拒绝。",
    chooseFile: "请选择一个文件。",
    fileTooLarge: "文件过大（最大 10 MB）。",
    nameRequired: "需要填写名称。",
    documentNotFound: "文档不存在。",
    accessDenied: "访问被拒绝。",
    decisionEmpty: "决策内容不能为空。",
    documentNotInProject: "在此项目中找不到该文档。",
    imageFormat: "格式不受支持（JPEG、PNG 或 WebP）。",
    imageTooLarge: "图片过大（最大 2 MB）。",
    noPhotoToCrop: "没有可裁剪的照片。请先选择一张图片。",
    currentPasswordRequired: "需要填写当前密码。",
    newPasswordMin8: "新密码至少需要 8 个字符。",
    passwordsMismatch: "两个密码不一致。",
    userNotFound: "用户不存在。",
    currentPasswordIncorrect: "当前密码不正确。",
    sameEmail: "这已经是你当前的地址。",
    passwordIncorrect: "密码不正确。",
    emailTaken: "此邮箱地址已被使用。",
    linkInvalid: "链接无效。",
    linkInvalidOrUsed: "链接无效或已被使用。",
    linkExpired: "此链接已过期。",
    emailNowUsed: "此邮箱地址现已被另一个账户使用。",
    titleRequired: "需要填写标题。",
    cannotMoveProject: "项目无法在层级中移动。",
    moveNoop: "该任务已位于此处。",
    moveInvalid: "无法移动。",
    moveCrossProject: "无法移动：这会使其离开所在项目。",
    moveIntoDescendant: "无法将一个任务归入其自身的某个子任务之下。",
    alreadyProject: "此任务已经是一个项目。",
    notFirstLevelTask: "只有第一级任务才能转为项目。",
    notProjectAdmin: "只有项目管理员才能将其任务之一转为项目。",
    pseudoRequired: "昵称至少需要 2 个字符。",
    pseudoTooLong: "昵称不得超过 30 个字符。",
    parentNotFound: "找不到父任务。",
    accessDeniedProject: "此项目访问被拒绝。",
    workspaceMissing: "缺少工作区。",
    noWorkspaceAccess: "你没有此工作区的访问权限。",
    assigneeMustBeMember: "被指派人必须是工作区的成员。",
    taskNotFound: "任务不存在。",
    nameMin2: "名称至少需要 2 个字符。",
    workspaceNameTooLong: "名称不得超过 80 个字符。",
    ownerOnly: "只有所有者才能执行此操作。",
    adminOnly: "只有管理员才能执行此操作。",
    workspaceNotFound: "工作区不存在。",
    archiveFirst: "删除前请先归档此工作区。",
    nameMismatch: "输入的名称不匹配。删除已取消。",
    legalNameMin: "公司名称至少需要 2 个字符。",
    siretInvalid: "SIRET 必须为 14 位数字。",
    alreadyMember: "此人已经是工作区的成员。",
    seatLimitReached: "已达预算上限：无法添加成员。请在「计费」标签页中提高上限。",
    budgetCapUnset: "添加成员前，请先设置每月预算上限（「计费」标签页）。",
    storageQuotaExceeded: "此套餐的存储配额已满：无法添加此文件。",
    invitationQuotaExceeded: "已达此套餐待处理邀请的最大数量。",
    urlRequired: "请输入一个网址（URL）。",
    urlInvalid: "网址无效。请使用 http(s) 链接。",
    urlTooLong: "网址过长（最多 2048 个字符）。",
    invitationInvalid: "邀请无效或已被使用。",
    invitationExpired: "此邀请已过期。",
    cannotCloseOne: "无法关闭：有 1 个未完成的子任务。",
    cannotCloseMany: "无法关闭：有 {n} 个未完成的子任务。",
    cannotDeleteOne: "无法删除：此任务有 1 个子任务。请先删除它。",
    cannotDeleteMany: "无法删除：此任务有 {n} 个子任务。请先删除它们。",
    commentRequired: "回复内容不能为空。",
    commentTooLong: "回复不得超过 2000 个字符。",
    reasonRequired: "理由至少需要 3 个字符。",
    reasonTooLong: "理由不得超过 500 个字符。"
  },
  ideas: {
    title: "想法",
    desc: "提出一个改进想法，并为他人的想法投票。仅显示你的昵称。",
    new: "新想法",
    empty: "暂无想法。来提出第一个吧！",
    titleField: "标题",
    titlePlaceholder: "例如：为报表添加深色模式",
    bodyField: "Description",
    bodyPlaceholder: "用几句话说明你的想法……",
    optional: "（可选）",
    pseudoField: "昵称",
    pseudoPrompt: "选择一个昵称：显示的是它，绝不会显示你的真实姓名。",
    pseudoPlaceholder: "例如：机灵狐狸",
    create: "发布想法",
    cancel: "取消",
    vote: "点赞",
    voted: "取消点赞",
    votesAria: "{n} 个赞",
    showDescription: "显示描述",
    hideDescription: "隐藏描述",
    by: "由 {pseudo} 提出",
    delete: "删除",
    deleteConfirm: "永久删除此想法？",
    sortLabel: "排序",
    sortVotes: "点赞数",
    sortRecent: "最新",
    sortOldest: "最早",
    filterLabel: "显示",
    filterAll: "全部",
    filterMine: "我的想法",
    filterOthers: "除我之外",
    yourPseudo: "你的昵称：{pseudo}。",
    pseudoEditProfile: "可在你的资料页中修改。",
    status: {
      EN_ATTENTE: "待处理",
      A_LETUDE: "评估中",
      IMPLEMENTEE: "已实现",
      ECARTEE: "已搁置"
    },
    teamResponse: "团队回复"
  },
  superadmin: {
    title: "平台管理",
    desc: "横向管理：用户想法与统计数据。",
    tabIdeas: "想法",
    tabStats: "统计",
    ideaGone: "想法不存在。",
    ideasEmpty: "暂无想法。",
    votesLabel: "{n} 个赞",
    statusHeading: "状态",
    responsesHeading: "团队回复（公开）",
    noResponses: "暂未发布回复。",
    responsePlaceholder: "官方回复，所有用户可见……",
    addResponse: "发布回复",
    deleteResponse: "删除",
    deleteResponseConfirm: "删除此回复？",
    tabRecovery: "催收",
    recoveryEmpty: "没有需要催收的工作区。",
    recoveryActive: "活跃（发票逾期）",
    suspendedSince: "于 {date} 暂停",
    unpaidInvoices: "未付发票",
    noUnpaidInvoices: "无未付发票。",
    overdue: "已逾期",
    dueAt: "到期日 {date}",
    markPaid: "标记为已付",
    markPaidConfirm: "确认：将此发票标记为已付？",
    reopenHeading: "无需付款即重新开通",
    reopenReasonPlaceholder: "重新开通的理由（必填）……",
    reopenSubmit: "重新开通工作区",
    reopenConfirm: "无需付款即重新开通此工作区？",
    workspaceGone: "工作区不存在。",
    notSuspended: "此工作区未被暂停。",
    statsUsersTotal: "用户总数",
    statsWorkspacesTotal: "工作区",
    statsUsersPerMonth: "每月新增用户",
    statsUsersPerMonthNote: "按注册日期计，最近 12 个月。",
    statsWorkspacesByPlan: "按套餐划分的工作区",
    statsMonthCol: "月份",
    statsCountCol: "数量",
    statsPlanCol: "套餐",
    statsEmpty: "无数据。",
    detailBack: "← 返回统计",
    detailEmpty: "无结果。",
    usersListTitle: "用户",
    usersListMonthTitle: "{month} 注册",
    colName: "姓名",
    colEmail: "电子邮箱",
    colRegistered: "注册于",
    colMembers: "活跃成员",
    colCreated: "创建于"
  },
  discovery: {
    menuToggle: "探索模式",
    menuOpenSettings: "探索模式设置",
    settingsTitle: "探索模式",
    settingsIntro: "上手帮助：一次欢迎导览，随后在关键功能处显示「?」提示气泡。可随时关闭。",
    settingsToggle: "启用探索模式",
    replayTour: "重看欢迎导览",
    badgeLabel: "帮助",
    progress: "{current}/{total}",
    gotIt: "知道了",
    dismiss: "不再显示",
    tour: {
      skip: "跳过",
      next: "下一步",
      back: "上一步",
      done: "完成",
      step: "第 {current} 步，共 {total} 步",
      endNote: "探索模式仍处于开启状态——留意 ? 以了解更多。",
      steps: {
        welcome: {
          title: "欢迎",
          body: "这是你的 getRIDA 工作区。通过 4 个步骤，了解核心功能。"
        },
        create: {
          title: "创建",
          body: "创建一个项目，再创建任务——以及子任务，深度不限。"
        },
        organize: {
          title: "组织",
          body: "指派、设定日期、安排优先级。任务页把这一切汇聚一处。"
        },
        visualize: {
          title: "可视化",
          body: "在看板视图和列表视图之间切换；在层级中重新排序。"
        },
        collaborate: {
          title: "协作",
          body: "邀请你的同事，并选择谁可以访问每个项目。"
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "项目与任务",
        body: "一个项目包含若干任务；一个任务可以有子任务，深度不限。"
      },
      "nouvelle-tache": {
        title: "添加任务",
        body: "在此创建一个任务，为其命名，然后完善它的页面。"
      },
      "sous-tache": {
        title: "子任务",
        body: "把一个任务拆成子任务，逐步跟踪进展。"
      },
      assigner: {
        title: "指派",
        body: "将任务指派给某位成员：他会在自己的列表中看到它。"
      },
      echeance: {
        title: "截止日期",
        body: "设定一个期限；逾期的任务会被标记出来。"
      },
      priorite: {
        title: "优先级",
        body: "标明重要程度，让团队知道从何入手。"
      },
      description: {
        title: "Description",
        body: "第一行一眼即可看到；点击「显示更多」展开其余内容。"
      },
      vues: {
        title: "切换视图",
        body: "根据你的工作方式，在看板视图和列表视图之间切换。"
      },
      reordonner: {
        title: "重新组织",
        body: "在编辑模式下，拖动任务以重新排序，或用「上移」/「下移」更改其层级。"
      },
      inviter: {
        title: "邀请成员",
        body: "通过邮箱添加你的同事。超过 5 位用户后，工作区将转为付费套餐。"
      },
      acces: {
        title: "访问控制",
        body: "选择谁可以看到此项目：整个工作区，或仅限受邀成员。"
      },
      idees: {
        title: "想法",
        body: "提出并投票改进想法，与日常任务分开。"
      },
      facturation: {
        title: "套餐与计费",
        body: "跟踪你的套餐、已计费用户和你的发票。"
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "外部共享",
    sectionDesc: "通过安全链接，将此文档共享给工作区以外的人。",
    toggleLabel: "通过链接共享",
    warning: "任何拥有此链接的人都可以查看和下载此文档，无需账户。",
    linkLabel: "共享链接",
    copy: "复制",
    copied: "链接已复制",
    regenerate: "重新生成",
    regenerateConfirm: "重新生成链接？旧链接将立即失效。",
    publicTitle: "共享的文档",
    publicSubtitle: "共享的文档",
    publicView: "打开",
    publicDownload: "下载",
    publicFootnote: "此文档通过 getRIDA 共享给您。",
  },
};

export default zh;
