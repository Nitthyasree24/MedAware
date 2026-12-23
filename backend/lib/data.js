'use strict';
/* Loads the sample database and provides name matching + interaction lookup.
   DEMO DATA ONLY: not clinically reviewed. */
const fs = require('fs');
const path = require('path');

const DB = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'database', 'medicines.json'), 'utf8'));
const DRUGS = DB.medicines;
const SEVERITY = DB.severity_levels;

const DISCLAIMER = 'MEDAWARE provides general medical information for educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional before starting, stopping, or changing medication.';
const EMERGENCY = 'If you think you or someone else is having a medical emergency, or may have taken too much of a medicine, contact your local emergency medical services right away (for example 911 in the US and Canada, 112 in the EU, 999 in the UK, 000 in Australia) or seek immediate medical attention.';

const norm = s => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const shortName = d => d.name.split(' (')[0];
const byId = id => DRUGS.find(d => d.id === id) || null;

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

function suggestFor(q) {
  const t = norm(q);
  const out = [];
  DRUGS.forEach(d => {
    let best = 99;
    d.aliases.forEach(a => { best = Math.min(best, lev(t, a)); });
    if (best <= Math.max(2, Math.floor(t.length / 4))) out.push({ d, best });
  });
  return out.sort((x, y) => x.best - y.best).map(x => x.d);
}

/* Returns { drug } or { suggestions } (never guesses). */
function findDrug(query) {
  const q = norm(query);
  if (!q) return { suggestions: [] };
  const exact = DRUGS.find(d => d.aliases.includes(q));
  if (exact) return { drug: exact };
  if (q.length >= 3) {
    const starts = DRUGS.filter(d => d.aliases.some(a => a.startsWith(q)));
    if (starts.length === 1) return { drug: starts[0] };
  }
  return { suggestions: suggestFor(q) };
}

function findDrugsInText(text) {
  const t = ' ' + norm(text) + ' ';
  const found = [];
  DRUGS.forEach(d => {
    let idx = -1;
    d.aliases.forEach(a => {
      const i = t.indexOf(' ' + a + ' ');
      if (i >= 0 && (idx < 0 || i < idx)) idx = i;
    });
    if (idx >= 0) found.push({ d, idx });
  });
  return found.sort((a, b) => a.idx - b.idx).map(x => x.d);
}

const pairKey = (a, b) => [a, b].sort().join('+');
const PAIRS = new Map(DB.interaction_pairs.map(p => [pairKey(p.a, p.b), p]));

function pairResult(a, b) {
  const p = PAIRS.get(pairKey(a.id, b.id));
  const sev = p ? p.severity : 'none';
  return {
    medicines: [a.id, b.id],
    names: [shortName(a), shortName(b)],
    status: p ? 'interaction_recorded' : 'no_record_in_dataset',
    severity: sev,
    severity_label: SEVERITY[sev].label,
    severity_description: SEVERITY[sev].desc,
    possible_interaction: p ? p.possible : null,
    effects: p ? p.effects : [],
    precautions: p ? p.precautions : [],
    note: p ? null : 'No entry for this pair in the sample dataset. This does not mean the combination is safe. Ask a pharmacist.'
  };
}

/* inputs: array of user-typed names */
function checkInteractions(inputs) {
  const identified = [];
  const unidentified = [];
  const seen = new Set();
  inputs.forEach(raw => {
    const r = findDrug(raw);
    if (r.drug) {
      if (!seen.has(r.drug.id)) { seen.add(r.drug.id); identified.push({ input: raw, id: r.drug.id, name: shortName(r.drug), drug: r.drug }); }
    } else {
      unidentified.push({ input: raw, suggestions: r.suggestions.slice(0, 3).map(s => ({ id: s.id, name: shortName(s) })) });
    }
  });
  const pairs = [];
  for (let i = 0; i < identified.length; i++) {
    for (let j = i + 1; j < identified.length; j++) pairs.push(pairResult(identified[i].drug, identified[j].drug));
  }
  pairs.sort((x, y) => SEVERITY[y.severity].n - SEVERITY[x.severity].n);
  return {
    identified: identified.map(({ input, id, name }) => ({ input, id, name })),
    unidentified,
    overall_severity: pairs.length ? pairs[0].severity : null,
    pairs
  };
}

module.exports = { DB, DRUGS, SEVERITY, DISCLAIMER, EMERGENCY, norm, shortName, byId, findDrug, findDrugsInText, suggestFor, pairResult, checkInteractions };
