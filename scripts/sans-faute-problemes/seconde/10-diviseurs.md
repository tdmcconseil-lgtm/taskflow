id: diviseurs
partie: Algorithmique et programmation
titre: Diviseurs, nombres premiers et nombres parfaits
duree: 50 minutes
materiel: Sur papier, sans ordinateur
notions: boucles bornées et non bornées, compteur et somme, fonctions, diviseurs, équivalence

# ENONCE

Un entier $d\geq1$ est un diviseur de l'entier $n$ si le reste de la division euclidienne de $n$ par $d$ est nul. Par exemple, les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12.

## Partie A : compter les diviseurs

```python
def nb_diviseurs(n):
    c = 0
    for d in range(1, n + 1):
        if n % d == 0:
            c = c + 1
    return c
```

1. Que renvoient `nb_diviseurs(12)` et `nb_diviseurs(7)` ?
2. Combien de fois le test `n % d == 0` est-il effectué pendant l'exécution de `nb_diviseurs(1000)` ?
3. Un nombre premier est un entier qui a exactement deux diviseurs. Écrire une fonction `est_premier(n)` qui renvoie `True` si $n$ est premier et `False` sinon, en utilisant la fonction `nb_diviseurs`.
4. Que renvoient `est_premier(1)` et `est_premier(2)` ?
5. Vrai ou faux, en justifiant.
    a. « Si $n$ est premier, alors $n$ est impair. »
    b. « Si $n$ est impair, alors $n$ est premier. »

## Partie B : les nombres parfaits

Un entier $n\geq2$ est dit parfait s'il est égal à la somme de ses diviseurs autres que lui-même. Par exemple, 6 est parfait, car $6=1+2+3$.

```python
def somme_diviseurs(n):
    s = 0
    for d in range(1, ...):
        if ...:
            s = s + d
    return s
```

```python
def parfaits(N):
    for n in range(2, N + 1):
        if est_parfait(n):
            print(n)
```

1. Recopier et compléter la fonction `somme_diviseurs`, qui doit renvoyer la somme des diviseurs de $n$ autres que $n$.
2. Que renvoient `somme_diviseurs(12)` et `somme_diviseurs(28)` ? Les nombres 12 et 28 sont-ils parfaits ?
3. Écrire une fonction `est_parfait(n)` qui renvoie `True` si $n$ est parfait et `False` sinon.
4. Démontrer qu'un nombre premier n'est jamais parfait.
5. Qu'affiche l'instruction `parfaits(30)` ?

## Partie C : aller plus vite

Les diviseurs vont par deux : si $d$ est un diviseur de $n$, alors $\dfrac{n}{d}$ en est un aussi. Pour 12, on obtient les paires 1 et 12, 2 et 6, 3 et 4. Il suffit donc de chercher les diviseurs $d$ tels que $d\times d\leq n$, et de compter deux diviseurs à chaque fois.

```python
def nb_diviseurs_rapide(n):
    c = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            c = c + 2
        d = d + 1
    return c
```

| Valeur de `d` | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| `d * d <= n` est-il vrai ? | | | | |
| Valeur de `c` après ce passage | | | | |

1. Recopier et compléter le tableau de suivi ci-dessus pour l'appel `nb_diviseurs_rapide(12)`. Que renvoie cet appel ?
2. Combien de fois le test `n % d == 0` est-il effectué pendant l'exécution de `nb_diviseurs_rapide(10000)` ? Comparer avec `nb_diviseurs(10000)`.
3. Que renvoie `nb_diviseurs_rapide(16)` ? Combien 16 a-t-il réellement de diviseurs ? Expliquer l'erreur.
4. Corriger la fonction `nb_diviseurs_rapide`.
5. En s'appuyant sur les paires de diviseurs, démontrer qu'un entier $n\geq1$ a un nombre impair de diviseurs si, et seulement si, $n$ est le carré d'un entier.

# RAPPELS

## Division euclidienne et diviseurs

- `a % b` donne le reste de la division euclidienne de `a` par `b`, et `a // b` son quotient.
- `d` est un diviseur de `n` lorsque `n % d == 0`.
- Un nombre premier a exactement deux diviseurs : 1 et lui-même. Le nombre 1 n'est pas premier.

## Boucle bornée

- `for d in range(a, b):` répète le bloc pour `d` allant de `a` à `b - 1`. Le bloc est exécuté `b - a` fois.

## Compteur et somme

- Un compteur démarre à 0 et augmente de 1 quand une condition est vraie : `c = c + 1`.
- Une somme démarre à 0 et on lui ajoute chaque valeur retenue : `s = s + d`.

## Boucle non bornée

- `while condition:` répète le bloc tant que la condition est vraie. La condition est testée avant chaque passage.
- Pour suivre une boucle à la main, on note dans un tableau la valeur de chaque variable à chaque passage.

## Fonctions et booléens

- Une comparaison comme `a == b` vaut `True` ou `False`. Une fonction peut renvoyer directement ce résultat : `return a == b`.
- `return` renvoie une valeur à celui qui appelle la fonction ; `print` affiche une valeur à l'écran.

## Logique

- Un contre-exemple suffit à prouver qu'une propriété générale est fausse.
- Démontrer « A si, et seulement si, B », c'est démontrer « si A, alors B » et « si B, alors A ».
