// Dictionnaire JA — généré depuis ja.csv par scripts/i18n-import.ts.
// Même structure que fr.ts (type Dictionary). Ne pas éditer à la main : relancer
// l'import régénère ce fichier. Pour ACTIVER la langue, voir README-LANGUES.md.
import type { Dictionary } from "./fr";

const ja: Dictionary = {
  common: {
    appName: "getRIDA",
    language: "言語",
    yes: "はい",
    no: "いいえ"
  },
  seo: {
    pages: {
      home: {
        title: "getRIDA — チームのプロジェクト・タスク管理",
        description: "getRIDA は、チーム全体のプロジェクト、タスク、ディスカッション、意思決定を一つにまとめます。ヨーロッパでホスティング、15言語対応、最低水準の料金。無料で始めましょう。"
      },
      login: {
        title: "ログイン — getRIDA",
        description: "getRIDA ワークスペースにログインして、チームのプロジェクト、タスク、ディスカッション、意思決定を管理しましょう。"
      },
      signup: {
        title: "アカウント作成 — getRIDA",
        description: "無料で getRIDA ワークスペースを作成し、チームのプロジェクト、タスク、意思決定を一つにまとめましょう。クレジットカード不要。"
      },
      comparatifAsana: {
        title: "getRIDA vs Asana — 比較",
        description: "getRIDA と Asana、どちらを選ぶ？料金、ヨーロッパでのホスティング、機能、データ主権を比較。クレジットカード不要で無料でお試しいただけます。"
      },
      comparatifMonday: {
        title: "getRIDA vs monday.com — 比較",
        description: "getRIDA と monday.com、どちらを選ぶ？シートあたりの料金、ヨーロッパでのホスティング、機能、データ主権を比較。クレジットカード不要で無料でお試しいただけます。"
      },
      comparatifTrello: {
        title: "getRIDA vs Trello — 比較",
        description: "getRIDA と Trello、どちらを選ぶ？料金、ヨーロッパでのホスティング、サブタスク、ビュー、データ主権を比較。クレジットカード不要で無料でお試しいただけます。"
      },
      comparatifNotion: {
        title: "getRIDA vs Notion — 比較",
        description: "getRIDA と Notion、どちらを選ぶ？料金、ヨーロッパでのホスティング、すぐに使えるタスク管理、データ主権を比較。クレジットカード不要で無料でお試しいただけます。"
      },
      comparatifClickup: {
        title: "getRIDA vs ClickUp — 比較",
        description: "getRIDA と ClickUp、どちらを選ぶ？料金、ヨーロッパでのホスティング、シンプルさ、データ主権を比較。クレジットカード不要で無料でお試しいただけます。"
      },
      comparateur: {
        title: "getRIDA vs Asana, monday.com, Trello, Notion & ClickUp",
        description: "getRIDA を Asana、monday.com、Trello、Notion、ClickUp と比較：料金、ヨーロッパでのホスティング、データ主権、機能。無料で始めましょう。"
      }
    }
  },
  comparatif: {
    shared: {
      // Maillage interne : intitulé de la rubrique du pied de page
      // et titre de la section de liens croisés entre fiches.
      linksTitle: "比較",
      otherTitle: "その他の比較",
      eyebrow: "比較",
      heroTitle: "プロジェクト管理を、ストレージ並みの価格で — しかもヨーロッパでホスティング。",
      ctaTry: "getRIDA を無料で試す",
      ctaSee: "比較を見る",
      trust: [
        "ヨーロッパでホスティング",
        "15言語対応",
        "クレジットカード不要",
        "ストレージ込み"
      ],
      tableEyebrow: "項目ごとに",
      tableTitle: "getRIDA vs {rival}、項目ごとの比較",
      colCriterion: "項目",
      colAdvantage: "優位",
      advEqual: "同等",
      rows: [
        {
          key: "prix",
          label: "ユーザーあたりの料金",
          getrida: "最低水準の料金、最初の数ユーザーは無料"
        },
        {
          key: "hebergement",
          label: "データのホスティング",
          getrida: "Europe"
        },
        {
          key: "souverainete",
          label: "主権とエクスポート",
          getrida: "自分で管理できるデータ、いつでもエクスポート可能"
        },
        {
          key: "sousTaches",
          label: "入れ子のサブタスク",
          getrida: "対応、無制限の入れ子が可能"
        },
        {
          key: "discussions",
          label: "ディスカッションと意思決定",
          getrida: "プロジェクトにネイティブに統合"
        },
        {
          key: "vues",
          label: "高度なビュー（タイムライン、ポートフォリオ）",
          getrida: "リストビューとボードビュー"
        },
        {
          key: "automatisations",
          label: "自動化と連携",
          getrida: "小規模なエコシステム"
        },
        {
          key: "langues",
          label: "インターフェースの言語",
          getrida: "15言語"
        }
      ],
      whyTitle: "{rival} ではなく getRIDA を選ぶ理由とは？",

      pickGetridaTitle: "getRIDA を選ぶ",
      pickIf: "のはこんなとき…",
      pickGetrida: [
        "最初のユーザーから、割高な料金を払わずに要点だけを使いたい。",
        "ヨーロッパでのホスティングとデータ主権が重要だ。",
        "タスク、ディスカッション、意思決定を一つにまとめるシンプルなツールがよい。",
        "チームが複数の言語（FR、EN、ES、DE、IT）で働いている。"
      ],
      faqEyebrow: "よくある質問",
      faqTitle: "ツールを切り替える前に",
      finalTitle: "getRIDA を数分で試す",
      finalSub: "無料で始められ、クレジットカードは不要。データはヨーロッパに、チームはそれぞれの言語で。",
      finalCtaCreate: "ワークスペースを作成",
      finalCtaDiscover: "getRIDA を見る"
    },
    overview: {
      heroTitle: "主要なプロジェクト管理ツールと向き合う getRIDA",
      heroSub: "getRIDA を Asana、monday.com、Trello、Notion、ClickUp と、重要な項目で比較します：料金、ヨーロッパでのホスティング、データ主権、機能、言語。",
      intro: "getRIDA を市場の主要ツールと並べて位置づける一枚の表です。私たちは公正に示します。競合が優れている点はそのまま記載します。各アプリの詳細は、各列から専用ページへリンクしています。",
      tableTitle: "getRIDA vs 主要ツール",
      advLegend: "アンバーの印：その項目では競合が優位です。",
      selector: {
        label: "getRIDA と比較する相手",
        slot2: "2つ目のツール",
        slot3: "3つ目のツール"
      },
      winBadge: "優位",
      winLegend: "緑：その項目で最も優れているツールです。",
      footnote: "この比較は参考情報です。事実と料金は 2026年11月24日に各社の公式情報と照合したもので、変更される場合があります（キャンペーン、地域による通貨など）。記載された各製品はそれぞれの会社の商標です。"
    },
    apps: {
      asana: {
        name: "Asana",
        heroSub: "Asana は確かな定番です。ただ、割高な料金を払わずに要点だけを使いたい、データはヨーロッパに、インターフェースは15言語で、というチームには getRIDA が向いています。",
        intro: "getRIDA と Asana は同じ目的を目指します。チームのプロジェクト、タスク、やり取りを一つにまとめることです。Asana は大規模な組織と高度なワークフローを狙い、getRIDA はシンプルで主権的、料金を抑えたツールを求めるチームを狙います。どちらがどこで優れるか、正直にお伝えします。",
        cells: {
          prix: "2ユーザーまで無料。以降は Starter が月額 10.99 $、Advanced が月額 24.99 $（ユーザーあたり、年払い）",
          hebergement: "既定は米国。EU 内（フランクフルト）でのデータ保存は Enterprise+ のオプション",
          souverainete: "エクスポートは可能、既定ではデータは EU 外",
          sousTaches: "対応",
          discussions: "タスクへのコメント",
          vues: "タイムライン、ガント、ポートフォリオ、カレンダー",
          automatisations: "高度なルールと豊富な連携カタログ",
          langues: "13言語"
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
        h1: "getRIDA、ヨーロッパでホスティングされる Asana の代替",

        why: "Asana は大規模な組織や高度なワークフロー向けに作られています。チームがまず求めているのが、高額な費用をかけずにタスク・ディスカッション・意思決定を一つにまとめることなら、getRIDA は要点を押さえています。最初のユーザーは無料、その後は下限価格、サブタスクは無制限に入れ子にでき、データはヨーロッパでホスティングされます。多くのチームが使わない機能に Asana が課金する分を、あなたはシンプルさとデータ主権として手に入れられます。",

        pickRivalTitle: "Asana を選ぶ",
        pickRival: [
          "複雑なワークフローを持つ大規模な組織である。",
          "高度なタイムライン、ポートフォリオ、負荷管理ビューが必要だ。",
          "高度な自動化がプロセスの中心にある。",
          "豊富なサードパーティ連携のエコシステムに依存している。"
        ],
        faq: [
          {
            q: "Asana からプロジェクトを移行できますか？",
            a: "はい。プロジェクトを作り直してタスクをインポートし、チームを招待します。データはいつでもエクスポートでき、ロックインはありません。"
          },
          {
            q: "getRIDA は本当に安いのですか？",
            a: "getRIDA はユーザーあたり定額で、最初の数ユーザーは無料です。小規模なチームなら、請求額は Asana の有料プランより明らかに低くなります。"
          },
          {
            q: "Asana をやめると何を失いますか？",
            a: "最も高度なビュー、一部の自動化、そして豊富な連携カタログです。これらが不可欠なら Asana は良い選択です。私たちはそう正直に申し上げます。"
          }
        ],
        footnote: "この比較は参考情報です。Asana の料金は USD、年払いです（出典 asana.com）。Asana はそれぞれの会社の商標です。"
      },
      monday: {
        name: "monday.com",
        heroSub: "monday.com は強力で非常にビジュアルなプラットフォームです。ただ、シートあたりの割高な料金を払わずに要点だけを、データはヨーロッパに、請求額は予測可能に、というなら getRIDA が要点を突きます。",
        intro: "monday.com はマーケットプレイスで際限なくカスタマイズできる万能な「Work OS」です。getRIDA は逆の選択をします。複雑な仕組みを組み上げずに前へ進みたいチームのための、シンプルで主権的、最低水準の料金のツールです。率直に比較します。",
        cells: {
          prix: "2シートまで無料。以降（Work Management）は Basic が 9 €、Standard が 12 €、Pro が 19 €（シートあたり月額、年払い、3シートから）",
          hebergement: "既定は米国。EU データリージョン（フランクフルト）が利用可能",
          souverainete: "エクスポートは可能。厳格な EU 内保存は EU ホストの Enterprise に限定（Standard/Pro はデータが EU 外になる可能性）",
          sousTaches: "対応、サブアイテムは最大4階層",
          discussions: "アイテムごとの更新フィードとコメント",
          vues: "カンバンとテーブル。タイムライン/ガントとカレンダーは Standard から",
          automatisations: "自動化と連携は月あたりのアクション数で計測。850以上のアプリ",
          langues: "15言語"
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
        h1: "getRIDA、コストを抑えられる monday.com の代替",

        why: "monday.com はカスタマイズ性で魅力的ですが、席単位で課金され（最低3席）、請求額はすぐに膨らみます。getRIDA は最初のユーザーを無料で提供し、その後は下限価格を適用し、タスク・ディスカッション・意思決定をはじめから一つにまとめます。複雑な仕組みを組み上げる必要はありません。データはヨーロッパに留まり、いつでもエクスポートできます。一方、monday.com の厳格な EU データ保管はプラン次第です。",

        pickRivalTitle: "monday.com を選ぶ",
        pickRival: [
          "非常にビジュアルで高度にカスタマイズできるプラットフォームがよい。",
          "複数の業務（プロジェクト、CRM、マーケティング）を同じ場所で扱いたい。",
          "高度なタイムライン、ダッシュボード、負荷管理ビューが鍵になる。",
          "豊富なアプリと連携のマーケットプレイスに期待している。"
        ],
        faq: [
          {
            q: "monday.com の方が多機能では？",
            a: "はい、機能の幅とカスタマイズ性ではその通りです。getRIDA は逆を貫きます。要点を非常にうまくこなし、設定もシート単価の膨張もありません。"
          },
          {
            q: "getRIDA の方が安くなりますか？",
            a: "十分あり得ます。monday.com は3シートを最低として課金しますが、getRIDA は最初の数ユーザーを無料にし、最低水準の料金を適用します。"
          },
          {
            q: "データはどうなりますか？",
            a: "getRIDA なら既定でヨーロッパにあり、いつでもエクスポートできます。monday.com では EU リージョンはあるものの、完全な EU 内保存はプラン次第です。"
          }
        ],
        footnote: "この比較は参考情報です。monday.com の料金は 2026年11月24日に確認、年払い、表示は地域によります（出典 monday.com）。monday.com はそれぞれの会社の商標です。"
      },
      trello: {
        name: "Trello",
        heroSub: "Trello はカンバンのシンプルさで際立ちます。ただ、サブタスクや構造化されたディスカッション、ヨーロッパでのデータを求めた途端、getRIDA が価格帯を上げることなく引き継ぎます。",
        intro: "Trello（Atlassian グループ）は最も有名なカンバンツールです。カード、リスト、それだけ — それが強みです。getRIDA は、複雑なスイートに移らずにもう一段上（サブタスク、意思決定、主権）が必要なチームを狙います。どちらがどこで優れるか示します。",
        cells: {
          prix: "ボード10個/コラボレーター10人まで無料。以降は Standard が 5 $、Premium が 10 $、Enterprise が 17.50 $（ユーザーあたり月額、年払い）",
          hebergement: "米国。EU 内でのデータ保存オプションなし",
          souverainete: "エクスポートは可能。データは米国でホスティング",
          sousTaches: "フラットなチェックリストのみ。ネイティブな入れ子のサブタスクはなし",
          discussions: "カードへのコメント",
          vues: "カンバンは全員向け。カレンダー、タイムライン、テーブルは Premium から",
          automatisations: "Butler 自動化が標準。200以上の Power-Up と連携",
          langues: "21言語"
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
        h1: "getRIDA、サブタスクとデータ主権を備えた Trello の代替",

        why: "Trello はミニマルなカンバンには最適ですが、入れ子のサブタスクや構造化されたディスカッション、ヨーロッパでのデータ保管が必要になると途端に限界が見えてきます。getRIDA は同じくらい簡単に使い始められ、しかもサブタスクの無制限な入れ子、プロジェクトに集約された意思決定、そして標準でのヨーロッパ・ホスティングを備えています。料金帯を上げる必要もありません。",

        pickRivalTitle: "Trello を選ぶ",
        pickRival: [
          "必要なことがシンプルなカンバンボードに完全に収まる。",
          "学習コストなしに数分で始めたい。",
          "すでに Atlassian のエコシステム（Jira、Confluence）を使っている。",
          "Trello マーケットプレイスの数多くの Power-Up を重視している。"
        ],
        faq: [
          {
            q: "Trello の方がシンプルでは？",
            a: "純粋なカンバンなら、その通りです。getRIDA はシンプルさを保ちつつ、Trello にすぐ足りなくなるもの — 入れ子のサブタスク、プロジェクトにまとめられたディスカッションと意思決定 — を加えます。"
          },
          {
            q: "データはヨーロッパに置かれますか？",
            a: "getRIDA なら、はい、既定でそうなります。Trello はデータを米国でホスティングし、EU 内保存は提供していません。"
          },
          {
            q: "高度なビューは引き続き使えますか？",
            a: "Trello のカレンダー、タイムライン、テーブルのビューは有料（Premium）です。getRIDA はリストビューとボードビューを提供します。最も高度なものは Trello 側に残ります。"
          }
        ],
        footnote: "この比較は参考情報です。Trello の料金は 2026年11月24日に確認、年払い、USD、表示は地域によります（出典 trello.com / atlassian.com）。Trello はそれぞれの会社の商標です。"
      },
      notion: {
        name: "Notion",
        heroSub: "Notion はまれにみる柔軟性を持つワークスペースです。ただ、プロジェクト管理となると、すべてを自分で組み立てる必要があります。getRIDA は開いた瞬間から仕事をこなし、データはヨーロッパに、インターフェースは15言語です。",
        intro: "Notion はドキュメント作成とカスタムデータベースで輝きます。その代償として、プロジェクト管理は自作になります（サブタスク、ビュー、進捗管理を自分で組む）。getRIDA はタスクとチームのためにすぐ使える状態です。正直に比較します。",
        cells: {
          prix: "無料（メンバー無制限）。以降は Plus が 9.50 €、Business が 19.50 €（メンバーあたり月額）",
          hebergement: "既定は米国。EU 内保存（フランクフルト）は Enterprise 限定",
          souverainete: "エクスポートは可能。EU 内保存は Enterprise のみ",
          sousTaches: "設定が必要なデータベース経由（サブアイテム）",
          discussions: "ページへのコメント",
          vues: "テーブル、リスト、カンバン、カレンダー、ギャラリー、タイムライン",
          automatisations: "ボタン（全プラン）、基本的な自動化（有料）、公開 API",
          langues: "22言語"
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
        h1: "getRIDA、プロジェクト管理にすぐ使える Notion の代替",

        why: "Notion は素晴らしいワークスペースですが、プロジェクト管理は自分で一から組み立てる必要があります。getRIDA は最初から仕事をこなします。入れ子のサブタスク、チームの進捗管理、そのまま使えるビューを、データベースを組み立てることなく提供します。しかもデータは標準でヨーロッパにあります。一方、Notion は EU データ保管を Enterprise プランに限定しています。",

        pickRivalTitle: "Notion を選ぶ",
        pickRival: [
          "ドキュメント用のスペースとカスタムデータベースがほしい。",
          "白紙の状態も含め、すべてを自分で形づくるのが好きだ。",
          "チームの wiki がタスク管理と同じくらい重要だ。",
          "ビューやプロジェクト管理を自分で設定することをいとわない。"
        ],
        faq: [
          {
            q: "Notion はすでにこれを全部できるのでは？",
            a: "自分で作り込めば、はい。getRIDA はすぐ使えるタスク管理を提供し、データベースやリレーションを組む必要はありません。"
          },
          {
            q: "Notion の無料プランは手厚いのでは？",
            a: "はい、メンバー無制限です。ただ、本格的なチームの進捗管理では、自動化や EU 内保存はすぐに有料プランや Enterprise へ移ります。"
          },
          {
            q: "データはヨーロッパにありますか？",
            a: "getRIDA なら既定でそうです。Notion では EU 内保存（フランクフルト）は Enterprise プラン限定です。"
          }
        ],
        footnote: "この比較は参考情報です。Notion の料金は 2026年11月24日に確認、ユーロ表示です（出典 notion.com）。Notion はそれぞれの会社の商標です。"
      },
      clickup: {
        name: "ClickUp",
        heroSub: "ClickUp は機能を積み重ねます。getRIDA は逆の賭けをします。要点を今すぐ、学習コストなしで、データはヨーロッパに、料金は最低水準で。",
        intro: "ClickUp は非常に多機能なオールインワンツールです（タスク、ドキュメント、ホワイトボード、目標、チャット）。その豊富さには裏返しがあります。習得が難しいとよく言われます。getRIDA は主権的なシンプルさを目指します。どちらがどこで優れるか示します。",
        cells: {
          prix: "無料（メンバー無制限）。以降は Core が 12 $、Business が 25 $、Max が 120 $（ユーザーあたり月額、年払い、USD）、さらに Enterprise は見積もり",
          hebergement: "AWS でホスティング。EU 内保存（アイルランド）は Enterprise 限定、追加費用なし",
          souverainete: "エクスポートは可能。EU 内保存は Enterprise のみ",
          sousTaches: "対応、最大7階層",
          discussions: "コメントと内蔵チャット",
          vues: "非常に多数：リスト、ボード、カレンダー、ガント、負荷管理…",
          automatisations: "ネイティブな自動化。1000以上の連携",
          langues: "6言語（FR、EN、ES、DE、IT を含む）"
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
        h1: "getRIDA、複雑さのない ClickUp の代替",

        why: "ClickUp は機能を積み重ねますが、その代償として多くの人が急だと感じる学習曲線があります。getRIDA は逆の賭けに出ます。要点はすぐに使え、サブタスクは無制限に入れ子にでき、インターフェースは 15 言語に対応し、データは初日からヨーロッパにあります。階層を積み上げることも、複雑さもありません。",

        pickRivalTitle: "ClickUp を選ぶ",
        pickRival: [
          "できるだけ多くのケースをカバーするオールインワンツールがよい。",
          "非常に高度なビュー（ガント、負荷管理）が不可欠だ。",
          "豊富さと引き換えに、やや長い習得期間を受け入れられる。",
          "ドキュメント、ホワイトボード、目標を同じツールで扱いたい。"
        ],
        faq: [
          {
            q: "ClickUp の方が機能が多いのでは？",
            a: "はい、はるかに多いです。getRIDA はあえて機能を絞りますが、複雑さは伴いません。チームはすぐに使い始められます。"
          },
          {
            q: "getRIDA の方が安いですか？",
            a: "小規模なチームなら、はい。最初の数ユーザーは無料で、料金は最低水準のまま、機能の段階を積み上げることもありません。"
          },
          {
            q: "データはどこでホスティングされますか？",
            a: "getRIDA なら既定でヨーロッパです。ClickUp では EU 内保存（アイルランド）は Enterprise プラン限定です。"
          }
        ],
        footnote: "この比較は参考情報です。ClickUp の料金は 2026年11月24日に確認、年払い、キャンペーンの対象になる場合があります（出典 clickup.com）。ClickUp はそれぞれの会社の商標です。"
      }
    }
  },
  update: {
    available: "新しいバージョンが利用できます。",
    reload: "再読み込み",
    later: "後で"
  },
  auth: {
    loginSubtitle: "ログイン",
    signupSubtitle: "アカウントを作成",
    firstName: "名",
    lastName: "姓",
    optional: "（任意）",
    email: "Email",
    password: "パスワード",
    passwordHint: "8文字以上。",
    signIn: "ログイン",
    createAccount: "アカウントを作成",
    noAccount: "アカウントをお持ちでないですか？",
    signUp: "新規登録",
    haveAccount: "すでにアカウントをお持ちですか？",
    forgotPassword: "パスワードをお忘れですか？",
    backHome: "ホーム"
  },
  nav: {
    home: "ホーム",
    tasks: "タスク",
    discussions: "Discussions",
    events: "イベント",
    ideas: "アイデア",
    superadmin: "プラットフォーム管理",
    logout: "ログアウト",
    myApps: "マイ getRIDA アプリ",
    spaces: "ワークスペース",
    newWorkspace: "新しいワークスペース",
    noProject: "プロジェクトなし"
  },
  pageTitles: {
    login: "ログイン",
    signup: "新規登録",
    forgotPassword: "パスワードをお忘れの方",
    resetPassword: "パスワードの再設定",
    confirmEmail: "メールアドレスの変更",
    invitation: "Invitation",
    profile: "プロフィール",
    tasks: "マイタスク",
    discussions: "Discussions",
    events: "イベント",
    ideas: "アイデア",
    newIdea: "新しいアイデア",
    superadmin: "Administration"
  },
  wsTabs: {
    projects: "プロジェクト",
    members: "メンバー",
    followed: "フォロー中のタスク",
    events: "イベント",
    discussions: "Discussions"
  },
  taskTabs: {
    subtasks: "サブタスク",
    conversation: "Conversation",
    decisions: "意思決定",
    documents: "Documents",
    subscribers: "フォロワー",
    activity: "アクティビティ"
  },
  task: {
    title: "タイトル",
    titlePlaceholder: "例：ホームページを書く",
    description: "Description",
    optional: "（任意）",
    assignee: "担当者",
    nobody: "なし",
    priority: "優先度",
    priorityLow: "低",
    priorityMedium: "中",
    priorityHigh: "高",
    status: "ステータス",
    dueDate: "期限",
    cancel: "キャンセル",
    newProject: "新しいプロジェクト",
    newSubtask: "新しいサブタスク",
    createProject: "プロジェクトを作成",
    createSubtask: "サブタスクを作成",
    access: "プロジェクトへのアクセス",
    accessRestricted: "制限付き",
    accessRestrictedDesc: "作成者、管理者、および下で選んだメンバー。",
    accessWorkspace: "ワークスペース全体",
    accessWorkspaceDesc: "ワークスペースのすべてのメンバー。",
    allowedMembers: "許可するメンバー（制限付きの場合）：",
    projectsList: "このワークスペースに紐づくプロジェクトの一覧。",
    noProjects: "プロジェクトがありません。作成して始めましょう。",
    subscribe: "フォローする",
    subscribed: "フォロー中",
    edit: "編集",
    projectMembers: "プロジェクトのメンバー",
    attachToProject: "プロジェクトの下に移動…",
    unassigned: "未割り当て",
    noDescription: "説明はありません。",
    prefixProject: "プロジェクト",
    prefixTask: "タスク",
    viewBoard: "Kanban",
    viewList: "リスト",
    viewTree: "ツリー",
    viewStructure: "Structure",
    viewLabel: "ビュー",
    structureDepthLabel: "表示する階層",
    goUp: "上へ戻る",
    treeTaskCol: "タスク",
    treeOpenSubtasks: "未完了のサブタスク",
    treeOpenSubSubtasks: "未完了のサブサブタスク",
    noTasks: "タスクがありません",
    dropHere: "ここにタスクをドロップ",
    subtaskWord: "サブタスク",
    subtasksWord: "サブタスク",
    dragToReorder: "ドラッグして並べ替え",
    showMore: "もっと見る",
    showLess: "表示を減らす",
    attachments: "添付ファイル",
    addSubtask: "サブタスクを追加",
    save: "保存",
    deleteHint: "このタスクを完全に削除します。",
    subscribeTitle: "フォローする",
    unsubscribeTitle: "フォローを解除",
    noTasksInProject: "このプロジェクトにはタスクがありません。最初のタスクを作成しましょう。",
    noSubtasks: "サブタスクはありません。",
    chatEmpty: "メッセージがありません。会話を始めましょう。",
    deleteTaskTitle: "タスクを削除",
    confirmDelete: "削除しますか？",
    delete: "削除"
  },
  status: {
    TODO: "未着手",
    IN_PROGRESS: "進行中",
    DONE: "完了"
  },
  priority: {
    LOW: "低",
    MEDIUM: "中",
    HIGH: "高"
  },
  export: {
    button: "エクスポート",
    colName: "名前",
    colLevel: "階層",
    colPriority: "Importance",
    colDueDate: "終了日",
    colAssignee: "担当者",
    colStatus: "ステータス"
  },
  search: {
    open: "検索",
    close: "検索を閉じる",
    placeholder: "キーワードで検索…",
    scope: "{task} とその下の階層を検索",
    scopeWorkspace: "{name} ワークスペースとそのすべての内容を検索",
    history: "最近の検索",
    historyEmpty: "最近の検索はありません",
    results: "{n} 件の結果",
    noResults: "結果がありません",
    loading: "検索中…",
    typeSubtask: "サブタスク",
    typeComment: "Discussion",
    typeDecision: "意思決定",
    typeDocument: "Document"
  },
  dashboard: {
    greeting: "こんにちは",
    overview: "あなたの作業の概要です。",
    myTasks: "やるべきタスク",
    noMyTasks: "現在、あなたに割り当てられたタスクはありません。",
    showProjects: "プロジェクトを表示",
    myWorkspaces: "マイワークスペース",
    newWorkspace: "新しいワークスペース",
    noWorkspaces: "アクティブなワークスペースがありません。作成して始めましょう。",
    archivedWorkspaces: "アーカイブ済みワークスペース",
    archivedOn: "アーカイブ日",
    unarchive: "アーカイブ解除",
    delete: "削除",
    projectWord: "プロジェクト",
    projectsWord: "プロジェクト",
    memberWord: "メンバー",
    membersWord: "メンバー",
    welcomeTitle: "getRIDA へようこそ 🎉",
    welcomeDesc: "まずは最初のワークスペースを作成しましょう。先にプランを選び、その後プロジェクト、タスク、メンバーを追加できます。",
    createFirst: "ワークスペースを作成"
  },
  profile: {
    back: "ホーム",
    title: "プロフィール",
    photo: "Photo",
    identity: "基本情報",
    tabLogin: "ログイン",
    language: "言語",
    email: "メールアドレス",
    password: "パスワード",
    savedProfile: "プロフィールを更新しました。",
    passwordChanged: "パスワードを変更しました。",
    emailSent: "新しいアドレス宛に確認メールを送信しました。受け取ったリンクをクリックして確定してください。",
    emailChanged: "メールアドレスを変更しました。",
    notifications: "Notifications",
    notifSaved: "通知設定を保存しました。",
    photoChoose: "写真を選ぶ",
    photoChange: "写真を変更",
    photoHint: "JPEG、PNG、または WebP。最大 2 MB。",
    photoSave: "保存",
    photoSaving: "保存中…",
    photoRemove: "削除",
    photoAlt: "写真のプレビュー"
  },
  members: {
    list: "このワークスペースに紐づくメンバーの一覧。",
    listAdminNote: "メンバーを追加できるのはワークスペースの管理者のみです",
    seatUsage: "{used} / {max} シート使用中",
    perMemberCost: "アクティブなメンバーごと：月額 {price}",
    billedUserMonthWarning: "最初の {free} ユーザーは無料です。それを超えると、追加したメンバーは1ユーザー月として全額で課金されます。ごく短時間だけアクティブだった場合や、直後に無効化した場合も同様です。",
    invite: "メンバーを招待",
    you: "（あなた）",
    deactivated: "無効",
    creator: "（作成者）",
    modify: "編集",
    doneEditing: "完了",
    back: "戻る",
    roleUser: "ユーザー",
    roleAdmin: "管理者",
    pendingInvitations: "保留中の招待",
    expired: "期限切れ",
    pendingExpires: "保留中 · 有効期限",
    cancel: "キャンセル",
    resend: "再送信",
    invitationSent: "招待メールを送信しました：",
    memberAdded: "メンバーをワークスペースに直接追加しました：",
    emailLabel: "相手のメールアドレス",
    emailPlaceholder: "person@example.com",
    emailHint: "すでにアカウントをお持ちの場合は、すぐに追加されます。そうでない場合は、アカウント作成を案内するメールが届きます。",
    roleLabel: "役割",
    roleHint: "管理者はメンバーの招待、無効化、役割の管理ができます。",
    sendInvitation: "招待を送信",
    reactivate: "再有効化",
    deactivate: "無効化"
  },
  workspace: {
    prefix: "ワークスペース：",
    archive: "アーカイブ",
    administration: "Administration",
    administrationDesc: "このワークスペースを管理します。",
    adminEnoughAdmins: "このワークスペースには複数の管理者を置いておきましょう。そうすれば、誰かが対応できなくなっても管理を続けられます。",
    tabPlan: "プラン",
    tabAccess: "アクセス",
    tabIdentity: "基本情報",
    tabUsage: "使用状況",
    tabBilling: "請求",
    tabGuide: "使い方",
    adminMode: "管理モード",
    exitAdmin: "管理モードを終了",
    exit: "終了",
    archiveSectionTitle: "アーカイブ",
    archiveSectionDesc: "アーカイブすると、データを削除せずにワークスペースを非表示にします。アーカイブ後は、復元または完全削除ができます。",
    archivedBanner: "このワークスペースはアーカイブされ、アクティブな一覧から非表示になっています。",
    archiveWarning: "アーカイブされたワークスペースは1か月後に削除されます。",
    archiveConfirmQuestion: "このワークスペースをアーカイブしますか？",
    archiveConfirm: "はい、アーカイブします",
    archiveCancel: "キャンセル",
    archivedConfirmation: "このワークスペースはアーカイブされました。ホームから見つけて再有効化できます。",
    unarchive: "アーカイブ解除",
    deletePermanently: "完全に削除",
    followedDesc: "このワークスペースで、あなたがフォロー（👁）しているタスク。",
    followedEmpty: "このワークスペースでフォローしているタスクはありません。",
    eventsDesc: "このワークスペースで、あなたがフォローしているタスクに起きた最近の変更を、新しい順に表示します。",
    eventsEmpty: "このワークスペースにはイベントがありません。",
    discussionsDesc: "このワークスペースのタスクのうち、あなたがフォローしている間にメッセージを受け取ったディスカッション。",
    discussionsEmpty: "このワークスペースにはディスカッションがありません。",
    notFollowing: "（フォロー解除済み）",
    rename: "ワークスペースの名前を変更",
    renameSave: "保存",
    renameCancel: "キャンセル",
    renameEmpty: "名前を入力してください。"
  },
  identity: {
    desc: "このワークスペースに紐づく会社情報。",
    legalName: "会社名",
    siret: "SIRET",
    vatNumber: "EU 域内 VAT 番号",
    addressLine1: "住所",
    postalCode: "郵便番号",
    city: "市区町村",
    country: "国",
    contactEmail: "連絡先メールアドレス",
    phone: "電話番号",
    optional: "（任意）",
    save: "保存",
    saved: "情報を保存しました。"
  },
  usage: {
    desc: "このワークスペースの使用状況を、プランの上限と比較して表示します。",
    plan: "プラン",
    changePlan: "プランを変更",
    applyChange: "変更を適用",
    cancel: "キャンセル",
    maxSeatsLive: "許可される最大シート数：{seats}",
    currentMembersLive: "アクティブなメンバー：{n}",
    capRequired: "この有料プランでは予算上限を指定してください。",
    seatsOverWarning: "現在アクティブな {m} 名のメンバーでは、選択中のプランの最小上限は {min} である必要があります。上限を引き上げるか、プランを下げるか、アクティブなユーザーを削除してください。",
    seatsOverWarningFree: "FREE プランは {seats} ユーザーまでに制限されていますが、アクティブなメンバーが {m} 名います。有料プランに切り替えるか、アクティブなユーザーを削除してください。",
    seatsOk: "設定は有効です — アクティブなメンバー {m} 名に対して {seats} シートが許可されています。",
    planErrorCapUnset: "{plan} に切り替えるには、まず下で、{n} 名のメンバーをまかなう予算上限を設定してください。",
    planErrorSeatLimit: "{n} 名のメンバーは、{plan} の現在の上限を超えてしまいます。下で上限を引き上げてください（またはメンバー数を減らしてください）。",
    planRecapDesc: "現在のプランと、その内容。",
    capChosen: "次の上限を選択しました：月額 {cap}。",
    capChosenEditPrefix: "次の上限を選択しました：",
    capChosenEditSuffix: "€ / 月",
    capMonthlyLabel: "月額の支払い上限",
    perMonth: "/ 月",
    usersMax: "最大 {n} ユーザー",
    usersMaxUnlimited: "ユーザー数無制限",
    includes: "このプランに含まれるもの",
    members: "メンバー",
    projects: "プロジェクト",
    storage: "ストレージ",
    perUser: "ユーザーあたり",
    pendingInvites: "保留中の招待",
    unlimited: "無制限",
    nearLimit: "次の項目でプランの上限に近づいています：{items}。プランのアップグレードをご検討ください。",
    pendingPlanNotice: "{plan} への変更を保存しました。次回の夜間処理で反映されます。",
    activatePlan: "プランを有効化",
    activateImmediateNote: "予算上限を設定しカードを登録すると、プランはただちに有効になります。",
    planErrorNoCard: "{plan} を有効化するには、まず下記で支払い用カードを登録してください。"
  },
  billingInfo: {
    title: "請求の仕組み",
    intro: "ワークスペースは使用量に応じて請求されます。利用している人の分だけ支払い、金額は自分で管理できます。",
    budgetTitle: "予算上限は自分で設定します",
    budgetBody: "有料プランではシート数の制限はありません。思わぬ請求を避けるため、月額の上限金額を自分で設定します。これが請求されるシート数の上限に換算されます。この上限が設定されるまで、新しいメンバーは追加できません。上限はいつでも引き上げ・引き下げできます。",
    points: [
      {
        title: "請求は月1回",
        body: "その月の使用量を合算し、1通の請求書で後からまとめて精算します。メンバーを追加した時点で引き落とされることはありません。"
      },
      {
        title: "単位：ユーザー月",
        body: "その月に一瞬でもシートを持った人は、全額で1単位としてカウントされます（日割りなし）。同じユーザーは、何度追加・削除しても1回だけカウントされます。"
      },
      {
        title: "最初の5名は無料",
        body: "5ユーザー分の無料枠がすべてのプランに適用されます。6人目以降のユーザー分だけ支払います。5名以下のチームは一切支払いが発生しません。"
      },
      {
        title: "料金",
        body: "無料：0 €。PRO：5名を超えた分、ユーザーあたり月額 3 €。BUSINESS：5名を超えた分、ユーザーあたり月額 6 €。"
      },
      {
        title: "無料プラン",
        body: "5名まで、請求は一切ありません。それを超える場合は有料プランに移行してください。"
      },
      {
        title: "チームを入れ替える",
        body: "メンバーを無効化するとすぐにシートが1つ空きます。上限を超えずに別のメンバーを追加できます。"
      },
      {
        title: "支払い前に必ずお知らせ",
        body: "追加のたびに、請求への影響と残りの予算をお知らせします。概要は常に確認でき、支払期日の数日前にはメールでお知らせします。"
      },
      {
        title: "支払い",
        body: "有料プランでは有効なカードが必要です。支払いに失敗した場合は通知が届き、精算のための猶予が与えられます。データが削除されることは決してありません。"
      }
    ],
    notActive: "請求はまだ有効になっていません。このページではその仕組みを説明しています。",
    estimateTitle: "今月の推定コスト",
    estimateAmount: "今月は {amount}",
    estimateUsers: "これまでに {n} ユーザーが課金対象",
    estimateHint: "現時点での推定です。月末までに新しいメンバーがアクティブになると増える場合があります。",
    estimateFree: "無料プラン：請求は発生しません。",
    paymentTitle: "支払い方法",
    paymentNoCard: "毎月の請求を引き落とすカードが登録されていません。",
    paymentCardOnFile: "カードが登録されており、毎月の請求が自動的に引き落とされます。",
    paymentAdd: "カードを登録",
    paymentUpdate: "カードを変更",
    paymentHint: "Stripe の安全なページにリダイレクトされます。カード情報が getRIDA を経由することはありません。",
    paymentRemove: "カードを削除",
    paymentRemoveWarning: "カードを削除すると、請求が未払いの場合にワークスペースがブロックされることがあります（未払いの請求書はワークスペースを一時停止します）。"
  },
  billing: {
    planChangePending: "プランの変更は今夜反映されます。"
  },
  invoices: {
    listTitle: "請求書",
    currentCycleRow: "今月",
    ongoing: "進行中",
    usersCount: "{n} ユーザーが課金対象",
    estimatedAmount: "{amount}（推定）",
    viewDetail: "詳細を見る",
    backToBilling: "請求に戻る",
    currentCycleTitle: "今月",
    invoiceTitle: "請求書",
    planLabel: "プラン",
    amountLabel: "金額",
    amountEstimatedLabel: "推定金額",
    usersLabel: "課金対象ユーザー",
    statusLabel: "ステータス",
    statusPending: "保留中",
    statusPaid: "支払い済み",
    statusOverdue: "延滞",
    due: "支払期日 {date}",
    pay: "この請求書を支払う",
    payPageTitle: "請求書の支払い",
    paySimulation: "デモ：この支払いはシミュレーションです。金額は引き落とされません — カード決済は後ほど Stripe に接続されます。",
    payIntro: "この請求書の支払いを確認してください。",
    payConfirm: "{amount} を支払う",
    payCancel: "キャンセル",
    lateFeeNotice: "支払いが遅れた場合、法定利率による遅延損害金に加え、回収費用として一律 40 €（法人のお客様）が発生します。",
    currentEstimateNote: "現時点での推定です。最終金額は月末の締めで確定します。",
    usersSectionTitle: "期間中にアクティブだったユーザー",
    franchiseNote: "最初の {free} ユーザーは無料で含まれます：アクティブな {active} 名のうち {billed} 名が課金対象。",
    empty: "この期間にアクティブなユーザーはいません。",
    anonymized: "匿名化されたアカウント",
    stillActive: "まだアクティブ"
  },
  suspended: {
    title: "ワークスペースが停止されています",
    adminLead: "1通以上の月次請求書が期日を過ぎて未払いです。チームのアクセスを回復するには前月の請求書を精算する必要があります。下から直接支払うと、ワークスペースはすぐに再開されます。",
    memberLead: "このワークスペースへのアクセスは一時的に停止されています。前月の請求書が支払われていません。アクセスを回復するにはワークスペースの管理者が精算する必要があります。下から管理者に連絡してください。",
    invoicesTitle: "延滞中の請求書",
    overdueSince: "{date} に支払期日超過",
    pay: "支払う",
    adminsTitle: "連絡すべき管理者"
  },
  documents: {
    projectDocuments: "プロジェクトのドキュメント",
    taskDocuments: "Documents",
    emptyProject: "このプロジェクトにはドキュメントがありません。",
    emptyTask: "このタスクに紐づくドキュメントはありません。",
    upload: "アップロード",
    attachFromProject: "プロジェクトのドキュメントを添付",
    detach: "取り外す",
    detachTitle: "このタスクから取り外す",
    add: "ドキュメントを追加"
  },
  projectMembers: {
    title: "プロジェクトのメンバー",
    backToProject: "プロジェクトに戻る",
    creator: "作成者",
    creatorAccessNote: "プロジェクトの作成者としての正当なアクセス権。",
    membersTitle: "メンバー",
    roleAdmin: "管理者",
    roleMember: "メンバー",
    promote: "管理者に昇格",
    demote: "降格",
    remove: "外す",
    addTitle: "メンバーを追加",
    addButton: "追加",
    addEmpty: "ワークスペースのすべてのメンバーがすでにこのプロジェクトにアクセスできます。",
    visibilityTitle: "プロジェクトへのアクセス",
    currentlyRestricted: "プロジェクトは下のメンバーに制限されています。",
    currentlyOpen: "このプロジェクトはワークスペース全体に公開されています。",
    openToWorkspace: "ワークスペース全体に公開",
    restrict: "メンバーに制限",
    ownerRescue: "自分を管理者として追加",
    ownerRescueHint: "あなたはワークスペースのオーナーですが、このプロジェクトの管理者ではありません。"
  },
  decisions: {
    projectDecisions: "プロジェクトの意思決定",
    projectDecisionsDesc: "このプロジェクトのすべてのタスクで「プロジェクトの意思決定」とマークされた意思決定。",
    noProjectDecisions: "プロジェクトの意思決定はまだありません。",
    inTask: "場所：",
    taskDecisionsTop: "このタスクの意思決定",
    taskDecisions: "意思決定",
    add: "追加",
    noDecisions: "このタスクには意思決定がありません。",
    unmarkTitle: "プロジェクトレベルへの引き上げを解除",
    markTitle: "この意思決定をプロジェクトレベルに引き上げる",
    projectDecision: "プロジェクトの意思決定",
    markProjectDecision: "プロジェクトの意思決定にする",
    deleteTitle: "この意思決定を削除",
    delete: "削除"
  },
  comments: {
    placeholder: "メッセージを入力… @ でメンション、$ でドキュメント。",
    save: "保存",
    send: "コメント",
    cancel: "キャンセル",
    edit: "編集",
    edited: "（編集済み）",
    editedOn: "編集日"
  },
  followers: {
    none: "このタスクはまだ誰もフォローしていません。",
    countOne: "1名がこのタスクをフォローしています。",
    countMany: "{n} 名がこのタスクをフォローしています。",
    addPerson: "メンバーを追加…",
    add: "追加",
    you: "あなた"
  },
  activity: {
    none: "まだアクティビティはありません。",
    created: "がこのタスクを作成しました",
    statusChanged: "がステータスを変更しました：",
    priorityChanged: "が優先度を変更しました：",
    dueSet: "が期限を {date} に設定しました",
    dueRemoved: "が期限を削除しました",
    dueChanged: "が期限を変更しました：{from} → {to}",
    unassigned: "が割り当てを解除しました",
    reassigned: "が担当を {from} から {to} に変更しました",
    assigned: "が {name} に割り当てました",
    renamed: "が名前を変更しました：「{from}」→「{to}」",
    descriptionChanged: "が説明を編集しました",
    subtaskAdded: "がサブタスク「{name}」を追加しました",
    subtaskRemoved: "がサブタスク「{name}」を削除しました",
    commentAdded: "がディスカッションにメッセージを書き込みました",
    mentioned: "がディスカッションで {name} をメンションしました",
    someone: "誰か",
    modified: "がタスクを変更しました",
    mentionedYou: "がディスカッションであなたをメンションしました",
    updatedTask: "がこのタスクを更新しました",
    updatedTaskWith: "がこのタスクを更新しました：",
    and: "と",
    aspectStatus: "ステータス",
    aspectPriority: "優先度",
    aspectDueDate: "期限",
    aspectAssigned: "担当",
    aspectTitle: "タイトル",
    aspectDescription: "description",
    aspectSubtaskAdded: "サブタスクの追加",
    aspectSubtaskRemoved: "サブタスクの削除",
    followerAdded: "があなたをフォロワーに追加しました",
    decisionAdded: "が意思決定を追加しました",
    documentAdded: "がドキュメント「{name}」を追加しました",
    reparented: "がこのタスクを移動しました：{from} → {to}",
    reparentedTo: "がこのタスクを {to} の下に移動しました",
    promotedToProject: "がこのタスクをプロジェクトに変換しました：{from} → {to}",
    promotedToProjectTo: "がこのタスクをプロジェクト {to} に変換しました",
    attachedToProject: "がこのプロジェクトを別のプロジェクトの下に移しました：{from} → {to}",
    attachedToProjectTo: "がこのプロジェクトを {to} の下に移しました"
  },
  hierarchy: {
    editToggle: "階層を編集",
    editDone: "完了",
    editingBanner: "階層の編集モード",
    promote: "1階層上げる",
    promoteShort: "上げる",
    promoteToProjectTitle: "プロジェクトに変換する（新しい独立したプロジェクトを作成）",
    promoteToProjectAdminOnly: "このタスクをプロジェクトに変換できるのはプロジェクトの管理者のみです",
    attach: "別のタスクの下に付け替える",
    attachShort: "付け替える",
    attachToProjectShort: "下げる",
    attachNoSibling: "付け替えられる同階層のタスクがありません",
    attachPickSibling: "下に付け替える先…",
    confirmTitle: "階層内で移動",
    subtreeFollows: "サブタスクがある場合は一緒に移動します。",
    confirmMove: "移動",
    moving: "移動中…"
  },
  promoteToProject: {
    title: "プロジェクトに変換",
    intro: "このタスクは独立したプロジェクトになります。サブタスクも一緒に移り、新しいプロジェクトを構成します。下の人々がメンバーになります。あとから他の人も追加できます。",
    backToTask: "タスクに戻る",
    alertTitle: "新しいプロジェクトを作成します",
    alertBody: "このタスクはプロジェクト「{project}」から離れ、独自のメンバーと独自のアクセスルールを持つ独立したプロジェクトになります。アクセスルールは別途管理します。",
    membersTitle: "新しいプロジェクトのメンバー",
    roleAdmin: "管理者",
    roleMember: "メンバー",
    warningTitle: "ご注意",
    warningRestricted: "これらのタスクを現在のプロジェクト経由でのみ見ていた、担当ではない人々は、プロジェクトが分離されるとアクセスできなくなります。",
    warningWorkspace: "現在のプロジェクトはワークスペース全体に公開されています。変換後は、上に挙げた人々だけがこれらのタスクを見られます。他のワークスペースメンバーはその表示を失います。",
    confirmButton: "プロジェクトに変換",
    confirming: "変換中…"
  },
  attachToProject: {
    title: "このプロジェクトを別のプロジェクトの下に移す",
    backToProject: "プロジェクトに戻る",
    intro: "「{source}」は「{target}」の一部になります。アクセス権は自身のメンバーではなく、受け入れ先プロジェクトのメンバーに依存するようになります。",
    pickIntro: "「{project}」を移す先のプロジェクトを選んでください。このワークスペースであなたが管理するプロジェクトのみ表示されます。",
    pickEmpty: "受け入れ先となるプロジェクトがありません。このワークスペースの別のプロジェクトの管理者である必要があります。",
    pickSelect: "選ぶ",
    targetLabel: "受け入れ先プロジェクト",
    changeTarget: "受け入れ先プロジェクトを変更",
    workspaceNoticeTitle: "ご注意",
    workspaceNoticeBody: "「{source}」はワークスペース全体に公開されていました。「{target}」の下に移すと公開されなくなり、以降は「{target}」のアクセス権に従います。",
    blockersTitle: "移動がブロックされました：アクセス権を失う人がいます",
    blockersBody: "下の人々は「{source}」へのアクセス権（担当、メンバー、または作成者）を持っていますが、「{target}」へのアクセス権はありません。この移動により、その人々のアクセス権が失われます。先に「{target}」へ追加するか、「{source}」から外してから、もう一度お試しください。",
    blockerReason: "「{target}」へのアクセス権なし",
    exposureTitle: "受け入れ先プロジェクトのチームがこのプロジェクトを目にします",
    exposureBody: "「{source}」を「{target}」の下に移すと、下の人々 —「{target}」へのアクセス権はあるが「{source}」へはまだない人々 — がその内容すべてを見られるようになります。",
    exposureEmpty: "新たにアクセス権を得る人はいません。受け入れ先プロジェクトのチームはすでにこのプロジェクトにアクセスできます。",
    confirmButton: "このプロジェクトを移す",
    confirming: "移動中…",
    blockedHint: "アクセス権を失う人が残っている間、ボタンは無効です。",
    errNotAProject: "別のプロジェクトの下に移せるのはプロジェクト（ルートタスク）のみです。",
    errTargetNotProject: "受け入れ先プロジェクトが見つからないか、プロジェクトではありません。",
    errCycle: "プロジェクトを自身の下に移すことはできません。",
    errCrossWorkspace: "両方のプロジェクトは同じワークスペースに属している必要があります。",
    errNotProjectAdmin: "移動元と受け入れ先の両方のプロジェクトの管理者である必要があります。",
    errBlocked: "移動できません：アクセス権を失う人がいます。ブロックを解消してから、もう一度お試しください。"
  },
  events: {
    title: "イベント",
    desc: "あなたがフォロー（👁）しているタスクに起きた最近の変更を、新しい順に表示します。タスクをフォローすると、その更新がここに表示されます。",
    empty: "まだイベントがありません。タスクをフォローすると、その変更をお知らせします。",
    hideMine: "自分の操作を非表示"
  },
  discussionsPage: {
    title: "Discussions",
    empty: "ディスカッションがありません。タスクをフォローするか、メッセージを書き込むと、ここに表示されます。"
  },
  filters: {
    reset: "フィルターをリセット"
  },
  sort: {
    by: "並び替え",
    asc: "昇順",
    desc: "降順",
    task: {
      echeance: "期限",
      priorite: "優先度",
      titre: "タイトル",
      creation: "作成日",
      statut: "ステータス",
      assigne: "担当者"
    },
    discussion: {
      activite: "最終アクティビティ",
      creation: "作成日",
      titre: "タイトル"
    },
    event: {
      date: "Date",
      titre: "タイトル"
    }
  },
  descriptionReveal: {
    show: "説明を表示",
    hide: "説明を非表示",
    more: "もっと見る",
    less: "表示を減らす"
  },
  newWorkspace: {
    back: "ホーム",
    title: "新しいワークスペース",
    nameLabel: "ワークスペース名",
    namePlaceholder: "例：マーケティングチーム",
    planLabel: "プラン",
    planHint: "あとからワークスペースの管理画面で変更できます。",
    planStep: "プランを選択",
    create: "ワークスペースを作成"
  },
  deleteWorkspace: {
    title: "ワークスペースを削除",
    warning: "この操作は取り消せません。「{name}」を削除すると、その内容すべてが完全に削除されます：",
    projects: "プロジェクト",
    subtasks: "サブタスク",
    members: "メンバー",
    pendingInvitations: "保留中の招待",
    lossWarning: "上記のすべてのタスクとプロジェクトは失われ、復元できません。",
    confirmPrompt: "確認のため、ワークスペース名を入力してください：",
    deleting: "削除中…",
    deleteButton: "このワークスペースを完全に削除"
  },
  documentPage: {
    file: "ファイル",
    maxSize: "最大 10 MB。",
    dropHint: "ここにファイルをドラッグするか、選択してください",
    simpleName: "表示名",
    optional: "（任意）",
    namePlaceholder: "既定：ファイル名",
    upload: "アップロード",
    rename: "名前を変更",
    deleteConfirm: "このドキュメントを削除しますか？紐づくすべてのタスクから取り外されます。",
    delete: "削除",
    download: "ダウンロード",
    uploadedBy: "アップロード者",
    uploadedOn: "アップロード日",
    size: "サイズ",
    linkedTasks: "関連するタスク",
    noLinks: "このドキュメントはどのタスクにも紐づいていません。",
    cancel: "キャンセル",
    newTitle: "ドキュメントを追加",
    tabFile: "ファイルをアップロード",
    tabLink: "リンクを追加",
    linkUrl: "アドレス（URL）",
    urlPlaceholder: "https://example.com/document",
    linkNamePlaceholder: "既定：サイトのアドレス",
    addLink: "リンクを追加",
    openInNewTab: "開く",
    openLink: "リンクを開く",
    linkLabel: "リンク",
    newDesc: "ドキュメントはプロジェクトのドキュメントに追加され、「{title}」に紐づけられます。",
    attachTitle: "ドキュメントを添付",
    attachDesc: "「{title}」に紐づけるプロジェクトのドキュメント。",
    attachEmpty: "このプロジェクトに利用できるドキュメントがありません。タスクからアップロードしてください。",
    attach: "添付",
    unitBytes: "B",
    unitKb: "KB",
    unitMb: "MB"
  },
  profileForms: {
    save: "保存",
    currentEmail: "現在のアドレス：",
    newEmail: "新しいメールアドレス",
    currentPassword: "現在のパスワード",
    emailChangeHint: "確認メールが新しいアドレスに送信されます。変更は、受け取ったリンクをクリックした後に反映されます。",
    sendConfirmation: "確認メールを送信",
    newPassword: "新しいパスワード",
    confirmNewPassword: "新しいパスワードを確認",
    changePassword: "パスワードを変更",
    confirmPassword: "パスワードを確認",
    createAndJoin: "アカウントを作成して参加"
  },
  invitePage: {
    unavailable: "招待を利用できません",
    expired: "この招待リンクは期限切れです。相手に新しい招待を再送してもらってください。",
    invalid: "この招待リンクは無効か、すでに使用されています。",
    goToLogin: "ログインへ進む",
    invitesYou: "さんがあなたをワークスペースに招待しています",
    createToAccept: "アカウントを作成して承諾してください。",
    alreadyAccount: "すでに getRIDA アカウントをお持ちです — ワークスペースに参加してからログインしてください。",
    join: "ワークスペースに参加",
    loggedInAs: "{name} のアカウントでログインしています。",
    signOutToContinue: "{email} で「{workspace}」に参加するには、先にログアウトしてください。",
    signOutAndContinue: "ログアウトして続ける"
  },
  forgotPassword: {
    title: "パスワードをお忘れの方",
    desc: "メールアドレスを入力してください。アカウントが存在する場合は、パスワードを再設定するリンクをお送りします。",
    emailLabel: "Email",
    submit: "リンクを送信",
    sent: "このアドレスのアカウントが存在する場合、再設定用リンクを記載したメールをお送りしました。迷惑メールフォルダもご確認ください。",
    backToLogin: "ログインに戻る",
    unavailable: "リンクを利用できません",
    invalid: "この再設定リンクは無効か、すでに使用されています。",
    expired: "この再設定リンクは期限切れです。新しいリンクをリクエストしてください。",
    resetTitle: "新しいパスワード",
    resetDesc: "{email} の新しいパスワードを設定してください。",
    newPassword: "新しいパスワード",
    confirmPassword: "パスワードを確認",
    resetSubmit: "パスワードを再設定"
  },
  confirmEmail: {
    unavailable: "リンクを利用できません",
    expired: "この確認リンクは期限切れです。プロフィールからリクエストをやり直してください。",
    invalid: "このリンクは無効か、すでに使用されています。",
    prompt: "メールアドレスを次のアドレスへ変更することを確認してください",
    confirmButton: "新しいメールアドレスを確認"
  },
  membersPage: {
    title: "メンバー",
    invite: "メンバーを招待",
    resent: "招待メールを {email} に再送しました。",
    you: "（あなた）",
    owner: "オーナー",
    member: "メンバー",
    pendingInvitations: "保留中の招待",
    expired: "期限切れ",
    pendingExpires: "保留中 · 有効期限",
    resend: "再送信",
    cancel: "キャンセル"
  },
  email: {
    changeSubject: "getRIDA の新しいメールアドレスを確認してください",
    changeBody: "{name} さん\r\n\r\nお客様の getRIDA アカウントで、メールアドレスを「{newEmail}」へ変更するリクエストがありました。確定するには、下のリンクをクリックしてください：\r\n\r\n{url}\r\n\r\nこのリンクは {expires} に期限切れになります。\r\n\r\nこのリクエストに心当たりがない場合は、このメールを無視してください。現在のアドレスは変更されません。\r\n\r\n— getRIDA チーム",
    inviteSubject: "{inviter} さんが getRIDA の「{workspace}」への参加に招待しています",
    inviteBody: "こんにちは\r\n\r\n{inviter} さんが、getRIDA のワークスペース「{workspace}」での共同作業にあなたを招待しています。アカウントを作成して参加するには、下のリンクをクリックしてください：\r\n\r\n{url}\r\n\r\nこのリンクは {expires} に期限切れになります。\r\n\r\n心当たりがない場合は、このメールを無視してください。\r\n\r\n— getRIDA チーム",
    inviteAcceptedSubject: "{member} さんが getRIDA の「{workspace}」に参加しました",
    inviteAcceptedBody: "{inviter} さん\r\n\r\n{member}（{email}）さんが招待を承諾し、getRIDA のワークスペース「{workspace}」に参加しました。\r\n\r\nワークスペースのメンバー一覧から確認できます：\r\n\r\n{url}\r\n\r\n— getRIDA チーム",
    addedSubject: "{inviter} さんが getRIDA の「{workspace}」にあなたを追加しました",
    addedBody: "こんにちは\r\n\r\n{inviter} さんが、getRIDA のワークスペース「{workspace}」にあなたを追加しました。今すぐアクセスできます：\r\n\r\n{url}\r\n\r\n心当たりがない場合は、このメールを無視してください。\r\n\r\n— getRIDA チーム",
    resetSubject: "getRIDA のパスワードを再設定してください",
    resetBody: "{name} さん\r\n\r\nお客様の getRIDA アカウントでパスワード再設定のリクエストがありました。新しいパスワードを設定するには、下のリンクをクリックしてください：\r\n\r\n{url}\r\n\r\nこのリンクは {expires} に期限切れになります。\r\n\r\nこのリクエストに心当たりがない場合は、このメールを無視してください。現在のパスワードは変更されません。\r\n\r\n— getRIDA チーム",
    notifyMentionSubject: "{actor} さんが「{task}」であなたをメンションしました",
    notifyMentionBody: "{name} さん\r\n\r\n{actor} さんが getRIDA のタスク「{task}」（{workspace}）のディスカッションであなたをメンションしました。",
    notifyAssignedSubject: "タスクが割り当てられました：「{task}」",
    notifyAssignedBody: "{name} さん\r\n\r\n{actor} さんが getRIDA のタスク「{task}」（{workspace}）をあなたに割り当てました。",
    notifyFollowerSubject: "「{task}」をフォローするようになりました",
    notifyFollowerBody: "{name} さん\r\n\r\n{actor} さんが getRIDA のタスク「{task}」（{workspace}）のフォロワーにあなたを追加しました。今後、このタスクの更新が届きます。",
    notifyUpdateSubject: "「{task}」のアクティビティ",
    notifyUpdateBody: "{name} さん\r\n\r\n{actor} さんが {detail} — getRIDA のタスク「{task}」（{workspace}）。",
    notifyFooter: "—\r\n通知設定を管理：{manage}\r\n\r\n— getRIDA チーム",
    notifyCtaTask: "タスクを見る",
    notifyManageLabel: "通知設定を管理",
    digestSubject: "getRIDA のアクティビティまとめ",
    digestIntro: "{name} さん\r\n\r\n前回のまとめ以降、あなたがフォローしているタスクの新着は次のとおりです：",
    digestTaskHeader: "{task} — {workspace}",
    digestLine: "· {actor} {detail}",
    digestFooter: "—\r\nこのまとめは、あなたがこれらのタスクをフォローしているため届いています。\r\n通知設定を管理：{manage}\r\n\r\n— getRIDA チーム"
  },
  notifications: {
    intro: "getRIDA からのメール通知の受け取り方を選べます。アプリ内で読むと保留中のメールはキャンセルされます。アクティブなメンバーにはほとんど届きません。",
    emailEnabled: "メール通知を受け取る",
    channelInstant: "即時",
    channelDigest: "まとめ",
    channelOff: "受け取らない",
    digestCadence: "まとめの頻度",
    digestCadenceHint: "「まとめ」の通知を1通のメールにまとめます。",
    digestDaily: "1日1回",
    digestHourly: "1時間ごと",
    categories: {
      mentions: {
        label: "メンション（@自分）",
        hint: "ディスカッションであなたがメンションされたとき。"
      },
      assignments: {
        label: "自分に関わるタスク",
        hint: "タスクの割り当て、またはフォロワーへの追加。"
      },
      discussions: {
        label: "フォロー中タスクのディスカッション",
        hint: "メンションを除く新着メッセージ。"
      },
      taskChanges: {
        label: "フォロー中タスクの変更",
        hint: "ステータス、期限、優先度、タイトル、サブタスクなど。"
      },
      dueReminders: {
        label: "期限リマインダー",
        hint: "自分に割り当てられたタスクの期限が近づいたとき。"
      }
    }
  },
  theme: {
    darkMode: "ダークモード"
  },
  shortcuts: {
    title: "キーボードショートカット",
    primary: "主な操作",
    edit: "編集",
    cancel: "キャンセル / 閉じる",
    close: "閉じる"
  },
  appError: {
    title: "エラーが発生しました",
    desc: "ページを表示できませんでした。アップデート直後に起きることがあります。ページを再読み込みして最新バージョンを取得してください。",
    reload: "ページを再読み込み"
  },
  budgetCap: {
    title: "月額予算上限",
    hint: "有料プランでは、月額の上限金額を自分で設定します。許可されるシート数 = この上限 ÷ ユーザーあたりの料金。設定されるまで、メンバーは追加できません。",
    label: "月額上限（€）",
    save: "上限を保存",
    current: "上限：{amount} / 月 → 許可シート数 {seats}",
    active: "アクティブなメンバー {n} 名",
    unsetWarning: "上限が未設定です。メンバーを追加するには設定してください。",
    unitNote: "単価：ユーザーあたり月額 {price}。"
  },
  landing: {
    signIn: "アカウントにアクセス",
    signUp: "新規登録",
    openApp: "ワークスペースを開く",
    nav: {
      advantages: "特長",
      comparatif: "比較",
      pricing: "料金",
      faq: "FAQ"
    },
    heroTitle: "チームで使う共同プロジェクト管理ツール",
    heroSubtitle: "プロジェクト、タスク、ディスカッション、意思決定を一つの場所に — チーム全体で、割高な料金を払わずに。",
    heroPrimary: "無料で始める",
    heroNoCard: "クレジットカード不要",
    trustEu: "ヨーロッパでホスティング",
    trustLangs: "15言語対応",
    trustStorage: "ストレージ込み",
    advantagesTitle: "getRIDA を選ぶ理由",
    advFloorTitle: "最低水準の料金",
    advFloorDesc: "低価格なユーザー料金と、上限付きの無料ストレージ。実際のコストに最も近い料金です。",
    advSovTitle: "主権",
    advSovDesc: "データはヨーロッパでホスティングされ、自分で管理でき、いつでもエクスポートできます。",
    advSimpleTitle: "シンプルさ",
    advSimpleDesc: "入れ子のサブタスク、リストビューとボードビュー、ディスカッションと意思決定を一つに。",
    advMultiTitle: "多言語対応",
    advMultiDesc: "インターフェースは英語、フランス語、スペイン語、ドイツ語、イタリア語に対応し、ユーザーごとに設定できます。",
    offersTitle: "シンプルなプラン",
    offersSubtitle: "ユーザーあたり定額、ボリュームディスカウントなし。",
    franchiseBanner: "最初の {free} ユーザーは無料 — それ以降の分だけお支払いいただきます。",
    priceAboveFranchise: "{free} を超える分、ユーザーあたり",
    billingMonthly: "月払い",
    billingYearly: "年払い",
    billingYearlyNote: "2か月分無料",
    perMonth: "/ ユーザー / 月",
    perYear: "/ ユーザー / 年",
    upTo: "最大",
    perUser: "/ ユーザー",
    planFree: "Free",
    planPro: "Pro",
    planBusiness: "Business",
    rowSeats: "ユーザー",
    rowStorage: "ストレージ",
    rowSpecifics: "含まれるもの",
    freePrice: "0 €",
    freeSeats: "5名まで",
    freeStorage: "2 GB",
    freeSpec: "始めるのに必要なものを",
    proSeats: "無制限",
    proStorage: "5 GB / ユーザー",
    proSpec: "1か月無料トライアル",
    businessSeats: "無制限",
    businessStorage: "20 GB / ユーザー",
    businessSpec: "SSO、SLA、専任サポート",
    freeCta: "ワークスペースを作成",
    proCta: "Pro を試す",
    businessCta: "お問い合わせ",
    offersFootnote: "ストレージ込み。クォータを超えた場合はセーフガードが適用されます。",
    faqTitle: "よくある質問",
    faq1Q: "無料ストレージは何をカバーしますか？",
    faq1A: "各プランには、ドキュメントや添付ファイル用のストレージ枠が含まれます。クォータを超えるとセーフガードが適用されますが、データには引き続きアクセスできます。",
    faq2Q: "データはどこでホスティングされますか？",
    faq2A: "ヨーロッパです。データは自分で管理でき、いつでもエクスポートできます。",
    faq3Q: "いつでも解約できますか？",
    faq3A: "はい。有料プランは契約の縛りがなく、いつでも無料プランに戻せます。",
    faq4Q: "支払わずに試せますか？",
    faq4A: "はい。Free プランはクレジットカード不要で無料、Pro プランは1か月の無料トライアルを提供しています。",
    faq5Q: "請求はどのように行われますか？",
    faq5A: "アクティブなユーザーごとに月額でお支払いいただきます。ただし最初の {free} ユーザーは、すべてのプランで常に無料です。それを超える追加ユーザーの分だけ、選んだプランの料金で課金されます。",
    finalTitle: "数分でワークスペースを作成",
    finalSubtitle: "無料で始められ、クレジットカードは不要。",
    finalCta: "無料で始める",
    footerTagline: "プロジェクト管理を、ストレージ並みの価格で。",
    footerLegal: "法的事項",
    footerTerms: "利用規約",
    footerPrivacy: "プライバシー",
    footerCompare: "比較",
    compareCta: "getRIDA を Asana、monday.com、Trello、Notion、ClickUp と比較",
    footerRights: "無断複写・転載を禁じます。"
  },
  emailDomains: {
    title: "メールドメインによるアクセス制限",
    desc: "このワークスペースへのアクセスを、メールアドレスが特定のドメインに属する人（たとえば同じ会社の社員）に限定します。制限しない場合は空のままにしてください。",
    label: "許可するドメイン",
    placeholder: "acme.com, acme.co",
    hint: "ドメインはカンマで区切ってください。「@」より後の部分のみが対象です（サブドメインは含まれません）。",
    nonCompliantTitle: "対象外の既存メンバー",
    nonCompliantDesc: "これらのメンバーはすでに参加済みで、削除されません。このルールは新しい招待とメールアドレスの変更に適用されます。",
    save: "保存",
    saved: "制限を保存しました。"
  },
  errors: {
    emailDomainNotAllowed: "このメールアドレスは、このワークスペースで許可されたドメインに属していません。",
    emailDomainBlockedByWorkspace: "変更できません：ワークスペース「{workspace}」は特定のメールドメインのみを許可しており、この新しいアドレスはその対象ではありません。",
    emailDomainExcludesSelf: "自分自身のメールアドレスを除外してしまうようなドメインの一覧は設定できません。",
    invalidData: "データが無効です。",
    firstNameMin: "名は2文字以上で入力してください。",
    emailInvalid: "メールアドレスが無効です。",
    passwordMin8: "パスワードは8文字以上で入力してください。",
    accountExists: "このメールアドレスのアカウントはすでに存在します。",
    passwordRequired: "パスワードが必要です。",
    invalidCredentials: "認証情報が無効です。",
    taskNotFoundOrDenied: "タスクが見つからないか、アクセスが拒否されました。",
    chooseFile: "ファイルを選択してください。",
    fileTooLarge: "ファイルが大きすぎます（最大 10 MB）。",
    nameRequired: "名前が必要です。",
    documentNotFound: "ドキュメントが見つかりません。",
    accessDenied: "アクセスが拒否されました。",
    decisionEmpty: "意思決定を空にはできません。",
    documentNotInProject: "このプロジェクトにドキュメントが見つかりません。",
    imageFormat: "対応していない形式です（JPEG、PNG、または WebP）。",
    imageTooLarge: "画像が大きすぎます（最大 2 MB）。",
    noPhotoToCrop: "トリミングする写真がありません。先に画像を選択してください。",
    currentPasswordRequired: "現在のパスワードが必要です。",
    newPasswordMin8: "新しいパスワードは8文字以上で入力してください。",
    passwordsMismatch: "2つのパスワードが一致しません。",
    userNotFound: "ユーザーが見つかりません。",
    currentPasswordIncorrect: "現在のパスワードが正しくありません。",
    sameEmail: "それはすでに現在のアドレスです。",
    passwordIncorrect: "パスワードが正しくありません。",
    emailTaken: "このメールアドレスはすでに使用されています。",
    linkInvalid: "リンクが無効です。",
    linkInvalidOrUsed: "リンクが無効か、すでに使用されています。",
    linkExpired: "このリンクは期限切れです。",
    emailNowUsed: "このメールアドレスは現在、別のアカウントで使用されています。",
    titleRequired: "タイトルが必要です。",
    cannotMoveProject: "プロジェクトは階層内で移動できません。",
    moveNoop: "タスクはすでにその場所にあります。",
    moveInvalid: "移動できません。",
    moveCrossProject: "移動できません：プロジェクトの外に出てしまいます。",
    moveIntoDescendant: "タスクを自身のサブタスクの下に付け替えることはできません。",
    alreadyProject: "このタスクはすでにプロジェクトです。",
    notFirstLevelTask: "プロジェクトに変換できるのは第1階層のタスクのみです。",
    notProjectAdmin: "タスクをプロジェクトに変換できるのはプロジェクトの管理者のみです。",
    pseudoRequired: "ニックネームは2文字以上で入力してください。",
    pseudoTooLong: "ニックネームは30文字以内で入力してください。",
    parentNotFound: "親タスクが見つかりません。",
    accessDeniedProject: "このプロジェクトへのアクセスが拒否されました。",
    workspaceMissing: "ワークスペースがありません。",
    noWorkspaceAccess: "このワークスペースへのアクセス権がありません。",
    assigneeMustBeMember: "担当者はワークスペースのメンバーである必要があります。",
    taskNotFound: "タスクが見つかりません。",
    nameMin2: "名前は2文字以上で入力してください。",
    workspaceNameTooLong: "名前は80文字以内で入力してください。",
    ownerOnly: "この操作はオーナーのみが実行できます。",
    adminOnly: "この操作は管理者のみが実行できます。",
    workspaceNotFound: "ワークスペースが見つかりません。",
    archiveFirst: "削除する前に、まずワークスペースをアーカイブしてください。",
    nameMismatch: "入力された名前が一致しません。削除をキャンセルしました。",
    legalNameMin: "会社名は2文字以上で入力してください。",
    siretInvalid: "SIRET は14桁である必要があります。",
    alreadyMember: "この人はすでにワークスペースのメンバーです。",
    seatLimitReached: "予算上限に達しています：メンバーを追加できません。請求タブで上限を引き上げてください。",
    budgetCapUnset: "メンバーを追加する前に、まず月額予算上限（請求タブ）を設定してください。",
    storageQuotaExceeded: "このプランのストレージクォータに達しています：このファイルを追加できません。",
    invitationQuotaExceeded: "このプランで保留できる招待の上限数に達しています。",
    urlRequired: "アドレス（URL）を入力してください。",
    urlInvalid: "アドレスが無効です。http(s) のリンクを使用してください。",
    urlTooLong: "アドレスが長すぎます（最大 2048 文字）。",
    invitationInvalid: "招待が無効か、すでに使用されています。",
    invitationExpired: "この招待は期限切れです。",
    cannotCloseOne: "完了にできません：未完了のサブタスクが1件あります。",
    cannotCloseMany: "完了にできません：未完了のサブタスクが {n} 件あります。",
    cannotDeleteOne: "削除できません：このタスクにはサブタスクが1件あります。先にそれを削除してください。",
    cannotDeleteMany: "削除できません：このタスクにはサブタスクが {n} 件あります。先にそれらを削除してください。",
    commentRequired: "返信を空にはできません。",
    commentTooLong: "返信は2000文字以内で入力してください。",
    reasonRequired: "理由は3文字以上で入力してください。",
    reasonTooLong: "理由は500文字以内で入力してください。"
  },
  ideas: {
    title: "アイデア",
    desc: "改善のアイデアを提案し、ほかの人のアイデアに投票しましょう。表示されるのはニックネームだけです。",
    new: "新しいアイデア",
    empty: "まだアイデアがありません。最初の1件を提案しましょう！",
    titleField: "タイトル",
    titlePlaceholder: "例：レポートにダークモードを追加する",
    bodyField: "Description",
    bodyPlaceholder: "アイデアを簡単に説明してください…",
    optional: "（任意）",
    pseudoField: "ニックネーム",
    pseudoPrompt: "ニックネームを選んでください。表示されるのはこれで、本名が表示されることはありません。",
    pseudoPlaceholder: "例：かしこいキツネ",
    create: "アイデアを投稿",
    cancel: "キャンセル",
    vote: "いいねする",
    voted: "いいねを取り消す",
    votesAria: "{n} 件のいいね",
    showDescription: "説明を表示",
    hideDescription: "説明を非表示",
    by: "{pseudo} さんの提案",
    delete: "削除",
    deleteConfirm: "このアイデアを完全に削除しますか？",
    sortLabel: "並び替え",
    sortVotes: "いいね",
    sortRecent: "新しい順",
    sortOldest: "古い順",
    filterLabel: "表示",
    filterAll: "すべて",
    filterMine: "自分のアイデア",
    filterOthers: "自分以外",
    yourPseudo: "あなたのニックネーム：{pseudo}。",
    pseudoEditProfile: "プロフィールから変更できます。",
    status: {
      EN_ATTENTE: "保留中",
      A_LETUDE: "検討中",
      IMPLEMENTEE: "実装済み",
      ECARTEE: "見送り"
    },
    teamResponse: "チームからの返答"
  },
  superadmin: {
    title: "プラットフォーム管理",
    desc: "横断的な管理：ユーザーのアイデアと統計。",
    tabIdeas: "アイデア",
    tabStats: "統計",
    ideaGone: "アイデアが見つかりません。",
    ideasEmpty: "まだアイデアがありません。",
    votesLabel: "{n} 件のいいね",
    statusHeading: "ステータス",
    responsesHeading: "チームの返答（公開）",
    noResponses: "公開された返答はありません。",
    responsePlaceholder: "すべてのユーザーに表示される公式な返答…",
    addResponse: "返答を公開",
    deleteResponse: "削除",
    deleteResponseConfirm: "この返答を削除しますか？",
    tabRecovery: "回収",
    recoveryEmpty: "回収すべきワークスペースはありません。",
    recoveryActive: "アクティブ（請求書が延滞）",
    suspendedSince: "{date} に停止",
    unpaidInvoices: "未払いの請求書",
    noUnpaidInvoices: "未払いの請求書はありません。",
    overdue: "延滞",
    dueAt: "支払期日 {date}",
    markPaid: "支払い済みにする",
    markPaidConfirm: "確認：この請求書を支払い済みにしますか？",
    reopenHeading: "支払いなしで再開",
    reopenReasonPlaceholder: "再開の理由（必須）…",
    reopenSubmit: "ワークスペースを再開",
    reopenConfirm: "このワークスペースを支払いなしで再開しますか？",
    workspaceGone: "ワークスペースが見つかりません。",
    notSuspended: "このワークスペースは停止されていません。",
    statsUsersTotal: "ユーザー総数",
    statsWorkspacesTotal: "ワークスペース数",
    statsUsersPerMonth: "月別のユーザー登録数",
    statsUsersPerMonthNote: "登録日ごと、直近12か月。",
    statsWorkspacesByPlan: "プラン別ワークスペース",
    statsMonthCol: "月",
    statsCountCol: "件数",
    statsPlanCol: "プラン",
    statsEmpty: "データがありません。",
    detailBack: "← 統計に戻る",
    detailEmpty: "結果がありません。",
    usersListTitle: "ユーザー",
    usersListMonthTitle: "{month} の登録ユーザー",
    colName: "名前",
    colEmail: "メールアドレス",
    colRegistered: "登録日",
    colMembers: "アクティブなメンバー",
    colCreated: "作成日"
  },
  discovery: {
    menuToggle: "ディスカバリーモード",
    menuOpenSettings: "ディスカバリーモードの設定",
    settingsTitle: "ディスカバリーモード",
    settingsIntro: "使い始めをサポートします。最初にウェルカムツアー、その後は主要な機能に「?」のバブルを表示します。いつでもオフにできます。",
    settingsToggle: "ディスカバリーモードを有効にする",
    replayTour: "ウェルカムツアーをもう一度見る",
    badgeLabel: "ヘルプ",
    progress: "{current}/{total}",
    gotIt: "わかりました",
    dismiss: "今後表示しない",
    tour: {
      skip: "スキップ",
      next: "次へ",
      back: "戻る",
      done: "完了",
      step: "ステップ {current} / {total}",
      endNote: "ディスカバリーモードは有効なままです — ? を探すと詳しく知ることができます。",
      steps: {
        welcome: {
          title: "ようこそ",
          body: "こちらが getRIDA ワークスペースです。4ステップで要点を見てみましょう。"
        },
        create: {
          title: "作成",
          body: "プロジェクトを作成し、タスクを — そしてサブタスクを、深さの制限なく作れます。"
        },
        organize: {
          title: "整理",
          body: "担当を割り当て、日付を決め、優先度を付けます。タスクページにすべてがまとまります。"
        },
        visualize: {
          title: "可視化",
          body: "ボードビューとリストビューを切り替え、階層内で並べ替えられます。"
        },
        collaborate: {
          title: "共同作業",
          body: "同僚を招待し、各プロジェクトに誰がアクセスできるかを選びます。"
        }
      }
    },
    hints: {
      "projet-tache": {
        title: "プロジェクトとタスク",
        body: "プロジェクトにはタスクが含まれ、タスクにはサブタスクを、深さの制限なく持たせられます。"
      },
      "nouvelle-tache": {
        title: "タスクを追加",
        body: "ここでタスクを作成し、タイトルを付けて、ページを埋めていきます。"
      },
      "sous-tache": {
        title: "サブタスク",
        body: "タスクをサブタスクに分けて、進捗を一歩ずつ追いましょう。"
      },
      assigner: {
        title: "割り当て",
        body: "タスクをメンバーに割り当てると、その人のリストに表示されます。"
      },
      echeance: {
        title: "期限",
        body: "期限を設定しましょう。期限を過ぎたタスクには印が付きます。"
      },
      priorite: {
        title: "優先度",
        body: "重要度を示して、チームが何から始めればよいか分かるようにしましょう。"
      },
      description: {
        title: "Description",
        body: "最初の1行がひと目で表示され、「もっと見る」で残りが開きます。"
      },
      vues: {
        title: "ビューを切り替え",
        body: "働き方に合わせて、ボードビュー（カンバン）とリストビューを切り替えましょう。"
      },
      reordonner: {
        title: "並べ替え",
        body: "編集モードでは、タスクをドラッグして並べ替えたり、「上げる」/「下げる」で階層を変えたりできます。"
      },
      inviter: {
        title: "メンバーを招待",
        body: "同僚をメールで追加します。5ユーザーを超えると、ワークスペースは有料プランに移行します。"
      },
      acces: {
        title: "アクセス制御",
        body: "このプロジェクトを誰が見られるかを選びます：ワークスペース全体か、招待したメンバーのみか。"
      },
      idees: {
        title: "アイデア",
        body: "日々のタスクとは別に、改善のアイデアを提案・投票できます。"
      },
      facturation: {
        title: "プランと請求",
        body: "プラン、課金対象ユーザー、請求書を確認できます。"
      }
    }
  },
  // Partage externe d'un document par lien public (section page détail +
  // page publique /d/<token>).
  share: {
    sectionTitle: "外部共有",
    sectionDesc: "安全なリンクを使って、ワークスペース外にこのドキュメントへのアクセスを許可します。",
    toggleLabel: "リンクで共有",
    warning: "このリンクを知っている人は誰でも、アカウントなしでこのドキュメントを閲覧・ダウンロードできます。",
    linkLabel: "共有リンク",
    copy: "コピー",
    copied: "リンクをコピーしました",
    regenerate: "再生成",
    regenerateConfirm: "リンクを再生成しますか？古いリンクはただちに使用できなくなります。",
    publicTitle: "共有ドキュメント",
    publicSubtitle: "共有ドキュメント",
    publicView: "開く",
    publicDownload: "ダウンロード",
    publicFootnote: "このドキュメントは getRIDA を通じて共有されました。",
  },
};

export default ja;
