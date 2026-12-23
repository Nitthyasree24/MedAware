'use strict';
/* Rules-based assistant grounded ONLY in the sample dataset.
   It never generates free text about medicines, so it cannot invent drug facts. */
const D = require('./data');

const EMERGENCY_RX = /(overdos|can'?t breathe|cannot breathe|difficulty breathing|trouble breathing|chest pain|swelling of (my |the )?(face|throat|tongue)|anaphyla|unconscious|not breathing|seizure|vomiting blood|coughing blood|suicid|self.?harm|kill myself|poison|took too (many|much))/i;
const NOTE = 'General educational information from the MEDAWARE sample dataset, not personal medical advice. Please check with a qualified doctor or pharmacist before starting, stopping, or changing any medicine.';

const sec = (title, tone, items) => ({ title, tone, items });

function drugInfo(d, intent) {
  const base = { type: 'drug', intent, medicine: { id: d.id, name: d.name, class: d.cls } };
  switch (intent) {
    case 'side':
      return { ...base, sections: [sec('Common (often mild)', 'common', d.common), sec('Serious or urgent: get medical help', 'serious', d.serious)] };
    case 'prec':
      return { ...base, sections: [sec('Common precautions', 'precaution', d.precautions), sec('Important warnings', 'warning', d.warnings)] };
    case 'seek':
      return { ...base, sections: [sec('Seek professional help if', 'serious', d.seek)] };
    case 'use':
      return { ...base, text: d.use, sections: [] };
    default:
      return { ...base, text: d.use, sections: [sec('Common side effects', 'common', d.common), sec('Serious or urgent: get medical help', 'serious', d.serious)] };
  }
}

function answer(question) {
  const base = { disclaimer_note: NOTE, data_status: 'sample' };
  if (EMERGENCY_RX.test(question)) {
    return { ...base, type: 'emergency', text: D.EMERGENCY, extra: 'If you are thinking about harming yourself, contact emergency services or a crisis line in your area now.' };
  }
  const t = D.norm(question);
  const drugs = D.findDrugsInText(question);

  const sideI = /side effect|adverse|reaction|effects/.test(t);
  const precI = /precaution|careful|warning|should i know|before (taking|using|i take)|avoid|safe to/.test(t);
  const seekI = /when (to|should).*(doctor|help|seek|worry)|see a doctor|urgent/.test(t);
  const useI = /used for|what is|what does|purpose|treat|what are .* for/.test(t);
  const interactWord = /interact|together|mix|combin|same time|along with|alongside|safe with|with each other|\bwith\b/.test(t);
  const intent = sideI ? 'side' : precI ? 'prec' : seekI ? 'seek' : useI ? 'use' : 'overview';

  if (!drugs.length) {
    let suggestion = null;
    for (const w of t.split(' ').filter(w => w.length >= 5)) {
      const s = D.suggestFor(w);
      if (s.length) { suggestion = D.shortName(s[0]); break; }
    }
    return { ...base, type: 'not_identified', verified: false,
      text: 'No medicine could be identified in the question, so the information could not be verified. The assistant does not guess.',
      suggestion, known_medicines: D.DRUGS.map(D.shortName) };
  }

  if (drugs.length >= 2 && (interactWord || (!sideI && !precI && !seekI && !useI))) {
    const use = drugs.slice(0, 3);
    const pairs = [];
    for (let i = 0; i < use.length; i++) for (let j = i + 1; j < use.length; j++) pairs.push(D.pairResult(use[i], use[j]));
    return { ...base, type: 'interaction', pairs, truncated: drugs.length > 3 };
  }
  if (drugs.length >= 2) {
    return { ...base, type: 'multi', answers: drugs.slice(0, 3).map(d => drugInfo(d, intent === 'overview' ? 'use' : intent)) };
  }

  const d = drugs[0];
  if (interactWord) {
    const hits = d.interactions.filter(i => i.keys.some(k => t.includes(k)));
    const fmt = i => ({ with: i.with, severity: i.severity, severity_label: D.SEVERITY[i.severity].label, note: i.note });
    return { ...base, type: hits.length ? 'specific_interaction' : 'drug_interactions',
      medicine: { id: d.id, name: d.name },
      interactions: (hits.length ? hits : d.interactions).map(fmt),
      caveat: 'If you meant a different medicine or product that is not shown, it could not be verified. This is not a complete list.' };
  }
  return { ...base, ...drugInfo(d, intent) };
}

module.exports = { answer };
