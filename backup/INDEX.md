# Sauvegardes indicées de l'application Vinyle Collection

Ce dossier contient des copies de référence, numérotées par indice, des fichiers de l'application publiée sur GitHub Pages. Chaque indice fige l'état complet des fichiers texte de l'application au moment d'une publication.

## Table des indices

| Indice | Version | Date | Commit | Contenu |
| --- | --- | --- | --- | --- |
| 1 | 1.0.87 | 30 novembre 2026 | `0ac3774` | index.html (173 773 octets), sw.js (1 228 octets, cache vinyles-v88), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 2 | 1.0.88 | 30 novembre 2026 | `667d9e1` | index.html (173 773 octets), sw.js (1 228 octets, cache vinyles-v88), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 3 | 1.0.89 | 30 novembre 2026 | `9d94d1e` | index.html (174 351 octets), sw.js (1 228 octets, cache vinyles-v89), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 4 | 1.0.90 | 30 novembre 2026 | `0424cb3` | index.html (176 178 octets), sw.js (1 228 octets, cache vinyles-v90), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 5 | 1.0.91 | 30 novembre 2026 | `e30944c` | index.html (176 223 octets), sw.js (1 228 octets, cache vinyles-v91), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 6 | 1.0.92 | 1er décembre 2026 | `ad1c896` | index.html (176 617 octets), sw.js (1 228 octets, cache vinyles-v92), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 7 | 1.0.93 | 1er décembre 2026 | `0f923c7` | index.html (177 081 octets), sw.js (1 228 octets, cache vinyles-v93), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 8 | 1.0.94 | 1er décembre 2026 | `1f446d9` | index.html (177 531 octets), sw.js (1 228 octets, cache vinyles-v94), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 9 | 1.0.95 | 1er décembre 2026 | `b8f8566` | index.html (177 670 octets), sw.js (1 228 octets, cache vinyles-v95), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 10 | 1.0.96 | 1er décembre 2026 | `6721a25` | index.html (177 709 octets), sw.js (1 228 octets, cache vinyles-v96), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 11 | 1.0.97 | 2 décembre 2026 | `23777f3` | index.html (178 794 octets), sw.js (1 228 octets, cache vinyles-v97), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 12 | 1.0.98 | 2 décembre 2026 | `3ce0edc` | index.html (179 235 octets), sw.js (1 228 octets, cache vinyles-v98), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 13 | 1.0.99 | 2 décembre 2026 | `e1c2cda` | index.html (179 445 octets), sw.js (1 228 octets, cache vinyles-v99), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 14 | 1.0.100 | 2 décembre 2026 | `7d51538` | index.html (179 493 octets), sw.js (1 229 octets, cache vinyles-v100), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 15 | 1.0.101 | 2 décembre 2026 | `8c3e56b` | index.html (184 368 octets), sw.js (1 229 octets, cache vinyles-v101), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 16 | 1.0.102 | 2 décembre 2026 | `db091a2` | index.html (187 742 octets), sw.js (1 229 octets, cache vinyles-v102), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |
| 17 | 1.0.103 | 2 décembre 2026 | `25253ad` | index.html (187 791 octets), sw.js (1 229 octets, cache vinyles-v103), manifest.webmanifest (520 octets), favicon.svg (1 434 octets) |

Note : à compter de la version 1.0.88, le numéro de version et le numéro de cache sont alignés (version 1.0.NN, cache vinyles-vNN) et avancent de concert à chaque publication.

## Contenu d'un indice

- `index.html` : l'application complète (HTML, CSS et JavaScript dans un seul fichier).
- `sw.js` : service worker de la version correspondante.
- `manifest.webmanifest` : manifeste PWA.
- `favicon.svg` : icône vectorielle.

Les icônes binaires (`icon-192.png`, `icon-512.png`) n'ont jamais été modifiées depuis la publication initiale ; elles ne sont pas dupliquées ici et restent disponibles à la racine du dépôt.

## Procédure de restauration

1. Copier les fichiers de l'indice choisi à la racine du dépôt (chemins identiques).
2. Incrémenter le numéro de cache dans `sw.js` (`vinyles-vNN`) afin de forcer la mise à jour chez les utilisateurs.
3. Publier sur la branche `main` : GitHub Pages déploie automatiquement.

## Historique complet

L'historique Git de la branche `main` conserve également toutes les révisions de tous les fichiers, y compris binaires ; les indices de ce dossier fournissent un accès direct et documenté aux états de référence.
