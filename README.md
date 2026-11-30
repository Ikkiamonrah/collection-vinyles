# Vinyle Collection

Application web progressive (PWA) de gestion de collection de vinyles et de wishlist. Fonctionne sur mobile et ordinateur, entièrement dans le navigateur. Toutes vos données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/collection-vinyles](https://ikkiamonrah.github.io/collection-vinyles/)**

## Fonctionnalités

### Collection
- Fiches complètes : artiste, titre, année, format, état, genre, code-barres, prix, notes, liste des titres et pochette
- Vues compacte, mosaïque et détaillée, avec groupement par artiste
- Tri (artiste, année, note) et filtres (format, état, genre)
- Notes de 1 à 5 étoiles et coups de cœur
- Recherche instantanée et mode Surprise (vinyle aléatoire)
- Suivi des prêts (personne à qui un vinyle est prêté)

### Ajout de vinyles
- Recherche par artiste et titre via Discogs, ou saisie manuelle
- Identification de la pochette par IA (reconnaissance d'image)
- Renseignement automatique de la pochette, de l'année et du genre
- Saisie par lot pour enregistrer plusieurs vinyles à la suite

### Wishlist
- Suivi des albums recherchés, avec prix indicatifs
- Bouton d'ajout direct depuis les suggestions
- Partage de la wishlist en texte

### Statistiques
- Top artistes, répartition par genre, par décennie et par format
- Albums mieux notés (top 10, coups de cœur en tête de liste)
- Valeur estimée de la collection, globale et par genre (via Discogs)
- Bouton d'estimation automatique des prix de toute la collection

### Suggestions d'achat
- Si une clé IA (Mistral AI ou Gemini) est configurée : cinq propositions générées par l'IA à partir de vos goûts (genres, artistes, coups de cœur), avec justification, absentes de votre collection et de votre wishlist
- Sinon : suggestions classiques construites à partir d'iTunes, Discogs et MusicBrainz
- Pochettes affichées automatiquement sur chaque suggestion

### Assistant IA
- Posez des questions sur votre collection (combien de disques, valeur, artistes les plus présents, que faire écouté ce soir)
- Réponses générées uniquement à partir de vos données locales

### Réglages
- Jeton Discogs, clé Mistral AI et clé Gemini (facultatifs, stockés uniquement sur l'appareil, avec bouton de test)
- Devise des prix (EUR, USD, GBP, CHF, CAD) avec conversion automatique
- Thème sombre, clair ou selon le système
- Export de la collection et de la wishlist en JSON, CSV et XLSX, et import de sauvegarde
- Interface adaptative : smartphone, tablette ou ordinateur, en portrait comme en paysage (barre latérale sur ordinateur et en paysage mobile, listes et statistiques sur deux colonnes sur grands ecrans)

## Installation

1. Ouvrez l'adresse de l'application dans votre navigateur.
2. Ajoutez-la à votre écran d'accueil : elle s'installe comme une application et fonctionne hors connexion.

## Confidentialité

- Vos données (collection, wishlist, réglages) sont enregistrées dans le stockage local de votre navigateur et ne quitte jamais votre appareil.
- Aucune donnée n'est envoyée à un serveur tiers, sauf aux services que vous configurez : API Discogs (recherche et estimation des prix), API Mistral AI et Gemini (assistant et suggestions), ainsi que les services de pochettes (iTunes, MusicBrainz, Cover Art Archive).
- Pensez à exporter régulièrement une sauvegarde JSON depuis les Réglages.

## Structure du dépôt

- `index.html` : l'application complète (HTML, CSS et JavaScript dans un seul fichier)
- `sw.js` : service worker assurant le cache et le fonctionnement hors connexion
- `manifest.webmanifest`, `favicon.svg`, `icon-192.png`, `icon-512.png` : manifeste et icônes PWA

## Version

Version actuelle : 1.0.88

Publiée sur GitHub Pages depuis la branche `main`.
