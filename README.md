
# Graphe des contacts

Un outil visuel pour représenter un assemblage mécanique par ses **pièces, ses
surfaces et ses contacts**, puis construire des conditions fonctionnelles et
leurs cycles.

Il utilise les **méthodes de graphes de l’Université de Bordeaux** pour la
représentation et l’étude des assemblages mécaniques. Il est destiné notamment
aux étudiants qui souhaitent construire des graphes pour leurs exercices,
projets ou comptes rendus.

> Ce projet est un outil indépendant : cette référence aux méthodes de
> l’Université de Bordeaux ne constitue pas une validation ou une affiliation
> officielle de l’application. Pour les conventions et la validation d’un
> exercice, se référer aux consignes de l’enseignant.

## Aperçu

![Interface du graphe des contacts : pièces, surfaces, groupes et cycle d’une condition fonctionnelle](image.png)

## Ce que permet l’outil

- Créer et déplacer des pièces, représentées par des ellipses ; le bouton
  **Cercle parfait** rend une pièce circulaire en un clic. Leur nom accepte les
  **retours à la ligne**, se **déplace librement** (glisser) et se recentre par
  double-clic ou un bouton du panneau.
- Créer des liaisons avec leurs deux surfaces de contact.
- Ajouter une **surface libre** — une bulle seule, sans liaison ni CF : outil
  **◦ Surface libre** (`U`, clic sur une pièce) ou bouton du panneau de la pièce.
  Elle se relie ensuite comme n’importe quelle surface existante.
- Choisir les types de surfaces et de liaisons, leurs couleurs et leurs
  répétitions ; masquer ou réafficher les symboles et noms des surfaces sans
  masquer les liaisons.
- Définir des axes et normales : `x`, `y`, `z` ou une direction personnalisée.
  La notation `u_123` affiche le suffixe « 123 » en indice.
- Organiser l’assemblage avec des groupes fonctionnels, des répétitions et des
  systèmes de référence.
- Réduire un groupe fonctionnel à une bulle pour simplifier la lecture.
- Créer des **CF — conditions fonctionnelles**, avec un nom libre, des surfaces
  existantes ou nouvelles et, si besoin, un point et une normale.
- Afficher sous chaque liaison son **torseur des actions transmissibles**
  {T<sub>n1/n2</sub>}<sub>A</sub> = {u α ; v β ; w γ}<sub>A</sub>, avec des
  valeurs par défaut cohérentes avec l’axe choisi, modifiables une par une. La
  notation des composantes se règle dans **Paramètres** (u v w / α β γ par
  défaut, ou X Y Z / L M N).
- Annoter le graphe avec **ISO GPS** : références ISO (carré ou cercle partiel,
  rappel à coude) et **spécifications** — des cadres de tolérance ISO 1101 avec
  symboles de caractéristique, indications, indicateurs (Ⓜ maxi matière,
  Ⓔ gabarit…) et liens flèche ou trait simple vers les surfaces.
- Construire des cycles passant par les contacts et références, avec une seule
  CF par cycle : parcours en **gras** pendant la création, couleur choisie dès
  le départ, étapes modifiables à tout moment (« Modifier le parcours… »).
- Afficher ou masquer les cycles, choisir leur couleur et gérer les CF en noir
  ou dans leur couleur. Plusieurs cycles sur un même lien sont tracés **côte à
  côte**.
- Sculpter librement les **courbes de Bézier** des liaisons, CF et cycles
  (poignées carrées), ou garder la courbure simple (poignée ronde).
- **Verrouiller la position** de toutes les pièces ou de toutes les surfaces
  (Accueil) pour éviter les déplacements par mégarde.
- Adapter l’affichage aux **petits écrans** : barre d’outils réductible
  (chevron ⌃), panneau de propriétés cachable ou flottant, zoom au pincement.
- Compter les cycles non indépendants passant par chaque CF et calculer le nombre de cycles indépendants par le nombre cyclomatique.
- Exporter en **PDF multipage** : une vue d’ensemble, puis une page isolée par cycle dessiné à la main ; exporter aussi en PNG, SVG ou PowerPoint éditable.
- Ajouter des notes textuelles déplaçables et choisir un nom/emplacement au moment de l’export.
- Afficher une image de référence flottante pendant le travail.
- Enregistrer et rouvrir les graphes au format **JSON**.
- Gérer **plusieurs projets** dans le navigateur, avec leurs graphes, rangés
  dans l’ordre choisi ; glisser les onglets pour réordonner les graphes.
- **Partager un graphe par un simple lien** et le modifier à plusieurs en même
  temps, avec les curseurs et la sélection de chacun (voir
  « Partager un graphe en direct »).

## Installer et ouvrir l’outil

### Ce qu’il faut

Un ordinateur et un navigateur récent : **Microsoft Edge, Google Chrome ou
Mozilla Firefox**.

**Pas besoin de savoir programmer, de créer un compte GitHub ou d’installer Git,
Python ou Node.js.** L’outil fonctionne localement dans le navigateur, sans
installation supplémentaire.

### Étape 1 — Télécharger depuis GitHub

GitHub est le site qui héberge les fichiers du projet. Un « dépôt » est simplement
le dossier du projet sur ce site.

1. Ouvrir la page GitHub de ce projet, celle sur laquelle ce texte est affiché.
2. Revenir en haut de la page, au-dessus de la liste des fichiers.
3. Cliquer sur le bouton **Code**, généralement vert.
4. Dans le menu, cliquer sur **Download ZIP** (« Télécharger le ZIP »).
5. Attendre la fin du téléchargement. Le fichier se trouve généralement dans
   le dossier **Téléchargements** de l’ordinateur.

> Si le bouton **Code** n’apparaît pas, ouvrir l’onglet **Code** du dépôt ou revenir
> à la page principale du projet. Ne pas copier les fichiers un par un et ne pas
> télécharger seulement le fichier HTML.

### Étape 2 — Extraire le ZIP

Un ZIP est un dossier compressé : il faut **extraire son contenu** avant
d’utiliser l’application.

**Sous Windows :**

1. Ouvrir le dossier **Téléchargements**.
2. Faire un clic droit sur le fichier téléchargé, dont le nom se termine par
   `.zip`.
3. Choisir **Extraire tout…**, puis **Extraire**.
4. Déplacer le dossier extrait dans un endroit facile à retrouver, par exemple
   **Documents > Graphe-des-contacts**.

**Sous macOS :** double-cliquer sur le ZIP pour le décompresser, puis ranger le
dossier obtenu.

**Sous Linux :** utiliser l’option d’extraction du gestionnaire de fichiers.

Le dossier extrait peut porter un nom comme `graphe-des-contacts-main`. C’est
normal : `main` est le nom de la version principale du projet.

### Étape 3 — Ouvrir l’application

1. Ouvrir le dossier extrait.
2. Repérer **`index.html`**. Selon les réglages de Windows, il peut apparaître
   seulement sous le nom **`index`**, avec une icône de navigateur.
3. Double-cliquer dessus pour l’ouvrir.
4. Si nécessaire, faire un clic droit, choisir **Ouvrir avec**, puis sélectionner
   Edge, Chrome ou Firefox.

La barre d’adresse peut commencer par `file:///` : cela signifie que l’application
est ouverte depuis ton ordinateur.

**Garder tous les fichiers `.js` et `style.css` dans le même dossier que
`index.html`.** Ne pas ouvrir l’application directement dans le ZIP et ne pas
déplacer uniquement le fichier HTML.

Une fois téléchargé et extrait, l’outil peut être utilisé **sans connexion
Internet**.

## Faire son premier graphe

1. Cliquer sur **Nouvelle pièce**, saisir un nom et créer la pièce.
2. Recommencer pour créer une deuxième pièce.
3. Avec **Déplacer**, glisser les pièces pour organiser le graphe.
4. Cliquer sur **Nouvelle liaison**, puis effectuer un **Ctrl+clic** sur chacune
   des deux pièces.
5. Choisir le type de liaison, les surfaces et les détails, puis valider.
6. Cliquer sur **Enregistrer** pour conserver une copie du graphe en JSON.

Le numéro de pièce sert à nommer automatiquement les surfaces. Par exemple,
`CY.1.1` désigne une surface cylindrique de la pièce 1. Il n’est pas affiché
séparément sous le nom de la pièce.

Chaque surface peut aussi porter un **nom libre** (facultatif) : à la création
dans les fenêtres de liaison et de CF, par **double-clic sur la bulle**, ou avec
le champ **Nom libre** du panneau de la surface. Le texte est libre, sans
contrainte de format, et remplace la nomenclature automatique sur la bulle et
dans tous les exports. Laisser vide conserve le nom automatique ; le bouton
**↺ Nom automatique** du panneau efface le nom libre.

Le **nom de la pièce** accepte les retours à la ligne (champ multi-lignes à la
création et dans le panneau). Il est centré automatiquement dans la pièce ; le
glisser le déplace librement, et un **double-clic** sur le nom (ou le bouton
**Recentre le nom** du panneau) le remet à sa place centrée.

Le bouton **?** ouvre une aide plus détaillée dans l’application. Les spécifications ISO GPS peuvent recevoir des indications adjacentes non encadrées en haut à gauche du cadre ; une répétition de 1 n’affiche pas « 1x ».

## Groupes, CF et cycles

### Surfaces et liaisons

L’option **Afficher les surfaces** dans Paramètres masque ou réaffiche les symboles et noms des surfaces. Les liaisons restent visibles et les surfaces sont dessinées derrière elles lorsqu’elles sont affichées. Le masquage est visuel : les surfaces restent sélectionnables.

Une surface est normalement créée avec une liaison ou une CF. L’outil
**◦ Surface libre** (`U`) ou le bouton **◦ Surface libre** du panneau de la pièce
ajoute une **bulle isolée**, sans aucun lien : elle est conservée telle quelle,
même sans liaison. Pour la relier, la choisir comme **surface existante** dans la
fenêtre d’une liaison ou d’une CF.

La règle de suppression reste la même : supprimer une liaison (ou une CF) supprime
ses **deux surfaces** dès qu’elles ne sont plus reliées à rien — une surface libre
comprise. Une surface encore utilisée par une autre liaison est conservée.

L’option **Conserver les surfaces d’une liaison supprimée** (réglages, section
*Suppression*) annule cette suppression automatique : la liaison ou la CF disparaît,
et les surfaces qui perdent leur dernier lien restent sur le graphe, transformées en
**surfaces libres** — aucun élément n’est perdu, elles se relient ensuite comme
n’importe quelle surface existante. Une surface ou une pièce supprimée explicitement
est toujours supprimée, avec ses liaisons.

### Organiser les pièces

- **Répétition** : choisir les pièces répétées, puis valider. Une CF peut être
  incluse ou exclue en cliquant sur une de ses surfaces pendant ce choix.
- **Fonctionnel** : choisir les pièces du groupe, puis valider. Il est aussi
  possible d’inclure un titre de répétition visible dans le contour, sans ajouter
  automatiquement les pièces de cette répétition.
- **Référence** : choisir les surfaces du système de référence. Leurs membres
  restent côte à côte dans chaque pièce ; les regroupements incompatibles sont
  signalés.

Les noms des groupes sont déplaçables. Les boutons **− / +** des groupes
fonctionnels permettent de les réduire ou de les développer.

### Créer une CF

1. Cliquer sur **CF**, puis sur **deux pièces différentes** — ou directement sur
   **deux surfaces** (une par pièce). Une extrémité peut être une pièce et
   l'autre une surface déjà existante. Les couleurs des deux pièces sont
   affichées dans la fenêtre.
2. Pour chaque extrémité, garder la surface cliquée, en choisir une autre
   **surface existante** de la pièce ou créer une nouvelle surface
   (type + nombre de répétitions).
3. Saisir un nom : texte, nombre ou vide. Il doit être unique dans la feuille ;
   une seule CF sans nom est autorisée.
4. Ajouter si besoin un **point** (ex. A, O) et une **normale** (`x`, `y`, `z`
   ou une direction personnalisée comme `u_123`). Ces détails s’affichent sur le
   graphe avec le détail des liaisons.
5. Valider.

Une surface existante peut être partagée avec une liaison, et avec plusieurs
CF : `PL.1.1 — CF1 — PL.2.1 — CF2 — PL.3.1` décrit deux CF qui se succèdent sur
la même surface `PL.2.1`. Son anneau est alors partagé en autant de couleurs que
de CF. Supprimer une CF supprime ses surfaces devenues inutiles.

Une extrémité de CF peut aussi être un **groupe de référence** (référence ISO) :
le trait s’accroche alors au contour du groupe, du côté de l’autre extrémité.
Cliquer sur le groupe avec l’outil **CF**, ou le choisir dans la liste
« Groupes de référence » de la fenêtre.

Le panneau **CF** liste toutes les conditions fonctionnelles de la feuille.
Il permet de les afficher en noir ou dans leur couleur, individuellement ou
toutes ensemble, sans effacer leur couleur enregistrée.

### Torseurs

L’option **Afficher les torseurs** dans Paramètres affiche ou masque, sous chaque liaison, son
torseur des actions transmissibles. Les lignes sont les axes x, y, z ; la
première colonne donne les efforts / translations et la seconde les moments /
rotations. Les valeurs par défaut suivent le type de liaison et son axe ou sa
normale (ex. Pivot sur x → α = 0, Appui plan de normale z → w = γ = 0) et
chaque valeur se modifie dans le panneau de la liaison, avec un retour aux
valeurs par défaut en un clic. Le **point d’application** (A par défaut) se
modifie à côté des valeurs, dans le même panneau.

La **notation des composantes** se règle dans **Paramètres** : u v w et α β γ
par défaut, ou saisir X Y Z et L M N pour la notation classique. Les
composantes nulles restent des zéros et les valeurs déjà personnalisées sont
conservées.

### Compter les cycles

Le bouton **Cycles** affiche le nombre de cycles non indépendants passant par chaque CF, sans détailler les parcours. Pour chaque CF, il compte les chemins de liaisons entre les deux pièces qu’elle relie ; la CF ferme le parcours et une pièce ne peut pas être visitée deux fois.

Le même outil affiche le nombre de cycles indépendants (nombre cyclomatique) : **μ = nₗ − nₚ + 1**, avec *nₗ* le nombre de liaisons (liaisons de contact et CF) et *nₚ* le nombre de pièces. Pour un graphe déconnecté, le calcul ajoute le nombre *k* de composantes connexes : **μ = nₗ − nₚ + k**. Les groupes fonctionnels sont visuels et ne modifient pas le nombre de pièces comptées.

### Voir les listes de CF et de cycles

Sous **CF** et **Cycle**, deux petits boutons — **CF** et **Cycles**, dans les
couleurs de leurs outils — ouvrent d'un simple clic la liste correspondante dans
le panneau de droite (couleurs, affichage noir / couleur, propriétés,
modification, suppression, extraction de cycles) **sans armer l'outil de
création** : un clic sur le graphe ne crée alors ni CF ni cycle. Les deux listes
se renvoient l'une à l'autre par un bouton (« Voir les cycles », « Voir les CF »).

### Construire un cycle

1. Cliquer sur **Cycle**.
2. Commencer par une surface de la CF étudiée : la **couleur du cycle** se
   choisit dès ce moment (barre du haut ou panneau Cycles).
3. Cliquer successivement sur les surfaces ou les groupes de référence du
   parcours : le cycle suit **l’ordre des clics** et le parcours en cours est
   tracé **en gras**, ses nœuds surlignés.
4. Terminer sur l’autre surface de **la même CF** — ou sur le **groupe de
   surfaces qui la contient** — puis valider.

Un cycle peut ne compter que **deux nœuds** : les deux surfaces de la CF, reliées
par une liaison (ou un trait direct) qui double la CF — le parcours revient par
la CF. C’est le cycle minimal, par exemple un contact parallèle à la CF.

Le cycle est permissif : lorsque deux surfaces successives sont reliées par une
liaison, le cycle reprend le trait de cette liaison ; sinon il trace un **trait
direct** et un message d’avertissement le signale, sans rien bloquer.

Les courbes du cycle (traits directs et courbes internes aux pièces) peuvent
être **glissées à la souris** pour les écarter, et **sculptées librement** avec
les deux poignées carrées (courbe de Bézier) ; la poignée ronde revient à la
courbure simple. Le réglage est conservé à l’enregistrement.

Le cycle contient exactement une CF. Les contacts, surfaces et références
utilisent la couleur du cycle, avec des courbes pointillées pour les connexions
internes aux pièces. Dans une pièce, le trajet d’un **groupe de surfaces** est
tracé par ses membres : le cycle reste visiblement fermé, y compris quand il
entre et ressort par les contacts d’une référence. Dans un **groupe
fonctionnel réduit**, le trajet reste visible sur l’ellipse : les surfaces
masquées et la CF intérieure sont enjambées, et deux surfaces visibles qui se
suivent à travers le groupe restent reliées en couleur de cycle. La CF conserve
son propre affichage noir ou couleur.

Le panneau **Cycles** permet de changer les couleurs, d’afficher ou de masquer
les cycles, de les extraire dans des feuilles indépendantes et de **modifier le
parcours** d’un cycle existant (« Modifier le parcours… »). Le parcours est
édité dans une **arborescence** : monter ou descendre une étape (↑ ↓ ou
**glisser-déposer**, les liaisons sont recalculées), en **insérer une à la
position voulue** (＋ puis cliquer la surface sur le graphe), en supprimer une
(✕, les voisins sont reconnectés). Un **clic sur une liaison** ajoute
directement la surface concernée, **Ctrl+Z** recule d’une étape, et **glisser
le fond** déplace la vue pendant la création. Lorsqu’un élément est partagé,
le dernier cycle affiché est prioritaire ; plusieurs cycles sur un même lien
sont tracés **côte à côte** ; l’ordre est indiqué dans le panneau.

## ISO GPS : références et spécifications

Dans **ISO GPS**, créez une **spécification liée** à une ou plusieurs surfaces. Une copie peut être déplacée et enregistrée sans surface ; le bouton « Ajouter / retirer des composants » permet de la relier ensuite. Pour détacher un cadre, retirez son dernier composant.

Sélectionnez un cadre puis utilisez **Ctrl+C / Ctrl+V** (ou Dupliquer) pour copier ses sections et indications **sans copier de pièce, surface ou lien**. Vous pouvez ensuite relier la copie à une autre pièce. Les boutons d'indicateurs encerclés comprennent M, L, E, T, F, C, G, N, X, A et P ; il revient à l'utilisateur de choisir ceux adaptés à sa spécification.

Les exports SVG, PNG et PDF conservent les cadres. L'export PowerPoint n'inclut pas encore les cadres ISO GPS.


Le bouton **ISO GPS** ouvre une boîte flottante avec les outils et les bascules
pour masquer / afficher leurs symboles (utile avant export).

- **Réf. ISO** : cliquer sur une surface ou un groupe de surfaces pour y poser
  un indicateur (élément de référence carré ou référence partielle), ou sur un
  **cadre de spécification** : le rappel s’accroche alors au cadre avec le
  triangle posé à plat sur l’arête, le dernier segment arrivant
  perpendiculairement au cadre. Un cadre libre, sans pièce, accepte aussi une
  référence. L’option **Répétitions** affiche « 2x » à côté du symbole, sur le
  côté choisi (gauche, haut, droite ou bas), et une seule fois.
- **Spécification** : cliquer sur une ou plusieurs surfaces ou groupes de
  surfaces appartenant à la même pièce, puis **Entrée** crée le **cadre de
  tolérance**. Les composants d’une autre pièce sont refusés et la spécification
  se déplace avec sa pièce. Chaque section reçoit un symbole de caractéristique,
  une indication libre et des modificateurs encerclés (M, E, L, T, F, C, G, N,
  X, A et P).

Les indications adjacentes non encadrées se placent en haut à gauche du cadre :
répétition (sans « 1x » si elle vaut 1), symbole de diamètre, valeur et tolérance.
Le sélecteur **Modificateur de taille** ajoute LP, GG, GC, GN ou GX à la cote
adjacente, dans un cartouche arrondi (et non dans le cadre de tolérance).

Sous la cote, une rangée de badges ajoute d’autres symboles à sa suite, sur la
même ligne et dans l’ordre d’ajout : le bouton **Ⓔ E** pose le principe
d’enveloppe en un clic, et le champ de lettres libres (par exemple « SX ») crée
un **oblong** autour du texte, réduit à un **cercle** quand il n’y a qu’une seule
lettre. Chaque badge se réordonne (◀ ▶) ou se supprime.

L’option **👁 Cacher le cadre**, placée à côté du titre « Sections du cadre »,
masque le cadre de tolérance et ses indications complémentaires : il ne reste que
le texte de la cote et ses badges, soulignés. Les liens vers les composants
partent alors du soulignement, et la spécification reste liée à sa pièce (les
sections sont conservées et réapparaissent quand l’option est désactivée).

Sur le cadre, le dernier segment de chaque lien arrive perpendiculairement à
l’arête : vertical quand le coude est au-dessous (ou au-dessus), horizontal quand
il est sur le côté.

Après les sections, la partie « Indication
complémentaire » propose les quatre types d’indicateurs ; leurs symboles graphiques
seront ajustés à partir de la référence fournie. Les liens vers les composants se
règlent en flèche, triangle plein ou trait simple. Les quatre types d’indication
complémentaire sont présents dans l’éditeur ; leurs symboles graphiques seront
finalisés à partir de la référence fournie.
Les lettrages utilisent la police technique ISO 3098 (osifont), y compris dans
les exports.

## Déplacements et raccourcis utiles

| Action | Commande |
| --- | --- |
| Déplacer une pièce ou un élément | Glisser dessus avec l’outil **Déplacer** |
| Déplacer la vue | Glisser sur le fond vide |
| Déplacer la vue au-dessus d’un élément | Clic droit + glisser, ou **Espace + glisser** |
| Zoomer | Molette |
| Ajuster le graphe à l’écran | **0** |
| Ajouter ou retirer un élément de la sélection | **Ctrl+clic** |
| Sélectionner une zone | **Maj+glisser** sur le fond |
| Annuler / rétablir | **Ctrl+Z / Ctrl+Y** |
| Enregistrer en JSON | **Ctrl+S** |
| Exporter en PNG | **Ctrl+E** |
| Ajouter une note | **N**, puis clic sur le graphe |
| Quitter l’outil actif | **Échap** |

Pendant la création d’un cycle, **Ctrl+clic sur la dernière étape**,
**Retour arrière** ou le bouton **✕** d’une étape retire cette étape ; la
couleur du parcours se règle dès le début dans la barre du haut.

Sur **tablette ou tactile** : pincer avec deux doigts pour zoomer, glisser pour
déplacer la vue. Le chevron **⌃** de la barre du haut réduit la barre d’outils
et le bouton **◧** affiche / cache le panneau de droite. Un **double-clic sur
une pièce** ouvre son éditeur flottant, centré à l’écran. Les boutons
**Pièces** et **Surfaces** de l’accueil verrouillent les positions.

## Sauvegarder son travail et le partager

### Plusieurs projets, plusieurs graphes

Chaque **projet** est un document complet (avec ses feuilles), enregistré
automatiquement dans le navigateur. La liste des projets s'ouvre au démarrage
et au rechargement ; le bouton **🗂 nom du projet** permet d'y revenir :

- **cliquer un projet pour l'ouvrir** (ou Entrée au clavier) ; le projet
  courant est marqué « ✓ ouvert » ;
- la **recherche** filtre la liste par nom ;
- **＋ Nouveau projet** crée un document vide, **⤒ Importer** ouvre un `.json` ;
- **✎** renomme, **⧉** duplique, **⤓** enregistre en `.json`, **🗑** supprime ;
- la poignée **⠿** permet de **ranger la liste dans l'ordre choisi**, par
  glisser-déposer.

En bas de la fenêtre, les onglets sont les **graphes du projet courant**. On peut
aussi les **glisser pour choisir leur ordre** (double-clic pour renommer,
**＋** pour ajouter une feuille, **⧉** pour dupliquer). L'ordre est conservé,
y compris pour les projets partagés.

Un ancien document unique (`grapheLiaisons.v1`) est repris automatiquement au
premier lancement sous forme de projet : rien n'est perdu.

### Partager par un simple lien (sans serveur)

Dans **Fichier**, le bouton **Lien de partage** compresse le graphe complet
**dans l'URL elle-même** :

```
https://…/index.html#d=eJx…
```

Celui qui ouvre ce lien reçoit une **copie du graphe dans un nouveau projet**,
sans serveur, sans compte et sans fichier à envoyer. Le lien reflète l'état du
projet au moment du clic ; au-delà de quelques dizaines de Ko, certains outils
de messagerie peuvent le tronquer — préférez alors le fichier `.json` ou le
partage en direct ci-dessous.

### Partager un graphe en direct (édition à plusieurs)

Dans **Projets**, le bouton **Partager** permet de créer un **lien permanent** :

```
https://…/index.html#/b/hXUfSNym
```

Toute personne qui ouvre ce lien voit le même graphe et peut le modifier en
même temps que vous, comme un tableau blanc partagé :

- les pièces, surfaces, liaisons, groupes, CF, cycles, notes, références et
  spécifications sont synchronisés à chaque modification ;
- les avatars en haut à droite indiquent qui est connecté ; le nom et le
  curseur de chacun apparaissent sur le graphe, et les objets qu'il sélectionne
  sont entourés de sa couleur ;
- le nom affiché se règle dans la fenêtre **Partager** ;
- **Repasser en local** détache votre copie (les autres continuent avec la leur) ;
- les réglages d'affichage (grille, surfaces, torseurs, zoom, feuille active)
  restent propres à chaque poste : cacher les surfaces chez soi ne les cache
  pas chez les autres.

Le partage nécessite le petit serveur fourni dans le dossier `server/`
(voir `server/README.md`) et l'adresse de ce serveur renseignée dans
`collab.config.js` — ou saisie une fois dans la fenêtre **Partager**. Sans
serveur, tout le reste fonctionne normalement, en local.

> **Toute personne qui possède le lien peut modifier le graphe.** Le lien n'est
> pas protégé par un mot de passe : ne le diffusez qu'aux personnes concernées.

### JSON : pour continuer à modifier le graphe

Le bouton **Enregistrer** propose un nom de fichier et, si le navigateur le permet, un emplacement avant de sauvegarder le `.json` contenant le document et ses feuilles. Sinon, le fichier est téléchargé dans le dossier défini par le navigateur.

Pour reprendre le travail, ouvrir l’application, cliquer sur **Ouvrir**, puis
choisir ce fichier JSON.

**Pour envoyer un graphe modifiable à un enseignant ou à un autre étudiant,
envoyer le fichier JSON** — ou, pour travailler ensemble sur le même graphe,
utiliser le **lien de partage** (voir ci-dessus) et réserver le JSON aux copies
d'archive.

> L’enregistrement automatique reste dans le navigateur. Il ne remplace pas
> une copie JSON : changer de navigateur, déplacer le dossier, effacer les données
> du navigateur ou passer à une autre adresse web peut rendre cette sauvegarde
> inaccessible. Enregistrer régulièrement, notamment avant une mise à jour.

### PDF : un cycle par page

Le bouton **PDF** ouvre l’aperçu d’impression du navigateur. Choisir **Enregistrer au format PDF** pour créer un document A4 paysage. La première page montre le graphe entier ; les pages suivantes contiennent chacune un cycle isolé, selon le même principe que **Extraire en feuille** (pièces, surfaces, liaisons, références et CF nécessaires au cycle). Sans cycle construit, le PDF contient seulement la vue d’ensemble.

### PNG / SVG : pour un compte rendu

- **PNG** : une image à insérer dans un rapport ou une présentation. **PNG · toutes les feuilles** télécharge un ZIP avec un PNG nommé pour chaque feuille du projet.
- **SVG** : une image vectorielle, qui reste nette lorsqu’elle est agrandie.
- **PowerPoint (PPTX)** : exporte les pièces, surfaces, liaisons, libellés, groupes et notes en formes/textes PowerPoint modifiables. Chaque pièce est un sous-groupe PowerPoint contenant son ellipse, son nom et ses surfaces, que l’on peut sélectionner ou déplacer ensemble. Les traits de liaison entre surfaces et leurs libellés restent des objets PowerPoint séparés et éditables. Les courbes sont converties en une suite de petits traits éditables et les contours de groupes deviennent des ellipses d’enveloppe.
- **Image** : copier le rendu dans le presse-papier, si le navigateur l’autorise.

Pour chaque export, l’application propose un nom. Les navigateurs compatibles ouvrent un sélecteur de fichier pour choisir le dossier ; sinon, l’emplacement du téléchargement est géré par le navigateur.

Les exports graphiques ne remplacent pas le JSON pour reprendre les modifications dans l’application. Le PPTX est modifiable dans PowerPoint, mais ne restitue pas toutes les données internes du graphe.

### Image de référence

Le bouton **Image de référence** affiche une image locale dans une fenêtre
flottante, c'est utile pour recopier un graphe pris en photo ou utiliser directement un plan. Elle peut être déplacée, redimensionnée, zoomée, cachée ou supprimée.

**Elle est temporaire : elle n’est ni enregistrée dans le JSON, ni intégrée aux
exports.** Il faut la réimporter après avoir rechargé la page.

## Problèmes fréquents

**Je vois les fichiers sur GitHub, mais pas l’outil.**  
La page du dépôt présente le code, pas l’application. Télécharger avec
**Code > Download ZIP**, extraire, puis ouvrir `index.html`, ou utiliser le lien
du site web si une version en ligne est disponible.

**La page est vide ou les boutons ne fonctionnent pas.**  
Vérifier que le ZIP est complètement extrait et que tous les fichiers sont
restés ensemble. Ouvrir `index.html` dans un navigateur récent, avec JavaScript
activé.

**Mon graphe n’apparaît plus après une mise à jour ou un changement de dossier.**  
Cliquer sur **Ouvrir** et choisir la dernière sauvegarde JSON. Les données
automatiques ne sont pas transférées d’un emplacement à un autre.

**La copie d’image ou la pipette écran ne fonctionne pas.**  
Ces fonctions dépendent du navigateur et de ses permissions. Essayer Edge ou
Chrome ; pour récupérer le graphe, utiliser **PNG** ou **SVG**.

**Je veux installer une nouvelle version.**  
Enregistrer d’abord le document en JSON, télécharger et extraire la nouvelle
version dans un dossier séparé, puis y rouvrir le JSON. Garder l’ancienne copie
jusqu’à avoir vérifié que tout fonctionne.

**Si tu as une idée à rajouter ou un bug trouvé:** __
Créer un compte GitHub et ouvre un ticket.

## Données et confidentialité

Les graphes sont traités dans le navigateur. L’application ne les envoie pas
automatiquement dans le dépôt GitHub et ne fournit pas de sauvegarde partagée
entre utilisateurs.

Ne pas publier de graphes ou de captures contenant des données confidentielles.
L’auteur reste responsable du contenu des documents et images qu’il partage.

### Notes

Choisir l’outil **Note** ou appuyer sur **N**, puis cliquer à l’endroit voulu pour ajouter un commentaire. Les notes se déplacent par glisser-déposer ; double-cliquer dessus pour les modifier. Elles sont enregistrées dans le JSON et incluses dans les exports graphiques.


## License

This project is licensed under the [PolyForm Noncommercial License 1.0.0.]

Free for personal and non-commercial use.
Commercial use requires prior written permission from the author.

For commercial licensing inquiries, please contact:
[gilles.delatousche@outlook.com]


