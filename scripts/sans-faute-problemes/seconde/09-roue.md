id: roue
partie: Statistiques et probabilités
titre: La roue de la kermesse
duree: 55 minutes
materiel: Sans calculatrice
notions: probabilités, deux épreuves successives, fréquences, fluctuation d'échantillonnage, simulation

# ENONCE

À la kermesse, une roue bien équilibrée est partagée en 8 secteurs identiques : 1 rouge, 3 bleus et 4 blancs. Une partie consiste à faire tourner la roue une fois. On gagne le gros lot sur le secteur rouge, un petit lot sur un secteur bleu, et rien sur un secteur blanc.

## Partie A : une partie, puis deux

1. Donner la probabilité des événements $R$ « obtenir le rouge », $B$ « obtenir un bleu » et $G$ « gagner un lot ».
2. Un joueur fait deux parties de suite. Une issue est un couple : le secteur obtenu à la première partie, puis celui obtenu à la seconde.
    a. Combien y a-t-il d'issues, toutes de même probabilité ?
    b. Calculer la probabilité de gagner deux fois le gros lot.
    c. Calculer la probabilité de ne rien gagner du tout, puis celle de gagner au moins un lot.
    d. Calculer la probabilité de gagner exactement une fois le gros lot.
3. Vrai ou faux, en justifiant : « En deux parties, on a deux fois plus de chances de gagner au moins un lot qu'en une seule. »

## Partie B : les comptes de la kermesse

Une partie coûte 2 €. Le gros lot vaut 10 € et un petit lot vaut 2 €.

1. On imagine 8 parties au cours desquelles chaque secteur sort exactement une fois. Calculer la recette, la valeur totale des lots distribués et le bénéfice de la kermesse.
2. Les organisateurs prévoient 400 parties. Si les fréquences observées étaient exactement égales aux probabilités, combien de gros lots et de petits lots seraient distribués ? Quel serait le bénéfice ?
3. Pour gagner de l'argent, ils ramènent la valeur du gros lot à 6 €. Reprendre la question 2 et donner le bénéfice moyen par partie.
4. Ils préfèrent finalement garder le gros lot à 10 € et augmenter le prix de la partie. Quel prix minimal donnerait, dans les conditions de la question 2, un bénéfice d'au moins 200 € ?

## Partie C : la roue est-elle truquée ?

En fin de journée, 400 parties ont été jouées et le rouge est sorti 62 fois.

On admet la propriété suivante : pour un échantillon de taille $n$, dans environ 95 % des cas, l'écart entre la fréquence observée et la probabilité est inférieur ou égal à $\dfrac{1}{\sqrt{n}}$.

1. Calculer la fréquence observée du rouge et son écart avec la probabilité.
2. Calculer $\dfrac{1}{\sqrt{400}}$. A-t-on une raison de soupçonner la roue ?
3. Entre quelles valeurs le nombre de sorties du rouge doit-il se trouver, sur 400 parties, pour que cet écart reste inférieur ou égal à $\dfrac{1}{\sqrt{400}}$ ?
4. Combien de parties faudrait-il observer pour que $\dfrac{1}{\sqrt{n}}$ soit égal à $0{,}01$ ?
5. Vrai ou faux, en justifiant : « Si le rouge sort 80 fois sur 400 parties, la roue est forcément truquée. »

## Partie D : une simulation

On simule des parties avec la fonction suivante. L'instruction `randint(1, 8)` renvoie un entier choisi au hasard entre 1 et 8, tous ayant la même probabilité.

```python
from random import randint

def frequence(n):
    c = 0
    for i in range(n):
        if randint(1, 8) == 1:
            c = c + 1
    return c / n
```

1. Que représente le test `randint(1, 8) == 1` pour la roue ? Que compte la variable `c` ?
2. Deux appels successifs de `frequence(400)` renvoient-ils forcément le même nombre ? Pourquoi ?
3. Autour de quelle valeur se situent les résultats de `frequence(100000)` ? Quelle propriété l'explique ?
4. Modifier une seule ligne pour que la fonction estime la probabilité de gagner un lot.

# RAPPELS

## Probabilités

- Quand toutes les issues ont la même probabilité, la probabilité d'un événement est le nombre d'issues favorables divisé par le nombre total d'issues.
- La probabilité de l'événement contraire de $A$ est $1-P(A)$. Le contraire de « gagner au moins un lot » est « ne gagner aucun lot ».

## Deux épreuves successives

- On représente les issues par un tableau à double entrée ou par un arbre. Si la première épreuve a 8 issues et la seconde aussi, il y a $8\times8$ couples.
- Pour compter les couples favorables, on multiplie le nombre de choix possibles pour chaque épreuve.

## Fréquence et échantillon

- La fréquence d'un événement est le nombre de fois où il se produit divisé par le nombre d'épreuves.
- Deux échantillons de même taille ne donnent pas, en général, la même fréquence : c'est la fluctuation d'échantillonnage.
- Loi des grands nombres : quand le nombre d'épreuves devient très grand, la fréquence observée se rapproche de la probabilité.
- Pour un échantillon de taille $n$, l'écart entre la fréquence et la probabilité est inférieur ou égal à $\dfrac{1}{\sqrt{n}}$ dans environ 95 % des cas. Un écart plus grand est donc rare, mais pas impossible.

## Recette et bénéfice

- Bénéfice = recette − dépenses.

## Python

- `for i in range(n):` répète le bloc $n$ fois.
- Un compteur démarre à 0 et augmente de 1 à chaque fois que la condition est vraie : `c = c + 1`.
- `a <= b` teste si `a` est inférieur ou égal à `b`.
