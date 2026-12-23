/* MEDAWARE frontend. Talks to the backend API (same origin): /api/medicines, /api/interactions, /api/chat.
   DEMO DATA ONLY: all medicine content comes from the server's sample dataset. */
(function(){
"use strict";

const DISCLAIMER="MEDAWARE provides general medical information for educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional before starting, stopping, or changing medication.";
const EMERGENCY="If you think you or someone else is having a medical emergency, or may have taken too much of a medicine, contact your local emergency medical services right away (for example 911 in the US and Canada, 112 in the EU, 999 in the UK, 000 in Australia) or seek immediate medical attention.";

/* Display config for severity levels (the data itself comes from the API) */
const SEVERITY={
  none:{label:"None recorded",n:0,desc:"No interaction found in the demo dataset. This is not a guarantee that the combination is safe."},
  minor:{label:"Minor",n:1,desc:"Limited significance for most people. Awareness or monitoring may be enough."},
  moderate:{label:"Moderate",n:2,desc:"May need monitoring, a change in timing or dose, or an alternative. Check with a pharmacist or doctor."},
  major:{label:"Major",n:3,desc:"Can cause serious harm. Usually avoided, or combined only under close medical supervision."}
};

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const icon=(id,cls="")=>`<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const shortName=d=>d.name.split(" (")[0];
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ul=(items,cls="bul")=>`<ul class="${cls}">${items.map(i=>`<li>${esc(i)}</li>`).join("")}</ul>`;

/* ---------- API ---------- */
async function api(path,opts){
  const res=await fetch("/api"+path,opts);
  let data=null; try{ data=await res.json(); }catch(e){}
  return {ok:res.ok,status:res.status,data};
}
const postJson=(path,body)=>api(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
function serverDownHTML(){
  return `<div class="alert reveal" role="alert"><h2>${icon("alertc")} Can’t reach the MEDAWARE server</h2><p>This website needs its backend. Start it with <strong>node medaware-all-in-one.js</strong> (or <strong>node server.js</strong> inside the <strong>backend</strong> folder) and open <strong>http://localhost:3000</strong> in your browser.</p><p style="margin-bottom:0">Opening index.html directly from a folder will not work.</p></div>`;
}
function errorHTML(msg){
  return `<div class="alert reveal" role="alert"><h2>${icon("alertc")} Something went wrong</h2><p style="margin-bottom:0">${esc(msg||"The request could not be completed. Please try again.")}</p></div>`;
}

/* ---------- medicine catalog (names only; content comes from the API) ---------- */
let CATALOG=[];
function lev(a,b){
  const m=a.length,n=b.length; if(!m) return n; if(!n) return m;
  let prev=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=m;i++){
    const cur=[i];
    for(let j=1;j<=n;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    prev=cur;
  }
  return prev[n];
}
function suggestFor(q){
  const t=norm(q); const out=[];
  CATALOG.forEach(d=>{
    let best=99; d.aliases.forEach(a=>{best=Math.min(best,lev(t,a))});
    if(best<=Math.max(2,Math.floor(t.length/4))) out.push({d,best});
  });
  return out.sort((x,y)=>x.best-y.best).map(x=>x.d);
}
function findDrug(query){
  const q=norm(query);
  if(!q) return {empty:true};
  const d=CATALOG.find(x=>x.aliases.includes(q));
  if(d) return {drug:d};
  if(q.length>=3){ const m=CATALOG.filter(x=>x.aliases.some(a=>a.startsWith(q))); if(m.length===1) return {drug:m[0]}; }
  return {error:true,suggestions:suggestFor(q)};
}
const listNames=()=>CATALOG.map(shortName).join(", ");

function sevTag(key){
  const s=SEVERITY[key]; const ic=key==="major"?"alertc":key==="moderate"?"alert":key==="minor"?"info":"check";
  return `<span class="tag tag-${key}">${icon(ic)}${s.label}</span>`;
}
function sevMeter(key){
  const s=SEVERITY[key];
  let segs=""; for(let i=1;i<=3;i++) segs+=`<span class="sev-seg${i<=s.n?" on":""}"></span>`;
  return `<span class="sev-row" style="margin:0"><span class="sev sev-${key}" role="img" aria-label="Severity: ${s.label}, ${s.n} of 3">${segs}</span><span class="sev-label ${key}">${s.label}</span></span>`;
}

/* ---------- static text ---------- */
$$("[data-disclaimer]").forEach(e=>e.textContent=DISCLAIMER);
$$("[data-emergency]").forEach(e=>e.textContent=EMERGENCY);
$("#legendSev").innerHTML=["major","moderate","minor","none"].map(k=>`<li><div>${sevMeter(k)}</div><p>${SEVERITY[k].desc}</p></li>`).join("");
function populateCatalogUI(){
  $("#drugNames").innerHTML=CATALOG.flatMap(d=>d.aliases).sort().map(a=>`<option value="${esc(a)}"></option>`).join("");
  $("#seChips").innerHTML=CATALOG.map(d=>`<button type="button" class="pill-btn" data-name="${esc(shortName(d))}">${esc(shortName(d))}</button>`).join("");
}

/* ---------- router ---------- */
const TITLES={home:"MEDAWARE – AI Powered Drug Interactions Assistant",checker:"Drug Interaction Checker – MEDAWARE","side-effects":"Side Effects – MEDAWARE",assistant:"AI Assistant – MEDAWARE",about:"About MEDAWARE",safety:"Safety & Disclaimer – MEDAWARE",contact:"Contact – MEDAWARE"};
let first=true;
function parseHash(){
  const h=location.hash.replace(/^#\/?/,"");
  const [path,qs]=h.split("?");
  const page=TITLES[path||"home"]?(path||"home"):"home";
  return {page,params:new URLSearchParams(qs||"")};
}
function route(){
  const {page,params}=parseHash();
  $$(".page").forEach(p=>p.classList.toggle("active",p.dataset.page===page));
  $$("[data-route]").forEach(a=>{ if(a.dataset.route===page) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  document.title=TITLES[page];
  $("#navLinks").classList.remove("open"); $("#navToggle").setAttribute("aria-expanded","false");
  if(!first){
    window.scrollTo({top:0,behavior:"auto"});
    const h=$(".page.active h1"); if(h) h.focus({preventScroll:true});
  }
  first=false;
  if(page==="side-effects" && params.get("q")){ $("#seInput").value=params.get("q"); runSearch(params.get("q"),false); }
  if(page==="checker" && params.get("drugs")){
    chips=[]; params.get("drugs").split(",").forEach(n=>addChip(n,true)); renderChips(); runCheck();
  }
  if(page==="assistant" && params.get("q")){ $("#chatInput").value=params.get("q"); }
}
window.addEventListener("hashchange",route);
$("#navToggle").addEventListener("click",()=>{
  const open=$("#navLinks").classList.toggle("open");
  $("#navToggle").setAttribute("aria-expanded",String(open));
});

/* ---------- home search ---------- */
$("#homeSearch").addEventListener("submit",e=>{
  e.preventDefault();
  const v=$("#homeInput").value.trim();
  if(!v){ $("#homeErr").textContent="Enter a medicine name to continue."; $("#homeInput").focus(); return; }
  $("#homeErr").textContent="";
  location.hash="#/side-effects?q="+encodeURIComponent(v);
});
$$("[data-go-drug]").forEach(b=>b.addEventListener("click",()=>{ location.hash="#/side-effects?q="+encodeURIComponent(b.dataset.goDrug); }));

/* ---------- drug information view ---------- */
let seToken=0;
function loadingHTML(msg){
  return `<div class="loading" role="status"><span class="spinner" aria-hidden="true"></span><div><strong>${msg}</strong><div class="muted" style="font-size:.94rem">Looking through the sample dataset…</div></div></div><div class="skeleton" aria-hidden="true"><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>`;
}
function unknownHTML(q,suggestions){
  const sugg=suggestions&&suggestions.length?`<p><strong>Did you mean:</strong> ${suggestions.slice(0,3).map(s=>`<button type="button" class="pill-btn" data-name="${esc(shortName(s))}">${esc(shortName(s))}</button>`).join(" ")}</p>`:"";
  return `<div class="alert reveal" role="alert">
    <h2>${icon("alertc")} We couldn’t identify “${esc(q)}”</h2>
    <p>MEDAWARE could not verify information for this name, so it won’t show any details. It won’t guess.</p>
    <p>Check the spelling, or try the generic name (for example, paracetamol instead of a brand name). This demo covers only ${CATALOG.length||"a few"} sample medicines.</p>
    ${sugg}
    <p style="margin-bottom:0">For any medicine not listed here, ask a pharmacist or read the leaflet that came with it.</p>
  </div>`;
}
function adapt(m){
  return {id:m.id,name:m.name,cls:m.class,use:m.general_use,common:m.common_side_effects,serious:m.serious_side_effects,precautions:m.precautions,warnings:m.warnings,seek:m.seek_help_if,interactions:m.interactions};
}
function drugHTML(d){
  const inter=d.interactions.map(i=>`<li><div class="int-head"><strong>${esc(i.with)}</strong>${sevTag(i.severity)}</div><p>${esc(i.note)}</p></li>`).join("");
  return `<article class="drug reveal" aria-labelledby="drugTitle">
    <header class="drug-head">
      <div class="drug-title"><span class="pillicon">${icon("pill")}</span><div><h2 id="drugTitle">${esc(d.name)}</h2><p>${esc(d.cls)}</p></div></div>
      <span class="badge">${icon("flask")}Sample/demo data</span>
    </header>
    <p class="drug-use"><strong>General use.</strong> ${esc(d.use)}</p>
    <div class="btn-row" style="margin-top:0">
      <a class="btn btn-secondary btn-sm" href="#/checker?drugs=${d.id}">Check interactions</a>
      <a class="btn btn-ghost btn-sm" href="#/assistant?q=${encodeURIComponent("What precautions should I know about "+shortName(d).toLowerCase()+"?")}">Ask the assistant</a>
    </div>
    <div class="dash">
      <section class="card card-common c6" aria-labelledby="c1"><h3 id="c1"><span class="ico">${icon("info")}</span>Common side effects</h3>${ul(d.common)}<p class="muted" style="font-size:.92rem;margin:12px 0 0">Often mild. Tell your pharmacist if they bother you or don’t settle.</p></section>
      <section class="card card-serious c6" aria-labelledby="c2"><h3 id="c2"><span class="ico">${icon("alertc")}</span>Serious or potentially urgent</h3>${ul(d.serious)}</section>
      <section class="card card-prec c4" aria-labelledby="c3"><h3 id="c3"><span class="ico">${icon("shield")}</span>Common precautions</h3>${ul(d.precautions)}</section>
      <section class="card card-int c8" aria-labelledby="c4"><h3 id="c4"><span class="ico">${icon("swap")}</span>Possible interactions</h3><ul class="int-list">${inter}</ul><p class="muted" style="font-size:.92rem;margin:14px 0 0">This is not a complete list. Check with a pharmacist before combining medicines.</p></section>
      <section class="card card-warn c6" aria-labelledby="c5"><h3 id="c5"><span class="ico">${icon("alert")}</span>Important warnings</h3>${ul(d.warnings)}</section>
      <section class="card card-seek c6" aria-labelledby="c6"><h3 id="c6"><span class="ico">${icon("heart")}</span>When to seek professional help</h3>${ul(d.seek)}<p style="margin:12px 0 0;font-weight:600">In an emergency, contact local emergency services immediately.</p></section>
    </div>
    <p class="verify"><strong>Data status:</strong> sample entry written for this demonstration from general public medication information. It is not verified against a live drug database or reviewed by a clinician. Confirm details with the product leaflet or a pharmacist. ${DISCLAIMER}</p>
  </article>`;
}
async function runSearch(query,scroll=true){
  const box=$("#seResults"); const my=++seToken; const q=String(query).trim();
  if(!q){ $("#seErr").textContent="Enter a medicine name to continue."; box.innerHTML=""; return; }
  $("#seErr").textContent="";
  box.setAttribute("aria-busy","true");
  box.innerHTML=loadingHTML("Analyzing “"+esc(q)+"”…");
  let r=null;
  try{ [r]=await Promise.all([api("/medicines/"+encodeURIComponent(q)),wait(600)]); }catch(e){ r=null; }
  if(my!==seToken) return;
  if(!r) box.innerHTML=serverDownHTML();
  else if(r.ok) box.innerHTML=drugHTML(adapt(r.data.medicine));
  else if(r.status===404) box.innerHTML=unknownHTML(q,(r.data&&r.data.suggestions)||[]);
  else box.innerHTML=errorHTML(r.data&&r.data.message);
  box.setAttribute("aria-busy","false");
  if(scroll && !reduceMotion) box.scrollIntoView({behavior:"smooth",block:"start"});
}
function seEmpty(){
  $("#seResults").innerHTML=`<div class="empty">${icon("search")}<h3>Search for a medicine</h3><p>Try a sample medicine above, or type a name such as “paracetamol”. Results show common and serious side effects, precautions, interactions and when to get help.</p></div>`;
}
$("#seForm").addEventListener("submit",e=>{ e.preventDefault(); const v=$("#seInput").value.trim(); history.replaceState(null,"","#/side-effects"+(v?"?q="+encodeURIComponent(v):"")); runSearch(v); });
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-name]"); if(!b) return;
  const name=b.dataset.name;
  if(parseHash().page!=="side-effects"){ location.hash="#/side-effects?q="+encodeURIComponent(name); return; }
  $("#seInput").value=name; history.replaceState(null,"","#/side-effects?q="+encodeURIComponent(name)); runSearch(name);
});

/* ---------- interaction checker ---------- */
let chips=[]; let chkToken=0;
function addChip(raw,silent){
  const name=String(raw).trim(); if(!name) return false;
  const err=$("#chkErr");
  if(chips.length>=6){ err.textContent="You can check up to six medicines at a time."; return false; }
  const r=findDrug(name);
  if(r.drug && chips.some(c=>c.drug&&c.drug.id===r.drug.id)){ err.textContent=shortName(r.drug)+" is already in the list."; return false; }
  if(!r.drug && chips.some(c=>!c.drug&&norm(c.raw)===norm(name))) return false;
  chips.push({raw:name,drug:r.drug||null,suggestions:r.suggestions||[]});
  if(!silent) err.textContent="";
  return true;
}
function renderChips(){
  $("#chips").innerHTML=chips.map((c,i)=>{
    const label=c.drug?shortName(c.drug):c.raw;
    return `<li class="chip ${c.drug?"ok":"bad"}">${c.drug?icon("check"):icon("alertc")}<span>${esc(label)}${c.drug?"":" (not identified)"}</span><button type="button" data-rm="${i}" aria-label="Remove ${esc(label)}">${icon("x")}</button></li>`;
  }).join("");
}
function commitInput(){
  const inp=$("#chkInput"); const parts=inp.value.split(",").map(s=>s.trim()).filter(Boolean);
  let any=false; parts.forEach(p=>{ if(addChip(p)) any=true; });
  inp.value=""; renderChips(); return any||parts.length>0;
}
$("#chkInput").addEventListener("keydown",e=>{
  if(e.key==="Enter"){ e.preventDefault(); if($("#chkInput").value.trim()) commitInput(); else runCheck(); }
  else if(e.key===","){ e.preventDefault(); commitInput(); }
  else if(e.key==="Backspace" && !$("#chkInput").value && chips.length){ chips.pop(); renderChips(); }
});
$("#chkAdd").addEventListener("click",()=>{ commitInput(); $("#chkInput").focus(); });
$("#chips").addEventListener("click",e=>{ const b=e.target.closest("[data-rm]"); if(!b) return; chips.splice(+b.dataset.rm,1); renderChips(); $("#chkInput").focus(); });
$("#chkClear").addEventListener("click",()=>{ chips=[]; renderChips(); $("#chkErr").textContent=""; chkEmpty(); history.replaceState(null,"","#/checker"); $("#chkInput").focus(); });
$$("[data-sample]").forEach(b=>b.addEventListener("click",()=>{ chips=[]; b.dataset.sample.split(",").forEach(n=>addChip(n,true)); renderChips(); $("#chkErr").textContent=""; runCheck(); }));
$("#chkForm").addEventListener("submit",e=>{ e.preventDefault(); if($("#chkInput").value.trim()) commitInput(); runCheck(); });
function chkEmpty(){
  $("#chkResults").innerHTML=`<div class="empty">${icon("swap")}<h3>Add at least two medicines</h3><p>Results will show the interaction status, possible effects, a severity rating and general precautions for every pair.</p></div>`;
}
function checkerHTML(data){
  const pairs=data.pairs, unknown=data.unidentified||[];
  const top=data.overall_severity||"none";
  const hits=pairs.filter(p=>p.status==="interaction_recorded").length;
  const sumText={
    major:"At least one combination can cause serious harm. Talk to a doctor or pharmacist before taking these together. Don’t stop any prescribed medicine on your own.",
    moderate:"Some combinations may need monitoring, a change in timing, or an alternative. Ask a pharmacist or doctor about them.",
    minor:"Only minor interactions were recorded. Still mention all your medicines to a pharmacist.",
    none:"No interactions were recorded in the demo dataset for these medicines. That is not a guarantee of safety, because the dataset is small."
  }[top];
  const sIcon=top==="major"?"alertc":top==="moderate"?"alert":top==="none"?"info":"check";
  let html=`<div class="reveal">
    <div class="summary s-${top}" role="status">${icon(sIcon)}<div>
      <h2>${top==="none"?"No interaction recorded":"Highest severity: "+SEVERITY[top].label}</h2>
      <p>${hits} of ${pairs.length} ${pairs.length===1?"pair":"pairs"} with a recorded interaction. ${sumText}</p>
      <div style="margin-top:10px">${sevMeter(top)}</div>
    </div></div>`;
  if(unknown.length){
    html+=`<div class="alert" role="alert" style="margin-bottom:20px"><h2>${icon("alertc")} Could not identify: ${unknown.map(u=>"“"+esc(u.input)+"”").join(", ")}</h2><p style="margin:0">Interaction information for ${unknown.length>1?"these names":"this name"} could not be verified, so ${unknown.length>1?"they were":"it was"} left out of the check. Ask a pharmacist about ${unknown.length>1?"them":"it"}.</p></div>`;
  }
  pairs.forEach(p=>{
    const key=p.severity, rec=p.status==="interaction_recorded";
    html+=`<section class="card pair-card" aria-label="${esc(p.names[0])} and ${esc(p.names[1])}">
      <header><div class="pair-names"><span>${esc(p.names[0])}</span><span class="plus">+</span><span>${esc(p.names[1])}</span></div>${sevMeter(key)}</header>
      <div class="facts">
        <div class="fact"><h4>Interaction status</h4><p>${rec?"Interaction recorded in the demo dataset ("+SEVERITY[key].label.toLowerCase()+").":"No interaction recorded in the demo dataset."}</p></div>
        <div class="fact"><h4>Severity</h4><p>${esc(p.severity_description)}</p></div>
        <div class="fact" style="grid-column:1/-1"><h4>Possible interaction</h4><p>${rec?esc(p.possible_interaction):"The sample dataset holds no entry for this pair. Only a small set of well-known combinations is included, so this does not mean the combination is safe. Ask a pharmacist."}</p></div>
        ${rec?`<div class="fact"><h4>Potential effects</h4>${ul(p.effects)}</div><div class="fact"><h4>General precautions</h4>${ul(p.precautions)}</div>`:""}
      </div></section>`;
  });
  html+=`<div class="notice warn"><svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg><div><strong>Before you act on this result</strong><p>This is general education, not a diagnosis or a prescription. Herbal products, supplements, food, alcohol, your health conditions and your doses can all change risk. Bring your full medicine list to a pharmacist or doctor, and don’t start, stop or change a medicine on the strength of this page. ${EMERGENCY}</p></div></div></div>`;
  return html;
}
async function runCheck(){
  const box=$("#chkResults"); const err=$("#chkErr"); const my=++chkToken;
  const known=chips.filter(c=>c.drug); const unknown=chips.filter(c=>!c.drug);
  if(known.length<2){
    err.textContent = chips.length<2 ? "Add at least two medicines to check for interactions." : "At least two identified medicines are needed. Remove or correct the unidentified names.";
    if(unknown.length) box.innerHTML=unknown.map(u=>unknownHTML(u.raw,u.suggestions)).join(""); else chkEmpty();
    return;
  }
  err.textContent="";
  box.innerHTML=loadingHTML("Comparing "+known.length+" medicines…");
  let r=null;
  try{ [r]=await Promise.all([postJson("/interactions",{medicines:chips.map(c=>c.raw)}),wait(700)]); }catch(e){ r=null; }
  if(my!==chkToken) return;
  if(!r) box.innerHTML=serverDownHTML();
  else if(r.ok) box.innerHTML=checkerHTML(r.data);
  else box.innerHTML=errorHTML(r.data&&r.data.message);
  if(r&&r.ok&&!reduceMotion) box.scrollIntoView({behavior:"smooth",block:"start"});
}

/* ---------- AI assistant (server-side rules, grounded in the dataset) ---------- */
function block(title,items,cls){ return `<div class="ans-block ${cls}"><h4>${esc(title)}</h4><ul>${items.map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div>`; }
const TONE={common:"ans-common",serious:"ans-serious",precaution:"ans-prec",warning:"ans-warn"};
const INTENT_LABEL={side:"side effects",prec:"precautions",seek:"when to get professional help"};
function drugAnswerHTML(a){
  const label=INTENT_LABEL[a.intent];
  let h=label?`<p><strong>${esc(a.medicine.name)}:</strong> ${label}</p>`:`<p><strong>${esc(a.medicine.name)}</strong> (${esc(a.medicine.class)})</p>`;
  if(a.text) h+=`<p>${esc(a.text)}</p>`;
  (a.sections||[]).forEach(s=>{ h+=block(s.title,s.items,TONE[s.tone]||"ans-common"); });
  if(a.intent==="overview") h+=`<p style="font-size:.94rem">Ask me about its precautions or interactions for more.</p>`;
  return h;
}
function pairAnswerHTML(p){
  const an=esc(p.names[0]), bn=esc(p.names[1]);
  if(p.status!=="interaction_recorded") return `<p><strong>${an} + ${bn}</strong></p><p>I found no interaction recorded for this pair in the sample dataset. That doesn’t mean it’s safe. The dataset covers only a few well-known combinations, and I can’t verify this one. Please ask a pharmacist.</p>`;
  return `<p><strong>${an} + ${bn}</strong> ${sevTag(p.severity)}</p><p>${esc(p.possible_interaction)}</p>${block("Potential effects",p.effects,"ans-serious")}${block("General precautions",p.precautions,"ans-prec")}`;
}
function renderAnswer(a){
  const note=`<div class="ans-note">${esc(a.disclaimer_note||"")}</div>`;
  switch(a.type){
    case "emergency":
      return `<div class="notice urgent" style="margin:0"><svg class="icon" aria-hidden="true"><use href="#i-alertc"/></svg><div><strong>This may be an emergency</strong><p>${esc(a.text)}</p><p>${esc(a.extra||"")}</p></div></div>`;
    case "not_identified":
      return `<p>I couldn’t identify a medicine in your question, so I can’t verify an answer and I won’t guess.</p>${a.suggestion?`<p>Did you mean <strong>${esc(a.suggestion)}</strong>?</p>`:""}<p>This demo knows these sample medicines: ${esc((a.known_medicines||[]).join(", "))}. Try using a generic name, for example “What are the common side effects of metformin?”</p>`;
    case "interaction":
      return a.pairs.map(pairAnswerHTML).join("")+(a.truncated?`<p>I checked the first three medicines. For more, use the <a href="#/checker">interaction checker</a>.</p>`:"")+note;
    case "multi":
      return a.answers.map(drugAnswerHTML).join("")+note;
    case "specific_interaction":
      return `<p><strong>${esc(a.medicine.name)}</strong>: what I have on file for that combination</p>`+a.interactions.map(i=>`<div class="ans-block ans-warn"><h4>${esc(i.with)} ${sevTag(i.severity)}</h4><ul><li>${esc(i.note)}</li></ul></div>`).join("")+`<p style="font-size:.94rem">${esc(a.caveat)}</p>`+note;
    case "drug_interactions":
      return `<p><strong>${esc(a.medicine.name)}</strong>: interactions on file</p><div class="ans-block ans-warn"><h4>Known in the sample dataset</h4><ul>${a.interactions.map(i=>`<li>${esc(i.with)}: ${esc(i.severity_label.toLowerCase())}. ${esc(i.note)}</li>`).join("")}</ul></div><p style="font-size:.94rem">${esc(a.caveat)} You can also use the <a href="#/checker?drugs=${esc(a.medicine.id)}">interaction checker</a>.</p>`+note;
    case "drug":
      return drugAnswerHTML(a)+note;
    default:
      return `<p>I couldn’t process that question.</p>`;
  }
}

const log=$("#chatLog");
function addMsg(html,who){
  const div=document.createElement("div");
  div.className="msg "+(who==="user"?"msg-user":"msg-ai");
  div.innerHTML=(who==="user"?"":`<svg class="avatar" aria-hidden="true"><use href="#i-logo"/></svg>`)+`<div class="bubble">${html}</div>`;
  log.appendChild(div); log.scrollTop=log.scrollHeight; return div;
}
function greet(){
  addMsg(`<p>Hi, I’m the MEDAWARE assistant. I can explain what a medicine is for, its common and serious side effects, precautions, and possible interactions.</p><p>In this demo I answer from a small sample dataset${CATALOG.length?" ("+esc(listNames())+")":""}. I’m not a doctor or pharmacist, and I can’t give personal advice.</p>`,"ai");
}
const SUGGESTIONS=["Can ibuprofen and warfarin interact?","What are the common side effects of metformin?","What precautions should I know about lisinopril?","Can I take aspirin with ibuprofen?"];
$("#chatSuggest").innerHTML=SUGGESTIONS.map(s=>`<button type="button" class="pill-btn">${esc(s)}</button>`).join("");
let busy=false;
async function ask(q){
  q=q.trim(); if(!q||busy) return;
  busy=true; $("#chatSend").disabled=true;
  addMsg(`<p>${esc(q)}</p>`,"user");
  const typing=addMsg(`<div class="typing" role="status"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span> Analyzing your question…</div>`,"ai");
  let html;
  try{
    const [r]=await Promise.all([postJson("/chat",{message:q}),wait(800)]);
    html=r.ok?renderAnswer(r.data):`<p>${esc((r.data&&r.data.message)||"Something went wrong. Please try again.")}</p>`;
  }catch(e){
    html=`<p>I couldn’t reach the MEDAWARE server. Start the backend (<strong>node medaware-all-in-one.js</strong>), open <strong>http://localhost:3000</strong> and try again.</p>`;
  }
  typing.remove(); addMsg(html,"ai");
  busy=false; $("#chatSend").disabled=false; $("#chatInput").focus();
}
$("#chatForm").addEventListener("submit",e=>{ e.preventDefault(); const i=$("#chatInput"); const q=i.value; i.value=""; i.style.height="auto"; ask(q); });
$("#chatInput").addEventListener("keydown",e=>{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); $("#chatForm").requestSubmit(); } });
$("#chatInput").addEventListener("input",e=>{ e.target.style.height="auto"; e.target.style.height=Math.min(e.target.scrollHeight,140)+"px"; });
$("#chatSuggest").addEventListener("click",e=>{ const b=e.target.closest("button"); if(b) ask(b.textContent); });

/* ---------- contact form (demo, no server storage) ---------- */
$("#contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  $("#contactOk").hidden=false; e.target.reset();
  $("#contactOk").scrollIntoView({block:"nearest"});
});

/* ---------- init ---------- */
async function init(){
  seEmpty(); chkEmpty(); renderChips();
  try{
    const r=await api("/medicines");
    if(!r.ok) throw new Error("catalog");
    CATALOG=r.data.medicines;
  }catch(e){
    const wrap=document.createElement("div");
    wrap.className="container"; wrap.style.paddingTop="20px";
    wrap.innerHTML=serverDownHTML();
    $("#main").prepend(wrap);
  }
  populateCatalogUI();
  greet();
  route();
}
init();
})();
