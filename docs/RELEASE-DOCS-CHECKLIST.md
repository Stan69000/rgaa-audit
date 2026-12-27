# Release Docs Checklist

Checklist à suivre pour chaque release afin de garder repo + site synchronisés.

## Source de vérité

- [ ] Mettre à jour `cli/scripts/coverage.js` puis lancer `npm run docs:coverage` (dossier `cli/`) : régénère `docs/RGAA-mapping.md` et `docs/rgaa-couverture.json`. Copier ce dernier dans `src/data/` du site lesingedunumerique.fr.
- [ ] Reporter les chiffres de la synthèse dans `README.md` (la page du site les lit dans `rgaa-couverture.json`).

## Version et commandes

- [ ] Vérifier la version CLI dans `cli/package.json`.
- [ ] Aligner la version affichée sur les pages du site (`/outils/rgaa-audit/`).
- [ ] Vérifier les exemples de commandes CLI (`README.md` + page du site).
- [ ] Vérifier que les commandes documentées existent toujours (`rgaa-audit`, `rgaa-fill-grid`).

## Artefacts et parcours utilisateur

- [ ] Vérifier que les artefacts générés sont documentés (JSON/HTML/CSV/vulgarisé/ODS/screenshots).
- [ ] Vérifier que le parcours public reste clair: home page, multipages, ODS, rapport vulgarisé.
- [ ] Vérifier la cohérence du message "pré-audit non certifiant" sur toutes les pages.

## Publication

- [ ] Ajouter une entrée datée dans `CHANGELOG.md`.
- [ ] CLI npm : pousser un tag `vX.Y.Z` identique à la version de `cli/package.json`. La CI prépare la version (`npm stage publish`), puis l'approuver avec la 2FA sur https://www.npmjs.com/settings/stanmonkey/staged-packages : rien n'est publié avant.
- [ ] Si `extension/` a changé : incrémenter `version` dans `extension/manifest.json`, lancer `npm run package:extension` (ou récupérer l'artefact CI) et téléverser le zip sur le Chrome Web Store.
- [ ] Relire les pages `/outils/rgaa-audit/` du site. `docs/` ne sert plus que les redirections et l’ancienne page de confidentialité, gardée tant que la fiche du Chrome Web Store y renvoie.
