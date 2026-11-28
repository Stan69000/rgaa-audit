# @rgaa-audit/cli

Pré-audit d'accessibilité **RGAA 4.1.2** en ligne de commande, avec Playwright.

> Outil de pré-audit : il repère des non-conformités fréquentes pour prioriser les corrections. Il ne délivre pas de conformité légale, qui se confirme par un audit humain.

Développé par l'association Le Singe Du Numérique. Code source, extension Chrome et documentation complète : [github.com/Stan69000/rgaa-audit](https://github.com/Stan69000/rgaa-audit).

## Installation

Node.js 20 ou plus.

```bash
npm install -g @rgaa-audit/cli
npx playwright install chromium
```

## Utilisation

Audit d'une page, avec un rapport JSON et un rapport HTML vulgarisé :

```bash
rgaa-audit https://mon-site.fr -o json -s ./rapport.json \
  --vulgarized-save ./rapport-vulgarise.html
```

Audit de plusieurs pages :

```bash
rgaa-audit https://mon-site.fr --depth 8 -o json -s ./rapport.json
```

Suivi des régressions en CI : le code de sortie vaut 1 uniquement s'il apparaît de nouvelles non-conformités par rapport à l'audit de référence.

```bash
rgaa-audit https://mon-site.fr -d 8 -o json -s ./rapport.json \
  --baseline ./rapport-precedent.json --fail-on-new
```

Pré-remplissage de la grille d'audit ODS officielle :

```bash
rgaa-fill-grid --report ./p01.json --report ./p02.json \
  --template ./rgaa4.1.2.modele-de-grille-d-audit.ods \
  --output ./rgaa-grille-prefill.ods
```

Toutes les options : `rgaa-audit --help`.

## Lire les résultats

| Statut | Signification |
|---|---|
| `NC` | Non-conformité probable, détectée de façon fiable. |
| `NT` | À vérifier : indice heuristique ou contrôle manuel requis. |
| `C` | Conforme sur l'échantillon testé. |
| `NA` | Non applicable. |

Le score ne compte que les critères tranchés automatiquement : `C / (C + NC)`. Ce n'est pas un taux de conformité RGAA.

## Licence

MIT
