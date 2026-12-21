/* Sans faute : fiches de cours, une par domaine. */
(function(){
var r=String.raw;
window.COURS={
num:[
 {t:'Nombres relatifs',l:[
  r`Même signe : on ajoute les distances à zéro et on garde le signe. $-3+(-5)=-8$.`,
  r`Signes contraires : on soustrait les distances à zéro et on garde le signe du plus éloigné de zéro. $-7+4=-3$.`,
  r`Produit ou quotient : deux signes identiques donnent un résultat positif, deux signes contraires un résultat négatif. $-6\times(-7)=42$ et $6\times(-7)=-42$.`]},
 {t:'Priorités de calcul',l:[
  r`Dans l'ordre : les parenthèses, puis les puissances, puis les multiplications et divisions, enfin les additions et soustractions.`,
  r`$3+4\times5=3+20=23$, et non $7\times5$.`]},
 {t:'Fractions',l:[
  r`Addition : on réduit d'abord au même dénominateur. $\dfrac12+\dfrac13=\dfrac36+\dfrac26=\dfrac56$. On n'additionne jamais les dénominateurs.`,
  r`Multiplication : $\dfrac ab\times\dfrac cd=\dfrac{a\times c}{b\times d}$.`,
  r`Division : on multiplie par l'inverse. $\dfrac ab\div\dfrac cd=\dfrac ab\times\dfrac dc$.`,
  r`On termine toujours en simplifiant : $\dfrac{6}{8}=\dfrac34$.`]},
 {t:'Pour aller plus loin',l:[
  r`Fraction à étages : on commence par le bas, puis on remonte.`,
  r`Simplifications en cascade : $1-\dfrac1k=\dfrac{k-1}{k}$ et $\dfrac{1}{k(k+1)}=\dfrac1k-\dfrac{1}{k+1}$.`]}],
pow:[
 {t:'Puissances',l:[
  r`$a^n$ est le produit de $n$ facteurs égaux à $a$ : $2^3=2\times2\times2=8$, et non $2\times3$.`,
  r`$a^0=1$ et $a^{-n}=\dfrac{1}{a^n}$.`,
  r`$(-5)^2=25$, mais $-5^2=-25$ : les parenthèses changent tout.`]},
 {t:'Règles de calcul',l:[
  r`Produit : $a^m\times a^n=a^{m+n}$ (on ajoute les exposants).`,
  r`Quotient : $\dfrac{a^m}{a^n}=a^{m-n}$ (on les soustrait).`,
  r`Puissance de puissance : $(a^m)^n=a^{m\times n}$ (on les multiplie).`]},
 {t:'Écriture scientifique',l:[
  r`Forme $a\times10^n$ avec $1\leq a<10$. Exemples : $4\,500=4{,}5\times10^3$ et $0{,}0017=1{,}7\times10^{-3}$.`,
  r`$45\times10^2$ a la bonne valeur mais n'est pas une écriture scientifique.`]},
 {t:'Racines carrées',l:[
  r`$\sqrt{a}$ est le nombre positif dont le carré vaut $a$ : $\sqrt{49}=7$.`,
  r`$\sqrt{a\times b}=\sqrt a\times\sqrt b$. Pour simplifier, on cherche un carré : $\sqrt{72}=\sqrt{36\times2}=6\sqrt2$.`,
  r`Attention : $\sqrt{a+b}\neq\sqrt a+\sqrt b$. On ne regroupe que des racines identiques : $5\sqrt2+6\sqrt2=11\sqrt2$.`,
  r`$(a+\sqrt b)^2=a^2+2a\sqrt b+b$.`,
  r`Quantité conjuguée : $(a-\sqrt b)(a+\sqrt b)=a^2-b$. Elle sert à supprimer une racine au dénominateur.`]}],
alg:[
 {t:'Réduire',l:[
  r`On regroupe les termes de même nature : $3x+5x=8x$, mais $3x+5$ ne se réduit pas.`,
  r`$x\times x=x^2$ : multiplier n'est pas additionner.`]},
 {t:'Développer',l:[
  r`Simple distributivité : $k(a+b)=ka+kb$. Exemple : $3(x-4)=3x-12$.`,
  r`Double distributivité : $(a+b)(c+d)=ac+ad+bc+bd$.`,
  r`Un signe moins devant une parenthèse change tous les signes à l'intérieur : $-(2x-6)=-2x+6$.`]},
 {t:'Identités remarquables',l:[
  r`$(a+b)^2=a^2+2ab+b^2$`,
  r`$(a-b)^2=a^2-2ab+b^2$`,
  r`$(a+b)(a-b)=a^2-b^2$`,
  r`Le double produit $2ab$ est l'oubli le plus fréquent : $(x+3)^2=x^2+6x+9$, et non $x^2+9$.`]},
 {t:'Factoriser',l:[
  r`Facteur commun : $ka+kb=k(a+b)$. Le facteur commun peut être une parenthèse entière.`,
  r`Différence de deux carrés : $A^2-B^2=(A-B)(A+B)$. Exemple : $9x^2-16=(3x-4)(3x+4)$.`,
  r`Utile : $a^2+b^2=(a+b)^2-2ab$.`]}],
eq:[
 {t:'Équations du premier degré',l:[
  r`On fait la même opération des deux côtés, pour isoler $x$.`,
  r`$ax+b=c$ donne $ax=c-b$, puis $x=\dfrac{c-b}{a}$.`,
  r`Avec des $x$ des deux côtés : on regroupe les $x$ d'un côté, les nombres de l'autre.`]},
 {t:'Inéquations',l:[
  r`Mêmes règles, avec une exception : quand on multiplie ou divise par un nombre négatif, le sens de l'inégalité change.`,
  r`$-2x<6$ donne $x>-3$.`]},
 {t:'Équations produit et carrés',l:[
  r`Un produit est nul si l'un de ses facteurs est nul : $(2x-1)(x+4)=0$ donne $x=\dfrac12$ ou $x=-4$.`,
  r`$X^2=k$ avec $k>0$ a deux solutions : $X=\sqrt k$ ou $X=-\sqrt k$.`]},
 {t:'Signe d\'un produit ou d\'un quotient',l:[
  r`On étudie le signe de chaque facteur, puis on dresse un tableau de signes.`,
  r`$(x-a)(x-b)$ avec $a<b$ est négatif entre $a$ et $b$, positif à l'extérieur.`,
  r`Pour un quotient, la valeur qui annule le dénominateur est interdite : elle est toujours exclue.`,
  r`Crochet tourné vers l'intérieur, comme $[a\,;b]$ : la borne est incluse. Tourné vers l'extérieur, comme $]a\,;b[$ : elle est exclue.`]}],
pct:[
 {t:'Proportion et pourcentage',l:[
  r`$p\,\%$ de $N$ vaut $N\times\dfrac{p}{100}$. Repères : $50\,\%$ la moitié, $25\,\%$ le quart, $10\,\%$ le dixième.`,
  r`Proportion $=\dfrac{\text{partie}}{\text{total}}$. Exemple : 12 élèves sur 30, soit $\dfrac{12}{30}=0{,}4=40\,\%$.`]},
 {t:'Coefficient multiplicateur',l:[
  r`Augmenter de $p\,\%$, c'est multiplier par $1+\dfrac{p}{100}$. Hausse de $20\,\%$ : $\times1{,}2$.`,
  r`Diminuer de $p\,\%$, c'est multiplier par $1-\dfrac{p}{100}$. Baisse de $30\,\%$ : $\times0{,}7$.`]},
 {t:'Taux d\'évolution',l:[
  r`Taux $=\dfrac{\text{valeur d'arrivée}-\text{valeur de départ}}{\text{valeur de départ}}$. On divise toujours par la valeur de départ.`]},
 {t:'Évolutions successives et réciproques',l:[
  r`Les taux ne s'additionnent pas : on multiplie les coefficients. $+20\,\%$ puis $+10\,\%$ : $1{,}2\times1{,}1=1{,}32$, soit $+32\,\%$.`,
  r`Une hausse de $t\,\%$ suivie d'une baisse de $t\,\%$ ne ramène pas au départ : le coefficient vaut $1-\dfrac{t^2}{10\,000}$.`,
  r`Pour revenir à la valeur de départ, on multiplie par l'inverse du coefficient. Après $+25\,\%$ : $\dfrac{1}{1{,}25}=0{,}8$, soit $-20\,\%$.`,
  r`Retrouver la valeur initiale : on divise la valeur finale par le coefficient.`]}],
fun:[
 {t:'Image et antécédent',l:[
  r`Image de $a$ : on remplace $x$ par $a$. Avec $f(x)=3x+1$, $f(2)=7$.`,
  r`Antécédents de $k$ : on résout $f(x)=k$.`,
  r`Attention au carré d'un négatif : $(-3)^2=9$.`]},
 {t:'Fonctions affines',l:[
  r`$f(x)=ax+b$. Le coefficient directeur vaut $a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.`,
  r`$b=f(0)$. On le trouve aussi en remplaçant dans $f(x_1)=ax_1+b$.`]},
 {t:'Fonctions de référence',l:[
  r`Carré : décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$.`,
  r`Inverse : décroissante sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$.`,
  r`Racine carrée : croissante sur $[0\,;+\infty[$. Cube : croissante sur $\mathbb{R}$.`,
  r`Une fonction croissante conserve l'ordre, une fonction décroissante l'inverse.`]},
 {t:'Pour aller plus loin',l:[
  r`$f(x)=(x-h)^2+k$ a pour minimum $k$, atteint en $x=h$. Avec un signe moins devant le carré, $k$ est un maximum.`,
  r`Point d'intersection de deux courbes : on résout $f(x)=g(x)$, puis on calcule l'image.`,
  r`Avec un quotient, on vérifie que la solution n'est pas la valeur interdite.`]}],
var:[
 {t:'Fonctions affines',l:[
  r`$f(x)=ax+b$ est croissante si $a>0$, décroissante si $a<0$. Le nombre $b$ ne change pas le sens de variation.`,
  r`$ax+b$ s'annule en $x=-\dfrac ba$. À droite de cette valeur, l'expression a le signe de $a$.`]},
 {t:'Lire les variations',l:[
  r`Le maximum (ou le minimum) est une valeur de $f$. Il est atteint pour une valeur de $x$ : ne pas confondre les deux.`,
  r`Croissante : si $u<v$ alors $f(u)<f(v)$. Décroissante : si $u<v$ alors $f(u)>f(v)$.`,
  r`Si $u$ et $v$ ne sont pas dans le même intervalle de variation, les variations seules ne permettent pas de comparer $f(u)$ et $f(v)$.`]},
 {t:'Encadrements',l:[
  r`Carré : si l'intervalle contient 0, le plus petit carré est 0. Si $-3\leq x\leq2$, alors $0\leq x^2\leq9$.`,
  r`Inverse : l'ordre s'inverse pour des nombres de même signe. Si $2\leq x\leq5$, alors $\dfrac15\leq\dfrac1x\leq\dfrac12$.`]},
 {t:'Second degré',l:[
  r`$ax^2+c$ : si $a>0$, décroissante puis croissante, de minimum $c$. Si $a<0$, croissante puis décroissante, de maximum $c$.`,
  r`Début d'un carré : $x^2-2hx=(x-h)^2-h^2$. Donc $x^2-2hx+c$ a pour minimum $c-h^2$, atteint en $x=h$.`,
  r`Signe d'un produit : attention aux facteurs comme $4-x$, où le coefficient de $x$ est négatif.`]}],
geo:[
 {t:'Milieu et distance',l:[
  r`Milieu de $[AB]$ : $\left(\dfrac{x_A+x_B}{2}\,;\dfrac{y_A+y_B}{2}\right)$. C'est la moyenne des coordonnées.`,
  r`Distance : $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$. On ajoute les carrés, puis on prend la racine.`]},
 {t:'Symétries',l:[
  r`Par rapport à l'axe des abscisses : $(x\,;y)$ devient $(x\,;-y)$.`,
  r`Par rapport à l'axe des ordonnées : $(x\,;y)$ devient $(-x\,;y)$.`,
  r`Par rapport à l'origine : $(x\,;y)$ devient $(-x\,;-y)$.`]},
 {t:'Droites',l:[
  r`Coefficient directeur de $(AB)$ : $\dfrac{y_B-y_A}{x_B-x_A}$. Les ordonnées sont au numérateur.`,
  r`Équation réduite : $y=ax+p$. Un point est sur la droite si ses coordonnées vérifient l'équation.`,
  r`Deux droites parallèles ont le même coefficient directeur.`,
  r`Trois points sont alignés si $(AB)$ et $(AC)$ ont le même coefficient directeur.`,
  r`Point d'intersection de deux droites : on résout le système formé par les deux équations.`]},
 {t:'Triangles et cercles',l:[
  r`Réciproque de Pythagore : si $AB^2+AC^2=BC^2$, le triangle est rectangle en $A$.`,
  r`Isocèle en $A$ : $AB=AC$. On compare les carrés des longueurs, c'est plus rapide.`,
  r`Cercle de diamètre $[AB]$ : son centre $\Omega$ est le milieu de $[AB]$. Un point $M$ est sur le cercle si $\Omega M=\Omega A$.`]}],
vec:[
 {t:'Coordonnées',l:[
  r`$\overrightarrow{AB}\begin{pmatrix}x_B-x_A\\y_B-y_A\end{pmatrix}$ : arrivée moins départ.`,
  r`Somme : on ajoute les abscisses entre elles et les ordonnées entre elles.`,
  r`Produit par un nombre : $k\,\vec u$ a pour coordonnées $\begin{pmatrix}kx\\ky\end{pmatrix}$.`]},
 {t:'Relation de Chasles',l:[
  r`$\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ : l'arrivée du premier est le départ du second.`,
  r`$-\overrightarrow{AB}=\overrightarrow{BA}$ et $\overrightarrow{AA}=\vec 0$.`]},
 {t:'Colinéarité',l:[
  r`$\vec u\begin{pmatrix}x\\y\end{pmatrix}$ et $\vec v\begin{pmatrix}x'\\y'\end{pmatrix}$ sont colinéaires si $xy'-x'y=0$, c'est-à-dire si $\vec v=k\,\vec u$.`,
  r`Elle sert à prouver que deux droites sont parallèles ou que trois points sont alignés.`]},
 {t:'Applications',l:[
  r`$ABCD$ est un parallélogramme si $\overrightarrow{AB}=\overrightarrow{DC}$, ou encore $\overrightarrow{AD}=\overrightarrow{BC}$.`,
  r`Pour trouver un point défini par une égalité vectorielle, on écrit l'égalité sur les abscisses, puis sur les ordonnées.`,
  r`Décomposer $\vec w=x\,\vec u+y\,\vec v$ revient à résoudre un système de deux équations.`]}],
sta:[
 {t:'Moyenne et médiane',l:[
  r`Moyenne : somme des valeurs divisée par leur nombre.`,
  r`Moyenne pondérée : $\dfrac{n_1x_1+n_2x_2+\cdots}{n_1+n_2+\cdots}$. On tient compte des effectifs.`,
  r`Médiane : on range d'abord les valeurs dans l'ordre croissant, puis on prend celle du milieu.`]},
 {t:'Transformer une série',l:[
  r`Si on multiplie toutes les valeurs par $a$ puis qu'on ajoute $b$, la moyenne devient $a\times m+b$.`,
  r`L'écart-type mesure la dispersion : il est multiplié par la distance à zéro de $a$ et ne change pas quand on ajoute $b$. Il n'est jamais négatif.`]},
 {t:'Probabilités',l:[
  r`Quand toutes les issues ont la même chance : $P=\dfrac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$.`,
  r`Événement contraire : $P(\overline{A})=1-P(A)$.`,
  r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$ : on retire l'intersection, comptée deux fois.`,
  r`Rappel : 1 n'est pas un nombre premier. Les premiers sont $2\;;3\;;5\;;7\;;11\ldots$`]},
 {t:'Expériences à deux épreuves',l:[
  r`Deux dés : $6\times6=36$ issues équiprobables. Les sommes ne sont pas équiprobables : 7 s'obtient de 6 façons, 2 d'une seule.`,
  r`Tirages successifs : on fait un arbre. On multiplie les probabilités le long d'un chemin et on additionne les chemins favorables.`,
  r`Sans remise, il y a une boule de moins au second tirage.`,
  r`Si on choisit parmi un sous-groupe, on divise par l'effectif de ce sous-groupe.`]}]
};
})();
