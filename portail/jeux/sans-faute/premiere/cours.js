/* Sans faute, classe de Première. Fichier 5 : les quinze fiches de cours.
   Les fiches de Seconde, chargées avant, sont conservées à part pour servir de rappels. */
(function(){
var r=String.raw,Q=window.QCM;
window.RAPPELS={nom:'Seconde',domains:Q.RAPPEL_DOMAINS||[],fiches:window.COURS||{}};
window.COURS={
sui:[
 {t:'Deux façons de définir une suite',l:[
  r`Par une formule en fonction de $n$ : on calcule directement n'importe quel terme. Si $u_n=n^2-3$, alors $u_5=5^2-3=22$.`,
  r`Par une relation de récurrence : on donne le premier terme et la façon de passer d'un terme au suivant. Si $u_0=2$ et $u_{n+1}=3u_n-1$, alors $u_1=5$, $u_2=14$, $u_3=41$. On avance de proche en proche.`,
  r`La relation peut aussi dépendre du rang : avec $u_{n+1}=u_n+n$, on ajoute $0$, puis $1$, puis $2$…`]},
 {t:'Bien lire les notations',l:[
  r`$u_n$ est le terme de rang $n$ ; $u_{n+1}$ est le terme suivant. Ne pas confondre $u_{n+1}$ et $u_n+1$.`,
  r`Avec une formule, on obtient $u_{n+1}$ en remplaçant $n$ par $n+1$ partout : si $u_n=n^2+2$, alors $u_{n+1}=(n+1)^2+2=n^2+2n+3$.`]},
 {t:'Sens de variation',l:[
  r`On étudie le signe de $u_{n+1}-u_n$. S'il est toujours positif, la suite est croissante ; toujours négatif, elle est décroissante.`,
  r`Exemple : pour $u_n=n^2-7n$, $u_{n+1}-u_n=2n-6$, positif dès que $n\geq3$. La suite est croissante à partir du rang $3$.`]},
 {t:'Programme et limite',l:[
  r`En Python, une boucle calcule les termes un à un : on part de la valeur de $u_0$ et on répète la relation de récurrence.`,
  r`En calculant beaucoup de termes, on voit parfois la suite se rapprocher d'un nombre : c'est sa limite. On la conjecture, on ne la démontre pas en Première.`,
  r`Pour $u_{n+1}=au_n+b$, si la suite se rapproche d'un nombre $\ell$, alors $\ell=a\ell+b$. Avec $u_{n+1}=0{,}5u_n+3$ : $\ell=0{,}5\ell+3$, donc $\ell=6$.`]}],
sag:[
 {t:'Suites arithmétiques',l:[
  r`On passe d'un terme au suivant en ajoutant toujours le même nombre $r$, la raison : $u_{n+1}=u_n+r$.`,
  r`Formule directe : $u_n=u_0+nr$. Plus généralement, $u_n=u_p+(n-p)r$.`,
  r`Retrouver la raison : $r=\dfrac{u_n-u_p}{n-p}$. Si $u_2=3$ et $u_6=-9$, alors $r=\dfrac{-12}{4}=-3$.`]},
 {t:'Suites géométriques',l:[
  r`On passe d'un terme au suivant en multipliant toujours par le même nombre $q$, la raison : $u_{n+1}=q\times u_n$.`,
  r`Formule directe : $u_n=u_0\times q^n$. Si la suite commence à $u_1$ : $u_n=u_1\times q^{n-1}$.`]},
 {t:'Reconnaître et modéliser',l:[
  r`Différence constante entre deux termes qui se suivent : suite arithmétique. Quotient constant : suite géométrique.`,
  r`Ajouter une somme fixe à chaque étape : modèle arithmétique. Augmenter ou diminuer d'un pourcentage fixe : modèle géométrique.`,
  r`Une hausse de $5\,\%$ multiplie par $1{,}05$ : la raison est $1{,}05$, et non $5$ ni $0{,}05$. Une baisse de $20\,\%$ multiplie par $0{,}8$.`]},
 {t:'Sommes',l:[
  r`$1+2+3+\dots+n=\dfrac{n(n+1)}{2}$.`,
  r`Termes qui se suivent d'une suite arithmétique : nombre de termes $\times\dfrac{\text{premier}+\text{dernier}}{2}$. De $u_0$ à $u_n$, il y a $n+1$ termes.`,
  r`Pour $q\neq1$ : $1+q+q^2+\dots+q^n=\dfrac{q^{n+1}-1}{q-1}$. L'exposant de la formule est $n+1$, le nombre de termes.`]}],
deg:[
 {t:'Trois écritures',l:[
  r`Forme développée : $ax^2+bx+c$, avec $a\neq0$.`,
  r`Forme factorisée, quand il y a des racines : $a(x-x_1)(x-x_2)$. Elle donne les racines.`,
  r`Forme canonique : $a(x-\alpha)^2+\beta$. Elle donne le sommet $(\alpha\,;\beta)$ de la parabole. Pour l'obtenir, on complète le carré : $x^2-8x+9=(x-4)^2-16+9=(x-4)^2-7$.`]},
 {t:'Discriminant et racines',l:[
  r`$\Delta=b^2-4ac$. Attention aux signes : $(-5)^2=25$.`,
  r`$\Delta>0$ : deux racines, $x_1=\dfrac{-b-\sqrt{\Delta}}{2a}$ et $x_2=\dfrac{-b+\sqrt{\Delta}}{2a}$.`,
  r`$\Delta=0$ : une seule racine, $-\dfrac{b}{2a}$. $\Delta<0$ : aucune racine réelle.`,
  r`Avant de calculer $\Delta$, on regarde si une factorisation simple ou une égalité du type $(x-2)^2=49$ ne va pas plus vite.`]},
 {t:'Somme et produit des racines',l:[
  r`Quand il y a deux racines : $x_1+x_2=-\dfrac{b}{a}$ et $x_1\times x_2=\dfrac{c}{a}$.`,
  r`Pratique pour vérifier, ou pour trouver la seconde racine quand on en connaît une.`]},
 {t:'Signe du trinôme',l:[
  r`$ax^2+bx+c$ est du signe de $a$ à l'extérieur des racines, et du signe contraire entre les racines.`,
  r`Si $\Delta<0$, le trinôme garde le signe de $a$ pour tout réel $x$.`,
  r`Inégalité stricte : les racines sont exclues, crochets ouverts. Inégalité large : elles sont incluses.`]}],
nd:[
 {t:'Taux de variation',l:[
  r`Entre $a$ et $b$ : $\dfrac{f(b)-f(a)}{b-a}$. C'est le coefficient directeur de la droite qui joint les deux points de la courbe.`,
  r`Pour la fonction carré, entre $a$ et $b$, il vaut $a+b$.`]},
 {t:'Nombre dérivé',l:[
  r`On calcule le taux de variation entre $a$ et $a+h$, puis on fait tendre $h$ vers $0$. La limite, quand elle existe, est le nombre dérivé $f'(a)$.`,
  r`Exemple avec $f(x)=x^2$ : $\dfrac{(a+h)^2-a^2}{h}=2a+h$, qui tend vers $2a$. Donc $f'(a)=2a$.`]},
 {t:'Tangente',l:[
  r`La tangente à la courbe au point d'abscisse $a$ passe par $A(a\,;f(a))$ et a pour coefficient directeur $f'(a)$.`,
  r`Équation : $y=f'(a)(x-a)+f(a)$.`,
  r`Lecture graphique : $f'(a)$ est le coefficient directeur de la tangente. On avance de $1$ sur la tangente et on lit de combien on monte ou on descend.`,
  r`Tangente horizontale : $f'(a)=0$.`]},
 {t:'Valeur approchée',l:[
  r`Près de $a$, la courbe se confond presque avec sa tangente : $f(a+h)\approx f(a)+f'(a)\times h$ quand $h$ est petit.`]}],
der:[
 {t:'Dérivées usuelles',l:[
  r`Une constante a pour dérivée $0$ ; $x\mapsto x$ a pour dérivée $1$.`,
  r`$x^2\mapsto2x$, $x^3\mapsto3x^2$ et, pour tout entier $n$, $x^n\mapsto nx^{n-1}$.`,
  r`$\dfrac1x\mapsto-\dfrac{1}{x^2}$ pour $x\neq0$, et $\sqrt{x}\mapsto\dfrac{1}{2\sqrt{x}}$ pour $x>0$.`,
  r`La fonction valeur absolue n'est pas dérivable en $0$.`]},
 {t:'Somme et produit par un nombre',l:[
  r`$(u+v)'=u'+v'$ et $(ku)'=ku'$. On dérive terme à terme : $(4x^3-5x^2+7)'=12x^2-10x$.`]},
 {t:'Produit, inverse, quotient',l:[
  r`$(uv)'=u'v+uv'$. La dérivée d'un produit n'est pas le produit des dérivées.`,
  r`$\left(\dfrac1v\right)'=-\dfrac{v'}{v^2}$.`,
  r`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$. L'ordre compte : on commence par $u'v$, et le dénominateur est au carré.`]},
 {t:'Pour aller plus loin',l:[
  r`$\dfrac{k}{x^n}$ s'écrit $kx^{-n}$ : sa dérivée est $-nkx^{-n-1}=-\dfrac{nk}{x^{n+1}}$.`,
  r`Il est souvent inutile de développer le dénominateur d'un quotient : on le laisse sous la forme $v^2$.`]}],
vao:[
 {t:'Du signe de la dérivée aux variations',l:[
  r`Si $f'(x)\geq0$ sur un intervalle, $f$ y est croissante. Si $f'(x)\leq0$, $f$ y est décroissante.`,
  r`Méthode : on calcule $f'(x)$, on étudie son signe, on dresse le tableau de variations.`]},
 {t:'Extremums',l:[
  r`Si $f'$ s'annule en $a$ en changeant de signe, $f$ admet un extremum local en $a$. Positive puis négative : maximum. Négative puis positive : minimum.`,
  r`$f'(a)=0$ ne suffit pas : pour $f(x)=x^3$, $f'(0)=0$ mais il n'y a pas d'extremum.`,
  r`Pour $ax^2+bx+c$, l'extremum est atteint en $x=-\dfrac{b}{2a}$ : un minimum si $a>0$, un maximum si $a<0$.`]},
 {t:'Optimiser',l:[
  r`On écrit la quantité à optimiser comme une fonction d'une seule variable, on précise l'intervalle, puis on étudie les variations.`,
  r`Exemple : $x+\dfrac{36}{x}$ pour $x>0$ a pour dérivée $1-\dfrac{36}{x^2}$, qui s'annule en $x=6$ : le minimum est atteint en $6$.`]},
 {t:'Parité et position',l:[
  r`$f$ est paire si $f(-x)=f(x)$ pour tout $x$ : sa courbe est symétrique par rapport à l'axe des ordonnées. Exemples : $x^2$, $|x|$.`,
  r`$f$ est impaire si $f(-x)=-f(x)$ : sa courbe est symétrique par rapport à l'origine. Exemples : $x^3$, $\dfrac1x$.`,
  r`Position par rapport à une tangente : on étudie le signe de la différence. Pour la fonction carré, $x^2-(2ax-a^2)=(x-a)^2\geq0$ : la courbe est au-dessus de toutes ses tangentes.`]}],
exp:[
 {t:'La fonction exponentielle',l:[
  r`C'est l'unique fonction dérivable sur $\mathbb{R}$ qui est égale à sa dérivée et qui vaut $1$ en $0$. On la note $x\mapsto e^x$.`,
  r`$e^0=1$ et $e^1=e\approx2{,}718$.`,
  r`Pour tout réel $x$, $e^x>0$. L'équation $e^x=-3$ n'a donc aucune solution.`]},
 {t:'Règles de calcul',l:[
  r`$e^{a+b}=e^a\times e^b$ et $e^{a-b}=\dfrac{e^a}{e^b}$.`,
  r`$e^{-a}=\dfrac{1}{e^a}$ et $(e^a)^n=e^{na}$.`,
  r`Ce sont les règles des puissances : on ajoute les exposants dans un produit, on les multiplie dans une puissance de puissance.`]},
 {t:'Dérivée et variations',l:[
  r`$(e^x)'=e^x$, et la dérivée de $x\mapsto e^{ax}$ est $x\mapsto ae^{ax}$.`,
  r`La fonction exponentielle est strictement croissante : $e^a=e^b$ équivaut à $a=b$, et $e^a<e^b$ équivaut à $a<b$.`,
  r`Avec un produit : $\left((x-3)e^x\right)'=e^x+(x-3)e^x=(x-2)e^x$. Comme $e^x>0$, le signe est celui de $x-2$.`]},
 {t:'Exponentielle et suites',l:[
  r`La suite de terme général $e^{na}$ est géométrique de raison $e^a$.`,
  r`La fonction $x\mapsto e^{kx}$ prolonge à tous les réels une suite géométrique : c'est le modèle des croissances et décroissances à taux constant.`]}],
tri:[
 {t:'Cercle trigonométrique et radians',l:[
  r`Le cercle trigonométrique a pour rayon $1$ ; on le parcourt dans le sens inverse des aiguilles d'une montre.`,
  r`$\pi$ radians correspondent à $180^\circ$. Des degrés aux radians, on multiplie par $\dfrac{\pi}{180}$ ; des radians aux degrés, par $\dfrac{180}{\pi}$.`,
  r`Sur un cercle de rayon $r$, un angle au centre de $\theta$ radians intercepte un arc de longueur $r\times\theta$.`]},
 {t:'Cosinus et sinus',l:[
  r`Le point image du réel $t$ sur le cercle a pour coordonnées $(\cos t\,;\sin t)$ : le cosinus se lit en abscisse, le sinus en ordonnée.`,
  r`$\cos^2t+\sin^2t=1$, et les deux nombres sont toujours compris entre $-1$ et $1$.`,
  r`Ajouter $2\pi$ fait faire un tour complet : on retombe sur le même point.`]},
 {t:'Valeurs remarquables',l:[
  r`En $0$ : $\cos=1$, $\sin=0$. En $\dfrac{\pi}{2}$ : $\cos=0$, $\sin=1$. En $\pi$ : $\cos=-1$, $\sin=0$.`,
  r`En $\dfrac{\pi}{6}$ : $\cos=\dfrac{\sqrt3}{2}$, $\sin=\dfrac12$. En $\dfrac{\pi}{3}$, c'est l'inverse : $\cos=\dfrac12$, $\sin=\dfrac{\sqrt3}{2}$.`,
  r`En $\dfrac{\pi}{4}$ : $\cos=\sin=\dfrac{\sqrt2}{2}$.`]},
 {t:'Angles associés et signes',l:[
  r`Par symétrie sur le cercle : $\cos(-t)=\cos t$ et $\sin(-t)=-\sin t$.`,
  r`$\cos(\pi-t)=-\cos t$ et $\sin(\pi-t)=\sin t$ ; $\cos(\pi+t)=-\cos t$ et $\sin(\pi+t)=-\sin t$.`,
  r`Signes : le cosinus est positif à droite de l'axe des ordonnées, le sinus est positif au-dessus de l'axe des abscisses.`,
  r`Connaissant $\sin x$ et l'intervalle où se trouve $x$, on trouve $\cos x$ avec $\cos^2x=1-\sin^2x$, puis on choisit le signe.`]}],
ps:[
 {t:'Trois façons de le calculer',l:[
  r`Avec les normes et l'angle : $\vec u\cdot\vec v=\lVert\vec u\rVert\times\lVert\vec v\rVert\times\cos(\vec u,\vec v)$.`,
  r`Avec les coordonnées, dans un repère orthonormé : $\vec u\cdot\vec v=xx'+yy'$. Le résultat est un nombre, pas un vecteur.`,
  r`Avec un projeté orthogonal : si $H$ est le projeté de $C$ sur $(AB)$, alors $\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\times AH$ quand $H$ est du même côté que $B$, et $-AB\times AH$ sinon.`]},
 {t:'Orthogonalité et norme',l:[
  r`$\vec u$ et $\vec v$ sont orthogonaux si et seulement si $\vec u\cdot\vec v=0$.`,
  r`$\vec u\cdot\vec u=\lVert\vec u\rVert^2$, donc $\lVert\vec u\rVert=\sqrt{x^2+y^2}$.`,
  r`$\lVert\vec u+\vec v\rVert^2=\lVert\vec u\rVert^2+2\,\vec u\cdot\vec v+\lVert\vec v\rVert^2$.`]},
 {t:'Angles et longueurs',l:[
  r`Pour trouver un angle : $\cos(\vec u,\vec v)=\dfrac{\vec u\cdot\vec v}{\lVert\vec u\rVert\times\lVert\vec v\rVert}$.`,
  r`Formule d'Al-Kashi dans un triangle $ABC$ : $BC^2=AB^2+AC^2-2\times AB\times AC\times\cos\widehat{BAC}$. Avec un angle droit, on retrouve le théorème de Pythagore.`]},
 {t:'Cercle et produit scalaire',l:[
  r`L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$ : son centre est le milieu de $[AB]$, son rayon vaut $\dfrac{AB}{2}$.`]}],
gr:[
 {t:'Vecteur normal à une droite',l:[
  r`Un vecteur normal à une droite est orthogonal à tous ses vecteurs directeurs.`,
  r`La droite d'équation $ax+by+c=0$ a pour vecteur normal $\vec n\begin{pmatrix}a\\b\end{pmatrix}$ et pour vecteur directeur $\begin{pmatrix}-b\\a\end{pmatrix}$.`,
  r`Droite passant par $A$ et de vecteur normal $\vec n\begin{pmatrix}a\\b\end{pmatrix}$ : on écrit $ax+by+c=0$, puis on trouve $c$ avec les coordonnées de $A$.`]},
 {t:'Perpendiculaires et projeté',l:[
  r`Un vecteur directeur d'une droite est un vecteur normal à ses perpendiculaires, et inversement.`,
  r`Le projeté orthogonal de $A$ sur $d$ est le point d'intersection de $d$ et de la perpendiculaire à $d$ passant par $A$.`]},
 {t:'Cercles',l:[
  r`Le cercle de centre $\Omega(a\,;b)$ et de rayon $r$ a pour équation $(x-a)^2+(y-b)^2=r^2$. À droite du signe égal, c'est le carré du rayon.`,
  r`Attention aux signes : $(x+1)^2+(y-2)^2=9$ a pour centre $(-1\,;2)$ et pour rayon $3$.`,
  r`Depuis une forme développée, on complète les carrés : $x^2+y^2-4x+6y-3=0$ s'écrit $(x-2)^2+(y+3)^2=16$.`]},
 {t:'Pour aller plus loin',l:[
  r`La tangente à un cercle en un point $T$ est perpendiculaire au rayon : $\overrightarrow{\Omega T}$ en est un vecteur normal.`,
  r`Intersection d'un cercle et d'une droite $x=k$ : on remplace $x$ par $k$ dans l'équation du cercle et on résout en $y$.`]}],
pc:[
 {t:'Probabilité conditionnelle',l:[
  r`$P_A(B)$ est la probabilité de $B$ sachant que $A$ est réalisé : $P_A(B)=\dfrac{P(A\cap B)}{P(A)}$.`,
  r`On en tire $P(A\cap B)=P(A)\times P_A(B)$.`,
  r`Ne pas confondre $P_A(B)$ et $P_B(A)$ : la probabilité d'être malade quand le test est positif n'est pas celle d'avoir un test positif quand on est malade.`]},
 {t:'Arbre pondéré',l:[
  r`La somme des probabilités des branches issues d'un même nœud vaut $1$.`,
  r`La probabilité d'un chemin est le produit des probabilités de ses branches.`,
  r`Les branches du second niveau portent des probabilités conditionnelles.`]},
 {t:'Probabilités totales',l:[
  r`$P(B)=P(A)\times P_A(B)+P(\overline{A})\times P_{\overline{A}}(B)$ : on additionne tous les chemins qui mènent à $B$.`,
  r`Pour remonter l'arbre : $P_B(A)=\dfrac{P(A\cap B)}{P(B)}$.`]},
 {t:'Indépendance et répétitions',l:[
  r`$A$ et $B$ sont indépendants quand $P(A\cap B)=P(A)\times P(B)$, c'est-à-dire quand $P_A(B)=P(B)$.`,
  r`Épreuve de Bernoulli : deux issues, succès de probabilité $p$ et échec de probabilité $1-p$. Quand on la répète de façon indépendante, on multiplie le long des chemins.`,
  r`« Au moins un succès » : on passe par le contraire, « aucun succès ». En $n$ répétitions : $1-(1-p)^n$.`]}],
va:[
 {t:'Loi de probabilité',l:[
  r`Une variable aléatoire $X$ associe un nombre à chaque issue. Sa loi donne, pour chaque valeur $x_i$, la probabilité $P(X=x_i)$.`,
  r`La somme de toutes les probabilités vaut $1$.`,
  r`$P(X\geq2)$ : on additionne les probabilités de toutes les valeurs supérieures ou égales à $2$.`]},
 {t:'Espérance',l:[
  r`$E(X)=x_1p_1+x_2p_2+\dots+x_np_n$ : chaque valeur est pondérée par sa probabilité. C'est la moyenne que l'on obtiendrait sur un très grand nombre d'essais.`,
  r`Pour un jeu, $X$ est le gain algébrique (ce que l'on gagne moins ce que l'on mise). Le jeu est équitable quand $E(X)=0$.`,
  r`Linéarité : $E(aX+b)=aE(X)+b$.`]},
 {t:'Variance et écart type',l:[
  r`La variance mesure la dispersion autour de l'espérance : $V(X)=p_1(x_1-E(X))^2+\dots+p_n(x_n-E(X))^2$.`,
  r`Formule de König-Huygens, souvent plus rapide : $V(X)=E(X^2)-E(X)^2$.`,
  r`L'écart type est $\sigma(X)=\sqrt{V(X)}$. Il s'exprime dans la même unité que $X$.`]},
 {t:'Nombre de succès',l:[
  r`On répète $n$ fois, de façon indépendante, une épreuve de Bernoulli de paramètre $p$. Si $X$ compte les succès, on trouve sa loi avec un arbre.`,
  r`Pour deux répétitions : $P(X=0)=(1-p)^2$, $P(X=1)=2p(1-p)$ et $P(X=2)=p^2$.`]}],
lst:[
 {t:'Listes en Python',l:[
  'Une liste s\'écrit entre crochets : `L = [4, 7, 1]`.',
  'Les indices commencent à $0$ : `L[0]` vaut $4$, `L[1]` vaut $7$. `L[-1]` désigne le dernier élément.',
  '`len(L)` donne le nombre d\'éléments. `L.append(5)` ajoute $5$ à la fin de la liste.']},
 {t:'Parcourir une liste',l:[
  '`for x in L` : `x` prend tour à tour la valeur de chaque élément.',
  '`for i in range(len(L))` : `i` prend la valeur de chaque indice, de $0$ à `len(L) - 1`.',
  '`range(n)` fournit les entiers de $0$ à $n-1$ ; `range(a, b)` va de $a$ à $b-1$.']},
 {t:'Listes en compréhension',l:[
  '`[2 * k for k in range(4)]` construit `[0, 2, 4, 6]`.',
  'Avec une condition : `[x for x in L if x > 3]` ne garde que les éléments strictement supérieurs à $3$.']},
 {t:'Compter, sommer, chercher',l:[
  'Somme : on part de `s = 0` et on ajoute chaque élément. Compteur : on part de `c = 0` et on ajoute $1$ quand la condition est vraie.',
  'Maximum : on garde en mémoire le plus grand élément rencontré, ou son indice. Avec un test strict, c\'est le premier maximum qui est retenu.',
  'Boucle `while` : elle se répète tant que la condition est vraie. Elle sert à chercher un seuil, par exemple le premier rang où une suite dépasse $100$.']}],
rai:[
 {t:'Et, ou, négation',l:[
  r`« $P$ et $Q$ » : les deux sont vraies. « $P$ ou $Q$ » : au moins une des deux est vraie, éventuellement les deux.`,
  r`La négation de « $P$ et $Q$ » est « non $P$ ou non $Q$ » ; celle de « $P$ ou $Q$ » est « non $P$ et non $Q$ ».`,
  r`La négation de $x>3$ est $x\leq3$, et non $x<3$.`]},
 {t:'Implication',l:[
  r`« Si $P$, alors $Q$ ». Sa réciproque est « si $Q$, alors $P$ » : elle peut être fausse quand l'implication est vraie.`,
  r`Sa contraposée est « si non $Q$, alors non $P$ » : elle est vraie exactement quand l'implication l'est.`,
  r`Quand « si $P$, alors $Q$ » est vraie, $P$ est une condition suffisante pour $Q$, et $Q$ une condition nécessaire pour $P$.`,
  r`Équivalence : l'implication et sa réciproque sont vraies toutes les deux. On dit « si et seulement si ».`]},
 {t:'Pour tout, il existe',l:[
  r`La négation de « pour tout $x$, $P(x)$ » est « il existe $x$ tel que non $P(x)$ ». Celle de « il existe $x$ tel que $P(x)$ » est « pour tout $x$, non $P(x)$ ».`,
  r`L'ordre compte : « pour tout $x$, il existe $y$ tel que $y>x$ » est vraie, mais « il existe $y$ tel que, pour tout $x$, $y>x$ » est fausse.`]},
 {t:'Raisonner',l:[
  r`Contre-exemple : un seul cas qui ne marche pas suffit à montrer qu'une proposition « pour tout » est fausse.`,
  r`Disjonction des cas : on sépare en plusieurs cas qui couvrent toutes les possibilités.`,
  r`Par contraposée : pour montrer « si $P$, alors $Q$ », on montre « si non $Q$, alors non $P$ ».`,
  r`Par l'absurde : on suppose le contraire de ce que l'on veut montrer et on aboutit à une contradiction.`,
  r`Ensembles finis : $A\cup B$ compte autant d'éléments que $A$ et $B$ réunis, moins ceux de $A\cap B$ comptés deux fois. Le produit cartésien $A\times B$ en compte le produit.`]}],
aut:[
 {t:'Pourcentages et évolutions',l:[
  r`Augmenter de $t\,\%$, c'est multiplier par $1+\dfrac{t}{100}$ ; diminuer de $t\,\%$, par $1-\dfrac{t}{100}$.`,
  r`Taux d'évolution : $\dfrac{\text{arrivée}-\text{départ}}{\text{départ}}$.`,
  r`Évolutions successives : on multiplie les coefficients, on n'additionne pas les pourcentages. $+10\,\%$ puis $-20\,\%$ : $1{,}1\times0{,}8=0{,}88$, soit $-12\,\%$.`,
  r`Évolution réciproque : on multiplie par l'inverse du coefficient. Après $-50\,\%$, il faut $+100\,\%$ pour revenir au départ.`]},
 {t:'Calcul littéral',l:[
  r`Équation produit : un produit est égal à zéro si et seulement si l'un de ses facteurs est égal à zéro.`,
  r`Signe d'un produit : on étudie le signe de chaque facteur, ou on utilise le signe du trinôme.`]},
 {t:'Droites et lectures graphiques',l:[
  r`Coefficient directeur de la droite $(AB)$ : $\dfrac{y_B-y_A}{x_B-x_A}$.`,
  r`Résoudre $f(x)\geq k$ sur un graphique : on trace la droite horizontale d'ordonnée $k$ et on lit les abscisses des points de la courbe situés au-dessus, ou sur elle.`]},
 {t:'Tableaux croisés',l:[
  r`$P(F\cap S)$ : l'effectif de la case, divisé par l'effectif total.`,
  r`$P_F(S)$ : l'effectif de la case, divisé par le total de la ligne $F$. On ne regarde que les filles.`]}]
};
})();
