id: geometrie
partie: Géométrie
titre: La droite qui coupe le rectangle
duree: 50 minutes
materiel: Sans calculatrice
notions: coordonnées, vecteurs, colinéarité, distances, relation de Chasles

# ENONCE

Dans un repère orthonormé, on donne les points $A(-1\,;-2)$, $B(5\,;1)$ et $D(-3\,;2)$.

## Partie A : avec des coordonnées

1. Calculer les coordonnées du point $C$ tel que $ABCD$ soit un parallélogramme.
2. Démontrer que $ABCD$ est un rectangle, puis calculer son aire.
3. Le point $E$ est défini par $\overrightarrow{AE}=\dfrac{1}{3}\overrightarrow{AB}$. Calculer ses coordonnées.
4. La droite $(CE)$ coupe la droite $(AD)$ en un point $F$.
    a. Justifier qu'il existe un réel $k$ tel que $\overrightarrow{AF}=k\,\overrightarrow{AD}$, et exprimer les coordonnées de $F$ en fonction de $k$.
    b. En traduisant l'alignement des points $C$, $E$ et $F$, déterminer $k$, puis les coordonnées de $F$.
    c. Lequel des trois points $C$, $E$ et $F$ est entre les deux autres ? Comparer les longueurs $EC$ et $EF$.

## Partie B : sans coordonnées

$ABCD$ est maintenant un parallélogramme quelconque. Soit $t$ un réel de l'intervalle $]0\,;1[$ et $E$ le point tel que $\overrightarrow{AE}=t\,\overrightarrow{AB}$. Soit $F$ le point tel que $\overrightarrow{AF}=k\,\overrightarrow{AD}$, où $k$ est un réel.

1. Avec la relation de Chasles, exprimer $\overrightarrow{EC}$ et $\overrightarrow{EF}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AD}$.
2. Démontrer que si $k=-\dfrac{t}{1-t}$, alors les points $C$, $E$ et $F$ sont alignés.
3. Vérifier que ce résultat redonne la valeur de $k$ trouvée dans la partie A.
4. Où faut-il placer $E$ sur le segment $[AB]$ pour que $A$ soit le milieu de $[DF]$ ?
5. Que devient le point $F$ quand $E$ se rapproche de $B$ ? Expliquer géométriquement pourquoi il n'y a plus de point $F$ lorsque $E=B$.

# RAPPELS

## Coordonnées d'un vecteur

- Le vecteur $\overrightarrow{AB}$ a pour coordonnées $(x_B-x_A\,;y_B-y_A)$.
- Deux vecteurs sont égaux si, et seulement si, ils ont les mêmes coordonnées.
- Si $\vec{u}$ a pour coordonnées $(x\,;y)$, alors $k\,\vec{u}$ a pour coordonnées $(kx\,;ky)$.

## Parallélogramme et rectangle

- $ABCD$ est un parallélogramme si, et seulement si, $\overrightarrow{AB}=\overrightarrow{DC}$.
- Un parallélogramme qui a un angle droit est un rectangle.
- Réciproque du théorème de Pythagore : si $BD^2=AB^2+AD^2$, alors le triangle $ABD$ est rectangle en $A$.

## Distance

- Dans un repère orthonormé, $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.

## Colinéarité et alignement

- Le déterminant de $\vec{u}(x\,;y)$ et $\vec{v}(x'\,;y')$ est $xy'-x'y$. Les deux vecteurs sont colinéaires si, et seulement si, il est nul.
- Deux vecteurs non nuls sont colinéaires si, et seulement si, l'un est égal à l'autre multiplié par un réel.
- Trois points $C$, $E$ et $F$ sont alignés si, et seulement si, $\overrightarrow{EC}$ et $\overrightarrow{EF}$ sont colinéaires.
- Si $\overrightarrow{EC}=\lambda\,\overrightarrow{EF}$ avec $\lambda<0$, alors $E$ est entre $C$ et $F$.

## Relation de Chasles

- Pour tous points $A$, $B$ et $C$ : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
- $\overrightarrow{BA}=-\overrightarrow{AB}$.
