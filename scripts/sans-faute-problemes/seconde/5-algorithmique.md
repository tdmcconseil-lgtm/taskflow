id: algorithmique
partie: Algorithmique et programmation
titre: Le vol de Syracuse
duree: 50 minutes
materiel: Sur papier, sans ordinateur
notions: fonctions Python, instructions conditionnelles, boucles, parité, réciproque

# ENONCE

On choisit un entier $n\geq1$ et on répète la règle suivante : si le nombre est pair, on le divise par 2 ; s'il est impair, on le multiplie par 3 et on ajoute 1. On s'arrête dès que l'on obtient 1.

La liste des nombres obtenus s'appelle le vol de $n$. Sa durée est le nombre d'étapes effectuées. Son altitude maximale est le plus grand nombre de la liste, le nombre de départ compris.

Exemple : le vol de 6 est 6, 3, 10, 5, 16, 8, 4, 2, 1. Sa durée est 8 et son altitude maximale est 16.

## Partie A : à la main

1. Écrire le vol de 7. Donner sa durée et son altitude maximale.
2. Démontrer que si $n$ est impair, alors $3n+1$ est pair. Que peut-on en déduire pour deux étapes consécutives d'un vol ?

## Partie B : la fonction suivant

La fonction `suivant` doit renvoyer le nombre qui suit $n$ dans un vol.

```python
def suivant(n):
    if n % 2 == ...:
        return n // 2
    else:
        return ...
```

1. Recopier et compléter cette fonction.
2. Que renvoie `suivant(suivant(5))` ?

## Partie C : la durée du vol

```python
def duree(n):
    k = 0
    while n != 1:
        n = suivant(n)
        k = k + 1
    return k
```

1. Que renvoient `duree(1)` et `duree(16)` ?
2. Pourquoi utilise-t-on ici une boucle `while` et non une boucle `for` ?
3. Soit $p$ un entier naturel. Que renvoie `duree(2**p)` ? Justifier.
4. La proposition « si `duree(n)` vaut $p$, alors $n=2^p$ » est-elle vraie ? Justifier.

## Partie D : l'altitude maximale

Un élève propose la fonction suivante.

```python
def altitude(n):
    m = 0
    while n != 1:
        n = suivant(n)
        if n > m:
            m = n
    return m
```

1. Que renvoie `altitude(6)` ? Est-ce bien l'altitude maximale du vol de 6 ?
2. Que renvoie `altitude(16)` ? Est-ce bien l'altitude maximale du vol de 16 ?
3. Corriger la fonction en modifiant une seule ligne.

## Partie E : le record

```python
def record(N):
    meilleur = 1
    for n in range(1, N + 1):
        if duree(n) > duree(meilleur):
            meilleur = n
    return meilleur
```

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| `duree(n)` | | | | | | | |

1. Recopier et compléter le tableau des durées ci-dessus.
2. Que renvoient `record(5)` et `record(7)` ?
3. Combien de fois la fonction `duree` est-elle appelée pendant l'exécution de `record(100)` ?
4. Réécrire la fonction `record` pour que `duree` ne soit appelée que 100 fois.

# RAPPELS

## Opérations sur les entiers en Python

- `a // b` donne le quotient de la division euclidienne de `a` par `b`, et `a % b` son reste.
- Un entier `n` est pair lorsque `n % 2 == 0`.
- `a ** b` calcule $a^b$.
- `=` affecte une valeur à une variable ; `==` teste une égalité ; `!=` teste une différence.

## Fonctions

- `def nom(paramètres):` définit une fonction. L'instruction `return` renvoie le résultat et termine la fonction.
- Une fonction peut en appeler une autre.

## Instruction conditionnelle

- `if condition:` exécute un bloc si la condition est vraie ; `else:` exécute un autre bloc sinon.
- Les blocs sont repérés par le décalage du texte vers la droite.

## Boucles

- `for n in range(a, b):` répète le bloc pour `n` allant de `a` à `b - 1`. On l'utilise quand le nombre de répétitions est connu à l'avance.
- `while condition:` répète le bloc tant que la condition est vraie. On l'utilise quand le nombre de répétitions n'est pas connu à l'avance.
- Pour suivre un programme à la main, on note dans un tableau la valeur de chaque variable à chaque passage dans la boucle.

## Logique

- Un entier impair s'écrit $2k+1$, où $k$ est un entier.
- La réciproque d'une propriété vraie peut être fausse : un contre-exemple suffit à le prouver.
