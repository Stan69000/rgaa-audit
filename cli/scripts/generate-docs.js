// Régénère docs/RGAA-mapping.md et docs/rgaa-couverture.json
// à partir de scripts/coverage.js et du référentiel officiel (extension/shared/rgaa-criteria.js).
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { COVERAGE } = require('./coverage');
const { RGAA_CRITERIA, RGAA_TOPICS, RGAA_VERSION } = require('../../extension/shared/rgaa-criteria.js');

const ROOT = path.join(__dirname, '..', '..');
const LEVELS = {
  auto: { icon: '✅', label: 'Automatisé' },
  partial: { icon: '⚠️', label: 'Partiel' },
  manual: { icon: '❌', label: 'Manuel' },
};
const WHERE = { dom: 'CLI + extension', cli: 'CLI (simulation)', both: 'CLI + extension (+ simulation CLI)' };

function summarize(ids) {
  const counts = { auto: 0, partial: 0, manual: 0 };
  ids.forEach((id) => { counts[COVERAGE[id].level]++; });
  return counts;
}

/** Cellule de tableau Markdown : antislashs puis barres verticales échappés. */
function mdCell(text) {
  return String(text).replace(/\\/g, '\\\\').replace(/\|/g, '\\|');
}

function pct(n, total) {
  return `${((n / total) * 100).toFixed(1)} %`;
}

function buildMarkdown() {
  const ids = Object.keys(RGAA_CRITERIA);
  const total = ids.length;
  const counts = summarize(ids);
  const lines = [
    `# RGAA ${RGAA_VERSION} — couverture de l’outil, critère par critère`,
    '',
    '> Pré-audit automatique selon le RGAA 4.1.2, développé par l\'association Le Singe Du Numérique : un point de départ pour prioriser les corrections. La conformité se confirme ensuite par un audit humain (voir [DISCLAIMER.md](../DISCLAIMER.md)).',
    '',
    '_Fichier généré par `npm run docs:coverage` (dossier `cli/`) à partir de `cli/scripts/coverage.js`. Ne pas modifier à la main : un test vérifie que ce tableau correspond au code._',
    '',
    'Légende :',
    '- ✅ **Automatisé** : l’outil détecte de façon fiable des non-conformités sur ce critère. Une partie du critère peut rester à vérifier à la main.',
    '- ⚠️ **Partiel** : l’outil remonte des indices « à vérifier » ou ne contrôle qu’une petite partie du critère.',
    '- ❌ **Manuel** : jugement humain nécessaire (sens, pertinence, usage réel).',
    '',
    'Les règles s’exécutent dans un moteur unique (`extension/shared/rgaa-rules.js`) partagé par la CLI et l’extension. La colonne « Où » précise les contrôles qui demandent la simulation Playwright de la CLI (clavier, zoom, 320 px…).',
    '',
    '## Synthèse',
    '',
    '| Niveau | Critères | Part |',
    '|---|---|---|',
    `| ✅ Automatisé | ${counts.auto} | ${pct(counts.auto, total)} |`,
    `| ⚠️ Partiel | ${counts.partial} | ${pct(counts.partial, total)} |`,
    `| ❌ Manuel | ${counts.manual} | ${pct(counts.manual, total)} |`,
    `| **Total** | **${total}** | |`,
    '',
  ];
  for (const [topic, title] of Object.entries(RGAA_TOPICS)) {
    lines.push(`## Thème ${topic} — ${title}`, '', '| Critère | Intitulé | Couverture | Où | Ce qui est contrôlé |', '|---|---|---|---|---|');
    ids.filter((id) => id.split('.')[0] === topic).forEach((id) => {
      const c = COVERAGE[id];
      const level = LEVELS[c.level];
      lines.push(`| ${id} | ${mdCell(RGAA_CRITERIA[id])} | ${level.icon} ${level.label} | ${c.where ? WHERE[c.where] : '—'} | ${mdCell(c.note || '—')} |`);
    });
    lines.push('');
  }
  return { markdown: lines.join('\n'), counts, total };
}

/** Données de https://lesingedunumerique.fr/outils/rgaa-audit/criteres/, à copier dans src/data/ du site. */
function buildCoverageJson() {
  const ids = Object.keys(RGAA_CRITERIA);
  return {
    version: RGAA_VERSION,
    compte: summarize(ids),
    themes: Object.entries(RGAA_TOPICS).map(([topic, titre]) => ({
      n: Number(topic),
      titre,
      criteres: ids.filter((id) => id.split('.')[0] === topic).map((id) => ({
        id,
        intitule: RGAA_CRITERIA[id],
        niveau: COVERAGE[id].level,
        note: COVERAGE[id].note || null,
      })),
    })),
  };
}

if (require.main === module) {
  const { markdown, counts, total } = buildMarkdown();
  fs.writeFileSync(path.join(ROOT, 'docs', 'RGAA-mapping.md'), `${markdown}\n`);
  fs.writeFileSync(path.join(ROOT, 'docs', 'rgaa-couverture.json'), `${JSON.stringify(buildCoverageJson(), null, 1)}\n`);
  console.log(`docs/RGAA-mapping.md et docs/rgaa-couverture.json régénérés — auto ${counts.auto}, partiel ${counts.partial}, manuel ${counts.manual} / ${total}`);
}

module.exports = { buildMarkdown, buildCoverageJson, summarize };
