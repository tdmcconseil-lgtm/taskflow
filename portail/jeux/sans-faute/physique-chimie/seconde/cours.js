/* Sans faute, physique-chimie, Seconde. Fichier 5 : les quinze fiches de cours. */
(function(){
var r=String.raw;
window.COURS={
mel:[
 {t:'Corps purs et mélanges',l:[
  r`Un corps pur est constitué d'une seule espèce chimique : eau distillée, fer, dioxygène. Un mélange en contient plusieurs : air, eau minérale, acier.`,
  r`Mélange homogène : une seule phase visible à l'œil nu (eau sucrée, air). Mélange hétérogène : plusieurs phases visibles (eau et huile).`,
  r`Deux liquides sont miscibles s'ils forment un mélange homogène.`]},
 {t:'Identifier une espèce chimique',l:[
  r`Eau : le sulfate de cuivre anhydre, blanc, devient bleu.`,
  r`Dioxyde de carbone : l'eau de chaux se trouble. Dioxygène : une bûchette incandescente se rallume. Dihydrogène : petite détonation à l'approche d'une flamme.`,
  r`On peut aussi mesurer une grandeur caractéristique : température de changement d'état, masse volumique.`]},
 {t:'Masse volumique',l:[
  r`$\rho=\dfrac{m}{V}$ : la masse divisée par le volume. On en tire $m=\rho\times V$ et $V=\dfrac{m}{\rho}$.`,
  r`Eau : $1{,}0\ \text{g/mL}$, soit $1\,000\ \text{kg/m}^3$. Pour passer des $\text{g/cm}^3$ aux $\text{kg/m}^3$, on multiplie par $1\,000$.`,
  r`De deux liquides non miscibles, celui qui a la plus petite masse volumique se place au-dessus.`]},
 {t:'Composition d\'un mélange',l:[
  r`Pourcentage massique d'un constituant : sa masse divisée par la masse totale du mélange.`,
  r`L'air contient environ $80\,\%$ de diazote et $20\,\%$ de dioxygène en volume : un cinquième de dioxygène.`]}],
sol:[
 {t:'Vocabulaire',l:[
  r`Le soluté est l'espèce dissoute ; le solvant est le liquide qui dissout. Le mélange obtenu est la solution. Si le solvant est l'eau, la solution est aqueuse.`,
  r`Au-delà d'une concentration maximale, le soluté ne se dissout plus : la solution est saturée.`]},
 {t:'Concentration en masse',l:[
  r`$c=\dfrac{m}{V}$, avec la masse de soluté en grammes et le volume de solution en litres : $c$ s'exprime en $\text{g/L}$.`,
  r`On en tire $m=c\times V$. Penser à convertir : $250\ \text{mL}=0{,}250\ \text{L}$.`,
  r`À ne pas confondre avec la masse volumique, qui concerne la masse de toute la solution.`]},
 {t:'Dissolution et dilution',l:[
  r`Dissolution : on pèse le soluté, on l'introduit dans une fiole jaugée, on dissout, puis on complète avec de l'eau distillée jusqu'au trait de jauge.`,
  r`Dilution : on ajoute du solvant. La masse de soluté ne change pas : $c_{\text{mère}}\times V_{\text{mère}}=c_{\text{fille}}\times V_{\text{fille}}$.`,
  r`Diluer $F$ fois divise la concentration par $F$ : on prélève $\dfrac{V_{\text{fille}}}{F}$ de solution mère à la pipette jaugée, dans une fiole jaugée de volume $V_{\text{fille}}$.`]},
 {t:'Échelle de teinte',l:[
  r`Plus une solution colorée est concentrée, plus sa teinte est foncée.`,
  r`En comparant la teinte d'une solution inconnue à celles de solutions de concentrations connues, on encadre sa concentration.`]}],
ato:[
 {t:'Constitution de l\'atome',l:[
  r`Un noyau, formé de protons (charge $+e$) et de neutrons (sans charge), entouré d'électrons (charge $-e$). Protons et neutrons sont les nucléons.`,
  r`L'atome est neutre : il a autant d'électrons que de protons.`,
  r`Charge élémentaire : $e=1{,}6\times10^{-19}\ \text{C}$.`]},
 {t:'Écriture du noyau',l:[
  r`$ {}^{A}_{Z}\text{X}$ : $Z$ est le numéro atomique, nombre de protons ; $A$ est le nombre de nucléons. Le nombre de neutrons est $A-Z$.`,
  r`$Z$ caractérise l'élément chimique. Deux isotopes ont le même $Z$ mais un $A$ différent : $ {}^{12}_{6}\text{C}$ et $ {}^{14}_{6}\text{C}$.`]},
 {t:'Masse et taille',l:[
  r`Un nucléon a une masse d'environ $1{,}7\times10^{-27}\ \text{kg}$ ; l'électron est environ $2\,000$ fois plus léger. La masse de l'atome est pratiquement celle de son noyau : $m\approx A\times m_{\text{nucléon}}$.`,
  r`Taille d'un atome : environ $10^{-10}\ \text{m}$. Taille d'un noyau : environ $10^{-15}\ \text{m}$, soit $100\,000$ fois moins. L'atome est essentiellement fait de vide.`]},
 {t:'Ions',l:[
  r`Un ion est un atome qui a gagné ou perdu des électrons. Cation : chargé positivement, il a perdu des électrons. Anion : chargé négativement, il en a gagné.`,
  r`$\text{Al}^{3+}$ a $3$ électrons de moins que l'atome d'aluminium ; $\text{Cl}^-$ en a $1$ de plus que l'atome de chlore. Le noyau, lui, ne change pas.`]}],
cor:[
 {t:'Configuration électronique',l:[
  r`Les électrons se répartissent en couches ($n=1$, $2$, $3$) et sous-couches. Ordre de remplissage : $1s$, $2s$, $2p$, $3s$, $3p$.`,
  r`Au plus $2$ électrons sur une sous-couche $s$ et $6$ sur une sous-couche $p$. Exemple, le chlore ($Z=17$) : $1s^2\,2s^2\,2p^6\,3s^2\,3p^5$.`,
  r`Les électrons de valence sont ceux de la couche externe : le chlore en a $7$.`]},
 {t:'Tableau périodique',l:[
  r`La période (ligne) est le numéro de la couche externe. Les éléments d'une même colonne ont le même nombre d'électrons de valence : ils forment une famille aux propriétés voisines.`,
  r`Bloc $s$ : les deux premières colonnes. Bloc $p$ : les six dernières.`,
  r`Dernière colonne : les gaz nobles (hélium, néon, argon), très stables. Avant-dernière : les halogènes (fluor, chlore).`]},
 {t:'Ions monoatomiques',l:[
  r`Un atome gagne ou perd des électrons pour obtenir la configuration du gaz noble le plus proche : $2$ électrons (duet) ou $8$ électrons sur la couche externe (octet).`,
  r`À connaître : $\text{H}^+$, $\text{Na}^+$, $\text{K}^+$, $\text{Ca}^{2+}$, $\text{Mg}^{2+}$, $\text{Cl}^-$, $\text{F}^-$.`]},
 {t:'Solides ioniques',l:[
  r`Un solide ionique est électriquement neutre : les charges des cations et des anions se compensent.`,
  r`$\text{Ca}^{2+}$ et $\text{Cl}^-$ : il faut deux ions chlorure pour un ion calcium, d'où $\text{CaCl}_2$.`]}],
qte:[
 {t:'Molécules et liaisons',l:[
  r`Dans une formule, l'indice donne le nombre d'atomes : $\text{C}_2\text{H}_6\text{O}$ contient $2$ atomes de carbone, $6$ d'hydrogène et $1$ d'oxygène.`,
  r`Une liaison covalente est un doublet d'électrons mis en commun par deux atomes.`,
  r`Nombre de liaisons : hydrogène $1$, chlore $1$, oxygène $2$, azote $3$, carbone $4$.`]},
 {t:'Schéma de Lewis',l:[
  r`On représente les doublets liants (les liaisons) et les doublets non liants, qui n'appartiennent qu'à un atome.`,
  r`Dans une molécule stable, chaque atome est entouré de $8$ électrons, soit $4$ doublets ; l'hydrogène, de $2$ électrons.`,
  r`Eau : $2$ doublets non liants sur l'oxygène. Ammoniac : $1$ sur l'azote. Dioxyde de carbone : deux liaisons doubles $\text{O}=\text{C}=\text{O}$.`,
  r`L'énergie de liaison est l'énergie à fournir pour rompre la liaison.`]},
 {t:'Compter les entités',l:[
  r`La masse d'une molécule est la somme des masses de ses atomes.`,
  r`Nombre d'entités dans un échantillon : $N=\dfrac{m_{\text{échantillon}}}{m_{\text{entité}}}$.`]},
 {t:'La mole',l:[
  r`Une mole contient $6{,}02\times10^{23}$ entités : c'est la constante d'Avogadro, $N_A$.`,
  r`Quantité de matière : $n=\dfrac{N}{N_A}$, en moles. Inversement, $N=n\times N_A$.`,
  r`Avec les puissances de dix : $\dfrac{1{,}2\times10^{24}}{6{,}0\times10^{23}}=0{,}2\times10^{1}=2\ \text{mol}$.`]}],
chi:[
 {t:'Modéliser une transformation chimique',l:[
  r`Les réactifs sont consommés, les produits se forment. Une espèce spectatrice est présente mais ne réagit pas.`,
  r`L'équation de la réaction traduit le bilan : réactifs à gauche de la flèche, produits à droite.`]},
 {t:'Ajuster une équation',l:[
  r`Les éléments chimiques et la charge électrique se conservent : même nombre d'atomes de chaque élément de part et d'autre.`,
  r`On ajuste avec les nombres stœchiométriques, placés devant les formules. On ne modifie jamais les indices.`,
  r`Combustion du méthane : $\text{CH}_4+2\,\text{O}_2\rightarrow\text{CO}_2+2\,\text{H}_2\text{O}$.`]},
 {t:'Réactif limitant',l:[
  r`C'est le réactif entièrement consommé : il arrête la transformation.`,
  r`On compare les quantités disponibles aux proportions de l'équation. Pour $2\,\text{H}_2+\text{O}_2\rightarrow2\,\text{H}_2\text{O}$, il faut $2$ moles de dihydrogène par mole de dioxygène.`,
  r`Si les réactifs sont dans ces proportions exactes, le mélange est stœchiométrique.`]},
 {t:'Effets thermiques',l:[
  r`Exothermique : la transformation libère de l'énergie, la température du milieu augmente (combustions).`,
  r`Endothermique : elle absorbe de l'énergie, la température diminue.`,
  r`L'énergie échangée est proportionnelle à la masse de réactif consommée.`]}],
nuc:[
 {t:'Changements d\'état',l:[
  r`Fusion : solide vers liquide. Vaporisation : liquide vers gaz. Sublimation : solide vers gaz.`,
  r`Solidification : liquide vers solide. Liquéfaction : gaz vers liquide. Condensation : gaz vers solide, directement (le givre).`,
  r`Attention : le langage courant dit « condensation » pour la buée sur une vitre. C'est un gaz qui devient liquide : en physique-chimie, on l'appelle une liquéfaction.`,
  r`L'espèce chimique ne change pas : $\text{H}_2\text{O}(\text{s})\rightarrow\text{H}_2\text{O}(\text{l})$. Pour un corps pur, la température reste constante pendant tout le changement d'état.`]},
 {t:'Énergie de changement d\'état',l:[
  r`Fusion, vaporisation et sublimation sont endothermiques : le corps reçoit de l'énergie. Les changements inverses sont exothermiques.`,
  r`$Q=m\times L$, où $L$ est l'énergie massique de changement d'état. Pour la glace, $L=330\ \text{J/g}$ : il faut $3\,300\ \text{J}$ pour faire fondre $10\ \text{g}$.`]},
 {t:'Transformations nucléaires',l:[
  r`Les noyaux sont modifiés : l'élément chimique change. Le nombre de nucléons $A$ et la charge $Z$ se conservent.`,
  r`Exemple : $ {}^{238}_{92}\text{U}\rightarrow{}^{234}_{90}\text{Th}+{}^{4}_{2}\text{He}$. On vérifie $238=234+4$ et $92=90+2$.`,
  r`Fusion : deux noyaux légers s'unissent (Soleil). Fission : un noyau lourd se casse (centrales nucléaires). L'énergie libérée est énorme.`]},
 {t:'Reconnaître une transformation',l:[
  r`Physique : même espèce chimique, l'état ou l'aspect change (fusion, dissolution).`,
  r`Chimique : les espèces changent, les éléments sont conservés (combustion, rouille).`,
  r`Nucléaire : les éléments chimiques eux-mêmes changent.`]}],
mvt:[
 {t:'Référentiel et trajectoire',l:[
  r`Un mouvement se décrit par rapport à un objet de référence, le référentiel. Un passager assis est immobile dans le référentiel du train, en mouvement dans celui du quai.`,
  r`La trajectoire est l'ensemble des positions occupées : rectiligne, circulaire ou curviligne.`,
  r`On modélise souvent le système par un point : on ne garde que sa position.`]},
 {t:'Vitesse',l:[
  r`Vitesse moyenne : $v=\dfrac{d}{\Delta t}$, en $\text{m/s}$. On en tire $d=v\times\Delta t$ et $\Delta t=\dfrac{d}{v}$.`,
  r`Des $\text{km/h}$ aux $\text{m/s}$, on divise par $3{,}6$ : $72\ \text{km/h}=20\ \text{m/s}$.`,
  r`Sur un trajet en deux parties, la vitesse moyenne est la distance totale divisée par la durée totale, pas la moyenne des vitesses.`]},
 {t:'Chronophotographie',l:[
  r`Les positions sont repérées à intervalles de temps égaux, de durée $\tau$.`,
  r`Points régulièrement espacés : mouvement uniforme. De plus en plus espacés : accéléré. De plus en plus rapprochés : ralenti.`,
  r`Vitesse en un point : $v_3=\dfrac{M_2M_4}{2\tau}$.`]},
 {t:'Vecteur vitesse',l:[
  r`Direction : tangente à la trajectoire. Sens : celui du mouvement. Norme : la valeur de la vitesse.`,
  r`Le vecteur vitesse varie dès que sa valeur ou sa direction change. Dans un virage à allure constante, il varie.`,
  r`Vecteur vitesse constant : mouvement rectiligne uniforme.`]}],
frc:[
 {t:'Modéliser une action par une force',l:[
  r`Une force est représentée par un vecteur : direction, sens, norme en newtons (N). Elle se mesure avec un dynamomètre.`,
  r`Action de contact : réaction d'un support, tension d'un fil, frottements. Action à distance : poids, force magnétique.`]},
 {t:'Actions réciproques',l:[
  r`Si A exerce une force sur B, alors B exerce sur A une force de même direction, de même valeur et de sens opposé.`,
  r`C'est vrai quels que soient les masses et le mouvement des deux objets.`]},
 {t:'Poids et gravitation',l:[
  r`Deux masses s'attirent : $F=G\,\dfrac{m_A\,m_B}{d^2}$, avec $G=6{,}67\times10^{-11}$ en unités du Système international.`,
  r`Si la distance double, la force est divisée par $4$. Si une masse double, la force double.`,
  r`Près de la surface d'une planète : $P=m\times g$. Sur Terre, $g\approx9{,}8\ \text{N/kg}$ ; sur la Lune, $1{,}6\ \text{N/kg}$. Le poids est vertical, vers le bas.`,
  r`La masse (en kg) ne dépend pas du lieu ; le poids (en N), si.`]},
 {t:'Support et fil',l:[
  r`Sans frottement, la réaction d'un support est perpendiculaire au support.`,
  r`La tension d'un fil est dirigée le long du fil.`,
  r`Objet immobile : les forces se compensent. La réaction du sol, ou la tension du fil, a la même valeur que le poids.`]}],
ine:[
 {t:'Le principe d\'inertie',l:[
  r`Si les forces qui s'exercent sur un système se compensent, alors il est immobile ou en mouvement rectiligne uniforme. Et réciproquement.`,
  r`Aucune force n'est nécessaire pour entretenir un mouvement rectiligne uniforme.`]},
 {t:'Sa contraposée',l:[
  r`Si le vecteur vitesse varie (valeur ou direction), alors les forces ne se compensent pas.`,
  r`Une voiture qui accélère, qui freine ou qui tourne subit des forces qui ne se compensent pas.`]},
 {t:'Variation de vitesse et forces',l:[
  r`Entre deux instants voisins, la variation $\Delta\vec{v}$ du vecteur vitesse a la direction et le sens de la somme des forces.`,
  r`Accélération en ligne droite : somme des forces dans le sens du mouvement. Freinage : en sens opposé.`,
  r`Plus la masse est grande, plus il est difficile de modifier le mouvement.`]},
 {t:'Chute libre',l:[
  r`Un objet est en chute libre s'il n'est soumis qu'à son poids.`,
  r`Le poids n'est compensé par rien : la vitesse varie, d'environ $10\ \text{m/s}$ à chaque seconde, vers le bas.`,
  r`Le mouvement ne dépend pas de la masse.`,
  r`Parachutiste à vitesse constante : ce n'est plus une chute libre, les frottements compensent le poids.`]}],
son:[
 {t:'Émission et propagation',l:[
  r`Un son est émis par un objet qui vibre ; une caisse de résonance l'amplifie.`,
  r`Il se propage dans un milieu matériel, jamais dans le vide.`,
  r`Vitesse dans l'air : environ $340\ \text{m/s}$. Dans l'eau : $1\,500\ \text{m/s}$. On calcule $d=v\times\Delta t$ ; pour un écho, le son fait l'aller et le retour.`]},
 {t:'Signal périodique',l:[
  r`La période $T$ est la durée d'un motif, en secondes. La fréquence $f$ est le nombre de motifs par seconde, en hertz : $f=\dfrac{1}{T}$.`,
  r`$T=2\ \text{ms}=0{,}002\ \text{s}$ donne $f=500\ \text{Hz}$. Toujours convertir en secondes.`]},
 {t:'Hauteur, timbre, intensité',l:[
  r`Hauteur : liée à la fréquence. Plus la fréquence est grande, plus le son est aigu.`,
  r`Timbre : lié à la forme du signal. Il distingue deux instruments jouant la même note.`,
  r`Intensité : liée à l'amplitude. Le niveau sonore se mesure en décibels (dB).`]},
 {t:'Audition',l:[
  r`L'oreille humaine perçoit les sons de $20\ \text{Hz}$ à $20\ \text{kHz}$. En dessous : infrasons. Au-dessus : ultrasons.`,
  r`À partir de $85\ \text{dB}$ environ, une exposition prolongée est dangereuse ; les lésions sont irréversibles.`,
  r`Doubler le nombre de sources n'ajoute que $3\ \text{dB}$.`]}],
lum:[
 {t:'Propagation de la lumière',l:[
  r`La lumière se propage en ligne droite dans un milieu homogène, y compris dans le vide.`,
  r`Vitesse dans le vide et dans l'air : $c=3{,}00\times10^{8}\ \text{m/s}$, environ un million de fois celle du son.`]},
 {t:'Spectres',l:[
  r`Un corps chaud émet un spectre continu, qui s'enrichit vers le bleu quand la température augmente.`,
  r`Un gaz excité sous basse pression émet un spectre de raies, caractéristique de l'élément chimique.`,
  r`Une radiation monochromatique est caractérisée par sa longueur d'onde dans le vide. Visible : de $400\ \text{nm}$ (violet) à $800\ \text{nm}$ (rouge). $1\ \text{nm}=10^{-9}\ \text{m}$.`]},
 {t:'Réflexion et réfraction',l:[
  r`Les angles se mesurent par rapport à la normale, perpendiculaire à la surface.`,
  r`Réflexion : l'angle de réflexion est égal à l'angle d'incidence.`,
  r`Réfraction, loi de Snell-Descartes : $n_1\sin i_1=n_2\sin i_2$. Indices : air $1{,}00$ ; eau $1{,}33$ ; verre environ $1{,}5$.`,
  r`En entrant dans un milieu d'indice plus grand, le rayon se rapproche de la normale.`]},
 {t:'Dispersion',l:[
  r`L'indice d'un milieu dépend de la longueur d'onde : un prisme dévie différemment chaque radiation et décompose la lumière blanche.`,
  r`Le violet est plus dévié que le rouge.`]}],
len:[
 {t:'Lentille convergente',l:[
  r`Elle est plus épaisse au centre que sur les bords. Son centre optique est noté $O$.`,
  r`Des rayons parallèles à l'axe optique convergent au foyer image $F'$. La distance focale est $f'=OF'$.`,
  r`Le foyer objet $F$ est le symétrique de $F'$ par rapport à $O$.`]},
 {t:'Trois rayons particuliers',l:[
  r`Un rayon passant par $O$ n'est pas dévié.`,
  r`Un rayon arrivant parallèlement à l'axe ressort en passant par $F'$.`,
  r`Un rayon passant par $F$ ressort parallèlement à l'axe.`,
  r`Deux de ces rayons suffisent à construire l'image d'un point.`]},
 {t:'Image et grandissement',l:[
  r`Objet placé au-delà du foyer objet : l'image est réelle (on la recueille sur un écran) et renversée.`,
  r`Grandissement : $\gamma=\dfrac{\overline{A'B'}}{\overline{AB}}$. Négatif : image renversée. $|\gamma|>1$ : image plus grande que l'objet.`,
  r`D'après le théorème de Thalès : $\dfrac{A'B'}{AB}=\dfrac{OA'}{OA}$.`,
  r`Objet très éloigné : l'image se forme dans le plan du foyer image.`]},
 {t:'Modèle de l\'œil',l:[
  r`Cristallin et cornée : lentille convergente. Rétine : écran. Iris et pupille : diaphragme.`,
  r`L'image sur la rétine est renversée.`,
  r`Pour voir net de près, le cristallin se bombe et sa distance focale diminue : c'est l'accommodation.`]}],
cir:[
 {t:'Mesurer',l:[
  r`Intensité $I$, en ampères : ampèremètre branché en série.`,
  r`Tension $U$, en volts : voltmètre branché en dérivation.`,
  r`$1\ \text{mA}=0{,}001\ \text{A}$.`]},
 {t:'Lois des circuits',l:[
  r`En série, l'intensité est la même partout.`,
  r`Loi des nœuds : la somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent.`,
  r`Loi des mailles : en série, la tension du générateur est la somme des tensions des dipôles. En dérivation, les dipôles ont la même tension.`]},
 {t:'Loi d\'Ohm',l:[
  r`Pour un conducteur ohmique : $U=R\times I$, avec $R$ en ohms ($\Omega$) et $I$ en ampères.`,
  r`On en tire $I=\dfrac{U}{R}$ et $R=\dfrac{U}{I}$.`,
  r`Sa caractéristique, la tension en fonction de l'intensité, est une droite passant par l'origine, de coefficient directeur $R$.`]},
 {t:'Capteurs',l:[
  r`La résistance de certains dipôles dépend d'une grandeur physique : la température pour une thermistance, l'éclairement pour une photorésistance.`,
  r`En série avec un conducteur ohmique, la tension à leurs bornes renseigne sur cette grandeur.`,
  r`Le point de fonctionnement d'un circuit est l'intersection des caractéristiques du générateur et du dipôle.`]}],
mes:[
 {t:'Unités et préfixes',l:[
  r`kilo (k) : $10^{3}$ ; méga (M) : $10^{6}$ ; giga (G) : $10^{9}$.`,
  r`centi (c) : $10^{-2}$ ; milli (m) : $10^{-3}$ ; micro ($\mu$) : $10^{-6}$ ; nano (n) : $10^{-9}$.`,
  r`On convertit avant de calculer : les mL en L, les mA en A, les ms en s.`]},
 {t:'Puissances de dix',l:[
  r`Écriture scientifique : $a\times10^{n}$ avec $1\leq a<10$. Exemple : $0{,}000\,32=3{,}2\times10^{-4}$.`,
  r`$10^{a}\times10^{b}=10^{a+b}$ et $\dfrac{10^{a}}{10^{b}}=10^{a-b}$.`,
  r`Ordre de grandeur : la puissance de dix la plus proche. $3{,}2\times10^{-7}$ donne $10^{-7}$ ; $8{,}7\times10^{4}$ donne $10^{5}$.`]},
 {t:'Chiffres significatifs',l:[
  r`Les zéros placés à gauche ne comptent pas ; ceux placés à droite comptent. $0{,}025\,0$ en a trois.`,
  r`Le résultat d'une multiplication ou d'une division garde autant de chiffres significatifs que la donnée la moins précise.`]},
 {t:'Mesure et incertitude',l:[
  r`Répéter une mesure donne des valeurs légèrement différentes. La meilleure estimation est leur moyenne.`,
  r`L'incertitude-type rend compte de la dispersion : plus l'écart-type d'une série est petit, plus la mesure est précise.`,
  r`On compare l'écart entre la mesure et la valeur de référence à l'incertitude-type : s'il est du même ordre, les deux sont compatibles.`]}]
};
})();
