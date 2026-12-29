id: nombres
partie: Nombres et calculs
titre: Quatre entiers consécutifs
duree: 50 minutes
materiel: Sans calculatrice
notions: calcul littéral, parité, racines carrées, équations, intervalles, réciproque et contre-exemple

# ENONCE

On multiplie quatre entiers consécutifs, puis on ajoute 1. Ce problème étudie les nombres obtenus.

## Partie A : une conjecture

1. Calculer $1\times2\times3\times4+1$, $2\times3\times4\times5+1$ et $3\times4\times5\times6+1$.
2. Quelle conjecture peut-on faire sur ces trois nombres ?

## Partie B : la démonstration

Soit $n$ un entier naturel non nul. On pose $N=n(n+1)(n+2)(n+3)+1$.

1. Développer $n(n+3)$ et $(n+1)(n+2)$.
2. On pose $a=n^2+3n$. Exprimer $N$ en fonction de $a$, puis démontrer que $N=(n^2+3n+1)^2$.
3. On s'intéresse à la parité de $n^2+3n+1$.
    a. Justifier que, des deux entiers $n$ et $n+3$, l'un est pair et l'autre impair.
    b. En déduire que $n^2+3n+1$ est impair.
    c. Énoncer en une phrase la propriété démontrée dans cette partie.
4. Sans calculatrice, donner la valeur exacte de $\sqrt{20\times21\times22\times23+1}$.

## Partie C : dans l'autre sens

1. On cherche quatre entiers naturels consécutifs dont le produit vaut $5\,040$.
    a. Vérifier que $71^2=5\,041$.
    b. Vérifier que, pour tout nombre $n$, $n^2+3n-70=(n-7)(n+10)$.
    c. En déduire les quatre entiers cherchés.
2. Le nombre 9 est le carré d'un entier impair. Est-il égal au produit de quatre entiers naturels consécutifs non nuls, augmenté de 1 ? Que peut-on en conclure sur la réciproque de la propriété de la partie B ?

## Partie D : avec des nombres réels

Pour tout réel $x$, on pose $f(x)=x(x+1)(x+2)(x+3)+1$. Le calcul de la partie B reste valable pour un réel : on admet que $f(x)=(x^2+3x+1)^2$.

1. Résoudre dans $\mathbb{R}$ l'équation $f(x)=1$.
2. On cherche les réels $x$ tels que $f(x)=0$.
    a. Vérifier que $x^2+3x+1=\left(x+\dfrac{3}{2}\right)^2-\dfrac{5}{4}$.
    b. En déduire les solutions exactes de l'équation $f(x)=0$.
3. Sachant que $2<\sqrt{5}<3$, démontrer que ces deux solutions appartiennent à l'intervalle $]-3\,;0[$.
4. Existe-t-il un réel $x$ tel que $f(x)<0$ ? Justifier.

# RAPPELS

## Identités remarquables

- $(a+b)^2=a^2+2ab+b^2$ et $(a-b)^2=a^2-2ab+b^2$.
- $(a+b)(a-b)=a^2-b^2$.
- Pour démontrer une égalité vraie pour tout nombre, on développe un membre et on retrouve l'autre.

## Parité

- Un entier pair s'écrit $2k$, un entier impair s'écrit $2k+1$, où $k$ est un entier.
- Un produit d'entiers dont un facteur est pair est pair.
- Un nombre pair augmenté de 1 est impair.

## Carrés et racines carrées

- Le carré d'un réel est toujours positif ou nul.
- Pour $a\geq0$, $\sqrt{a^2}=a$.
- Si $k>0$, l'équation $X^2=k$ a deux solutions : $\sqrt{k}$ et $-\sqrt{k}$. L'équation $X^2=0$ a une seule solution : 0.

## Équations et inégalités

- Un produit est nul si, et seulement si, l'un de ses facteurs est nul.
- On ne change pas le sens d'une inégalité en ajoutant un même nombre aux deux membres, ni en les divisant par un même nombre strictement positif.
- $x\in\,]a\,;b[$ signifie $a<x<b$.

## Logique

- La réciproque de « si A, alors B » est « si B, alors A ». Une propriété peut être vraie et sa réciproque fausse.
- Un seul contre-exemple suffit à prouver qu'une propriété générale est fausse.
