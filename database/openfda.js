/* Optional: fetch REAL label text from openFDA for any medicine (public, no key required for light use).
   Endpoint: https://api.fda.gov/drug/label.json
   Returns raw label sections exactly as published. Do not paraphrase them into new claims. */
async function fetchOpenFdaLabel(name){
  const base = "https://api.fda.gov/drug/label.json";
  const fields = ["openfda.generic_name","openfda.brand_name"];
  for (const f of fields){
    const url = `${base}?search=${encodeURIComponent(`${f}:"${name}"`)}&limit=1`;
    const res = await fetch(url);
    if (res.status === 404) continue;          // no match for this field
    if (!res.ok) throw new Error("openFDA request failed: " + res.status);
    const r = (await res.json()).results?.[0];
    if (!r) continue;
    return {
      source: "openFDA drug label (FDA SPL)",
      brand: r.openfda?.brand_name?.[0] || null,
      generic: r.openfda?.generic_name?.[0] || null,
      indications: r.indications_and_usage?.[0] || null,
      boxedWarning: r.boxed_warning?.[0] || null,
      warnings: r.warnings?.[0] || r.warnings_and_cautions?.[0] || null,
      adverseReactions: r.adverse_reactions?.[0] || null,
      drugInteractions: r.drug_interactions?.[0] || null,
      effectiveTime: r.effective_time || null
    };
  }
  return null; // not found: tell the user the information could not be verified
}
