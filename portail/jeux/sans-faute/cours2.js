/* Sans faute, étape 2 : fiches de cours des nouveaux domaines et compléments. */
(function(){
var r=String.raw,C=window.COURS;
C.reel=[
 {t:'Les ensembles de nombres',l:[
  r`$\mathbb{N}$ : les entiers naturels ($0$, $1$, $2$…). $\mathbb{Z}$ : les entiers relatifs ($-3$, $0$, $5$…).`,
  r`$\mathbb{D}$ : les décimaux, qui ont un nombre fini de chiffres après la virgule ($2{,}75$). $\mathbb{Q}$ : les rationnels, quotients de deux entiers ($\dfrac13$).`,
  r`$\mathbb{R}$ : tous les réels, y compris les irrationnels comme $\sqrt2$ et $\pi$.`,
  r`$\mathbb{N}\subset\mathbb{Z}\subset\mathbb{D}\subset\mathbb{Q}\subset\mathbb{R}$. La nature d'un nombre ne dépend pas de son écriture : $\dfrac{12}{4}=3$ est un entier.`]},
 {t:'Intervalles',l:[
  r`$[a\,;b]$ : les réels $x$ tels que $a\leq x\leq b$. Crochet tourné vers l'intérieur : borne incluse.`,
  r`$]a\,;b[$ : les réels tels que $a<x<b$. Crochet tourné vers l'extérieur : borne exclue.`,
  r`$x\geq a$ s'écrit $[a\,;+\infty[$ et $x<a$ s'écrit $]-\infty\,;a[$. Le crochet est toujours ouvert du côté de l'infini.`,
  r`$I\cap J$ : les nombres qui sont dans $I$ et dans $J$. $I\cup J$ : ceux qui sont dans $I$ ou dans $J$.`]},
 {t:'Valeur absolue et distance',l:[
  r`$\left|x\right|$ est la distance entre $x$ et $0$ : $\left|-7\right|=7$ et $\left|7\right|=7$.`,
  r`La distance entre $a$ et $b$ vaut $\left|a-b\right|$.`,
  r`$\left|x-a\right|\leq r$ signifie que $x$ est à une distance au plus $r$ de $a$ : $x$ appartient à $[a-r\,;a+r]$.`,
  r`Dans l'autre sens : $]2\,;8[$ a pour centre $5$ et pour rayon $3$, c'est l'ensemble des $x$ tels que $\left|x-5\right|<3$.`]},
 {t:'Arrondir',l:[
  r`Pour arrondir au dixième, on regarde le chiffre des centièmes : de 0 à 4 on garde, de 5 à 9 on arrondit au-dessus.`,
  r`$3{,}476$ arrondi au dixième donne $3{,}5$ ; arrondi au centième, $3{,}48$.`]}];
C.geom=[
 {t:'Périmètres et aires',l:[
  r`Rectangle : périmètre $2(L+l)$, aire $L\times l$.`,
  r`Triangle : aire $\dfrac{\text{base}\times\text{hauteur}}{2}$.`,
  r`Cercle de rayon $r$ : périmètre $2\pi r$. Disque : aire $\pi r^2$.`]},
 {t:'Volumes',l:[
  r`Pavé droit : $L\times l\times h$. Cylindre : $\pi r^2h$ (aire de la base fois la hauteur).`,
  r`Cône et pyramide : $\dfrac13\times$ aire de la base $\times$ hauteur.`]},
 {t:'Pythagore et Thalès',l:[
  r`Dans un triangle rectangle, le carré de l'hypoténuse est la somme des carrés des deux autres côtés.`,
  r`Triplets à connaître : $3$, $4$, $5$ et $5$, $12$, $13$, ainsi que leurs multiples.`,
  r`Thalès : si $M$ est sur $[AB]$, $N$ sur $[AC]$ et $(MN)$ parallèle à $(BC)$, alors $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$.`]},
 {t:'Trigonométrie',l:[
  r`Dans un triangle rectangle : $\cos=\dfrac{\text{adjacent}}{\text{hypoténuse}}$, $\sin=\dfrac{\text{opposé}}{\text{hypoténuse}}$, $\tan=\dfrac{\text{opposé}}{\text{adjacent}}$.`,
  r`Le côté adjacent touche l'angle, le côté opposé lui fait face.`]},
 {t:'Agrandissement et réduction',l:[
  r`Si on multiplie les longueurs par $k$, les aires sont multipliées par $k^2$ et les volumes par $k^3$.`]}];
C.log=[
 {t:'Et, ou, négation',l:[
  r`« $P$ et $Q$ » est vraie quand les deux sont vraies. « $P$ ou $Q$ » est vraie dès qu'une des deux l'est.`,
  r`La négation de « $x>3$ » est « $x\leq3$ » : on prend tous les autres cas, y compris l'égalité.`]},
 {t:'Ensembles',l:[
  r`$x\in A$ : $x$ est un élément de $A$. $A\subset B$ : tous les éléments de $A$ sont dans $B$.`,
  r`$A\cap B$ : éléments communs à $A$ et $B$. $A\cup B$ : éléments de $A$ ou de $B$.`,
  r`Nombre d'éléments de la réunion : on ajoute ceux de $A$ et de $B$, puis on retire ceux de $A\cap B$, comptés deux fois.`]},
 {t:'Implication',l:[
  r`« Si $P$ alors $Q$ » : chaque fois que $P$ est vraie, $Q$ l'est aussi.`,
  r`Réciproque : « Si $Q$ alors $P$ ». Elle peut être fausse même si l'implication est vraie.`,
  r`Contraposée : « Si non $Q$ alors non $P$ ». Elle est vraie exactement quand l'implication l'est.`,
  r`Équivalence : l'implication et sa réciproque sont vraies toutes les deux.`]},
 {t:'Raisonner',l:[
  r`Contre-exemple : un seul cas qui vérifie l'hypothèse sans vérifier la conclusion suffit à prouver qu'une affirmation générale est fausse.`,
  r`Disjonction de cas : on sépare en plusieurs familles (pair ou impair, positif ou négatif) et on prouve le résultat dans chacune.`,
  r`Raisonnement par l'absurde : on suppose le contraire de ce qu'on veut prouver et on aboutit à une contradiction.`]}];
C.algo=[
 {t:'Variables et affectation',l:[
  r`L'instruction ${'`a = 5`'} range la valeur 5 dans la variable ${'`a`'}. Une nouvelle affectation efface l'ancienne valeur.`,
  r`${'`a = a + 1`'} calcule d'abord ${'`a + 1`'}, puis range le résultat dans ${'`a`'}.`,
  r`Opérateurs : ${'`**`'} pour la puissance, ${'`//`'} pour le quotient entier, ${'`%`'} pour le reste. ${'`17 // 5`'} vaut 3 et ${'`17 % 5`'} vaut 2.`]},
 {t:'Conditions',l:[
  r`${'`if`'} exécute un bloc seulement si la condition est vraie, ${'`else`'} le bloc contraire.`,
  r`${'`==`'} teste une égalité, alors que ${'`=`'} affecte une valeur.`]},
 {t:'Boucles',l:[
  r`${'`for i in range(n)`'} répète $n$ fois, avec $i$ allant de 0 à $n-1$.`,
  r`${'`range(a, b)`'} va de $a$ à $b-1$ : la borne de fin est toujours exclue.`,
  r`${'`while`'} répète tant que la condition est vraie. On ne connaît pas d'avance le nombre de tours.`]},
 {t:'Fonctions',l:[
  r`${'`def f(x):`'} définit une fonction, ${'`return`'} renvoie son résultat et arrête la fonction.`,
  r`${'`f(3)`'} appelle la fonction avec $x=3$.`]}];
C.pro=C.sta.slice(2);
C.sta=C.sta.slice(0,2).concat([
 {t:'Quartiles et dispersion',l:[
  r`$Q_1$ : la plus petite valeur telle qu'au moins $25\,\%$ des données lui soient inférieures ou égales. $Q_3$ : la même chose avec $75\,\%$.`,
  r`Pour 8 valeurs rangées, $Q_1$ est la 2e et $Q_3$ la 6e.`,
  r`Écart interquartile : $Q_3-Q_1$. Écart type : il mesure la dispersion autour de la moyenne. Plus ils sont petits, plus la série est homogène.`,
  r`Boîte à moustaches : la boîte va de $Q_1$ à $Q_3$, le trait intérieur est la médiane, les moustaches vont jusqu'au minimum et au maximum.`]},
 {t:'Séries regroupées en classes',l:[
  r`Pour la moyenne, on remplace chaque classe par son centre : le centre de $[10\,;20[$ est $15$.`,
  r`Classe médiane : on cumule les effectifs jusqu'à dépasser la moitié de l'effectif total.`,
  r`Ajouter une valeur : la nouvelle moyenne vaut $\dfrac{\text{ancienne somme}+\text{valeur}}{\text{effectif}+1}$.`]}]);
C.pro=C.pro.concat([
 {t:'Probabilités conditionnelles',l:[
  r`$P_A(B)$ est la probabilité de $B$ sachant que $A$ est réalisé : on se limite aux cas où $A$ a lieu.`,
  r`Dans un tableau croisé : $P_A(B)=\dfrac{\text{effectif de }A\cap B}{\text{effectif de }A}$.`,
  r`Dans un arbre pondéré : $P(A\cap B)=P(A)\times P_A(B)$, le produit le long du chemin.`,
  r`Ne pas confondre $P_A(B)$ et $P_B(A)$ : la probabilité d'un test positif quand on est malade n'est pas celle d'être malade quand le test est positif.`]}]);
C.num.push({t:'Arithmétique',l:[
  r`$a$ est un multiple de $b$ s'il existe un entier $k$ tel que $a=k\times b$. On dit aussi que $b$ est un diviseur de $a$.`,
  r`Un nombre pair s'écrit $2k$, un nombre impair $2k+1$.`,
  r`La somme de deux impairs est paire, le produit de deux impairs est impair.`,
  r`Fraction irréductible : on divise le numérateur et le dénominateur par leur plus grand diviseur commun.`]});
C.alg.push({t:'Formules et comparaisons',l:[
  r`Isoler une variable : on applique les mêmes opérations aux deux membres. $U=RI$ donne $I=\dfrac UR$.`,
  r`Comparer deux expressions : on étudie le signe de leur différence. Si $A-B>0$, alors $A>B$.`,
  r`Fractions littérales : même dénominateur d'abord. $\dfrac1x+\dfrac{1}{x+1}=\dfrac{2x+1}{x(x+1)}$.`]});
C.pct.push({t:'Pourcentage de pourcentage',l:[
  r`$30\,\%$ de $40\,\%$ : on multiplie, $0{,}3\times0{,}4=0{,}12$, soit $12\,\%$ du total.`]});
C.fun.push({t:'Ensemble de définition, valeur absolue, lectures graphiques',l:[
  r`On ne divise pas par zéro : $\dfrac{1}{x-2}$ est définie pour $x\neq2$. Une racine carrée demande un nombre positif ou nul : $\sqrt{x-2}$ est définie sur $[2\,;+\infty[$.`,
  r`Fonction valeur absolue : $\left|x\right|$ vaut $x$ si $x\geq0$ et $-x$ sinon. Elle est décroissante puis croissante, de minimum 0.`,
  r`Lire une image : on part de l'abscisse, on rejoint la courbe, on lit l'ordonnée.`,
  r`Résoudre $f(x)=k$ : on cherche les points de la courbe d'ordonnée $k$ et on lit leurs abscisses.`,
  r`Résoudre $f(x)<g(x)$ : on cherche les abscisses pour lesquelles la courbe de $f$ est en dessous de celle de $g$.`]});
C.geo.push({t:'Équation cartésienne',l:[
  r`Toute droite a une équation de la forme $ax+by+c=0$. Un vecteur directeur est alors $\vec u\begin{pmatrix}-b\\a\end{pmatrix}$.`,
  r`Droite passant par $A$ et de vecteur directeur $\vec u$ : $M$ est sur la droite quand $\overrightarrow{AM}$ et $\vec u$ sont colinéaires.`]});
C.vec.push({t:'Déterminant',l:[
  r`$\det(\vec u,\vec v)=xy'-x'y$. Il est nul exactement quand les deux vecteurs sont colinéaires.`]});
})();
