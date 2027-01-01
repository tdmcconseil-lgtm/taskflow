/* Sans faute, problèmes : énoncés et rappels de cours. Fichier fabriqué par scripts/sans-faute-problemes.py
 * à partir des sources ; ne pas le modifier à la main. Les solutions n'y figurent pas. */
window.SUJETS = [
 {
  "id": "nombres",
  "partie": "Nombres et calculs",
  "titre": "Quatre entiers consécutifs",
  "duree": "50 minutes",
  "materiel": "Sans calculatrice",
  "notions": "calcul littéral, parité, racines carrées, équations, intervalles, réciproque et contre-exemple",
  "enonce": [
   {
    "p": "On multiplie quatre entiers consécutifs, puis on ajoute 1. Ce problème étudie les nombres obtenus."
   },
   {
    "h": "Partie A : une conjecture"
   },
   {
    "q": [
     [
      "Calculer $1\\times2\\times3\\times4+1$, $2\\times3\\times4\\times5+1$ et $3\\times4\\times5\\times6+1$.",
      []
     ],
     [
      "Quelle conjecture peut-on faire sur ces trois nombres ?",
      []
     ]
    ]
   },
   {
    "h": "Partie B : la démonstration"
   },
   {
    "p": "Soit $n$ un entier naturel non nul. On pose $N=n(n+1)(n+2)(n+3)+1$."
   },
   {
    "q": [
     [
      "Développer $n(n+3)$ et $(n+1)(n+2)$.",
      []
     ],
     [
      "On pose $a=n^2+3n$. Exprimer $N$ en fonction de $a$, puis démontrer que $N=(n^2+3n+1)^2$.",
      []
     ],
     [
      "On s'intéresse à la parité de $n^2+3n+1$.",
      [
       "Justifier que, des deux entiers $n$ et $n+3$, l'un est pair et l'autre impair.",
       "En déduire que $n^2+3n+1$ est impair.",
       "Énoncer en une phrase la propriété démontrée dans cette partie."
      ]
     ],
     [
      "Sans calculatrice, donner la valeur exacte de $\\sqrt{20\\times21\\times22\\times23+1}$.",
      []
     ]
    ]
   },
   {
    "h": "Partie C : dans l'autre sens"
   },
   {
    "q": [
     [
      "On cherche quatre entiers naturels consécutifs dont le produit vaut $5\\,040$.",
      [
       "Vérifier que $71^2=5\\,041$.",
       "Vérifier que, pour tout nombre $n$, $n^2+3n-70=(n-7)(n+10)$.",
       "En déduire les quatre entiers cherchés."
      ]
     ],
     [
      "Le nombre 9 est le carré d'un entier impair. Est-il égal au produit de quatre entiers naturels consécutifs non nuls, augmenté de 1 ? Que peut-on en conclure sur la réciproque de la propriété de la partie B ?",
      []
     ]
    ]
   },
   {
    "h": "Partie D : avec des nombres réels"
   },
   {
    "p": "Pour tout réel $x$, on pose $f(x)=x(x+1)(x+2)(x+3)+1$. Le calcul de la partie B reste valable pour un réel : on admet que $f(x)=(x^2+3x+1)^2$."
   },
   {
    "q": [
     [
      "Résoudre dans $\\mathbb{R}$ l'équation $f(x)=1$.",
      []
     ],
     [
      "On cherche les réels $x$ tels que $f(x)=0$.",
      [
       "Vérifier que $x^2+3x+1=\\left(x+\\dfrac{3}{2}\\right)^2-\\dfrac{5}{4}$.",
       "En déduire les solutions exactes de l'équation $f(x)=0$."
      ]
     ],
     [
      "Sachant que $2<\\sqrt{5}<3$, démontrer que ces deux solutions appartiennent à l'intervalle $]-3\\,;0[$.",
      []
     ],
     [
      "Existe-t-il un réel $x$ tel que $f(x)<0$ ? Justifier.",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Identités remarquables",
    "l": [
     "$(a+b)^2=a^2+2ab+b^2$ et $(a-b)^2=a^2-2ab+b^2$.",
     "$(a+b)(a-b)=a^2-b^2$.",
     "Pour démontrer une égalité vraie pour tout nombre, on développe un membre et on retrouve l'autre."
    ]
   },
   {
    "t": "Parité",
    "l": [
     "Un entier pair s'écrit $2k$, un entier impair s'écrit $2k+1$, où $k$ est un entier.",
     "Un produit d'entiers dont un facteur est pair est pair.",
     "Un nombre pair augmenté de 1 est impair."
    ]
   },
   {
    "t": "Carrés et racines carrées",
    "l": [
     "Le carré d'un réel est toujours positif ou nul.",
     "Pour $a\\geq0$, $\\sqrt{a^2}=a$.",
     "Si $k>0$, l'équation $X^2=k$ a deux solutions : $\\sqrt{k}$ et $-\\sqrt{k}$. L'équation $X^2=0$ a une seule solution : 0."
    ]
   },
   {
    "t": "Équations et inégalités",
    "l": [
     "Un produit est nul si, et seulement si, l'un de ses facteurs est nul.",
     "On ne change pas le sens d'une inégalité en ajoutant un même nombre aux deux membres, ni en les divisant par un même nombre strictement positif.",
     "$x\\in\\,]a\\,;b[$ signifie $a<x<b$."
    ]
   },
   {
    "t": "Logique",
    "l": [
     "La réciproque de « si A, alors B » est « si B, alors A ». Une propriété peut être vraie et sa réciproque fausse.",
     "Un seul contre-exemple suffit à prouver qu'une propriété générale est fausse."
    ]
   }
  ]
 },
 {
  "id": "geometrie",
  "partie": "Géométrie",
  "titre": "La droite qui coupe le rectangle",
  "duree": "50 minutes",
  "materiel": "Sans calculatrice",
  "notions": "coordonnées, vecteurs, colinéarité, distances, relation de Chasles",
  "enonce": [
   {
    "p": "Dans un repère orthonormé, on donne les points $A(-1\\,;-2)$, $B(5\\,;1)$ et $D(-3\\,;2)$."
   },
   {
    "h": "Partie A : avec des coordonnées"
   },
   {
    "q": [
     [
      "Calculer les coordonnées du point $C$ tel que $ABCD$ soit un parallélogramme.",
      []
     ],
     [
      "Démontrer que $ABCD$ est un rectangle, puis calculer son aire.",
      []
     ],
     [
      "Le point $E$ est défini par $\\overrightarrow{AE}=\\dfrac{1}{3}\\overrightarrow{AB}$. Calculer ses coordonnées.",
      []
     ],
     [
      "La droite $(CE)$ coupe la droite $(AD)$ en un point $F$.",
      [
       "Justifier qu'il existe un réel $k$ tel que $\\overrightarrow{AF}=k\\,\\overrightarrow{AD}$, et exprimer les coordonnées de $F$ en fonction de $k$.",
       "En traduisant l'alignement des points $C$, $E$ et $F$, déterminer $k$, puis les coordonnées de $F$.",
       "Lequel des trois points $C$, $E$ et $F$ est entre les deux autres ? Comparer les longueurs $EC$ et $EF$."
      ]
     ]
    ]
   },
   {
    "h": "Partie B : sans coordonnées"
   },
   {
    "p": "$ABCD$ est maintenant un parallélogramme quelconque. Soit $t$ un réel de l'intervalle $]0\\,;1[$ et $E$ le point tel que $\\overrightarrow{AE}=t\\,\\overrightarrow{AB}$. Soit $F$ le point tel que $\\overrightarrow{AF}=k\\,\\overrightarrow{AD}$, où $k$ est un réel."
   },
   {
    "q": [
     [
      "Avec la relation de Chasles, exprimer $\\overrightarrow{EC}$ et $\\overrightarrow{EF}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AD}$.",
      []
     ],
     [
      "Démontrer que si $k=-\\dfrac{t}{1-t}$, alors les points $C$, $E$ et $F$ sont alignés.",
      []
     ],
     [
      "Vérifier que ce résultat redonne la valeur de $k$ trouvée dans la partie A.",
      []
     ],
     [
      "Où faut-il placer $E$ sur le segment $[AB]$ pour que $A$ soit le milieu de $[DF]$ ?",
      []
     ],
     [
      "Que devient le point $F$ quand $E$ se rapproche de $B$ ? Expliquer géométriquement pourquoi il n'y a plus de point $F$ lorsque $E=B$.",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Coordonnées d'un vecteur",
    "l": [
     "Le vecteur $\\overrightarrow{AB}$ a pour coordonnées $(x_B-x_A\\,;y_B-y_A)$.",
     "Deux vecteurs sont égaux si, et seulement si, ils ont les mêmes coordonnées.",
     "Si $\\vec{u}$ a pour coordonnées $(x\\,;y)$, alors $k\\,\\vec{u}$ a pour coordonnées $(kx\\,;ky)$."
    ]
   },
   {
    "t": "Parallélogramme et rectangle",
    "l": [
     "$ABCD$ est un parallélogramme si, et seulement si, $\\overrightarrow{AB}=\\overrightarrow{DC}$.",
     "Un parallélogramme qui a un angle droit est un rectangle.",
     "Réciproque du théorème de Pythagore : si $BD^2=AB^2+AD^2$, alors le triangle $ABD$ est rectangle en $A$."
    ]
   },
   {
    "t": "Distance",
    "l": [
     "Dans un repère orthonormé, $AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$."
    ]
   },
   {
    "t": "Colinéarité et alignement",
    "l": [
     "Le déterminant de $\\vec{u}(x\\,;y)$ et $\\vec{v}(x'\\,;y')$ est $xy'-x'y$. Les deux vecteurs sont colinéaires si, et seulement si, il est nul.",
     "Deux vecteurs non nuls sont colinéaires si, et seulement si, l'un est égal à l'autre multiplié par un réel.",
     "Trois points $C$, $E$ et $F$ sont alignés si, et seulement si, $\\overrightarrow{EC}$ et $\\overrightarrow{EF}$ sont colinéaires.",
     "Si $\\overrightarrow{EC}=\\lambda\\,\\overrightarrow{EF}$ avec $\\lambda<0$, alors $E$ est entre $C$ et $F$."
    ]
   },
   {
    "t": "Relation de Chasles",
    "l": [
     "Pour tous points $A$, $B$ et $C$ : $\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$.",
     "$\\overrightarrow{BA}=-\\overrightarrow{AB}$."
    ]
   }
  ]
 },
 {
  "id": "fonctions",
  "partie": "Fonctions",
  "titre": "L'enclos du berger",
  "duree": "50 minutes",
  "materiel": "Sans calculatrice",
  "notions": "expression d'une fonction, variations, maximum, inéquations, racines carrées",
  "enonce": [
   {
    "p": "Un berger dispose de 60 m de clôture pour construire un enclos rectangulaire adossé à un mur : le mur forme un côté de l'enclos, la clôture forme les trois autres. On note $x$ la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur."
   },
   {
    "h": "Partie A : un seul enclos"
   },
   {
    "q": [
     [
      "Mise en équation.",
      [
       "Exprimer en fonction de $x$ la longueur du côté parallèle au mur.",
       "Justifier que $x$ appartient à l'intervalle $[0\\,;30]$."
      ]
     ],
     [
      "On note $A(x)$ l'aire de l'enclos, en mètres carrés. Montrer que $A(x)=-2x^2+60x$.",
      []
     ],
     [
      "Calculer $A(10)$ et $A(20)$. Que remarque-t-on ?",
      []
     ],
     [
      "Démontrer que, pour tout $x$ de $[0\\,;30]$, $A(x)=450-2(x-15)^2$.",
      []
     ],
     [
      "En déduire l'aire maximale de l'enclos, et ses dimensions dans ce cas.",
      []
     ],
     [
      "Soit $a$ et $b$ deux réels tels que $0\\leq a<b\\leq15$.",
      [
       "Comparer $a-15$ et $b-15$, puis $(a-15)^2$ et $(b-15)^2$.",
       "En déduire le sens de variation de la fonction $A$ sur $[0\\,;15]$.",
       "Dresser, sans nouvelle démonstration, le tableau de variations de $A$ sur $[0\\,;30]$."
      ]
     ],
     [
      "Le berger a besoin d'au moins 400 m². Résoudre l'inéquation $A(x)\\geq400$ et interpréter le résultat.",
      []
     ]
    ]
   },
   {
    "h": "Partie B : deux enclos"
   },
   {
    "p": "Le berger veut finalement partager l'enclos en deux parties de même aire, à l'aide d'une clôture intérieure perpendiculaire au mur. Il dispose toujours de 60 m de clôture en tout, et $x$ désigne toujours la longueur des côtés perpendiculaires au mur."
   },
   {
    "q": [
     [
      "Exprimer l'aire totale $B(x)$ en fonction de $x$ et préciser l'intervalle auquel $x$ appartient.",
      []
     ],
     [
      "Déterminer l'aire totale maximale et les dimensions correspondantes. On pourra chercher une écriture de $B(x)$ de la forme $c-3(x-d)^2$.",
      []
     ],
     [
      "Pour quelles valeurs de $x$ l'enclos simple de la partie A a-t-il une aire strictement supérieure à ce maximum ? Donner les bornes exactes, puis encadrer chacune par deux entiers consécutifs.",
      []
     ],
     [
      "Vrai ou faux, en justifiant : « Si deux enclos simples ont la même aire, alors ils ont les mêmes dimensions. »",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Fonction et ensemble de définition",
    "l": [
     "L'ensemble de définition d'une fonction est l'ensemble des valeurs que la variable peut prendre. Dans un problème concret, il est imposé par la situation : une longueur est positive ou nulle.",
     "L'image de $a$ par la fonction $f$ est le nombre $f(a)$."
    ]
   },
   {
    "t": "Sens de variation",
    "l": [
     "$f$ est croissante sur un intervalle si, pour tous $a<b$ de cet intervalle, $f(a)\\leq f(b)$. Elle est décroissante si $f(a)\\geq f(b)$.",
     "La fonction carré est décroissante sur $]-\\infty\\,;0]$ et croissante sur $[0\\,;+\\infty[$ : deux nombres négatifs sont rangés dans l'ordre contraire de leurs carrés.",
     "Multiplier les deux membres d'une inégalité par un nombre strictement négatif change son sens."
    ]
   },
   {
    "t": "Maximum",
    "l": [
     "$M$ est le maximum de $f$ sur un intervalle si $f(x)\\leq M$ pour tout $x$ de l'intervalle et si $M$ est atteint.",
     "Un carré est toujours positif ou nul. Dans $c-2(x-d)^2$, on retire à $c$ un nombre positif ou nul : la valeur la plus grande est $c$, atteinte pour $x=d$."
    ]
   },
   {
    "t": "Inéquations avec un carré",
    "l": [
     "Pour $k>0$ : $X^2\\leq k$ équivaut à $-\\sqrt{k}\\leq X\\leq\\sqrt{k}$.",
     "Pour encadrer une racine carrée, on encadre le nombre par deux carrés parfaits : $36<45<49$, donc $6<\\sqrt{45}<7$.",
     "Pour simplifier une racine carrée, on fait apparaître un carré parfait : $\\sqrt{48}=\\sqrt{16\\times3}=4\\sqrt{3}$."
    ]
   },
   {
    "t": "Calcul littéral",
    "l": [
     "$(a-b)^2=a^2-2ab+b^2$."
    ]
   }
  ]
 },
 {
  "id": "statistiques",
  "partie": "Statistiques et probabilités",
  "titre": "Le lycée en chiffres",
  "duree": "55 minutes",
  "materiel": "Sans calculatrice",
  "notions": "évolutions, proportions, tableau croisé, probabilités, indicateurs statistiques",
  "enonce": [
   {
    "h": "Partie A : les effectifs"
   },
   {
    "p": "Un lycée comptait 500 élèves en 2024. Son effectif a augmenté de 25 % entre 2024 et 2025, puis il a baissé de 4 % entre 2025 et 2026."
   },
   {
    "q": [
     [
      "Calculer l'effectif du lycée en 2025, puis en 2026.",
      []
     ],
     [
      "Évolution globale.",
      [
       "Un élève affirme : « Une hausse de 25 % suivie d'une baisse de 4 %, cela fait une hausse de 21 %. » A-t-il raison ?",
       "Déterminer le taux d'évolution global entre 2024 et 2026."
      ]
     ],
     [
      "Quel taux d'évolution ramènerait l'effectif de 2026 à celui de 2024 ? Donner la valeur exacte sous forme de fraction, puis une valeur approchée à 0,1 % près.",
      []
     ]
    ]
   },
   {
    "h": "Partie B : le club de sport"
   },
   {
    "p": "En 2026, le lycée compte 600 élèves : 45 % sont en Seconde, 30 % en Première et 25 % en Terminale. Le club de sport accueille 40 % des élèves de Seconde, 30 % des élèves de Première et 20 % des élèves de Terminale."
   },
   {
    "table": [
     [
      "",
      "Seconde",
      "Première",
      "Terminale",
      "Total"
     ],
     [
      "Membres du club",
      "",
      "",
      "",
      ""
     ],
     [
      "Non-membres",
      "",
      "",
      "",
      ""
     ],
     [
      "Total",
      "",
      "",
      "",
      "600"
     ]
    ]
   },
   {
    "q": [
     [
      "Recopier et compléter le tableau d'effectifs ci-dessus.",
      []
     ],
     [
      "Quelle proportion des élèves du lycée est à la fois en Seconde et au club ? Retrouver ce résultat par un calcul sur les pourcentages de l'énoncé.",
      []
     ],
     [
      "On choisit un élève au hasard dans le lycée. On note $S$ l'événement « l'élève est en Seconde » et $C$ l'événement « l'élève est membre du club ».",
      [
       "Calculer $P(S)$, $P(C)$ et $P(S\\cap C)$.",
       "Calculer $P(S\\cup C)$ et décrire cet événement par une phrase.",
       "Calculer la probabilité que l'élève ne soit ni en Seconde ni membre du club."
      ]
     ],
     [
      "Qui sont les membres du club ?",
      [
       "Parmi les membres du club, quelle est la proportion d'élèves de Seconde ?",
       "Vrai ou faux, en justifiant : « La majorité des membres du club sont en Seconde, donc la majorité des élèves de Seconde sont au club. »"
      ]
     ]
    ]
   },
   {
    "h": "Partie C : le test d'endurance"
   },
   {
    "p": "Deux groupes de 8 élèves du club ont couru 2 km. Voici leurs temps, en minutes."
   },
   {
    "p": "Groupe A : 9 ; 10 ; 10 ; 11 ; 11 ; 12 ; 12 ; 13."
   },
   {
    "p": "Groupe B : 7 ; 8 ; 10 ; 11 ; 11 ; 12 ; 14 ; 15."
   },
   {
    "q": [
     [
      "Calculer la moyenne et la médiane de chaque groupe. Que constate-t-on ?",
      []
     ],
     [
      "Déterminer les quartiles $Q_1$ et $Q_3$ et l'écart interquartile de chaque groupe.",
      []
     ],
     [
      "Dispersion.",
      [
       "Calculer la variance de chaque groupe.",
       "Sans calculatrice, encadrer chaque écart-type par deux entiers consécutifs.",
       "Quel groupe est le plus homogène ?"
      ]
     ],
     [
      "Un neuvième élève rejoint le groupe A et court en 20 minutes. Calculer la nouvelle moyenne et la nouvelle médiane. Lequel des deux indicateurs résiste le mieux à cette valeur ?",
      []
     ],
     [
      "On revient au groupe A de départ. Après un mois d'entraînement, chacun des 8 élèves améliore son temps de 10 %. Sans refaire tous les calculs, donner la nouvelle moyenne et dire par quel nombre l'écart-type est multiplié.",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Évolutions",
    "l": [
     "Augmenter une valeur de $t\\,\\%$ revient à la multiplier par $1+\\dfrac{t}{100}$ ; la diminuer de $t\\,\\%$ revient à la multiplier par $1-\\dfrac{t}{100}$. Ce nombre est le coefficient multiplicateur.",
     "Pour deux évolutions successives, on multiplie les coefficients multiplicateurs. On n'additionne pas les pourcentages.",
     "L'évolution réciproque, qui ramène à la valeur de départ, a pour coefficient multiplicateur l'inverse du premier.",
     "Taux d'évolution : $\\dfrac{\\text{valeur finale}-\\text{valeur initiale}}{\\text{valeur initiale}}$."
    ]
   },
   {
    "t": "Proportions",
    "l": [
     "La proportion d'une partie dans un ensemble est l'effectif de la partie divisé par l'effectif de l'ensemble.",
     "Proportion de proportion : si A représente une proportion $p$ de B, et B une proportion $q$ de E, alors A représente la proportion $p\\times q$ de E.",
     "La proportion des A parmi les B n'est pas la proportion des B parmi les A : l'ensemble de référence change."
    ]
   },
   {
    "t": "Probabilités",
    "l": [
     "Quand on choisit au hasard, la probabilité d'un événement est le nombre de cas favorables divisé par le nombre total de cas.",
     "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
     "La probabilité de l'événement contraire de $A$ est $1-P(A)$."
    ]
   },
   {
    "t": "Indicateurs statistiques",
    "l": [
     "Moyenne : la somme des valeurs divisée par leur nombre.",
     "Médiane d'une série rangée de 8 valeurs : la moyenne de la 4e et de la 5e. Pour 9 valeurs : la 5e.",
     "$Q_1$ est la plus petite valeur de la série rangée telle qu'au moins 25 % des valeurs lui soient inférieures ou égales ; $Q_3$, de même avec 75 %. Pour 8 valeurs : la 2e et la 6e.",
     "Écart interquartile : $Q_3-Q_1$.",
     "Variance : la moyenne des carrés des écarts à la moyenne. Écart-type : la racine carrée de la variance. Plus il est petit, plus la série est homogène.",
     "Si on multiplie toutes les valeurs par un nombre $k>0$, la moyenne et l'écart-type sont multipliés par $k$."
    ]
   }
  ]
 },
 {
  "id": "algorithmique",
  "partie": "Algorithmique et programmation",
  "titre": "Le vol de Syracuse",
  "duree": "50 minutes",
  "materiel": "Sur papier, sans ordinateur",
  "notions": "fonctions Python, instructions conditionnelles, boucles, parité, réciproque",
  "enonce": [
   {
    "p": "On choisit un entier $n\\geq1$ et on répète la règle suivante : si le nombre est pair, on le divise par 2 ; s'il est impair, on le multiplie par 3 et on ajoute 1. On s'arrête dès que l'on obtient 1."
   },
   {
    "p": "La liste des nombres obtenus s'appelle le vol de $n$. Sa durée est le nombre d'étapes effectuées. Son altitude maximale est le plus grand nombre de la liste, le nombre de départ compris."
   },
   {
    "p": "Exemple : le vol de 6 est 6, 3, 10, 5, 16, 8, 4, 2, 1. Sa durée est 8 et son altitude maximale est 16."
   },
   {
    "h": "Partie A : à la main"
   },
   {
    "q": [
     [
      "Écrire le vol de 7. Donner sa durée et son altitude maximale.",
      []
     ],
     [
      "Démontrer que si $n$ est impair, alors $3n+1$ est pair. Que peut-on en déduire pour deux étapes consécutives d'un vol ?",
      []
     ]
    ]
   },
   {
    "h": "Partie B : la fonction suivant"
   },
   {
    "p": "La fonction `suivant` doit renvoyer le nombre qui suit $n$ dans un vol."
   },
   {
    "code": "def suivant(n):\n    if n % 2 == ...:\n        return n // 2\n    else:\n        return ..."
   },
   {
    "q": [
     [
      "Recopier et compléter cette fonction.",
      []
     ],
     [
      "Que renvoie `suivant(suivant(5))` ?",
      []
     ]
    ]
   },
   {
    "h": "Partie C : la durée du vol"
   },
   {
    "code": "def duree(n):\n    k = 0\n    while n != 1:\n        n = suivant(n)\n        k = k + 1\n    return k"
   },
   {
    "q": [
     [
      "Que renvoient `duree(1)` et `duree(16)` ?",
      []
     ],
     [
      "Pourquoi utilise-t-on ici une boucle `while` et non une boucle `for` ?",
      []
     ],
     [
      "Soit $p$ un entier naturel. Que renvoie `duree(2**p)` ? Justifier.",
      []
     ],
     [
      "La proposition « si `duree(n)` vaut $p$, alors $n=2^p$ » est-elle vraie ? Justifier.",
      []
     ]
    ]
   },
   {
    "h": "Partie D : l'altitude maximale"
   },
   {
    "p": "Un élève propose la fonction suivante."
   },
   {
    "code": "def altitude(n):\n    m = 0\n    while n != 1:\n        n = suivant(n)\n        if n > m:\n            m = n\n    return m"
   },
   {
    "q": [
     [
      "Que renvoie `altitude(6)` ? Est-ce bien l'altitude maximale du vol de 6 ?",
      []
     ],
     [
      "Que renvoie `altitude(16)` ? Est-ce bien l'altitude maximale du vol de 16 ?",
      []
     ],
     [
      "Corriger la fonction en modifiant une seule ligne.",
      []
     ]
    ]
   },
   {
    "h": "Partie E : le record"
   },
   {
    "code": "def record(N):\n    meilleur = 1\n    for n in range(1, N + 1):\n        if duree(n) > duree(meilleur):\n            meilleur = n\n    return meilleur"
   },
   {
    "table": [
     [
      "$n$",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
     ],
     [
      "`duree(n)`",
      "",
      "",
      "",
      "",
      "",
      "",
      ""
     ]
    ]
   },
   {
    "q": [
     [
      "Recopier et compléter le tableau des durées ci-dessus.",
      []
     ],
     [
      "Que renvoient `record(5)` et `record(7)` ?",
      []
     ],
     [
      "Combien de fois la fonction `duree` est-elle appelée pendant l'exécution de `record(100)` ?",
      []
     ],
     [
      "Réécrire la fonction `record` pour que `duree` ne soit appelée que 100 fois.",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Opérations sur les entiers en Python",
    "l": [
     "`a // b` donne le quotient de la division euclidienne de `a` par `b`, et `a % b` son reste.",
     "Un entier `n` est pair lorsque `n % 2 == 0`.",
     "`a ** b` calcule $a^b$.",
     "`=` affecte une valeur à une variable ; `==` teste une égalité ; `!=` teste une différence."
    ]
   },
   {
    "t": "Fonctions",
    "l": [
     "`def nom(paramètres):` définit une fonction. L'instruction `return` renvoie le résultat et termine la fonction.",
     "Une fonction peut en appeler une autre."
    ]
   },
   {
    "t": "Instruction conditionnelle",
    "l": [
     "`if condition:` exécute un bloc si la condition est vraie ; `else:` exécute un autre bloc sinon.",
     "Les blocs sont repérés par le décalage du texte vers la droite."
    ]
   },
   {
    "t": "Boucles",
    "l": [
     "`for n in range(a, b):` répète le bloc pour `n` allant de `a` à `b - 1`. On l'utilise quand le nombre de répétitions est connu à l'avance.",
     "`while condition:` répète le bloc tant que la condition est vraie. On l'utilise quand le nombre de répétitions n'est pas connu à l'avance.",
     "Pour suivre un programme à la main, on note dans un tableau la valeur de chaque variable à chaque passage dans la boucle."
    ]
   },
   {
    "t": "Logique",
    "l": [
     "Un entier impair s'écrit $2k+1$, où $k$ est un entier.",
     "La réciproque d'une propriété vraie peut être fausse : un contre-exemple suffit à le prouver."
    ]
   }
  ]
 },
 {
  "id": "papier",
  "partie": "Nombres et calculs",
  "titre": "La feuille de papier",
  "duree": "55 minutes",
  "materiel": "Sans calculatrice",
  "notions": "puissances, écriture scientifique, racines carrées, parité, raisonnement par l'absurde",
  "enonce": [
   {
    "p": "Une feuille rectangulaire a pour longueur $L$ et pour largeur $l$, avec $L>l>0$. Les formats de papier A0, A1, A2, etc. sont construits ainsi : quand on coupe une feuille en deux par le milieu de sa longueur, on obtient deux feuilles du format suivant, qui ont la même forme que la feuille de départ, c'est-à-dire le même rapport entre la longueur et la largeur."
   },
   {
    "p": "Chaque moitié a pour longueur $l$ et pour largeur $\\dfrac{L}{2}$."
   },
   {
    "h": "Partie A : le rapport des dimensions"
   },
   {
    "q": [
     [
      "Traduire par une égalité le fait que la feuille et sa moitié ont le même rapport entre la longueur et la largeur, puis démontrer que $L^2=2l^2$.",
      []
     ],
     [
      "En déduire la valeur exacte du rapport $\\dfrac{L}{l}$.",
      []
     ],
     [
      "Calculer $1{,}41^2$ et $1{,}42^2$. En déduire un encadrement de $\\sqrt{2}$ au centième.",
      []
     ],
     [
      "Une feuille A4 mesure 21 cm sur 29,7 cm. Calculer $L^2$ et $2l^2$. Ces dimensions respectent-elles exactement la relation de la question 1 ?",
      []
     ]
    ]
   },
   {
    "h": "Partie B : aires et puissances de 2"
   },
   {
    "p": "La feuille A0 a une aire de 1 m². Chaque format a une aire égale à la moitié de celle du format précédent : A1 est la moitié de A0, A2 la moitié de A1, et ainsi de suite."
   },
   {
    "q": [
     [
      "Soit $n$ un entier naturel. Exprimer l'aire, en mètres carrés, d'une feuille du format numéro $n$ sous la forme d'une puissance de 2.",
      []
     ],
     [
      "Calculer l'aire d'une feuille A4 en mètres carrés, puis en centimètres carrés. Comparer avec le produit $21\\times29{,}7$.",
      []
     ],
     [
      "Un papier ordinaire a une masse de 80 g par mètre carré. Calculer la masse d'une feuille A4, puis celle d'une ramette de 500 feuilles.",
      []
     ],
     [
      "Combien de feuilles A4 faudrait-il pour recouvrir 1 km² ? Donner le résultat en écriture scientifique.",
      []
     ]
    ]
   },
   {
    "h": "Partie C : plier une feuille"
   },
   {
    "p": "Une feuille a une épaisseur de 0,1 mm. Chaque pliage en deux double l'épaisseur. On donne $2^{10}=1\\,024$."
   },
   {
    "q": [
     [
      "Exprimer en mètres, à l'aide de puissances, l'épaisseur obtenue après $n$ pliages.",
      []
     ],
     [
      "Calculer $2^{13}$ et $2^{14}$. Combien de pliages faut-il au minimum pour que l'épaisseur dépasse 1 m ?",
      []
     ],
     [
      "La distance de la Terre à la Lune est d'environ $3{,}8\\times10^{8}$ m.",
      [
       "Justifier que $2^{42}>4\\times10^{12}$.",
       "En déduire que 42 pliages suffiraient, en théorie, pour dépasser la distance de la Terre à la Lune."
      ]
     ]
    ]
   },
   {
    "h": "Partie D : la racine carrée de 2 n'est pas une fraction"
   },
   {
    "p": "On veut démontrer qu'il n'existe pas d'entiers naturels non nuls $p$ et $q$ tels que $\\sqrt{2}=\\dfrac{p}{q}$. On raisonne par l'absurde : on suppose que de tels entiers existent, et on choisit la fraction $\\dfrac{p}{q}$ irréductible."
   },
   {
    "q": [
     [
      "Démontrer que $p^2=2q^2$.",
      []
     ],
     [
      "Parité de $p$.",
      [
       "Démontrer que le carré d'un entier impair est impair.",
       "En déduire que $p$ est pair."
      ]
     ],
     [
      "On écrit $p=2k$, où $k$ est un entier. Démontrer que $q^2=2k^2$, puis que $q$ est pair.",
      []
     ],
     [
      "Expliquer pourquoi on aboutit à une contradiction, et conclure.",
      []
     ],
     [
      "Les dimensions d'une feuille, exprimées par des nombres entiers de millimètres, peuvent-elles respecter exactement la relation $L^2=2l^2$ ?",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Puissances",
    "l": [
     "Pour $a\\neq0$ et des entiers $m$ et $n$ : $a^m\\times a^n=a^{m+n}$, $(a^m)^n=a^{mn}$ et $a^{-n}=\\dfrac{1}{a^n}$.",
     "$(ab)^n=a^n\\,b^n$.",
     "Écriture scientifique : $a\\times10^n$ avec $1\\leq a<10$ et $n$ entier."
    ]
   },
   {
    "t": "Conversions",
    "l": [
     "$1\\ \\text{m}^2=10^4\\ \\text{cm}^2$ et $1\\ \\text{km}^2=10^6\\ \\text{m}^2$.",
     "$1\\ \\text{mm}=10^{-3}\\ \\text{m}$."
    ]
   },
   {
    "t": "Racine carrée",
    "l": [
     "Pour $a\\geq0$, $\\sqrt{a}$ est le nombre positif dont le carré est $a$. Si $x>0$ et $x^2=a$, alors $x=\\sqrt{a}$.",
     "Deux nombres positifs sont rangés dans le même ordre que leurs carrés."
    ]
   },
   {
    "t": "Égalité de deux quotients",
    "l": [
     "Pour $b$ et $d$ non nuls : $\\dfrac{a}{b}=\\dfrac{c}{d}$ équivaut à $ad=bc$."
    ]
   },
   {
    "t": "Parité",
    "l": [
     "Un entier pair s'écrit $2k$, un entier impair s'écrit $2k+1$, où $k$ est un entier."
    ]
   },
   {
    "t": "Logique",
    "l": [
     "Raisonner par l'absurde : on suppose vrai le contraire de ce qu'on veut démontrer, et on montre que cela mène à une contradiction.",
     "« Si A, alors B » a le même sens que sa contraposée « si non B, alors non A ».",
     "Une fraction est irréductible si son numérateur et son dénominateur n'ont aucun diviseur commun autre que 1."
    ]
   }
  ]
 },
 {
  "id": "cercle",
  "partie": "Géométrie",
  "titre": "Le cercle des trois points",
  "duree": "55 minutes",
  "materiel": "Sans calculatrice",
  "notions": "distances, équations de droites, systèmes, cercle et tangente, trigonométrie",
  "enonce": [
   {
    "p": "Dans un repère orthonormé, on donne les points $A(-1\\,;0)$, $B(7\\,;4)$ et $C(1\\,;6)$."
   },
   {
    "h": "Partie A : le triangle"
   },
   {
    "q": [
     [
      "Calculer $AB^2$, $AC^2$ et $BC^2$.",
      []
     ],
     [
      "Démontrer que le triangle $ABC$ est rectangle et isocèle, en précisant en quel sommet.",
      []
     ],
     [
      "Calculer son aire.",
      []
     ]
    ]
   },
   {
    "h": "Partie B : un point à égale distance"
   },
   {
    "p": "On cherche un point $\\Omega(x\\,;y)$ situé à la même distance des trois points $A$, $B$ et $C$."
   },
   {
    "q": [
     [
      "Première condition.",
      [
       "Exprimer $\\Omega A^2$ et $\\Omega B^2$ en fonction de $x$ et de $y$.",
       "Démontrer que l'égalité $\\Omega A=\\Omega B$ équivaut à $2x+y=8$."
      ]
     ],
     [
      "Démontrer de même que l'égalité $\\Omega A=\\Omega C$ équivaut à $x+3y=9$.",
      []
     ],
     [
      "Résoudre le système formé par ces deux équations et donner les coordonnées de $\\Omega$.",
      []
     ],
     [
      "Que représente le point $\\Omega$ pour le segment $[AB]$ ? Ce résultat était-il prévisible ?",
      []
     ],
     [
      "On note $\\mathcal{C}$ le cercle de centre $\\Omega$ qui passe par $A$, $B$ et $C$. Calculer la valeur exacte de son rayon.",
      []
     ]
    ]
   },
   {
    "h": "Partie C : droites et cercle"
   },
   {
    "q": [
     [
      "Déterminer une équation cartésienne de la droite $(AB)$.",
      []
     ],
     [
      "Soit $d$ la droite parallèle à $(AB)$ qui passe par $C$. Déterminer une équation cartésienne de $d$.",
      []
     ],
     [
      "On cherche les points communs à la droite $d$ et au cercle $\\mathcal{C}$.",
      [
       "Justifier qu'un point $M(x\\,;y)$ appartient à $\\mathcal{C}$ si, et seulement si, $(x-3)^2+(y-2)^2=20$.",
       "Pour un point de $d$, on a $x=2y-11$. Démontrer qu'un tel point appartient à $\\mathcal{C}$ si, et seulement si, $(y-6)^2=0$.",
       "Combien la droite $d$ et le cercle $\\mathcal{C}$ ont-ils de points communs ? Comment appelle-t-on une telle droite ?"
      ]
     ],
     [
      "Le cercle $\\mathcal{C}$ recoupe l'axe des abscisses en un point $E$ distinct de $A$. Calculer les coordonnées de $E$.",
      []
     ]
    ]
   },
   {
    "h": "Partie D : trigonométrie"
   },
   {
    "q": [
     [
      "Justifier que le triangle $AEB$ est rectangle en $E$.",
      []
     ],
     [
      "Calculer $\\tan\\widehat{BAE}$. Quel lien y a-t-il avec la droite $(AB)$ ?",
      []
     ],
     [
      "Calculer les valeurs exactes de $\\cos\\widehat{BAE}$ et de $\\sin\\widehat{BAE}$, puis vérifier que $\\cos^2\\widehat{BAE}+\\sin^2\\widehat{BAE}=1$.",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Distance et milieu",
    "l": [
     "Dans un repère orthonormé, $AB^2=(x_B-x_A)^2+(y_B-y_A)^2$.",
     "Le milieu de $[AB]$ a pour coordonnées $\\left(\\dfrac{x_A+x_B}{2}\\,;\\dfrac{y_A+y_B}{2}\\right)$."
    ]
   },
   {
    "t": "Triangle rectangle",
    "l": [
     "Réciproque du théorème de Pythagore : si le carré d'un côté est égal à la somme des carrés des deux autres, le triangle est rectangle, et ce côté est l'hypoténuse.",
     "Dans un triangle rectangle, le milieu de l'hypoténuse est à la même distance des trois sommets.",
     "L'aire d'un triangle rectangle est la moitié du produit des deux côtés de l'angle droit."
    ]
   },
   {
    "t": "Droites",
    "l": [
     "Une droite a une équation cartésienne de la forme $ax+by+c=0$. Le vecteur de coordonnées $(-b\\,;a)$ en est un vecteur directeur.",
     "Deux droites sont parallèles si, et seulement si, leurs vecteurs directeurs sont colinéaires.",
     "Le coefficient directeur de la droite $(AB)$, non parallèle à l'axe des ordonnées, est $\\dfrac{y_B-y_A}{x_B-x_A}$."
    ]
   },
   {
    "t": "Système de deux équations",
    "l": [
     "Par substitution : on exprime une inconnue en fonction de l'autre dans une équation, puis on remplace dans la seconde."
    ]
   },
   {
    "t": "Cercle",
    "l": [
     "Le cercle de centre $\\Omega$ et de rayon $R$ est l'ensemble des points $M$ tels que $\\Omega M=R$.",
     "Une droite qui a un seul point commun avec un cercle est tangente à ce cercle."
    ]
   },
   {
    "t": "Trigonométrie dans un triangle rectangle",
    "l": [
     "Pour un angle aigu : cosinus = côté adjacent / hypoténuse ; sinus = côté opposé / hypoténuse ; tangente = côté opposé / côté adjacent.",
     "Pour tout angle aigu $\\alpha$ : $\\cos^2\\alpha+\\sin^2\\alpha=1$."
    ]
   },
   {
    "t": "Calcul littéral",
    "l": [
     "$(a+b)^2=a^2+2ab+b^2$ et $(a-b)^2=a^2-2ab+b^2$."
    ]
   }
  ]
 },
 {
  "id": "aller-retour",
  "partie": "Fonctions",
  "titre": "L'aller-retour de Léa",
  "duree": "50 minutes",
  "materiel": "Sans calculatrice",
  "notions": "modélisation, fonction inverse, variations, inéquations, comparaison de deux expressions",
  "enonce": [
   {
    "p": "Léa fait une sortie à vélo. À l'aller, elle parcourt 30 km en montée à la vitesse de 20 km/h. Au retour, elle parcourt les mêmes 30 km à la vitesse de $x$ km/h, avec $x>0$."
   },
   {
    "p": "On rappelle que la vitesse moyenne sur un trajet est la distance totale divisée par la durée totale."
   },
   {
    "h": "Partie A : la vitesse moyenne"
   },
   {
    "q": [
     [
      "Calculer la durée de l'aller, puis exprimer la durée du retour en fonction de $x$.",
      []
     ],
     [
      "On note $f(x)$ la vitesse moyenne de Léa sur l'ensemble de la sortie, en km/h. Démontrer que $f(x)=\\dfrac{40x}{x+20}$.",
      []
     ],
     [
      "Calculer $f(30)$. Léa pensait qu'en revenant à 30 km/h, sa vitesse moyenne serait de 25 km/h : avait-elle raison ?",
      []
     ],
     [
      "Calculer $f(20)$ et interpréter le résultat.",
      []
     ]
    ]
   },
   {
    "h": "Partie B : étude de la fonction"
   },
   {
    "q": [
     [
      "Démontrer que, pour tout $x>0$, $f(x)=40-\\dfrac{800}{x+20}$.",
      []
     ],
     [
      "Soit $a$ et $b$ deux réels tels que $0<a<b$.",
      [
       "Comparer $\\dfrac{1}{a+20}$ et $\\dfrac{1}{b+20}$.",
       "En déduire le sens de variation de la fonction $f$ sur $]0\\,;+\\infty[$."
      ]
     ],
     [
      "La vitesse moyenne de Léa peut-elle atteindre 40 km/h ? Justifier par le calcul, puis expliquer ce résultat sans calcul.",
      []
     ],
     [
      "Résoudre l'inéquation $f(x)\\geq30$ et interpréter le résultat.",
      []
     ]
    ]
   },
   {
    "h": "Partie C : moyenne des vitesses ou vitesse moyenne ?"
   },
   {
    "p": "On note $m(x)=\\dfrac{x+20}{2}$ la moyenne des deux vitesses."
   },
   {
    "q": [
     [
      "Démontrer que, pour tout $x>0$, $m(x)-f(x)=\\dfrac{(x-20)^2}{2(x+20)}$.",
      []
     ],
     [
      "En déduire comment $f(x)$ se situe par rapport à $m(x)$. Dans quel cas ces deux nombres sont-ils égaux ?",
      []
     ],
     [
      "Vrai ou faux, en justifiant : « Si Léa double sa vitesse au retour, sa vitesse moyenne sur la sortie double. »",
      []
     ],
     [
      "Léa revient à 30 km/h. À quelle vitesse constante, la même à l'aller et au retour, aurait-elle mis exactement le même temps pour toute la sortie ?",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Vitesse, distance, durée",
    "l": [
     "Vitesse = distance / durée ; durée = distance / vitesse.",
     "La vitesse moyenne sur plusieurs trajets est la distance totale divisée par la durée totale. Ce n'est pas, en général, la moyenne des vitesses."
    ]
   },
   {
    "t": "Fonction inverse",
    "l": [
     "La fonction inverse est décroissante sur $]0\\,;+\\infty[$ : si $0<a<b$, alors $\\dfrac{1}{a}>\\dfrac{1}{b}$."
    ]
   },
   {
    "t": "Inégalités",
    "l": [
     "Ajouter un même nombre aux deux membres ne change pas le sens d'une inégalité.",
     "Multiplier les deux membres par un nombre strictement positif ne change pas le sens ; par un nombre strictement négatif, le sens change."
    ]
   },
   {
    "t": "Sens de variation",
    "l": [
     "$f$ est croissante sur un intervalle si, pour tous $a<b$ de cet intervalle, $f(a)\\leq f(b)$."
    ]
   },
   {
    "t": "Quotients",
    "l": [
     "Pour ajouter ou soustraire deux quotients, on les met au même dénominateur.",
     "Un quotient est positif lorsque son numérateur et son dénominateur ont le même signe. Un carré est toujours positif ou nul."
    ]
   },
   {
    "t": "Calcul littéral",
    "l": [
     "$(a-b)^2=a^2-2ab+b^2$."
    ]
   }
  ]
 },
 {
  "id": "roue",
  "partie": "Statistiques et probabilités",
  "titre": "La roue de la kermesse",
  "duree": "55 minutes",
  "materiel": "Sans calculatrice",
  "notions": "probabilités, deux épreuves successives, fréquences, fluctuation d'échantillonnage, simulation",
  "enonce": [
   {
    "p": "À la kermesse, une roue bien équilibrée est partagée en 8 secteurs identiques : 1 rouge, 3 bleus et 4 blancs. Une partie consiste à faire tourner la roue une fois. On gagne le gros lot sur le secteur rouge, un petit lot sur un secteur bleu, et rien sur un secteur blanc."
   },
   {
    "h": "Partie A : une partie, puis deux"
   },
   {
    "q": [
     [
      "Donner la probabilité des événements $R$ « obtenir le rouge », $B$ « obtenir un bleu » et $G$ « gagner un lot ».",
      []
     ],
     [
      "Un joueur fait deux parties de suite. Une issue est un couple : le secteur obtenu à la première partie, puis celui obtenu à la seconde.",
      [
       "Combien y a-t-il d'issues, toutes de même probabilité ?",
       "Calculer la probabilité de gagner deux fois le gros lot.",
       "Calculer la probabilité de ne rien gagner du tout, puis celle de gagner au moins un lot.",
       "Calculer la probabilité de gagner exactement une fois le gros lot."
      ]
     ],
     [
      "Vrai ou faux, en justifiant : « En deux parties, on a deux fois plus de chances de gagner au moins un lot qu'en une seule. »",
      []
     ]
    ]
   },
   {
    "h": "Partie B : les comptes de la kermesse"
   },
   {
    "p": "Une partie coûte 2 €. Le gros lot vaut 10 € et un petit lot vaut 2 €."
   },
   {
    "q": [
     [
      "On imagine 8 parties au cours desquelles chaque secteur sort exactement une fois. Calculer la recette, la valeur totale des lots distribués et le bénéfice de la kermesse.",
      []
     ],
     [
      "Les organisateurs prévoient 400 parties. Si les fréquences observées étaient exactement égales aux probabilités, combien de gros lots et de petits lots seraient distribués ? Quel serait le bénéfice ?",
      []
     ],
     [
      "Pour gagner de l'argent, ils ramènent la valeur du gros lot à 6 €. Reprendre la question 2 et donner le bénéfice moyen par partie.",
      []
     ],
     [
      "Ils préfèrent finalement garder le gros lot à 10 € et augmenter le prix de la partie. Quel prix minimal donnerait, dans les conditions de la question 2, un bénéfice d'au moins 200 € ?",
      []
     ]
    ]
   },
   {
    "h": "Partie C : la roue est-elle truquée ?"
   },
   {
    "p": "En fin de journée, 400 parties ont été jouées et le rouge est sorti 62 fois."
   },
   {
    "p": "On admet la propriété suivante : pour un échantillon de taille $n$, dans environ 95 % des cas, l'écart entre la fréquence observée et la probabilité est inférieur ou égal à $\\dfrac{1}{\\sqrt{n}}$."
   },
   {
    "q": [
     [
      "Calculer la fréquence observée du rouge et son écart avec la probabilité.",
      []
     ],
     [
      "Calculer $\\dfrac{1}{\\sqrt{400}}$. A-t-on une raison de soupçonner la roue ?",
      []
     ],
     [
      "Entre quelles valeurs le nombre de sorties du rouge doit-il se trouver, sur 400 parties, pour que cet écart reste inférieur ou égal à $\\dfrac{1}{\\sqrt{400}}$ ?",
      []
     ],
     [
      "Combien de parties faudrait-il observer pour que $\\dfrac{1}{\\sqrt{n}}$ soit égal à $0{,}01$ ?",
      []
     ],
     [
      "Vrai ou faux, en justifiant : « Si le rouge sort 80 fois sur 400 parties, la roue est forcément truquée. »",
      []
     ]
    ]
   },
   {
    "h": "Partie D : une simulation"
   },
   {
    "p": "On simule des parties avec la fonction suivante. L'instruction `randint(1, 8)` renvoie un entier choisi au hasard entre 1 et 8, tous ayant la même probabilité."
   },
   {
    "code": "from random import randint\n\ndef frequence(n):\n    c = 0\n    for i in range(n):\n        if randint(1, 8) == 1:\n            c = c + 1\n    return c / n"
   },
   {
    "q": [
     [
      "Que représente le test `randint(1, 8) == 1` pour la roue ? Que compte la variable `c` ?",
      []
     ],
     [
      "Deux appels successifs de `frequence(400)` renvoient-ils forcément le même nombre ? Pourquoi ?",
      []
     ],
     [
      "Autour de quelle valeur se situent les résultats de `frequence(100000)` ? Quelle propriété l'explique ?",
      []
     ],
     [
      "Modifier une seule ligne pour que la fonction estime la probabilité de gagner un lot.",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Probabilités",
    "l": [
     "Quand toutes les issues ont la même probabilité, la probabilité d'un événement est le nombre d'issues favorables divisé par le nombre total d'issues.",
     "La probabilité de l'événement contraire de $A$ est $1-P(A)$. Le contraire de « gagner au moins un lot » est « ne gagner aucun lot »."
    ]
   },
   {
    "t": "Deux épreuves successives",
    "l": [
     "On représente les issues par un tableau à double entrée ou par un arbre. Si la première épreuve a 8 issues et la seconde aussi, il y a $8\\times8$ couples.",
     "Pour compter les couples favorables, on multiplie le nombre de choix possibles pour chaque épreuve."
    ]
   },
   {
    "t": "Fréquence et échantillon",
    "l": [
     "La fréquence d'un événement est le nombre de fois où il se produit divisé par le nombre d'épreuves.",
     "Deux échantillons de même taille ne donnent pas, en général, la même fréquence : c'est la fluctuation d'échantillonnage.",
     "Loi des grands nombres : quand le nombre d'épreuves devient très grand, la fréquence observée se rapproche de la probabilité.",
     "Pour un échantillon de taille $n$, l'écart entre la fréquence et la probabilité est inférieur ou égal à $\\dfrac{1}{\\sqrt{n}}$ dans environ 95 % des cas. Un écart plus grand est donc rare, mais pas impossible."
    ]
   },
   {
    "t": "Recette et bénéfice",
    "l": [
     "Bénéfice = recette − dépenses."
    ]
   },
   {
    "t": "Python",
    "l": [
     "`for i in range(n):` répète le bloc $n$ fois.",
     "Un compteur démarre à 0 et augmente de 1 à chaque fois que la condition est vraie : `c = c + 1`.",
     "`a <= b` teste si `a` est inférieur ou égal à `b`."
    ]
   }
  ]
 },
 {
  "id": "diviseurs",
  "partie": "Algorithmique et programmation",
  "titre": "Diviseurs, nombres premiers et nombres parfaits",
  "duree": "50 minutes",
  "materiel": "Sur papier, sans ordinateur",
  "notions": "boucles bornées et non bornées, compteur et somme, fonctions, diviseurs, équivalence",
  "enonce": [
   {
    "p": "Un entier $d\\geq1$ est un diviseur de l'entier $n$ si le reste de la division euclidienne de $n$ par $d$ est nul. Par exemple, les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12."
   },
   {
    "h": "Partie A : compter les diviseurs"
   },
   {
    "code": "def nb_diviseurs(n):\n    c = 0\n    for d in range(1, n + 1):\n        if n % d == 0:\n            c = c + 1\n    return c"
   },
   {
    "q": [
     [
      "Que renvoient `nb_diviseurs(12)` et `nb_diviseurs(7)` ?",
      []
     ],
     [
      "Combien de fois le test `n % d == 0` est-il effectué pendant l'exécution de `nb_diviseurs(1000)` ?",
      []
     ],
     [
      "Un nombre premier est un entier qui a exactement deux diviseurs. Écrire une fonction `est_premier(n)` qui renvoie `True` si $n$ est premier et `False` sinon, en utilisant la fonction `nb_diviseurs`.",
      []
     ],
     [
      "Que renvoient `est_premier(1)` et `est_premier(2)` ?",
      []
     ],
     [
      "Vrai ou faux, en justifiant.",
      [
       "« Si $n$ est premier, alors $n$ est impair. »",
       "« Si $n$ est impair, alors $n$ est premier. »"
      ]
     ]
    ]
   },
   {
    "h": "Partie B : les nombres parfaits"
   },
   {
    "p": "Un entier $n\\geq2$ est dit parfait s'il est égal à la somme de ses diviseurs autres que lui-même. Par exemple, 6 est parfait, car $6=1+2+3$."
   },
   {
    "code": "def somme_diviseurs(n):\n    s = 0\n    for d in range(1, ...):\n        if ...:\n            s = s + d\n    return s"
   },
   {
    "code": "def parfaits(N):\n    for n in range(2, N + 1):\n        if est_parfait(n):\n            print(n)"
   },
   {
    "q": [
     [
      "Recopier et compléter la fonction `somme_diviseurs`, qui doit renvoyer la somme des diviseurs de $n$ autres que $n$.",
      []
     ],
     [
      "Que renvoient `somme_diviseurs(12)` et `somme_diviseurs(28)` ? Les nombres 12 et 28 sont-ils parfaits ?",
      []
     ],
     [
      "Écrire une fonction `est_parfait(n)` qui renvoie `True` si $n$ est parfait et `False` sinon.",
      []
     ],
     [
      "Démontrer qu'un nombre premier n'est jamais parfait.",
      []
     ],
     [
      "Qu'affiche l'instruction `parfaits(30)` ?",
      []
     ]
    ]
   },
   {
    "h": "Partie C : aller plus vite"
   },
   {
    "p": "Les diviseurs vont par deux : si $d$ est un diviseur de $n$, alors $\\dfrac{n}{d}$ en est un aussi. Pour 12, on obtient les paires 1 et 12, 2 et 6, 3 et 4. Il suffit donc de chercher les diviseurs $d$ tels que $d\\times d\\leq n$, et de compter deux diviseurs à chaque fois."
   },
   {
    "code": "def nb_diviseurs_rapide(n):\n    c = 0\n    d = 1\n    while d * d <= n:\n        if n % d == 0:\n            c = c + 2\n        d = d + 1\n    return c"
   },
   {
    "table": [
     [
      "Valeur de `d`",
      "1",
      "2",
      "3",
      "4"
     ],
     [
      "`d * d <= n` est-il vrai ?",
      "",
      "",
      "",
      ""
     ],
     [
      "Valeur de `c` après ce passage",
      "",
      "",
      "",
      ""
     ]
    ]
   },
   {
    "q": [
     [
      "Recopier et compléter le tableau de suivi ci-dessus pour l'appel `nb_diviseurs_rapide(12)`. Que renvoie cet appel ?",
      []
     ],
     [
      "Combien de fois le test `n % d == 0` est-il effectué pendant l'exécution de `nb_diviseurs_rapide(10000)` ? Comparer avec `nb_diviseurs(10000)`.",
      []
     ],
     [
      "Que renvoie `nb_diviseurs_rapide(16)` ? Combien 16 a-t-il réellement de diviseurs ? Expliquer l'erreur.",
      []
     ],
     [
      "Corriger la fonction `nb_diviseurs_rapide`.",
      []
     ],
     [
      "En s'appuyant sur les paires de diviseurs, démontrer qu'un entier $n\\geq1$ a un nombre impair de diviseurs si, et seulement si, $n$ est le carré d'un entier.",
      []
     ]
    ]
   }
  ],
  "rappels": [
   {
    "t": "Division euclidienne et diviseurs",
    "l": [
     "`a % b` donne le reste de la division euclidienne de `a` par `b`, et `a // b` son quotient.",
     "`d` est un diviseur de `n` lorsque `n % d == 0`.",
     "Un nombre premier a exactement deux diviseurs : 1 et lui-même. Le nombre 1 n'est pas premier."
    ]
   },
   {
    "t": "Boucle bornée",
    "l": [
     "`for d in range(a, b):` répète le bloc pour `d` allant de `a` à `b - 1`. Le bloc est exécuté `b - a` fois."
    ]
   },
   {
    "t": "Compteur et somme",
    "l": [
     "Un compteur démarre à 0 et augmente de 1 quand une condition est vraie : `c = c + 1`.",
     "Une somme démarre à 0 et on lui ajoute chaque valeur retenue : `s = s + d`."
    ]
   },
   {
    "t": "Boucle non bornée",
    "l": [
     "`while condition:` répète le bloc tant que la condition est vraie. La condition est testée avant chaque passage.",
     "Pour suivre une boucle à la main, on note dans un tableau la valeur de chaque variable à chaque passage."
    ]
   },
   {
    "t": "Fonctions et booléens",
    "l": [
     "Une comparaison comme `a == b` vaut `True` ou `False`. Une fonction peut renvoyer directement ce résultat : `return a == b`.",
     "`return` renvoie une valeur à celui qui appelle la fonction ; `print` affiche une valeur à l'écran."
    ]
   },
   {
    "t": "Logique",
    "l": [
     "Un contre-exemple suffit à prouver qu'une propriété générale est fausse.",
     "Démontrer « A si, et seulement si, B », c'est démontrer « si A, alors B » et « si B, alors A »."
    ]
   }
  ]
 }
];
