# Vinyle Collection

Application web progressive (PWA) de gestion de collection de vinyles et de wishlist. Fonctionne sur mobile et ordinateur, entièrement dans le navigateur. Toutes vos données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/collection-vinyles](https://ikkiamonrah.github.io/collection-vinyles/)**

## Fonctionnalités

### Collection
- Fiches complètes : artiste, titre, année, format, état (avec précision du défaut pour un état « Usé, bruits de surface »), genre, code-barres, prix, notes personnelles, liste des titres et pochette
- Vues compacte, détaillée, mosaïque et groupes par artiste (en-têtes repliables)
- Tris : récents, artiste, année, format, prix, note ; filtres : format, état, genre, coups de cœur
- Notes de 1 à 5 étoiles et coups de cœur
- Recherche instantanée (artiste, titre, code-barres, année, format, genre, notes)
- Suivi des prêts (personne à qui un vinyle est prêté)
- Export de la collection en texte (partage du système, copie dans le presse-papiers ou fichier)
- Mode Surprise : vinyle tiré au sort dans la liste affichée
- Liens d'achat sur chaque fiche : Discogs, Fnac, Cdiscount, eBay, Amazon, Leboncoin

### Ajout de vinyles
- Menu d'ajout : à la collection, à la wishlist, ou saisie par lot pour enregistrer plusieurs vinyles à la suite
- Scan de code-barres par la caméra : détection native (BarcodeDetector) avec décodeur intégré de secours, lampe torche, pré-remplissage automatique de la fiche, contrôle anti-doublon et mémoire des pochettes déjà identifiées par code-barres ; le scan peut alimenter directement la wishlist
- Recherche par artiste et titre via Discogs, ou saisie manuelle
- Photographie de la pochette avec recadrage (rotation et zoom)
- Identification de la pochette : par OCR exécuté sur l'appareil (Tesseract, choix parmi plusieurs candidates) ou par IA (Mistral)
- Renseignement automatique de la pochette, de l'année, du genre et de la liste des titres via Discogs

### Wishlist
- Suivi des albums recherchés, avec prix indicatif et estimation du meilleur prix via Discogs
- Tris et filtres, vues compacte, détaillée, mosaïque et groupes par artiste
- Conversion d'un souhait en vinyle de collection en une seule action
- Partage de la wishlist en texte (partage du système ou copie dans le presse-papiers)
- Liens d'achat identiques à ceux de la collection
- Ajout direct depuis les suggestions d'achat

### Statistiques
- Top artistes, répartition par genre, par décennie et par format
- Albums les mieux notés (top 10, coups de cœur en tête de liste)
- Valeur estimée de la collection, globale et par genre (via Discogs)
- Bouton d'estimation automatique des prix de toute la collection
- Statistiques interactives : un appui sur un artiste, un genre, une décennie ou un format filtre la collection en conséquence (pastille de filtre au-dessus de la liste, révocable d'un appui)

### Suggestions d'achat
- Si une clé IA (Mistral AI ou Gemini) est configurée : cinq propositions générées par l'IA à partir de vos goûts (genres, artistes, coups de cœur), avec justification, absentes de votre collection et de votre wishlist
- Sinon : suggestions classiques construites à partir d'iTunes, Discogs et MusicBrainz
- Pochettes affichées automatiquement sur chaque suggestion et ajout direct à la wishlist

### Assistant IA
- Posez des questions sur votre collection : conseils d'écoute, prêts en cours, valeur par genre, artistes les plus collectionnés, ajouts de l'année, albums les mieux notés, coups de cœur
- Réponses générées uniquement à partir de vos données locales, avec historique de conversation et sept suggestions de questions rapides

### Réglages
Le menu est organisé de haut en bas : thème, jeton Discogs, assistant IA, devise, import/export, synchronisation GitHub (champs propriétaire/dépôt/fichier/jeton, récupération automatique à l'ouverture), application, réinitialisation.
- Thème sombre, clair ou selon le système
- Jeton Discogs (facultatif, stocké uniquement sur l'appareil, avec bouton de test)
- Assistant IA au choix dans un menu déroulant (Mistral AI ou Gemini) : sélection du client, saisie de la clé et test ; la clé du client choisi reste stockée uniquement sur l'appareil
- Devise des prix (EUR, USD, GBP, CHF, CAD) avec conversion automatique au taux du jour
- Export de la sauvegarde complète en JSON (fichier sav_vinyles_collection_aaaa-mm-jj.json), export en CSV et en classeur Excel (XLSX), incluant la note, les coups de cœur, les prêts et les prix ; l'import CSV restitue ces champs
- Import d'une sauvegarde JSON (remplacement après confirmation) et import CSV ajoutant des vinyles depuis Discogs ou un tableur
- Synchronisation GitHub : trame à champs séparés (propriétaire, dépôt des données, fichier, jeton d'accès personnel stocké uniquement sur l'appareil), envoi et récupération manuels, option « Récupérer à l'ouverture » pour synchroniser automatiquement la collection et la wishlist au démarrage, et ligne « Dernier envoi » horodatée
- Réinitialisation : bouton rouge « Effacer toutes les données » supprimant définitivement la collection, la wishlist et tous les réglages associés de l'appareil (opération irréversible, après confirmation)
- Bouton d'installation de l'application sur l'écran d'accueil

### Interface
- Application installable, fonctionne hors connexion
- Interface adaptative : smartphone, tablette ou ordinateur, en portrait comme en paysage (barre latérale sur ordinateur et en paysage mobile, listes sur deux colonnes et statistiques en colonnes compactes sans zones vides sur grands écrans, tuiles réparties uniformément en paysage, retours visuels au survol avec une souris) ; en mode ordinateur et paysage mobile, le bouton d'export de la collection et de la wishlist est intégré au bandeau des vues et filtres

## Installation

1. Ouvrez l'adresse de l'application dans votre navigateur.
2. Ajoutez-la à votre écran d'accueil : elle s'installe comme une application et fonctionne hors connexion.

## Confidentialité

- Vos données (collection, wishlist, réglages) sont enregistrées dans le stockage local de votre navigateur et ne quittent jamais votre appareil.
- L'OCR des pochettes est exécuté sur votre appareil ; les photographies ne sont envoyées à un service tiers que si vous utilisez l'identification par IA (API Mistral).
- Aucune autre donnée n'est envoyée à un serveur tiers, sauf aux services que vous configurez : API Discogs (recherche, liste des titres et estimation des prix), API Mistral AI et Gemini (assistant, suggestions et identification de pochettes), ainsi que les services de pochettes (iTunes, MusicBrainz, Cover Art Archive).
- Pensez à exporter régulièrement une sauvegarde JSON depuis les Réglages.

## Structure du dépôt

- `index.html` : l'application complète (HTML, CSS et JavaScript dans un seul fichier)
- `sw.js` : service worker assurant le cache et le fonctionnement hors connexion
- `manifest.webmanifest`, `favicon.svg`, `icon-192.png`, `icon-512.png` : manifeste et icônes PWA
- `backup/` : sauvegardes indicées de l'application ; la table des indices se trouve dans `backup/INDEX.md`

## Version

Version actuelle : 1.0.114

Le numéro de version et le numéro de cache du service worker sont alignés (version 1.0.114, cache vinyles-1.0.114) et s'incrémentent de concert à chaque publication.

Publiée sur GitHub Pages depuis la branche `main`.
