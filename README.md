# Vinyle Collection

Application web progressive (PWA) de gestion de collection de vinyles et de wishlist. Sans serveur ni dépendance : toutes les données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/collection-vinyles](https://ikkiamonrah.github.io/collection-vinyles/)**

## Fonctionnalités

- Fiches complètes : artiste, titre, année, format, état, genre, code-barres, prix, notes personnelles, liste des titres et pochette
- Vues compacte, détaillée, mosaïque et groupes par artiste (en-têtes repliables) ; tris (récents, artiste, année, format, prix, note) et filtres (format, état, genre, coups de cœur) ; recherche instantanée
- Notes de 1 à 5 étoiles, coups de cœur, suivi des prêts, mode Surprise (vinyle tiré au sort), export de la collection en texte
- Liens d'achat sur chaque fiche : Discogs, Fnac, Cdiscount, eBay, Amazon, Leboncoin
- Ajout à la collection, à la wishlist ou par lot ; scan de code-barres par la caméra (détection native avec décodeur de secours, lampe torche, pré-remplissage, contrôle anti-doublon)
- Identification de la pochette : zone de pochette cliquable avec recadrage, bouton unique « Identifier cet album » (IA Mistral ou lecture du texte sur l'appareil), renseignement automatique de l'année, du genre et des titres via Discogs
- Wishlist : albums recherchés avec prix indicatif et meilleur prix estimé via Discogs, conversion d'un souhait en vinyle de collection en une action, partage en texte
- Statistiques interactives : top artistes, répartitions par genre, décennie et format, albums les mieux notés, valeur estimée globale et par genre, filtre de la collection d'un appui sur un critère
- Suggestions d'achat : cinq propositions par IA à partir de vos goûts si une clé est configurée, sinon suggestions classiques via iTunes, Discogs et MusicBrainz, ajout direct à la wishlist
- Assistant IA : questions sur votre collection, réponses générées uniquement à partir de vos données locales, historique de conversation
- Réglages : thème, jeton Discogs, assistant IA, devise avec conversion au taux du jour, export JSON, CSV et Excel, import, synchronisation GitHub, réinitialisation
- Application installable, fonctionne hors connexion, interface adaptative smartphone, tablette et ordinateur, notifications et confirmations internes, carte de mise à jour avec bouton Recharger, fermeture des fenêtres par la touche Échap

## Historique des mises à jour

Seules les deux dernières mises à jour sont conservées ici pour simplifier la lecture.

- 1.1.2 : fiche d'enregistrement resserrée : pochette cliquable à la place des deux boutons photo, bouton unique d'identification affiché seulement lorsqu'une pochette est présente, remplissage automatique et détails en sections repliables, notation en dernière position et bouton Enregistrer unique pleine largeur
- 1.1.1 : fiches d'enregistrement allégées : pochette, reconnaissance et recherche automatique regroupées dans une section repliable après les champs principaux ; barre de statistiques au rayon harmonisé

## Installation

1. Ouvrez l'adresse de l'application dans votre navigateur.
2. Ajoutez-la à votre écran d'accueil : elle s'installe comme une application et fonctionne hors connexion.

## Sauvegarde des données

- Les données sont enregistrées dans le stockage local du navigateur, par appareil ; l'application fonctionne intégralement hors ligne.
- Export de la sauvegarde complète en JSON, export en CSV et en classeur Excel (note, coups de cœur, prêts et prix inclus), import JSON et import CSV depuis les Réglages.
- Synchronisation GitHub : envoi et récupération manuels, récupération automatique à l'ouverture, sauvegarde automatique toutes les 5 minutes, jeton stocké uniquement sur l'appareil.
- Pensez à exporter régulièrement une sauvegarde JSON depuis les Réglages.

## Structure du dépôt

- `index.html` : l'application complète (HTML, CSS et JavaScript dans un seul fichier)
- `sw.js` : service worker assurant le cache et le fonctionnement hors connexion
- `manifest.webmanifest`, `favicon.svg`, `icon-192.png`, `icon-512.png` : manifeste et icônes PWA
- `vinyle-collection.html` : page secondaire conservée à la racine du dépôt
- `backup/` : sauvegardes indicées de l'application ; la table des indices se trouve dans `backup/INDEX.md`

## Confidentialité

- Vos données (collection, wishlist, réglages) sont enregistrées dans le stockage local de votre navigateur et ne quittent jamais votre appareil.
- L'OCR des pochettes est exécuté sur votre appareil ; les photographies ne sont envoyées à un service tiers que si vous utilisez l'identification par IA.
- Aucune autre donnée n'est envoyée à un serveur tiers, sauf aux services que vous configurez : API Discogs (recherche et estimation des prix), API Mistral AI et Gemini (assistant, suggestions, identification), services de pochettes (iTunes, MusicBrainz, Cover Art Archive), et GitHub (synchronisation des sauvegardes).

## Avertissement

Les prix et les valeurs affichés proviennent d'estimations Discogs converties dans votre devise au taux du jour : ils sont indicatifs et ne garantissent aucune transaction.
