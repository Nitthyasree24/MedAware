'use strict';
/* Proxy to the public openFDA drug label API (https://open.fda.gov/apis/drug/label/).
   Returns the label's own text, trimmed. Nothing is paraphrased or invented. */
const URL_BASE = 'https://api.fda.gov/drug/label.json';
const TTL_MS = 60 * 60 * 1000;
const cache = new Map();

const clip = arr => (Array.isArray(arr) && arr[0] ? String(arr[0]).slice(0, 2500) : null);

async function fetchJson(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const headers = {};
    const res = await fetch(url + (process.env.OPENFDA_API_KEY ? '&api_key=' + encodeURIComponent(process.env.OPENFDA_API_KEY) : ''), { signal: ctrl.signal, headers });
    if (res.status === 404) return null;
    if (!res.ok) { const e = new Error('openFDA returned ' + res.status); e.upstream = true; throw e; }
    return await res.json();
  } catch (err) {
    if (err.upstream) throw err;
    const e = new Error('openFDA is unreachable'); e.upstream = true; throw e;
  } finally { clearTimeout(timer); }
}

async function lookup(name) {
  const key = name.toLowerCase();
  const hit = cache.get(key);
  if (hit && Date.now() - hit.t < TTL_MS) return hit.v;

  let result = null;
  for (const field of ['openfda.generic_name', 'openfda.brand_name']) {
    const data = await fetchJson(`${URL_BASE}?search=${encodeURIComponent(`${field}:"${name}"`)}&limit=1`);
    const r = data && data.results && data.results[0];
    if (r) {
      result = {
        found: true,
        source: 'openFDA drug label (FDA structured product labeling)',
        brand_name: (r.openfda && r.openfda.brand_name && r.openfda.brand_name[0]) || null,
        generic_name: (r.openfda && r.openfda.generic_name && r.openfda.generic_name[0]) || null,
        label_effective_time: r.effective_time || null,
        indications_and_usage: clip(r.indications_and_usage),
        boxed_warning: clip(r.boxed_warning),
        warnings: clip(r.warnings) || clip(r.warnings_and_cautions),
        adverse_reactions: clip(r.adverse_reactions),
        drug_interactions: clip(r.drug_interactions),
        note: 'Raw label text, shortened to 2,500 characters per section. It is written for clinicians and may be US-specific.'
      };
      break;
    }
  }
  if (!result) result = { found: false, message: 'MEDAWARE could not verify label information for this name.' };
  cache.set(key, { t: Date.now(), v: result });
  return result;
}

module.exports = { lookup };
