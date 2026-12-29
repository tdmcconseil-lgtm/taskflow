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
 }
];
