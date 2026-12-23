#!/usr/bin/env node
'use strict';
/* ==========================================================================
   MEDAWARE: AI Powered Drug Interactions Assistant (ALL-IN-ONE FILE)

   This single file contains:
     1. The FRONTEND   (HTML, CSS and JavaScript of the website)   -> section FRONTEND
     2. The DATABASE   (sample medicine data, as JSON)             -> section DATABASE
     3. The BACKEND    (web server + API + assistant + openFDA)    -> sections BACKEND

   HOW TO RUN (needs Node.js 18 or newer, nothing else to install):
     node medaware-all-in-one.js
   Then open http://localhost:3000 in your browser.
   Another port:  PORT=4000 node medaware-all-in-one.js
                  (Windows PowerShell:  $env:PORT=4000; node medaware-all-in-one.js)

   DEMO DATA ONLY: written from general public medication information, not
   clinically reviewed. Educational use only. Not medical advice.
   ========================================================================== */

/* ===================== 1. FRONTEND (served to the browser) ===================== */
const FRONTEND = {
'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MEDAWARE – AI Powered Drug Interactions Assistant</title>
<meta name="description" content="MEDAWARE is a demo AI assistant that explains drug interactions, side effects and precautions in plain language. Educational use only.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>

<!-- SVG sprite -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="i-pill" viewBox="0 0 24 24"><path d="M10.5 20.5 3.5 13.5a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7Z"/><path d="m8.5 8.5 7 7"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol>
    <symbol id="i-alert" viewBox="0 0 24 24"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></symbol>
    <symbol id="i-alertc" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></symbol>
    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></symbol>
    <symbol id="i-send" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></symbol>
    <symbol id="i-pulse" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>
    <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol>
    <symbol id="i-flask" viewBox="0 0 24 24"><path d="M10 2v7.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/></symbol>
    <symbol id="i-swap" viewBox="0 0 24 24"><path d="m17 3 4 4-4 4"/><path d="M3 7h18"/><path d="m7 21-4-4 4-4"/><path d="M21 17H3"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></symbol>
    <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></symbol>
    <symbol id="i-logo" viewBox="0 0 40 40">
      <g transform="rotate(-45 20 20)">
        <rect x="3" y="11" width="34" height="18" rx="9" fill="#1755B8"/>
        <path d="M20 11h8a9 9 0 0 1 0 18h-8z" fill="#0B7A85"/>
        <path d="M9 20h5.5l2-4.5 3.2 9 2.3-4.5H31" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </symbol>
  </defs>
</svg>

<a class="skip" href="#main">Skip to main content</a>

<div class="strip" role="note">
  <div class="container">
    <svg class="icon" aria-hidden="true"><use href="#i-flask"/></svg>
    <span>College project demo using sample data. Not for medical decisions. In an emergency, contact your local emergency services.</span>
  </div>
</div>

<header class="nav">
  <div class="container">
    <a class="brand" href="#/" aria-label="MEDAWARE home">
      <svg aria-hidden="true"><use href="#i-logo"/></svg>
      <span class="brand-name">MEDAWARE</span>
    </a>
    <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="navLinks">
      <svg class="icon" aria-hidden="true"><use href="#i-menu"/></svg> Menu
    </button>
    <nav aria-label="Main">
      <ul class="nav-links" id="navLinks">
        <li><a href="#/" data-route="home">Home</a></li>
        <li><a href="#/checker" data-route="checker">Interaction checker</a></li>
        <li><a href="#/side-effects" data-route="side-effects">Side effects</a></li>
        <li><a href="#/assistant" data-route="assistant">AI assistant</a></li>
        <li><a href="#/about" data-route="about">About</a></li>
        <li><a href="#/safety" data-route="safety">Safety</a></li>
        <li><a href="#/contact" data-route="contact">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main id="main" tabindex="-1" style="outline:none">

<!-- HOME -->
<section class="page" data-page="home" aria-labelledby="h-home">
  <div class="hero">
    <div class="container">
      <div>
        <h1 id="h-home" tabindex="-1">Your AI-Powered Drug Interaction Assistant</h1>
        <p class="hero-lede">MEDAWARE explains what a medicine is for, its common and serious side effects, the precautions to know, and how it may interact with other medicines, in plain language.</p>
        <form class="searchbar" id="homeSearch" role="search" novalidate>
          <svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>
          <label for="homeInput" class="sr-only">Medicine name</label>
          <input id="homeInput" list="drugNames" autocomplete="off" placeholder="Enter a medicine name…" aria-describedby="homeErr">
          <button class="btn btn-primary" type="submit">Check Drug Information</button>
        </form>
        <p class="field-error" id="homeErr" role="alert"></p>
        <div class="try">
          <span>Sample medicines:</span>
          <button class="pill-btn" type="button" data-go-drug="ibuprofen">Ibuprofen</button>
          <button class="pill-btn" type="button" data-go-drug="warfarin">Warfarin</button>
          <button class="pill-btn" type="button" data-go-drug="metformin">Metformin</button>
          <button class="pill-btn" type="button" data-go-drug="lisinopril">Lisinopril</button>
        </div>
      </div>

      <aside class="preview" aria-label="Sample interaction result">
        <div class="preview-top">
          <strong>Interaction check</strong>
          <span class="badge"><svg class="icon" aria-hidden="true"><use href="#i-flask"/></svg>Sample result (demo data)</span>
        </div>
        <div class="pair">
          <div class="drug-chip"><svg class="icon" aria-hidden="true"><use href="#i-pill"/></svg>Warfarin</div>
          <div class="link" aria-hidden="true"></div>
          <div class="drug-chip"><svg class="icon" aria-hidden="true"><use href="#i-pill"/></svg>Ibuprofen</div>
        </div>
        <h3>Possible interaction</h3>
        <p>Together they can raise the risk of serious bleeding. This pairing is usually avoided unless a clinician is supervising.</p>
        <div class="sev-row">
          <span class="sev sev-major" role="img" aria-label="Severity: major"><span class="sev-seg"></span><span class="sev-seg"></span><span class="sev-seg"></span></span>
          <span class="sev-label major">Major</span>
        </div>
        <a class="btn btn-secondary btn-sm" href="#/checker?drugs=warfarin,ibuprofen">Open this check</a>
      </aside>
    </div>
  </div>

  <div class="section tint">
    <div class="container">
      <div class="section-title">
        <h2>Four ways to understand your medicines</h2>
        <p>Every tool separates common effects from serious ones, and points you to a doctor or pharmacist for advice about your own situation.</p>
      </div>
      <div class="bento">
        <a class="tile t-a" href="#/checker">
          <span class="tile-icon"><svg class="icon" aria-hidden="true"><use href="#i-swap"/></svg></span>
          <h3>Drug interaction checker</h3>
          <p>Add two or more medicines and see the interaction status, possible effects, a severity rating and general precautions for each pair.</p>
          <span class="go">Open the checker</span>
        </a>
        <a class="tile t-b" href="#/assistant">
          <span class="tile-icon"><svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg></span>
          <h3>AI assistant</h3>
          <p>Ask a question in your own words and get a clear, structured answer.</p>
          <span class="go">Start a chat</span>
        </a>
        <a class="tile t-c" href="#/side-effects">
          <span class="tile-icon"><svg class="icon" aria-hidden="true"><use href="#i-pill"/></svg></span>
          <h3>Side effects and precautions</h3>
          <p>Look up a medicine to see what it treats, what to expect, and which symptoms need urgent help.</p>
          <span class="go">Look up a medicine</span>
        </a>
        <a class="tile t-d" href="#/safety">
          <span class="tile-icon"><svg class="icon" aria-hidden="true"><use href="#i-shield"/></svg></span>
          <h3>Safety and disclaimer</h3>
          <p>What MEDAWARE can and cannot do, and what to do in an emergency.</p>
          <span class="go">Read the safety guidance</span>
        </a>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="container">
      <div class="section-title">
        <h2>How MEDAWARE answers</h2>
        <p>The demo only shows information it has on file. If it can’t identify a medicine, it says so instead of guessing.</p>
      </div>
      <ol class="steps">
        <li><h3>You enter a medicine</h3><p>Use a generic or brand name, such as paracetamol or Tylenol.</p></li>
        <li><h3>MEDAWARE matches it</h3><p>The name is matched against the sample dataset. Unknown names are flagged as unverified.</p></li>
        <li><h3>You get a structured summary</h3><p>Common effects, urgent signs, precautions and interactions appear in separate, labelled cards.</p></li>
      </ol>
    </div>
  </div>

  <div class="section tint">
    <div class="container">
      <div class="section-title"><h2>How to read the results</h2></div>
      <div class="two-col">
        <div class="panel">
          <h3>Interaction severity</h3>
          <ul class="legend" id="legendSev"></ul>
        </div>
        <div class="panel">
          <h3>Common and serious effects</h3>
          <div class="ans-block ans-common"><h4>Common</h4><ul><li>Happen to many people</li><li>Often mild and short-lived</li><li>Mention them at your next pharmacy visit</li></ul></div>
          <div class="ans-block ans-serious"><h4>Serious or urgent</h4><ul><li>Rare, but can be dangerous</li><li>Need prompt medical attention</li><li>Each medicine page lists the signs to watch for</li></ul></div>
        </div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="container">
      <div class="two-col">
        <div class="disclaimer-box">
          <h3><svg class="icon" aria-hidden="true" style="color:var(--teal)"><use href="#i-shield"/></svg> Educational information only</h3>
          <p data-disclaimer></p>
        </div>
        <div class="notice urgent">
          <svg class="icon" aria-hidden="true"><use href="#i-alertc"/></svg>
          <div><strong>In an emergency</strong><p data-emergency></p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- CHECKER -->
<section class="page" data-page="checker" aria-labelledby="h-checker">
  <div class="page-head"><div class="container">
    <h1 id="h-checker" tabindex="-1">Drug interaction checker</h1>
    <p>Enter two or more medicines to see whether the demo dataset records an interaction, how severe it is, and what general precautions apply. This is not a diagnosis or a prescription.</p>
  </div></div>
  <div class="section"><div class="container">
    <form id="chkForm" novalidate>
      <label for="chkInput">Medicines to check</label>
      <div class="chipbox" id="chipbox">
        <ul class="chips" id="chips" aria-label="Medicines added"></ul>
        <input id="chkInput" list="drugNames" autocomplete="off" placeholder="Type a medicine, then press Enter" aria-describedby="chkHelp">
      </div>
      <p class="form-hint" id="chkHelp">Add up to six medicines. Press Enter or comma after each name.</p>
      <p class="field-error" id="chkErr" role="alert"></p>
      <div class="btn-row">
        <button class="btn btn-secondary" type="button" id="chkAdd">Add medicine</button>
        <button class="btn btn-primary" type="submit">Check interactions</button>
        <button class="btn btn-ghost" type="button" id="chkClear">Clear all</button>
      </div>
      <div class="try">
        <span>Try a sample:</span>
        <button class="pill-btn" type="button" data-sample="warfarin,ibuprofen">Warfarin + ibuprofen</button>
        <button class="pill-btn" type="button" data-sample="aspirin,ibuprofen,lisinopril">Aspirin + ibuprofen + lisinopril</button>
        <button class="pill-btn" type="button" data-sample="metformin,cetirizine">Metformin + cetirizine</button>
      </div>
    </form>
    <div class="results" id="chkResults" aria-live="polite"></div>
  </div></div>
</section>

<!-- SIDE EFFECTS -->
<section class="page" data-page="side-effects" aria-labelledby="h-se">
  <div class="page-head"><div class="container">
    <h1 id="h-se" tabindex="-1">Drug information and side effects</h1>
    <p>Search for a medicine to see what it is used for, its common and serious side effects, precautions, possible interactions and when to get help.</p>
  </div></div>
  <div class="section"><div class="container">
    <form class="lookup" id="seForm" role="search" novalidate>
      <div class="searchbar">
        <svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>
        <label for="seInput" class="sr-only">Medicine name</label>
        <input id="seInput" list="drugNames" autocomplete="off" placeholder="Enter a medicine name…" aria-describedby="seErr">
        <button class="btn btn-primary" type="submit">Check Drug Information</button>
      </div>
    </form>
    <p class="field-error" id="seErr" role="alert"></p>
    <div class="try"><span>Sample medicines in this demo:</span><span id="seChips" style="display:contents"></span></div>
    <div class="results" id="seResults" aria-live="polite" aria-busy="false"></div>
  </div></div>
</section>

<!-- ASSISTANT -->
<section class="page" data-page="assistant" aria-labelledby="h-ai">
  <div class="page-head"><div class="container">
    <h1 id="h-ai" tabindex="-1">AI assistant</h1>
    <p>Ask about interactions, side effects or precautions. Answers are general education, they separate common from serious effects, and they always point you to a qualified professional for personal advice.</p>
  </div></div>
  <div class="section"><div class="container">
    <div class="chat-wrap">
      <div class="chat">
        <div class="chat-top">
          <strong><svg class="icon" aria-hidden="true" style="color:var(--teal)"><use href="#i-chat"/></svg> MEDAWARE assistant</strong>
          <span class="badge"><svg class="icon" aria-hidden="true"><use href="#i-flask"/></svg>Demo mode: sample dataset</span>
        </div>
        <div class="chat-log" id="chatLog" role="log" aria-live="polite" aria-label="Conversation"></div>
        <div class="suggest" id="chatSuggest"></div>
        <form class="chat-form" id="chatForm">
          <label for="chatInput" class="sr-only">Your question</label>
          <textarea class="input" id="chatInput" rows="1" placeholder="Ask a question about a medicine…" maxlength="500"></textarea>
          <button class="btn btn-primary" type="submit" id="chatSend"><svg class="icon" aria-hidden="true"><use href="#i-send"/></svg> Send</button>
        </form>
      </div>
      <aside class="panel side-card" aria-label="About this assistant">
        <h3>What to know</h3>
        <ul>
          <li><svg class="icon" aria-hidden="true"><use href="#i-flask"/></svg><span>In this demo, answers come from a small built-in sample dataset, not a live AI model.</span></li>
          <li><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg><span>If a medicine isn’t in the dataset, the assistant says the information could not be verified.</span></li>
          <li><svg class="icon" aria-hidden="true"><use href="#i-user"/></svg><span>For dosing, your health conditions or your other medicines, ask a doctor or pharmacist.</span></li>
          <li><svg class="icon" aria-hidden="true"><use href="#i-alertc"/></svg><span>Emergency? Contact local emergency services. Don’t wait for a chat reply.</span></li>
        </ul>
      </aside>
    </div>
  </div></div>
</section>

<!-- ABOUT -->
<section class="page" data-page="about" aria-labelledby="h-about">
  <div class="page-head"><div class="container">
    <h1 id="h-about" tabindex="-1">About MEDAWARE</h1>
    <p>An AI and healthcare demonstration that makes medication information easier to read, without pretending to replace a pharmacist or doctor.</p>
  </div></div>
  <div class="section"><div class="container">
    <div class="prose narrow">
      <h2>Why it exists</h2>
      <p>Patient leaflets are long, and people often take several medicines at once. MEDAWARE explores how an assistant can turn general medication facts into short, well-organised summaries, and how to do it safely: clearly labelled sources, honest gaps, and a steady push toward professional advice.</p>
      <h2>Design principles</h2>
      <ul>
        <li><strong>Never invent.</strong> If information isn’t on file, MEDAWARE says it could not be verified.</li>
        <li><strong>Common versus serious.</strong> Side effects are split so that urgent signs stand out.</li>
        <li><strong>Education, not advice.</strong> No diagnosis, no prescriptions, no personal dosing.</li>
        <li><strong>Accessible by default.</strong> Keyboard navigation, visible focus, readable contrast and reduced-motion support.</li>
      </ul>
    </div>
  </div>
  <div class="container" style="margin-top:36px">
    <div class="cols-3">
      <div class="panel"><h3>Sample dataset</h3><p class="muted">Ten widely used medicines and eight well-known interaction pairs, written for demonstration from general public medication information. It has not been clinically reviewed.</p></div>
      <div class="panel"><h3>Assistant logic</h3><p class="muted">The demo assistant is rules-based and runs on the server: it recognises medicine names and question types, then assembles answers from the dataset. It does not generate free text.</p></div>
      <div class="panel"><h3>Path to production</h3><p class="muted">A real deployment would retrieve from vetted sources such as official drug labels (for example openFDA or DailyMed) and have a language model summarise only what was retrieved, with clinician review.</p></div>
    </div>
  </div></div>
  <div class="section tint"><div class="container narrow">
    <h2>Limitations</h2>
    <div class="prose">
      <ul>
        <li>Only ten medicines are covered. Most real-world medicines and combinations are not.</li>
        <li>“No interaction recorded” means none is in this small dataset. It does not mean a combination is safe.</li>
        <li>Herbal products, supplements, food, age, pregnancy, kidney and liver function, and doses all change risk, and the demo doesn’t assess them.</li>
        <li>Web fonts load from Google Fonts. Searches and chat messages go only to this site’s own server, which does not log or store them.</li>
      </ul>
    </div>
  </div></div>
</section>

<!-- SAFETY -->
<section class="page" data-page="safety" aria-labelledby="h-safety">
  <div class="page-head"><div class="container">
    <h1 id="h-safety" tabindex="-1">Safety and disclaimer</h1>
    <p>Please read this before using any MEDAWARE result.</p>
  </div></div>
  <div class="section"><div class="container narrow">
    <div class="disclaimer-box" style="margin-bottom:24px">
      <h2 style="font-size:1.35rem"><svg class="icon" aria-hidden="true" style="color:var(--teal)"><use href="#i-shield"/></svg> Disclaimer</h2>
      <p data-disclaimer></p>
    </div>
    <div class="notice urgent" style="margin-bottom:32px">
      <svg class="icon" aria-hidden="true"><use href="#i-alertc"/></svg>
      <div><strong>For emergencies</strong><p data-emergency></p></div>
    </div>
    <div class="prose">
      <h2>What MEDAWARE does not do</h2>
      <ul>
        <li>It does not diagnose conditions or tell you what you have.</li>
        <li>It does not prescribe, recommend doses, or tell you to start, stop or change a medicine.</li>
        <li>It does not know your medical history, allergies, other medicines or test results.</li>
      </ul>
      <h2>When to talk to a professional</h2>
      <ul>
        <li>Before you start, stop or change any medicine, including over-the-counter products and supplements.</li>
        <li>When you take several medicines, or when a new one is added.</li>
        <li>If you are pregnant, breastfeeding, older, or have kidney, liver or heart conditions.</li>
        <li>If you notice a side effect that is severe, unexpected or not going away.</li>
      </ul>
      <h2>About the information</h2>
      <p>All medicine data in this demo is sample data for a student project. It is drawn from general public medication information and has not been verified against a live drug database or reviewed by a clinician. Always check the leaflet that came with your medicine and ask a pharmacist.</p>
    </div>
  </div></div>
</section>

<!-- CONTACT -->
<section class="page" data-page="contact" aria-labelledby="h-contact">
  <div class="page-head"><div class="container">
    <h1 id="h-contact" tabindex="-1">Contact</h1>
    <p>Questions about the project, feedback on the demo, or a correction to the sample data? Tell us.</p>
  </div></div>
  <div class="section"><div class="container">
    <div class="contact-grid">
      <div class="panel">
        <form id="contactForm" class="form-grid">
          <div><label for="cName">Name</label><input class="input" id="cName" name="name" required autocomplete="name"></div>
          <div><label for="cEmail">Email</label><input class="input" id="cEmail" name="email" type="email" required autocomplete="email"></div>
          <div><label for="cMsg">Message</label><textarea class="input" id="cMsg" name="message" rows="5" required></textarea></div>
          <div><button class="btn btn-primary" type="submit">Send message</button></div>
        </form>
        <div class="notice success" id="contactOk" role="status" hidden>
          <svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>
          <div><strong>Message received in demo mode</strong><p>This form has no server behind it, so nothing was sent or saved.</p></div>
        </div>
      </div>
      <div class="panel">
        <h3>Demo contact details</h3>
        <ul class="contact-list">
          <li><svg class="icon" aria-hidden="true"><use href="#i-mail"/></svg><span>medaware.team@example.edu</span></li>
          <li><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg><span>+1 (555) 010-0199</span></li>
          <li><svg class="icon" aria-hidden="true"><use href="#i-user"/></svg><span>Department of Computer Science and Health Informatics (placeholder)</span></li>
        </ul>
        <div class="notice urgent" style="margin-top:20px">
          <svg class="icon" aria-hidden="true"><use href="#i-alertc"/></svg>
          <div><strong>Medical emergency?</strong><p>Don’t use this form. Contact local emergency services.</p></div>
        </div>
      </div>
    </div>
  </div></div>
</section>

</main>

<footer class="footer">
  <div class="container">
    <div class="foot-grid">
      <div>
        <a class="brand" href="#/" aria-label="MEDAWARE home"><svg aria-hidden="true" style="width:34px;height:34px"><use href="#i-logo"/></svg><span class="brand-name">MEDAWARE</span></a>
        <p style="margin-top:12px" data-disclaimer></p>
      </div>
      <div>
        <h3>Explore</h3>
        <ul>
          <li><a href="#/checker">Interaction checker</a></li>
          <li><a href="#/side-effects">Side effects</a></li>
          <li><a href="#/assistant">AI assistant</a></li>
          <li><a href="#/about">About</a></li>
          <li><a href="#/safety">Safety and disclaimer</a></li>
        </ul>
      </div>
      <div>
        <h3>Privacy</h3>
        <p>Your searches and chat messages are sent only to this site’s own server to produce results. They are not logged, stored, or shared. Please don’t enter personal health details.</p>
      </div>
      <div>
        <h3>Contact</h3>
        <p>medaware.team@example.edu<br>+1 (555) 010-0199<br><a href="#/contact">Contact page</a></p>
        <p><strong style="color:#fff">Emergency?</strong> Contact local emergency services.</p>
      </div>
    </div>
    <div class="foot-bottom">© 2026 MEDAWARE demo project. All medicine information is sample data for education and demonstration only.</div>
  </div>
</footer>

<datalist id="drugNames"></datalist>

<script src="script.js"></script>
</body>
</html>
`,

'styles.css': `:root{
  --ink:#0A2540;
  --ink-2:#3B5670;
  --blue:#1755B8;
  --blue-dark:#10418F;
  --teal:#0B7A85;
  --teal-dark:#075E67;
  --mist:#F0F7FA;
  --mist-2:#E3F0F4;
  --line:#D3E2E8;
  --white:#fff;
  --minor-bg:#E6F4EC; --minor-fg:#125C39; --minor-line:#A9D8BD;
  --mod-bg:#FFF1D6;   --mod-fg:#7A4200;   --mod-line:#F0CB86;
  --major-bg:#FDE8E6; --major-fg:#8F1D15; --major-line:#F1B3AD;
  --none-bg:#E3F0F4;  --none-fg:#0A4F58;  --none-line:#A9CFD6;
  --radius-lg:22px; --radius:14px; --radius-sm:10px;
  --font-display:"Fraunces",Georgia,"Times New Roman",serif;
  --font-body:"Figtree",system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  --shadow:0 1px 2px rgba(10,37,64,.06),0 8px 24px -12px rgba(10,37,64,.18);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;font-family:var(--font-body);color:var(--ink);background:#fff;line-height:1.6;font-size:17px}
img,svg{max-width:100%}
a{color:var(--blue)}
a:hover{color:var(--blue-dark)}
h1,h2,h3,h4{font-family:var(--font-display);line-height:1.15;margin:0 0 .5em;color:var(--ink);font-weight:600;letter-spacing:-.01em}
h1{font-size:clamp(2.1rem,4.6vw,3.5rem)}
h2{font-size:clamp(1.6rem,3vw,2.2rem)}
h3{font-size:1.25rem}
h4{font-size:1.05rem}
p{margin:0 0 1em}
ul{margin:0;padding:0}
.icon{width:1.25em;height:1.25em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:-.2em}
.muted{color:var(--ink-2)}
.container{width:100%;max-width:1160px;margin:0 auto;padding:0 20px}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
:focus-visible{outline:3px solid var(--teal);outline-offset:3px;border-radius:6px}
.skip{position:absolute;left:12px;top:-60px;background:var(--ink);color:#fff;padding:10px 16px;border-radius:999px;z-index:100;text-decoration:none}
.skip:focus{top:10px}

/* Demo strip */
.strip{background:var(--ink);color:#EAF3F7;font-size:.88rem}
.strip .container{display:flex;gap:10px;align-items:center;justify-content:center;padding-top:8px;padding-bottom:8px;text-align:center}
.strip a{color:#fff}

/* Nav */
.nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.nav .container{display:flex;align-items:center;justify-content:space-between;min-height:68px;gap:16px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink)}
.brand:hover{color:var(--ink)}
.brand svg{width:38px;height:38px}
.brand-name{font-family:var(--font-display);font-weight:700;font-size:1.35rem;letter-spacing:.04em}
.nav-links{display:flex;gap:2px;list-style:none;align-items:center}
.nav-links a{display:block;padding:9px 13px;border-radius:999px;text-decoration:none;color:var(--ink-2);font-weight:500;font-size:.96rem}
.nav-links a:hover{background:var(--mist);color:var(--ink)}
.nav-links a[aria-current="page"]{background:var(--mist-2);color:var(--ink);font-weight:600}
.nav-toggle{display:none;background:#fff;border:1px solid var(--line);border-radius:999px;padding:9px 14px;font:inherit;font-weight:600;color:var(--ink);cursor:pointer;align-items:center;gap:8px}
@media (max-width:1040px){
  .nav-toggle{display:inline-flex}
  .nav-links{display:none;position:absolute;left:0;right:0;top:100%;background:#fff;border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch;padding:10px 20px 18px;gap:2px;box-shadow:0 18px 30px -20px rgba(10,37,64,.3)}
  .nav-links.open{display:flex}
  .nav-links a{padding:13px 14px}
}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;padding:13px 24px;font:inherit;font-weight:600;text-decoration:none;cursor:pointer;border:2px solid transparent;transition:background .2s,border-color .2s,transform .15s;line-height:1.2}
.btn-primary{background:var(--blue);color:#fff}
.btn-primary:hover{background:var(--blue-dark);color:#fff}
.btn-secondary{background:#fff;color:var(--teal-dark);border-color:var(--teal)}
.btn-secondary:hover{background:var(--mist);color:var(--teal-dark)}
.btn-ghost{background:transparent;color:var(--ink-2);border-color:var(--line)}
.btn-ghost:hover{background:var(--mist);color:var(--ink)}
.btn-sm{padding:9px 16px;font-size:.92rem}
.btn:active{transform:translateY(1px)}
.btn[disabled]{opacity:.55;cursor:not-allowed}

/* Pages */
.page{display:none}
.page.active{display:block}
.page-head{background:var(--mist);border-bottom:1px solid var(--line);padding:44px 0 34px}
.page-head p{max-width:64ch;color:var(--ink-2);font-size:1.08rem;margin-bottom:0}
.page-head h1{font-size:clamp(1.9rem,3.6vw,2.7rem)}
.page-head h1:focus{outline:none}
.section{padding:64px 0}
.section.tint{background:var(--mist)}
.section-title{max-width:60ch;margin-bottom:28px}
.section-title p{color:var(--ink-2)}
.narrow{max-width:760px}

/* Hero */
.hero{padding:56px 0 64px;position:relative;overflow:hidden}
.hero::before{content:"";position:absolute;inset:0;background-image:radial-gradient(var(--line) 1.2px,transparent 1.2px);background-size:26px 26px;mask-image:linear-gradient(120deg,transparent 30%,#000 100%);-webkit-mask-image:linear-gradient(120deg,transparent 30%,#000 100%);opacity:.7;pointer-events:none}
.hero .container{position:relative;display:grid;grid-template-columns:1.1fr .9fr;gap:52px;align-items:center}
.hero h1:focus{outline:none}
.hero-lede{font-size:1.15rem;color:var(--ink-2);max-width:54ch}
.searchbar{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid var(--teal);border-radius:999px;padding:7px 7px 7px 20px;box-shadow:var(--shadow);max-width:640px}
.searchbar:focus-within{outline:3px solid rgba(11,122,133,.35);outline-offset:2px}
.searchbar .icon{color:var(--teal);width:1.4em;height:1.4em}
.searchbar input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:1.05rem;padding:12px 4px;background:transparent;color:var(--ink)}
.searchbar input::placeholder{color:#5C7386}
.form-hint{font-size:.92rem;color:var(--ink-2);margin:12px 0 0}
.field-error{color:var(--major-fg);font-weight:600;font-size:.94rem;margin:10px 0 0;min-height:1.4em}
.try{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:16px}
.try span{font-size:.94rem;color:var(--ink-2)}
.pill-btn{border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;padding:7px 14px;font:inherit;font-size:.92rem;font-weight:500;cursor:pointer}
.pill-btn:hover{background:var(--mist-2);border-color:var(--teal)}
@media (max-width:900px){
  .hero .container{grid-template-columns:1fr;gap:36px}
  .searchbar{flex-wrap:wrap;border-radius:26px;padding:12px}
  .searchbar input{flex:1 1 60%}
  .searchbar .btn{width:100%}
}

/* Hero preview card */
.preview{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);box-shadow:0 2px 4px rgba(10,37,64,.05),0 30px 60px -30px rgba(10,37,64,.35);padding:22px;position:relative}
.preview-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:18px}
.badge{display:inline-flex;align-items:center;gap:6px;font-size:.82rem;font-weight:600;padding:5px 11px;border-radius:999px;border:1px solid var(--none-line);background:var(--none-bg);color:var(--none-fg);white-space:nowrap}
.pair{display:flex;align-items:center;gap:0;margin:6px 0 20px}
.pair .drug-chip{background:var(--mist);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-weight:600;flex:1;display:flex;gap:8px;align-items:center;min-width:0}
.pair .drug-chip .icon{color:var(--teal)}
.pair .link{width:34px;height:2px;background:var(--ink-2);position:relative;flex:none}
.pair .link::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:12px;border-radius:50%;background:var(--major-fg);transform:translate(-50%,-50%);box-shadow:0 0 0 4px var(--major-bg)}
.preview h3{font-family:var(--font-body);font-size:1rem;font-weight:700;margin-bottom:6px}
.preview p{color:var(--ink-2);font-size:.98rem}
.sev-row{display:flex;align-items:center;gap:12px;margin:10px 0 14px;flex-wrap:wrap}
.sev{display:inline-flex;gap:5px;align-items:center}
.sev-seg{width:34px;height:10px;border-radius:999px;background:var(--line)}
.sev-minor .sev-seg.on{background:#1F8A54}
.sev-moderate .sev-seg.on{background:#C97A00}
.sev-major .sev-seg.on{background:#B42318}
.sev-label{font-weight:700}
.sev-label.major{color:var(--major-fg)} .sev-label.moderate{color:var(--mod-fg)} .sev-label.minor{color:var(--minor-fg)} .sev-label.none{color:var(--none-fg)}
/* the one orchestrated moment: severity fills once on load */
.preview .sev-seg{animation:fill 0.5s ease forwards;background:var(--line)}
.preview .sev-seg:nth-child(1){animation-delay:.5s}
.preview .sev-seg:nth-child(2){animation-delay:.9s}
.preview .sev-seg:nth-child(3){animation-delay:1.3s}
.preview .sev-label{animation:fadein .5s 1.4s both}
@keyframes fill{to{background:#B42318}}
@keyframes fadein{from{opacity:0}to{opacity:1}}

/* Bento */
.bento{display:grid;grid-template-columns:repeat(6,1fr);gap:18px}
.tile{display:flex;flex-direction:column;gap:8px;text-decoration:none;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:28px;transition:border-color .2s,box-shadow .2s}
.tile:hover{border-color:var(--teal);box-shadow:var(--shadow);color:var(--ink)}
.tile h3{margin:6px 0 0}
.tile p{color:var(--ink-2);margin:0}
.tile .go{margin-top:auto;padding-top:12px;font-weight:600;color:var(--blue)}
.tile-icon{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:var(--mist-2);color:var(--teal-dark)}
.tile-icon .icon{width:26px;height:26px}
.t-a{grid-column:span 4;background:var(--mist);border-radius:28px}
.t-b{grid-column:span 2}
.t-c{grid-column:span 3}
.t-d{grid-column:span 3;border-radius:16px}
@media (max-width:900px){.t-a,.t-b,.t-c,.t-d{grid-column:span 6}}

/* Steps */
.steps{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;counter-reset:s}
.steps li{position:relative;padding-top:56px}
.steps li::before{counter-increment:s;content:counter(s);position:absolute;top:0;left:0;width:42px;height:42px;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center;font-weight:700;font-family:var(--font-display);font-size:1.15rem}
.steps li::after{content:"";position:absolute;top:20px;left:54px;right:-12px;height:2px;background:var(--line)}
.steps li:last-child::after{display:none}
.steps h3{font-size:1.15rem}
.steps p{color:var(--ink-2)}
@media (max-width:800px){.steps{grid-template-columns:1fr}.steps li::after{display:none}.steps li{padding-top:54px}}

/* Legend */
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:24px}
@media (max-width:860px){.two-col{grid-template-columns:1fr}}
.panel{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:26px}
.legend{list-style:none;display:grid;gap:14px}
.legend li{display:grid;grid-template-columns:130px 1fr;gap:14px;align-items:start}
@media (max-width:520px){.legend li{grid-template-columns:1fr}}
.legend p{margin:0;color:var(--ink-2);font-size:.96rem}

/* Notices */
.notice{display:flex;gap:14px;border-radius:var(--radius);padding:18px 20px;border:1px solid var(--none-line);background:var(--none-bg);color:var(--ink)}
.notice .icon{width:1.6em;height:1.6em;margin-top:2px;color:var(--teal-dark)}
.notice p:last-child{margin-bottom:0}
.notice.urgent{background:var(--major-bg);border-color:var(--major-line)}
.notice.urgent .icon{color:var(--major-fg)}
.notice.warn{background:var(--mod-bg);border-color:var(--mod-line)}
.notice.warn .icon{color:var(--mod-fg)}
.notice strong{display:block;margin-bottom:2px}
.disclaimer-box{border:2px solid var(--teal);border-radius:var(--radius-lg);padding:24px 26px;background:#fff}
.disclaimer-box p{font-size:1.08rem;margin:0}

/* Tags */
.tag{display:inline-flex;align-items:center;gap:6px;font-size:.84rem;font-weight:700;padding:4px 11px;border-radius:999px;border:1px solid;white-space:nowrap}
.tag .icon{width:1em;height:1em}
.tag-major{background:var(--major-bg);color:var(--major-fg);border-color:var(--major-line)}
.tag-moderate{background:var(--mod-bg);color:var(--mod-fg);border-color:var(--mod-line)}
.tag-minor{background:var(--minor-bg);color:var(--minor-fg);border-color:var(--minor-line)}
.tag-none{background:var(--none-bg);color:var(--none-fg);border-color:var(--none-line)}

/* Forms */
label{font-weight:600;display:block;margin-bottom:6px}
.input,textarea.input,select.input{width:100%;font:inherit;padding:13px 16px;border-radius:var(--radius-sm);border:1.5px solid #9DB6C2;background:#fff;color:var(--ink)}
.input:focus{outline:3px solid rgba(11,122,133,.35);border-color:var(--teal)}
.lookup{display:flex;gap:12px;flex-wrap:wrap;align-items:stretch}
.lookup .searchbar{flex:1 1 420px;box-shadow:none}
.chipbox{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border:1.5px solid #9DB6C2;border-radius:var(--radius);padding:10px;background:#fff;min-height:58px}
.chipbox:focus-within{outline:3px solid rgba(11,122,133,.35);border-color:var(--teal)}
.chipbox input{flex:1 1 200px;border:0;outline:0;font:inherit;padding:8px;min-width:140px;background:transparent;color:var(--ink)}
.chips{display:contents;list-style:none}
.chip{display:inline-flex;align-items:center;gap:8px;padding:6px 6px 6px 12px;border-radius:999px;font-weight:600;font-size:.95rem;border:1px solid var(--none-line);background:var(--mist);color:var(--ink)}
.chip.bad{background:var(--major-bg);border-color:var(--major-line);color:var(--major-fg)}
.chip.ok .icon{color:var(--teal)}
.chip button{border:0;background:rgba(10,37,64,.08);border-radius:50%;width:26px;height:26px;display:grid;place-items:center;cursor:pointer;color:inherit;padding:0}
.chip button:hover{background:rgba(10,37,64,.18)}
.chip button .icon{width:14px;height:14px}
.btn-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:16px}

/* Results */
.results{margin-top:32px;min-height:40px}
.empty{border:2px dashed var(--line);border-radius:var(--radius-lg);padding:34px;text-align:center;color:var(--ink-2)}
.empty .icon{width:2.2em;height:2.2em;color:var(--teal);margin-bottom:6px}
.empty h3{color:var(--ink)}
.reveal{animation:fadein .35s ease both}
.drug{display:block}
.drug-head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:flex-start;margin-bottom:16px}
.drug-title{display:flex;gap:14px;align-items:center}
.drug-title .pillicon{width:56px;height:56px;border-radius:18px;background:var(--blue);color:#fff;display:grid;place-items:center}
.drug-title .pillicon .icon{width:28px;height:28px}
.drug-title h2{margin:0;font-size:clamp(1.6rem,3vw,2.2rem)}
.drug-title p{margin:0;color:var(--ink-2);font-size:.96rem}
.drug-use{font-size:1.1rem;max-width:70ch}
.dash{display:grid;grid-template-columns:repeat(12,1fr);gap:18px;margin-top:22px}
.card{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:22px 24px;box-shadow:var(--shadow)}
.card h3{display:flex;gap:10px;align-items:center;font-family:var(--font-body);font-weight:700;font-size:1.08rem;margin-bottom:12px;letter-spacing:0}
.card h3 .ico{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none}
.card h3 .ico .icon{width:19px;height:19px}
.c6{grid-column:span 6}.c4{grid-column:span 4}.c8{grid-column:span 8}
@media (max-width:900px){.c6,.c4,.c8{grid-column:span 12}}
.card-common{border-top:5px solid var(--blue)}
.card-common .ico{background:#E4ECFA;color:var(--blue)}
.card-serious{border-top:5px solid #B42318;background:#FFFAF9}
.card-serious .ico{background:var(--major-bg);color:var(--major-fg)}
.card-prec{border-top:5px solid var(--teal)}
.card-prec .ico{background:var(--mist-2);color:var(--teal-dark)}
.card-int{border-top:5px solid #7B5CD6}
.card-int .ico{background:#EEE9FB;color:#5A3FB0}
.card-warn{border-top:5px solid #C97A00;background:#FFFCF5}
.card-warn .ico{background:var(--mod-bg);color:var(--mod-fg)}
.card-seek{border:2px solid #B42318;background:#fff}
.card-seek .ico{background:#B42318;color:#fff}
.bul{list-style:none;display:grid;gap:9px}
.bul li{position:relative;padding-left:22px}
.bul li::before{content:"";position:absolute;left:2px;top:.62em;width:9px;height:9px;border-radius:50%;background:var(--blue)}
.card-serious .bul li::before{background:#B42318}
.card-prec .bul li::before{background:var(--teal)}
.card-warn .bul li::before{background:#C97A00;border-radius:2px}
.card-seek .bul li::before{background:#B42318;border-radius:2px}
.int-list{list-style:none;display:grid;gap:14px}
.int-list li{border-bottom:1px solid var(--line);padding-bottom:12px}
.int-list li:last-child{border-bottom:0;padding-bottom:0}
.int-head{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:3px}
.int-head strong{font-size:1.02rem}
.int-list p{margin:0;color:var(--ink-2);font-size:.96rem}
.verify{font-size:.92rem;color:var(--ink-2);margin-top:20px;border-top:1px solid var(--line);padding-top:14px}
.alert{border-radius:var(--radius-lg);border:2px solid var(--major-line);background:var(--major-bg);padding:24px 26px}
.alert h2{font-size:1.4rem;color:var(--major-fg);display:flex;gap:10px;align-items:center;margin-bottom:8px}
.alert p{margin-bottom:10px}

/* Loading */
.loading{display:flex;gap:14px;align-items:center;padding:22px;border:1px solid var(--line);border-radius:var(--radius-lg);background:var(--mist)}
.spinner{width:26px;height:26px;border-radius:50%;border:3px solid var(--mist-2);border-top-color:var(--teal);animation:spin .8s linear infinite;flex:none}
@keyframes spin{to{transform:rotate(360deg)}}
.skeleton{display:grid;grid-template-columns:repeat(12,1fr);gap:18px;margin-top:18px}
.sk{height:150px;border-radius:var(--radius-lg);background:linear-gradient(90deg,var(--mist) 25%,var(--mist-2) 50%,var(--mist) 75%);background-size:200% 100%;animation:shimmer 1.3s linear infinite;grid-column:span 6}
@keyframes shimmer{to{background-position:-200% 0}}

/* Checker summary */
.summary{display:flex;gap:18px;align-items:flex-start;padding:22px 24px;border-radius:var(--radius-lg);border:2px solid;margin-bottom:20px}
.summary.s-major{background:var(--major-bg);border-color:var(--major-line)}
.summary.s-moderate{background:var(--mod-bg);border-color:var(--mod-line)}
.summary.s-minor{background:var(--minor-bg);border-color:var(--minor-line)}
.summary.s-none{background:var(--none-bg);border-color:var(--none-line)}
.summary h2{font-size:1.4rem;margin-bottom:4px}
.summary p{margin:0}
.pair-card{margin-bottom:18px}
.pair-card header{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
.pair-names{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-family:var(--font-display);font-size:1.4rem;font-weight:600}
.pair-names .plus{color:var(--ink-2);font-family:var(--font-body);font-weight:500}
.facts{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:14px}
@media (max-width:800px){.facts{grid-template-columns:1fr}}
.fact h4{font-family:var(--font-body);font-weight:700;font-size:.98rem;margin-bottom:6px}
.fact p{margin:0;color:var(--ink-2)}

/* Chat */
.chat-wrap{display:grid;grid-template-columns:1fr 300px;gap:24px;align-items:start}
@media (max-width:980px){.chat-wrap{grid-template-columns:1fr}}
.chat{border:1px solid var(--line);border-radius:var(--radius-lg);overflow:hidden;background:#fff;box-shadow:var(--shadow);display:flex;flex-direction:column;min-height:560px}
.chat-top{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid var(--line);background:var(--mist);flex-wrap:wrap}
.chat-top strong{display:flex;gap:8px;align-items:center}
.chat-log{flex:1;overflow-y:auto;padding:20px;display:flex;flex-direction:column;gap:16px;max-height:560px;min-height:340px;scroll-behavior:smooth}
.msg{display:flex;gap:10px;max-width:92%}
.msg-user{align-self:flex-end;flex-direction:row-reverse}
.avatar{width:34px;height:34px;flex:none}
.bubble{padding:13px 16px;border-radius:18px;font-size:1rem}
.msg-ai .bubble{background:var(--mist);border:1px solid var(--line);border-top-left-radius:6px}
.msg-user .bubble{background:var(--blue);color:#fff;border-top-right-radius:6px}
.bubble p{margin:0 0 .6em}
.bubble p:last-child{margin-bottom:0}
.ans-block{background:#fff;border:1px solid var(--line);border-left-width:5px;border-radius:10px;padding:10px 14px;margin:10px 0}
.ans-block h4{font-family:var(--font-body);font-size:.95rem;font-weight:700;margin:0 0 4px}
.ans-block ul{list-style:disc;padding-left:20px;display:grid;gap:3px;font-size:.96rem}
.ans-common{border-left-color:var(--blue)}
.ans-serious{border-left-color:#B42318;background:#FFFAF9}
.ans-prec{border-left-color:var(--teal)}
.ans-warn{border-left-color:#C97A00}
.ans-note{font-size:.86rem;color:var(--ink-2);border-top:1px solid var(--line);padding-top:8px;margin-top:10px}
.typing{display:flex;gap:10px;align-items:center;color:var(--ink-2);font-size:.94rem}
.dots{display:inline-flex;gap:4px}
.dots i{width:7px;height:7px;border-radius:50%;background:var(--teal);animation:bounce 1s infinite ease-in-out}
.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
@keyframes bounce{0%,80%,100%{transform:translateY(0);opacity:.4}40%{transform:translateY(-5px);opacity:1}}
.chat-form{border-top:1px solid var(--line);padding:14px;display:flex;gap:10px;align-items:flex-end;background:#fff}
.chat-form textarea{flex:1;resize:none;min-height:50px;max-height:140px;border-radius:16px}
.suggest{padding:0 20px 16px;display:flex;gap:8px;flex-wrap:wrap}
.side-card{position:sticky;top:90px}
.side-card ul{list-style:none;display:grid;gap:10px;margin-top:8px}
.side-card li{display:flex;gap:10px;font-size:.96rem}
.side-card li .icon{color:var(--teal);margin-top:3px}

/* Content pages */
.prose h2{margin-top:1.6em}
.prose h2:first-child{margin-top:0}
.prose ul{padding-left:1.2em;display:grid;gap:6px;margin-bottom:1em}
.prose li{padding-left:2px}
.cols-3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media (max-width:860px){.cols-3{grid-template-columns:1fr}}
.contact-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:24px}
@media (max-width:860px){.contact-grid{grid-template-columns:1fr}}
.form-grid{display:grid;gap:16px}
.contact-list{list-style:none;display:grid;gap:16px}
.contact-list li{display:flex;gap:12px}
.contact-list .icon{color:var(--teal);margin-top:4px}
.success{margin-top:16px}

/* Footer */
.footer{background:var(--ink);color:#CFDDE7;padding:52px 0 26px;margin-top:0}
.footer a{color:#fff}
.footer h3{color:#fff;font-family:var(--font-body);font-size:1rem;letter-spacing:0}
.foot-grid{display:grid;grid-template-columns:1.5fr 1fr 1.2fr 1.2fr;gap:32px}
@media (max-width:980px){.foot-grid{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.foot-grid{grid-template-columns:1fr}}
.footer ul{list-style:none;display:grid;gap:8px}
.footer .brand,.footer .brand-name{color:#fff}
.footer p{font-size:.94rem}
.foot-bottom{border-top:1px solid rgba(255,255,255,.16);margin-top:34px;padding-top:18px;font-size:.88rem;color:#A9BDCB}

@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.001ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important;scroll-behavior:auto!important}
  .preview .sev-seg{background:#B42318}
}
`,

'script.js': `/* MEDAWARE frontend. Talks to the backend API (same origin): /api/medicines, /api/interactions, /api/chat.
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
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\\s+/g," ").trim();
const icon=(id,cls="")=>\`<svg class="icon \${cls}" aria-hidden="true"><use href="#i-\${id}"/></svg>\`;
const shortName=d=>d.name.split(" (")[0];
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ul=(items,cls="bul")=>\`<ul class="\${cls}">\${items.map(i=>\`<li>\${esc(i)}</li>\`).join("")}</ul>\`;

/* ---------- API ---------- */
async function api(path,opts){
  const res=await fetch("/api"+path,opts);
  let data=null; try{ data=await res.json(); }catch(e){}
  return {ok:res.ok,status:res.status,data};
}
const postJson=(path,body)=>api(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
function serverDownHTML(){
  return \`<div class="alert reveal" role="alert"><h2>\${icon("alertc")} Can’t reach the MEDAWARE server</h2><p>This website needs its backend. Start it with <strong>node medaware-all-in-one.js</strong> (or <strong>node server.js</strong> inside the <strong>backend</strong> folder) and open <strong>http://localhost:3000</strong> in your browser.</p><p style="margin-bottom:0">Opening index.html directly from a folder will not work.</p></div>\`;
}
function errorHTML(msg){
  return \`<div class="alert reveal" role="alert"><h2>\${icon("alertc")} Something went wrong</h2><p style="margin-bottom:0">\${esc(msg||"The request could not be completed. Please try again.")}</p></div>\`;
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
  return \`<span class="tag tag-\${key}">\${icon(ic)}\${s.label}</span>\`;
}
function sevMeter(key){
  const s=SEVERITY[key];
  let segs=""; for(let i=1;i<=3;i++) segs+=\`<span class="sev-seg\${i<=s.n?" on":""}"></span>\`;
  return \`<span class="sev-row" style="margin:0"><span class="sev sev-\${key}" role="img" aria-label="Severity: \${s.label}, \${s.n} of 3">\${segs}</span><span class="sev-label \${key}">\${s.label}</span></span>\`;
}

/* ---------- static text ---------- */
$$("[data-disclaimer]").forEach(e=>e.textContent=DISCLAIMER);
$$("[data-emergency]").forEach(e=>e.textContent=EMERGENCY);
$("#legendSev").innerHTML=["major","moderate","minor","none"].map(k=>\`<li><div>\${sevMeter(k)}</div><p>\${SEVERITY[k].desc}</p></li>\`).join("");
function populateCatalogUI(){
  $("#drugNames").innerHTML=CATALOG.flatMap(d=>d.aliases).sort().map(a=>\`<option value="\${esc(a)}"></option>\`).join("");
  $("#seChips").innerHTML=CATALOG.map(d=>\`<button type="button" class="pill-btn" data-name="\${esc(shortName(d))}">\${esc(shortName(d))}</button>\`).join("");
}

/* ---------- router ---------- */
const TITLES={home:"MEDAWARE – AI Powered Drug Interactions Assistant",checker:"Drug Interaction Checker – MEDAWARE","side-effects":"Side Effects – MEDAWARE",assistant:"AI Assistant – MEDAWARE",about:"About MEDAWARE",safety:"Safety & Disclaimer – MEDAWARE",contact:"Contact – MEDAWARE"};
let first=true;
function parseHash(){
  const h=location.hash.replace(/^#\\/?/,"");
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
  return \`<div class="loading" role="status"><span class="spinner" aria-hidden="true"></span><div><strong>\${msg}</strong><div class="muted" style="font-size:.94rem">Looking through the sample dataset…</div></div></div><div class="skeleton" aria-hidden="true"><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>\`;
}
function unknownHTML(q,suggestions){
  const sugg=suggestions&&suggestions.length?\`<p><strong>Did you mean:</strong> \${suggestions.slice(0,3).map(s=>\`<button type="button" class="pill-btn" data-name="\${esc(shortName(s))}">\${esc(shortName(s))}</button>\`).join(" ")}</p>\`:"";
  return \`<div class="alert reveal" role="alert">
    <h2>\${icon("alertc")} We couldn’t identify “\${esc(q)}”</h2>
    <p>MEDAWARE could not verify information for this name, so it won’t show any details. It won’t guess.</p>
    <p>Check the spelling, or try the generic name (for example, paracetamol instead of a brand name). This demo covers only \${CATALOG.length||"a few"} sample medicines.</p>
    \${sugg}
    <p style="margin-bottom:0">For any medicine not listed here, ask a pharmacist or read the leaflet that came with it.</p>
  </div>\`;
}
function adapt(m){
  return {id:m.id,name:m.name,cls:m.class,use:m.general_use,common:m.common_side_effects,serious:m.serious_side_effects,precautions:m.precautions,warnings:m.warnings,seek:m.seek_help_if,interactions:m.interactions};
}
function drugHTML(d){
  const inter=d.interactions.map(i=>\`<li><div class="int-head"><strong>\${esc(i.with)}</strong>\${sevTag(i.severity)}</div><p>\${esc(i.note)}</p></li>\`).join("");
  return \`<article class="drug reveal" aria-labelledby="drugTitle">
    <header class="drug-head">
      <div class="drug-title"><span class="pillicon">\${icon("pill")}</span><div><h2 id="drugTitle">\${esc(d.name)}</h2><p>\${esc(d.cls)}</p></div></div>
      <span class="badge">\${icon("flask")}Sample/demo data</span>
    </header>
    <p class="drug-use"><strong>General use.</strong> \${esc(d.use)}</p>
    <div class="btn-row" style="margin-top:0">
      <a class="btn btn-secondary btn-sm" href="#/checker?drugs=\${d.id}">Check interactions</a>
      <a class="btn btn-ghost btn-sm" href="#/assistant?q=\${encodeURIComponent("What precautions should I know about "+shortName(d).toLowerCase()+"?")}">Ask the assistant</a>
    </div>
    <div class="dash">
      <section class="card card-common c6" aria-labelledby="c1"><h3 id="c1"><span class="ico">\${icon("info")}</span>Common side effects</h3>\${ul(d.common)}<p class="muted" style="font-size:.92rem;margin:12px 0 0">Often mild. Tell your pharmacist if they bother you or don’t settle.</p></section>
      <section class="card card-serious c6" aria-labelledby="c2"><h3 id="c2"><span class="ico">\${icon("alertc")}</span>Serious or potentially urgent</h3>\${ul(d.serious)}</section>
      <section class="card card-prec c4" aria-labelledby="c3"><h3 id="c3"><span class="ico">\${icon("shield")}</span>Common precautions</h3>\${ul(d.precautions)}</section>
      <section class="card card-int c8" aria-labelledby="c4"><h3 id="c4"><span class="ico">\${icon("swap")}</span>Possible interactions</h3><ul class="int-list">\${inter}</ul><p class="muted" style="font-size:.92rem;margin:14px 0 0">This is not a complete list. Check with a pharmacist before combining medicines.</p></section>
      <section class="card card-warn c6" aria-labelledby="c5"><h3 id="c5"><span class="ico">\${icon("alert")}</span>Important warnings</h3>\${ul(d.warnings)}</section>
      <section class="card card-seek c6" aria-labelledby="c6"><h3 id="c6"><span class="ico">\${icon("heart")}</span>When to seek professional help</h3>\${ul(d.seek)}<p style="margin:12px 0 0;font-weight:600">In an emergency, contact local emergency services immediately.</p></section>
    </div>
    <p class="verify"><strong>Data status:</strong> sample entry written for this demonstration from general public medication information. It is not verified against a live drug database or reviewed by a clinician. Confirm details with the product leaflet or a pharmacist. \${DISCLAIMER}</p>
  </article>\`;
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
  $("#seResults").innerHTML=\`<div class="empty">\${icon("search")}<h3>Search for a medicine</h3><p>Try a sample medicine above, or type a name such as “paracetamol”. Results show common and serious side effects, precautions, interactions and when to get help.</p></div>\`;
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
    return \`<li class="chip \${c.drug?"ok":"bad"}">\${c.drug?icon("check"):icon("alertc")}<span>\${esc(label)}\${c.drug?"":" (not identified)"}</span><button type="button" data-rm="\${i}" aria-label="Remove \${esc(label)}">\${icon("x")}</button></li>\`;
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
  $("#chkResults").innerHTML=\`<div class="empty">\${icon("swap")}<h3>Add at least two medicines</h3><p>Results will show the interaction status, possible effects, a severity rating and general precautions for every pair.</p></div>\`;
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
  let html=\`<div class="reveal">
    <div class="summary s-\${top}" role="status">\${icon(sIcon)}<div>
      <h2>\${top==="none"?"No interaction recorded":"Highest severity: "+SEVERITY[top].label}</h2>
      <p>\${hits} of \${pairs.length} \${pairs.length===1?"pair":"pairs"} with a recorded interaction. \${sumText}</p>
      <div style="margin-top:10px">\${sevMeter(top)}</div>
    </div></div>\`;
  if(unknown.length){
    html+=\`<div class="alert" role="alert" style="margin-bottom:20px"><h2>\${icon("alertc")} Could not identify: \${unknown.map(u=>"“"+esc(u.input)+"”").join(", ")}</h2><p style="margin:0">Interaction information for \${unknown.length>1?"these names":"this name"} could not be verified, so \${unknown.length>1?"they were":"it was"} left out of the check. Ask a pharmacist about \${unknown.length>1?"them":"it"}.</p></div>\`;
  }
  pairs.forEach(p=>{
    const key=p.severity, rec=p.status==="interaction_recorded";
    html+=\`<section class="card pair-card" aria-label="\${esc(p.names[0])} and \${esc(p.names[1])}">
      <header><div class="pair-names"><span>\${esc(p.names[0])}</span><span class="plus">+</span><span>\${esc(p.names[1])}</span></div>\${sevMeter(key)}</header>
      <div class="facts">
        <div class="fact"><h4>Interaction status</h4><p>\${rec?"Interaction recorded in the demo dataset ("+SEVERITY[key].label.toLowerCase()+").":"No interaction recorded in the demo dataset."}</p></div>
        <div class="fact"><h4>Severity</h4><p>\${esc(p.severity_description)}</p></div>
        <div class="fact" style="grid-column:1/-1"><h4>Possible interaction</h4><p>\${rec?esc(p.possible_interaction):"The sample dataset holds no entry for this pair. Only a small set of well-known combinations is included, so this does not mean the combination is safe. Ask a pharmacist."}</p></div>
        \${rec?\`<div class="fact"><h4>Potential effects</h4>\${ul(p.effects)}</div><div class="fact"><h4>General precautions</h4>\${ul(p.precautions)}</div>\`:""}
      </div></section>\`;
  });
  html+=\`<div class="notice warn"><svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg><div><strong>Before you act on this result</strong><p>This is general education, not a diagnosis or a prescription. Herbal products, supplements, food, alcohol, your health conditions and your doses can all change risk. Bring your full medicine list to a pharmacist or doctor, and don’t start, stop or change a medicine on the strength of this page. \${EMERGENCY}</p></div></div></div>\`;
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
function block(title,items,cls){ return \`<div class="ans-block \${cls}"><h4>\${esc(title)}</h4><ul>\${items.map(i=>\`<li>\${esc(i)}</li>\`).join("")}</ul></div>\`; }
const TONE={common:"ans-common",serious:"ans-serious",precaution:"ans-prec",warning:"ans-warn"};
const INTENT_LABEL={side:"side effects",prec:"precautions",seek:"when to get professional help"};
function drugAnswerHTML(a){
  const label=INTENT_LABEL[a.intent];
  let h=label?\`<p><strong>\${esc(a.medicine.name)}:</strong> \${label}</p>\`:\`<p><strong>\${esc(a.medicine.name)}</strong> (\${esc(a.medicine.class)})</p>\`;
  if(a.text) h+=\`<p>\${esc(a.text)}</p>\`;
  (a.sections||[]).forEach(s=>{ h+=block(s.title,s.items,TONE[s.tone]||"ans-common"); });
  if(a.intent==="overview") h+=\`<p style="font-size:.94rem">Ask me about its precautions or interactions for more.</p>\`;
  return h;
}
function pairAnswerHTML(p){
  const an=esc(p.names[0]), bn=esc(p.names[1]);
  if(p.status!=="interaction_recorded") return \`<p><strong>\${an} + \${bn}</strong></p><p>I found no interaction recorded for this pair in the sample dataset. That doesn’t mean it’s safe. The dataset covers only a few well-known combinations, and I can’t verify this one. Please ask a pharmacist.</p>\`;
  return \`<p><strong>\${an} + \${bn}</strong> \${sevTag(p.severity)}</p><p>\${esc(p.possible_interaction)}</p>\${block("Potential effects",p.effects,"ans-serious")}\${block("General precautions",p.precautions,"ans-prec")}\`;
}
function renderAnswer(a){
  const note=\`<div class="ans-note">\${esc(a.disclaimer_note||"")}</div>\`;
  switch(a.type){
    case "emergency":
      return \`<div class="notice urgent" style="margin:0"><svg class="icon" aria-hidden="true"><use href="#i-alertc"/></svg><div><strong>This may be an emergency</strong><p>\${esc(a.text)}</p><p>\${esc(a.extra||"")}</p></div></div>\`;
    case "not_identified":
      return \`<p>I couldn’t identify a medicine in your question, so I can’t verify an answer and I won’t guess.</p>\${a.suggestion?\`<p>Did you mean <strong>\${esc(a.suggestion)}</strong>?</p>\`:""}<p>This demo knows these sample medicines: \${esc((a.known_medicines||[]).join(", "))}. Try using a generic name, for example “What are the common side effects of metformin?”</p>\`;
    case "interaction":
      return a.pairs.map(pairAnswerHTML).join("")+(a.truncated?\`<p>I checked the first three medicines. For more, use the <a href="#/checker">interaction checker</a>.</p>\`:"")+note;
    case "multi":
      return a.answers.map(drugAnswerHTML).join("")+note;
    case "specific_interaction":
      return \`<p><strong>\${esc(a.medicine.name)}</strong>: what I have on file for that combination</p>\`+a.interactions.map(i=>\`<div class="ans-block ans-warn"><h4>\${esc(i.with)} \${sevTag(i.severity)}</h4><ul><li>\${esc(i.note)}</li></ul></div>\`).join("")+\`<p style="font-size:.94rem">\${esc(a.caveat)}</p>\`+note;
    case "drug_interactions":
      return \`<p><strong>\${esc(a.medicine.name)}</strong>: interactions on file</p><div class="ans-block ans-warn"><h4>Known in the sample dataset</h4><ul>\${a.interactions.map(i=>\`<li>\${esc(i.with)}: \${esc(i.severity_label.toLowerCase())}. \${esc(i.note)}</li>\`).join("")}</ul></div><p style="font-size:.94rem">\${esc(a.caveat)} You can also use the <a href="#/checker?drugs=\${esc(a.medicine.id)}">interaction checker</a>.</p>\`+note;
    case "drug":
      return drugAnswerHTML(a)+note;
    default:
      return \`<p>I couldn’t process that question.</p>\`;
  }
}

const log=$("#chatLog");
function addMsg(html,who){
  const div=document.createElement("div");
  div.className="msg "+(who==="user"?"msg-user":"msg-ai");
  div.innerHTML=(who==="user"?"":\`<svg class="avatar" aria-hidden="true"><use href="#i-logo"/></svg>\`)+\`<div class="bubble">\${html}</div>\`;
  log.appendChild(div); log.scrollTop=log.scrollHeight; return div;
}
function greet(){
  addMsg(\`<p>Hi, I’m the MEDAWARE assistant. I can explain what a medicine is for, its common and serious side effects, precautions, and possible interactions.</p><p>In this demo I answer from a small sample dataset\${CATALOG.length?" ("+esc(listNames())+")":""}. I’m not a doctor or pharmacist, and I can’t give personal advice.</p>\`,"ai");
}
const SUGGESTIONS=["Can ibuprofen and warfarin interact?","What are the common side effects of metformin?","What precautions should I know about lisinopril?","Can I take aspirin with ibuprofen?"];
$("#chatSuggest").innerHTML=SUGGESTIONS.map(s=>\`<button type="button" class="pill-btn">\${esc(s)}</button>\`).join("");
let busy=false;
async function ask(q){
  q=q.trim(); if(!q||busy) return;
  busy=true; $("#chatSend").disabled=true;
  addMsg(\`<p>\${esc(q)}</p>\`,"user");
  const typing=addMsg(\`<div class="typing" role="status"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span> Analyzing your question…</div>\`,"ai");
  let html;
  try{
    const [r]=await Promise.all([postJson("/chat",{message:q}),wait(800)]);
    html=r.ok?renderAnswer(r.data):\`<p>\${esc((r.data&&r.data.message)||"Something went wrong. Please try again.")}</p>\`;
  }catch(e){
    html=\`<p>I couldn’t reach the MEDAWARE server. Start the backend (<strong>node medaware-all-in-one.js</strong>), open <strong>http://localhost:3000</strong> and try again.</p>\`;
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
`
};

/* ===================== 2. DATABASE (sample medicine data) ===================== */
const DB_DATA = {
 "meta": {
  "name": "MEDAWARE sample medicine database",
  "version": "1.0-demo",
  "generated": "2026-09-30",
  "status": "SAMPLE/DEMO DATA. Written from general public medication information. Not clinically reviewed and not verified against a live drug database.",
  "coverage": "10 medicines, 7 interaction pairs"
 },
 "severity_levels": {
  "none": {
   "label": "None recorded",
   "n": 0,
   "desc": "No interaction found in the demo dataset. This is not a guarantee that the combination is safe."
  },
  "minor": {
   "label": "Minor",
   "n": 1,
   "desc": "Limited significance for most people. Awareness or monitoring may be enough."
  },
  "moderate": {
   "label": "Moderate",
   "n": 2,
   "desc": "May need monitoring, a change in timing or dose, or an alternative. Check with a pharmacist or doctor."
  },
  "major": {
   "label": "Major",
   "n": 3,
   "desc": "Can cause serious harm. Usually avoided, or combined only under close medical supervision."
  }
 },
 "medicines": [
  {
   "id": "ibuprofen",
   "name": "Ibuprofen",
   "aliases": [
    "ibuprofen",
    "advil",
    "motrin",
    "brufen",
    "nurofen"
   ],
   "cls": "NSAID (nonsteroidal anti-inflammatory drug)",
   "use": "Used to relieve mild to moderate pain, reduce fever and ease inflammation, for example headache, dental pain, period pain, and muscle or joint pain.",
   "common": [
    "Stomach upset, heartburn or indigestion",
    "Nausea",
    "Diarrhoea or constipation",
    "Headache or dizziness"
   ],
   "serious": [
    "Black, tarry stools or vomiting blood (possible stomach bleeding)",
    "Chest pain, shortness of breath, or weakness on one side of the body or slurred speech",
    "Swelling of the face, lips or throat, or a severe skin rash",
    "Much less urine than usual, or new swelling in the legs or ankles",
    "Yellowing of the skin or eyes"
   ],
   "precautions": [
    "Take with food or milk to reduce stomach irritation",
    "Use the lowest effective dose for the shortest time",
    "Do not combine with other NSAIDs such as aspirin unless advised",
    "Take extra care with a history of stomach ulcers, asthma, kidney disease, heart disease or high blood pressure",
    "Ask a doctor before use during pregnancy"
   ],
   "warnings": [
    "NSAIDs carry a label warning about increased risk of heart attack and stroke, and of serious stomach or intestinal bleeding.",
    "Alcohol can increase the risk of stomach bleeding."
   ],
   "seek": [
    "Signs of bleeding (black stools, vomiting blood)",
    "Chest pain, trouble breathing, or stroke symptoms",
    "Swelling of the face or throat, or a severe rash",
    "Symptoms that persist or worsen despite treatment"
   ],
   "interactions": [
    {
     "with": "Warfarin and other blood thinners",
     "keys": [
      "warfarin",
      "blood thinner",
      "anticoagulant"
     ],
     "severity": "major",
     "note": "Raises the risk of serious bleeding."
    },
    {
     "with": "Aspirin and other NSAIDs",
     "keys": [
      "aspirin",
      "nsaid",
      "naproxen"
     ],
     "severity": "moderate",
     "note": "Adds to stomach irritation and bleeding risk."
    },
    {
     "with": "ACE inhibitors such as lisinopril",
     "keys": [
      "lisinopril",
      "ace inhibitor"
     ],
     "severity": "moderate",
     "note": "May weaken blood pressure control and strain the kidneys."
    },
    {
     "with": "Alcohol",
     "keys": [
      "alcohol",
      "drink",
      "wine",
      "beer"
     ],
     "severity": "moderate",
     "note": "Increases the chance of stomach irritation and bleeding."
    }
   ]
  },
  {
   "id": "paracetamol",
   "name": "Paracetamol (Acetaminophen)",
   "aliases": [
    "paracetamol",
    "acetaminophen",
    "tylenol",
    "panadol",
    "calpol"
   ],
   "cls": "Analgesic and antipyretic (pain and fever reliever)",
   "use": "Used to relieve mild to moderate pain and to reduce fever, for example headache, toothache, and cold or flu symptoms.",
   "common": [
    "Usually well tolerated at the recommended dose",
    "Occasionally nausea or a mild skin rash"
   ],
   "serious": [
    "Liver damage from taking too much (nausea, vomiting, loss of appetite, stomach pain, yellowing of the skin or eyes)",
    "Severe skin reactions such as blistering or peeling skin (rare)",
    "Signs of a severe allergic reaction such as swelling of the face or throat"
   ],
   "precautions": [
    "Never exceed the maximum daily dose on the label or the one your pharmacist gave you",
    "Check other products (cold and flu remedies, combination painkillers) so you don't double up on paracetamol",
    "Take extra care with liver disease or regular heavy alcohol use",
    "Ask a pharmacist about the right product and dose for children"
   ],
   "warnings": [
    "An overdose can cause severe liver damage, and symptoms may not appear for a day or more. Seek help even if you feel well."
   ],
   "seek": [
    "You may have taken more than the recommended amount, even if you feel fine",
    "Yellowing of the skin or eyes, or dark urine",
    "Blistering or peeling rash",
    "Fever that lasts more than a few days"
   ],
   "interactions": [
    {
     "with": "Warfarin",
     "keys": [
      "warfarin",
      "blood thinner",
      "anticoagulant"
     ],
     "severity": "moderate",
     "note": "Regular higher-dose use may raise INR and bleeding risk."
    },
    {
     "with": "Other paracetamol-containing products",
     "keys": [
      "cold and flu",
      "cold",
      "flu",
      "combination",
      "paracetamol",
      "acetaminophen"
     ],
     "severity": "major",
     "note": "Duplicate use can lead to an accidental overdose."
    },
    {
     "with": "Alcohol",
     "keys": [
      "alcohol",
      "drink",
      "wine",
      "beer"
     ],
     "severity": "moderate",
     "note": "Regular heavy drinking increases the risk of liver harm."
    }
   ]
  },
  {
   "id": "aspirin",
   "name": "Aspirin",
   "aliases": [
    "aspirin",
    "acetylsalicylic acid",
    "ecotrin"
   ],
   "cls": "NSAID and antiplatelet (salicylate)",
   "use": "Used at pain-relief doses for pain, fever and inflammation. Low-dose aspirin is sometimes prescribed or recommended by a doctor to reduce the risk of blood clots, heart attack and stroke.",
   "common": [
    "Stomach upset or heartburn",
    "Nausea",
    "Easier bruising"
   ],
   "serious": [
    "Black, tarry stools or vomiting blood (possible stomach bleeding)",
    "Wheezing, swelling of the face or throat, or a severe rash (allergic reaction)",
    "Ringing in the ears, especially at higher doses",
    "Sudden severe headache or weakness (possible bleeding in the brain, rare)"
   ],
   "precautions": [
    "Do not give to children or teenagers with a viral illness because of the risk of Reye's syndrome, unless a doctor says so",
    "Take with food to reduce stomach irritation",
    "Do not start daily low-dose aspirin without medical advice",
    "Tell your surgeon or dentist before procedures",
    "Take extra care with ulcers, bleeding disorders or asthma"
   ],
   "warnings": [
    "Aspirin increases the risk of bleeding.",
    "Reye's syndrome is a rare but serious condition linked to aspirin use in young people with viral illness."
   ],
   "seek": [
    "Signs of bleeding (black stools, vomiting blood, severe headache)",
    "Swelling of the face or throat, or trouble breathing",
    "Ringing in the ears or confusion"
   ],
   "interactions": [
    {
     "with": "Warfarin and other blood thinners",
     "keys": [
      "warfarin",
      "blood thinner",
      "anticoagulant"
     ],
     "severity": "major",
     "note": "Adds to bleeding risk."
    },
    {
     "with": "Ibuprofen and other NSAIDs",
     "keys": [
      "ibuprofen",
      "nsaid",
      "naproxen"
     ],
     "severity": "moderate",
     "note": "Adds to stomach irritation and bleeding risk. Ibuprofen may also interfere with low-dose aspirin's heart-protective effect."
    },
    {
     "with": "ACE inhibitors such as lisinopril",
     "keys": [
      "lisinopril",
      "ace inhibitor"
     ],
     "severity": "moderate",
     "note": "Higher aspirin doses may reduce the effect of the ACE inhibitor and affect the kidneys."
    },
    {
     "with": "Alcohol",
     "keys": [
      "alcohol",
      "drink",
      "wine",
      "beer"
     ],
     "severity": "moderate",
     "note": "Increases the risk of stomach bleeding."
    }
   ]
  },
  {
   "id": "metformin",
   "name": "Metformin",
   "aliases": [
    "metformin",
    "glucophage"
   ],
   "cls": "Biguanide (antidiabetic medicine)",
   "use": "Used to help control blood sugar in people with type 2 diabetes.",
   "common": [
    "Nausea or an upset stomach",
    "Diarrhoea, gas or stomach discomfort",
    "Metallic taste",
    "Reduced appetite"
   ],
   "serious": [
    "Lactic acidosis (rare): unusual muscle pain, fast breathing, unusual sleepiness, stomach pain with vomiting, feeling cold or dizzy",
    "Numbness, tingling or unusual tiredness with long-term use (possible vitamin B12 deficiency)",
    "Signs of a severe allergic reaction"
   ],
   "precautions": [
    "Taking it with meals often eases stomach effects, which usually improve over time",
    "Your kidney function should be checked regularly",
    "Tell your doctor before scans that use contrast dye, or before surgery",
    "Limit alcohol",
    "Do not stop or change your dose without advice"
   ],
   "warnings": [
    "The label carries a warning about lactic acidosis. Kidney problems, heavy alcohol use, liver disease and heart failure raise the risk.",
    "On its own it rarely causes low blood sugar, but the risk rises when combined with insulin or some other diabetes medicines."
   ],
   "seek": [
    "Unusual muscle pain, fast breathing, or severe drowsiness",
    "Persistent vomiting or severe stomach pain",
    "Signs of very low or very high blood sugar that you can't correct"
   ],
   "interactions": [
    {
     "with": "Alcohol",
     "keys": [
      "alcohol",
      "drink",
      "wine",
      "beer"
     ],
     "severity": "moderate",
     "note": "Heavy drinking raises the risk of lactic acidosis."
    },
    {
     "with": "Iodinated contrast dye (used in some scans)",
     "keys": [
      "contrast",
      "dye",
      "scan"
     ],
     "severity": "moderate",
     "note": "Metformin is sometimes paused around these scans. Your care team will advise."
    },
    {
     "with": "Insulin and some other diabetes medicines",
     "keys": [
      "insulin",
      "sulfonylurea"
     ],
     "severity": "moderate",
     "note": "Can increase the risk of low blood sugar."
    }
   ]
  },
  {
   "id": "amoxicillin",
   "name": "Amoxicillin",
   "aliases": [
    "amoxicillin",
    "amoxil",
    "amoxycillin"
   ],
   "cls": "Penicillin-type antibiotic",
   "use": "Used to treat certain bacterial infections, such as ear, throat, sinus, chest, urinary tract and skin infections. It does not work on viruses such as colds and flu.",
   "common": [
    "Diarrhoea",
    "Nausea or vomiting",
    "Mild skin rash",
    "Oral thrush"
   ],
   "serious": [
    "Severe allergic reaction: swelling of the face or throat, trouble breathing, widespread rash or hives",
    "Severe or bloody watery diarrhoea, which can happen during or after antibiotics",
    "Blistering or peeling skin",
    "Yellowing of the skin or eyes (rare)"
   ],
   "precautions": [
    "Tell your prescriber if you have ever reacted to penicillin or a similar antibiotic",
    "Take it exactly as prescribed and finish the course unless told otherwise",
    "Do not use leftover antibiotics or share them",
    "Tell your doctor about kidney problems"
   ],
   "warnings": [
    "People allergic to penicillins can have serious reactions.",
    "Antibiotics only help with bacterial infections."
   ],
   "seek": [
    "Trouble breathing or swelling of the face or throat",
    "Severe, persistent or bloody diarrhoea",
    "Blistering rash",
    "No improvement after a few days of treatment"
   ],
   "interactions": [
    {
     "with": "Warfarin",
     "keys": [
      "warfarin",
      "blood thinner",
      "anticoagulant"
     ],
     "severity": "moderate",
     "note": "May increase warfarin's effect. Extra INR monitoring is often arranged."
    },
    {
     "with": "Methotrexate",
     "keys": [
      "methotrexate"
     ],
     "severity": "moderate",
     "note": "Penicillins may raise methotrexate levels. Your doctor should be told."
    }
   ]
  },
  {
   "id": "warfarin",
   "name": "Warfarin",
   "aliases": [
    "warfarin",
    "coumadin",
    "jantoven"
   ],
   "cls": "Anticoagulant (blood thinner)",
   "use": "Used to prevent and treat harmful blood clots, for example in deep vein thrombosis, pulmonary embolism, some heart rhythm problems and mechanical heart valves.",
   "common": [
    "Easier bruising",
    "Minor bleeding such as nosebleeds or bleeding gums",
    "Bleeding from small cuts that takes longer to stop"
   ],
   "serious": [
    "Blood in the urine, black or bloody stools, or vomiting blood",
    "Severe headache, dizziness or confusion (possible bleeding in the brain)",
    "Coughing up blood, or unusually heavy menstrual bleeding",
    "Painful purple or dark areas on the skin or toes (rare)"
   ],
   "precautions": [
    "Have regular INR blood tests as arranged",
    "Keep your intake of vitamin K foods, such as leafy greens, fairly consistent",
    "Tell every doctor, dentist and pharmacist that you take warfarin",
    "Check before starting any new medicine, supplement or herbal product",
    "Take care to avoid falls and injuries, and limit alcohol",
    "Warfarin can harm an unborn baby, so tell your doctor if you may become pregnant"
   ],
   "warnings": [
    "Warfarin can cause major or fatal bleeding. The label carries a bleeding-risk warning.",
    "Many medicines, foods and supplements change its effect."
   ],
   "seek": [
    "Any serious bleeding, or bleeding that won't stop",
    "A head injury or a hard fall, even if you feel fine",
    "Severe headache or sudden weakness",
    "Black or bloody stools, or blood in the urine"
   ],
   "interactions": [
    {
     "with": "Ibuprofen and other NSAIDs",
     "keys": [
      "ibuprofen",
      "nsaid",
      "naproxen"
     ],
     "severity": "major",
     "note": "Raises the risk of serious bleeding."
    },
    {
     "with": "Aspirin",
     "keys": [
      "aspirin"
     ],
     "severity": "major",
     "note": "Adds to bleeding risk. Sometimes prescribed together under close supervision."
    },
    {
     "with": "Paracetamol (regular use)",
     "keys": [
      "paracetamol",
      "acetaminophen"
     ],
     "severity": "moderate",
     "note": "Regular higher-dose use may raise INR."
    },
    {
     "with": "Amoxicillin and some other antibiotics",
     "keys": [
      "amoxicillin",
      "antibiotic"
     ],
     "severity": "moderate",
     "note": "May raise INR."
    },
    {
     "with": "Vitamin K-rich foods",
     "keys": [
      "vitamin k",
      "spinach",
      "kale",
      "leafy",
      "greens"
     ],
     "severity": "moderate",
     "note": "Big changes in intake can alter warfarin's effect. Keep intake steady."
    },
    {
     "with": "St John's wort",
     "keys": [
      "st john",
      "st. john",
      "john's wort"
     ],
     "severity": "major",
     "note": "Can reduce warfarin's effect. Ask before using herbal products."
    },
    {
     "with": "Alcohol",
     "keys": [
      "alcohol",
      "drink",
      "wine",
      "beer"
     ],
     "severity": "moderate",
     "note": "Heavy or binge drinking can affect INR and bleeding risk."
    }
   ]
  },
  {
   "id": "atorvastatin",
   "name": "Atorvastatin",
   "aliases": [
    "atorvastatin",
    "lipitor"
   ],
   "cls": "Statin (cholesterol-lowering medicine)",
   "use": "Used to lower LDL (\"bad\") cholesterol and to reduce the risk of heart attack and stroke in people at risk.",
   "common": [
    "Muscle aches",
    "Headache",
    "Nausea, diarrhoea or constipation",
    "Joint pain",
    "Small rises in liver enzymes on blood tests"
   ],
   "serious": [
    "Severe muscle pain, weakness or dark urine (possible muscle breakdown)",
    "Yellowing of the skin or eyes, dark urine or upper stomach pain (possible liver problems)",
    "Signs of a severe allergic reaction"
   ],
   "precautions": [
    "Report unexplained muscle pain or weakness",
    "Your doctor may check liver tests and cholesterol levels",
    "Avoid large amounts of grapefruit juice",
    "Tell your doctor if you are pregnant, planning pregnancy or breastfeeding",
    "Do not stop without speaking to your doctor"
   ],
   "warnings": [
    "Statins can raise blood sugar slightly in some people.",
    "Muscle breakdown is rare but serious."
   ],
   "seek": [
    "Severe muscle pain or weakness, especially with fever or dark urine",
    "Yellowing of the skin or eyes",
    "Swelling of the face or throat"
   ],
   "interactions": [
    {
     "with": "Large amounts of grapefruit juice",
     "keys": [
      "grapefruit"
     ],
     "severity": "moderate",
     "note": "Can raise atorvastatin levels and the risk of side effects."
    },
    {
     "with": "Some antibiotics such as clarithromycin and erythromycin",
     "keys": [
      "clarithromycin",
      "erythromycin",
      "antibiotic"
     ],
     "severity": "moderate",
     "note": "Can raise atorvastatin levels. Your prescriber should be told."
    },
    {
     "with": "Fibrates such as gemfibrozil",
     "keys": [
      "fibrate",
      "gemfibrozil"
     ],
     "severity": "major",
     "note": "Raises the risk of muscle problems."
    }
   ]
  },
  {
   "id": "omeprazole",
   "name": "Omeprazole",
   "aliases": [
    "omeprazole",
    "prilosec",
    "losec"
   ],
   "cls": "Proton pump inhibitor (reduces stomach acid)",
   "use": "Used to treat heartburn, acid reflux (GERD) and stomach ulcers, and as part of treatment for H. pylori infection.",
   "common": [
    "Headache",
    "Nausea",
    "Diarrhoea or constipation",
    "Stomach pain or gas"
   ],
   "serious": [
    "Severe, persistent watery diarrhoea (possible C. difficile infection)",
    "Muscle spasms, irregular heartbeat or seizures (possible low magnesium, mostly with long-term use)",
    "Signs of a severe allergic reaction or a severe skin rash",
    "Reduced urine, or swelling (possible kidney problems)"
   ],
   "precautions": [
    "Follow the label for when to take it, usually before a meal",
    "Use over-the-counter products only for short courses unless a doctor advises otherwise",
    "Long-term use should be reviewed by a doctor",
    "Tell your doctor about symptoms that persist"
   ],
   "warnings": [
    "Long-term use has been linked to low magnesium, vitamin B12 deficiency and a higher risk of bone fractures.",
    "Difficulty swallowing, black stools, persistent vomiting or unintended weight loss need medical assessment rather than self-treatment."
   ],
   "seek": [
    "Black stools or vomiting blood",
    "Difficulty or pain when swallowing",
    "Unintended weight loss or persistent vomiting",
    "Severe or persistent diarrhoea"
   ],
   "interactions": [
    {
     "with": "Clopidogrel",
     "keys": [
      "clopidogrel",
      "plavix"
     ],
     "severity": "major",
     "note": "Omeprazole may reduce clopidogrel's effect. Combination is generally avoided."
    },
    {
     "with": "Methotrexate (high dose)",
     "keys": [
      "methotrexate"
     ],
     "severity": "moderate",
     "note": "May raise methotrexate levels."
    },
    {
     "with": "Ketoconazole and itraconazole",
     "keys": [
      "ketoconazole",
      "itraconazole",
      "antifungal"
     ],
     "severity": "moderate",
     "note": "Reduced stomach acid can lower how well these are absorbed."
    }
   ]
  },
  {
   "id": "lisinopril",
   "name": "Lisinopril",
   "aliases": [
    "lisinopril",
    "zestril",
    "prinivil"
   ],
   "cls": "ACE inhibitor (blood pressure medicine)",
   "use": "Used to treat high blood pressure and heart failure, to improve survival after a heart attack, and to protect the kidneys in some people with diabetes.",
   "common": [
    "Dry, persistent cough",
    "Dizziness or light-headedness, especially when standing up",
    "Headache",
    "Tiredness"
   ],
   "serious": [
    "Swelling of the face, lips, tongue or throat (angioedema)",
    "Very high potassium: muscle weakness, irregular heartbeat",
    "Fainting or very low blood pressure",
    "Reduced urination or kidney problems",
    "Yellowing of the skin or eyes"
   ],
   "precautions": [
    "Do not use during pregnancy. Tell your doctor at once if you become pregnant or plan to",
    "Avoid potassium supplements and salt substitutes unless your doctor advises them",
    "Stand up slowly and stay hydrated, especially when unwell",
    "Regular blood pressure and blood tests are usually needed"
   ],
   "warnings": [
    "The label carries a warning that ACE inhibitors can harm an unborn baby.",
    "Angioedema can be life-threatening."
   ],
   "seek": [
    "Swelling of the face, lips, tongue or throat, or trouble breathing",
    "Fainting or severe dizziness",
    "Muscle weakness or an irregular heartbeat",
    "Much less urine than usual"
   ],
   "interactions": [
    {
     "with": "Ibuprofen and other NSAIDs",
     "keys": [
      "ibuprofen",
      "nsaid",
      "naproxen"
     ],
     "severity": "moderate",
     "note": "May weaken blood pressure control and strain the kidneys."
    },
    {
     "with": "Aspirin (higher doses)",
     "keys": [
      "aspirin"
     ],
     "severity": "moderate",
     "note": "May reduce the effect of the ACE inhibitor and affect the kidneys."
    },
    {
     "with": "Potassium supplements, salt substitutes and some diuretics",
     "keys": [
      "potassium",
      "salt substitute",
      "spironolactone"
     ],
     "severity": "major",
     "note": "Can raise potassium to dangerous levels."
    },
    {
     "with": "Lithium",
     "keys": [
      "lithium"
     ],
     "severity": "major",
     "note": "Can raise lithium levels."
    }
   ]
  },
  {
   "id": "cetirizine",
   "name": "Cetirizine",
   "aliases": [
    "cetirizine",
    "zyrtec"
   ],
   "cls": "Second-generation antihistamine",
   "use": "Used to relieve allergy symptoms such as hay fever, sneezing, runny nose, itchy eyes and hives.",
   "common": [
    "Drowsiness or tiredness",
    "Dry mouth",
    "Headache",
    "Sore throat"
   ],
   "serious": [
    "Signs of a severe allergic reaction such as swelling of the face or throat",
    "Difficulty passing urine",
    "Marked agitation or mood changes",
    "Severe itching after stopping long-term use (rare)"
   ],
   "precautions": [
    "It can cause drowsiness in some people, so take care when driving or using machinery until you know how it affects you",
    "Avoid alcohol, which can increase drowsiness",
    "Ask a pharmacist about dosing if you have kidney or liver problems, are older, or for children",
    "Ask a doctor before use in pregnancy or breastfeeding"
   ],
   "warnings": [
    "Drowsiness can affect driving and safety at work.",
    "Severe itching has been reported in a small number of people after stopping long-term use."
   ],
   "seek": [
    "Swelling of the face or throat, or trouble breathing",
    "Difficulty passing urine",
    "Severe itching that begins after stopping the medicine"
   ],
   "interactions": [
    {
     "with": "Alcohol",
     "keys": [
      "alcohol",
      "drink",
      "wine",
      "beer"
     ],
     "severity": "moderate",
     "note": "Can increase drowsiness."
    },
    {
     "with": "Sedatives and sleeping medicines",
     "keys": [
      "sedative",
      "sleeping",
      "diazepam",
      "sleep"
     ],
     "severity": "moderate",
     "note": "May add to drowsiness."
    }
   ]
  }
 ],
 "interaction_pairs": [
  {
   "a": "ibuprofen",
   "b": "aspirin",
   "severity": "moderate",
   "possible": "Both are NSAID-type pain relievers. Together they add to stomach irritation and bleeding risk, and ibuprofen can interfere with the heart-protective effect of low-dose aspirin.",
   "effects": [
    "Higher chance of stomach pain, ulcers or bleeding in the digestive tract",
    "Possibly reduced protection from low-dose aspirin taken for the heart",
    "More bruising or bleeding in some people"
   ],
   "precautions": [
    "Don't combine pain relievers without asking a pharmacist or doctor",
    "If you take low-dose aspirin for heart protection, ask about timing or alternatives before using ibuprofen regularly",
    "Report black stools or vomiting blood immediately"
   ]
  },
  {
   "a": "ibuprofen",
   "b": "warfarin",
   "severity": "major",
   "possible": "Ibuprofen can irritate the stomach lining and affect platelets. That adds to warfarin's blood-thinning effect and raises the risk of serious bleeding.",
   "effects": [
    "Increased risk of stomach or intestinal bleeding",
    "Easier bruising, nosebleeds or bleeding gums",
    "Possible serious bleeding that needs urgent care"
   ],
   "precautions": [
    "Ask your prescriber or pharmacist before using any NSAID while taking warfarin",
    "Ask which pain reliever is appropriate for you",
    "Know the signs of bleeding: black or bloody stools, blood in the urine, severe headache"
   ]
  },
  {
   "a": "aspirin",
   "b": "warfarin",
   "severity": "major",
   "possible": "Both reduce the blood's ability to clot, in different ways. Together they raise the risk of bleeding, although some people are prescribed both on purpose under close supervision.",
   "effects": [
    "Increased risk of serious bleeding",
    "Easier bruising and prolonged bleeding from cuts",
    "Higher risk of bleeding in the stomach or brain"
   ],
   "precautions": [
    "Never start or stop either medicine without your prescriber's advice",
    "Keep to your regular INR checks",
    "Tell every healthcare provider that you take both"
   ]
  },
  {
   "a": "paracetamol",
   "b": "warfarin",
   "severity": "moderate",
   "possible": "Regular use of paracetamol, especially at higher doses over several days, may raise the INR (a measure of how long blood takes to clot) in people taking warfarin. Occasional use is generally considered lower risk.",
   "effects": [
    "Higher INR and increased bleeding risk with regular use",
    "Easier bruising or minor bleeding"
   ],
   "precautions": [
    "Tell your anticoagulant clinic if you start taking paracetamol regularly",
    "Stay within the dose on the label",
    "Report unusual bleeding or bruising"
   ]
  },
  {
   "a": "amoxicillin",
   "b": "warfarin",
   "severity": "moderate",
   "possible": "Some antibiotics, including amoxicillin, may increase warfarin's effect in some people and raise the INR. The effect varies from person to person.",
   "effects": [
    "INR may rise",
    "Increased bruising or bleeding"
   ],
   "precautions": [
    "Tell your anticoagulant clinic when you are prescribed an antibiotic",
    "An extra INR check is often arranged",
    "Report any bleeding, dark stools or unusual bruising"
   ]
  },
  {
   "a": "ibuprofen",
   "b": "lisinopril",
   "severity": "moderate",
   "possible": "NSAIDs like ibuprofen can reduce the blood-pressure-lowering effect of ACE inhibitors. With dehydration, or in older adults, they may also strain the kidneys and raise potassium.",
   "effects": [
    "Blood pressure may be less well controlled",
    "Higher risk of kidney problems",
    "Raised potassium levels"
   ],
   "precautions": [
    "Ask a pharmacist before using an NSAID regularly",
    "Stay hydrated, especially when unwell",
    "Report reduced urination, swelling or muscle weakness"
   ]
  },
  {
   "a": "aspirin",
   "b": "lisinopril",
   "severity": "moderate",
   "possible": "Higher (pain-relief) doses of aspirin may reduce the effect of ACE inhibitors and affect kidney function. Low-dose aspirin is generally considered less of a concern, but ask your clinician.",
   "effects": [
    "Blood pressure may be less well controlled",
    "Possible effects on kidney function"
   ],
   "precautions": [
    "Don't start regular aspirin without checking with your prescriber",
    "Mention all medicines at blood pressure reviews",
    "Report reduced urination or swelling"
   ]
  }
 ]
};

/* ===================== 3a. BACKEND: data access and name matching ===================== */
const D = (() => {
  /* Loads the sample database and provides name matching + interaction lookup.
     DEMO DATA ONLY: not clinically reviewed. */
  const fs = require('fs');
  const path = require('path');

  const DB = DB_DATA;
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

  return { DB, DRUGS, SEVERITY, DISCLAIMER, EMERGENCY, norm, shortName, byId, findDrug, findDrugsInText, suggestFor, pairResult, checkInteractions };

})();

/* ===================== 3b. BACKEND: rules-based assistant ===================== */
const ASSISTANT = (() => {
  /* Rules-based assistant grounded ONLY in the sample dataset.
     It never generates free text about medicines, so it cannot invent drug facts. */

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

  return { answer };

})();

/* ===================== 3c. BACKEND: openFDA label proxy ===================== */
const OPENFDA = (() => {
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

  return { lookup };

})();

/* ===================== 3d. BACKEND: web server and API routes ===================== */
/* MEDAWARE backend: zero-dependency Node.js server (Node 18+).
   Serves the website and a small JSON API. DEMO DATA ONLY. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { answer } = ASSISTANT;
const openfda = OPENFDA;

const PORT = Number(process.env.PORT) || 3000;
const SITE = path.join(__dirname, '..');
const ALLOWED_ORIGINS = (process.env.CORS_ORIGIN || 'http://127.0.0.1:5500,http://localhost:5500').split(',').map(s => s.trim());

/* Only these files are served publicly, so backend code and the database are never exposed. */
const STATIC = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/script.js': ['script.js', 'text/javascript; charset=utf-8']
};

const readStatic = async file => Buffer.from(FRONTEND[file], 'utf8');

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'"
};

/* Simple in-memory rate limit: 60 requests/minute per IP */
const hits = new Map();
const WINDOW = 60000, LIMIT = 60;
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (now - v.start > WINDOW) hits.delete(k); }, WINDOW).unref();
function limited(ip) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.start > WINDOW) { hits.set(ip, { start: now, n: 1 }); return false; }
  h.n++;
  return h.n > LIMIT;
}

function send(res, status, body, headers = {}) {
  const isObj = typeof body === 'object' && !Buffer.isBuffer(body);
  res.writeHead(status, { ...SECURITY_HEADERS, ...(isObj ? { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } : {}), ...headers });
  res.end(isObj ? JSON.stringify(body) : body);
}
const fail = (res, status, code, message, extra = {}) => send(res, status, { error: code, message, ...extra });

function readJson(req, limit = 10 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > limit) { reject(Object.assign(new Error('too large'), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); }
      catch { reject(Object.assign(new Error('invalid json'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

const cleanStr = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

const medicineView = d => ({
  id: d.id, name: d.name, class: d.cls, aliases: d.aliases, general_use: d.use,
  common_side_effects: d.common, serious_side_effects: d.serious, precautions: d.precautions,
  warnings: d.warnings, seek_help_if: d.seek,
  interactions: d.interactions.map(i => ({ with: i.with, severity: i.severity, severity_label: D.SEVERITY[i.severity].label, note: i.note }))
});

async function handleApi(req, res, url) {
  const p = url.pathname;

  if (req.method === 'GET' && p === '/api/health') return send(res, 200, { status: 'ok', data_status: 'sample', medicines: D.DRUGS.length });

  if (req.method === 'GET' && p === '/api/medicines') {
    return send(res, 200, { data_status: 'sample', count: D.DRUGS.length,
      medicines: D.DRUGS.map(d => ({ id: d.id, name: d.name, class: d.cls, aliases: d.aliases })), disclaimer: D.DISCLAIMER });
  }

  let m = p.match(/^\/api\/medicines\/([^/]+)$/);
  if (req.method === 'GET' && m) {
    const name = cleanStr(decodeURIComponent(m[1]), 60);
    const r = D.findDrug(name);
    if (!r.drug) return fail(res, 404, 'not_identified', 'This medicine could not be identified, so its information could not be verified.', { suggestions: r.suggestions.slice(0, 3).map(x => ({ id: x.id, name: D.shortName(x) })) });
    return send(res, 200, { data_status: 'sample', verified: false, medicine: medicineView(r.drug), disclaimer: D.DISCLAIMER });
  }

  if (req.method === 'POST' && p === '/api/interactions') {
    const body = await readJson(req);
    const list = Array.isArray(body.medicines) ? body.medicines.map(x => cleanStr(x, 60)).filter(Boolean) : [];
    if (list.length < 2 || list.length > 6) return fail(res, 422, 'invalid_input', 'Send "medicines" as an array of 2 to 6 names.');
    const result = D.checkInteractions(list);
    if (result.identified.length < 2) return send(res, 422, { error: 'not_enough_identified', message: 'At least two medicines must be identified. Unidentified names could not be verified.', ...result, disclaimer: D.DISCLAIMER });
    return send(res, 200, { data_status: 'sample', ...result, disclaimer: D.DISCLAIMER, emergency: D.EMERGENCY });
  }

  if (req.method === 'POST' && p === '/api/chat') {
    const body = await readJson(req);
    const message = cleanStr(body.message, 500);
    if (!message) return fail(res, 422, 'invalid_input', 'Send a non-empty "message" (up to 500 characters).');
    return send(res, 200, { ...answer(message), disclaimer: D.DISCLAIMER });
  }

  m = p.match(/^\/api\/openfda\/([^/]+)$/);
  if (req.method === 'GET' && m) {
    const name = cleanStr(decodeURIComponent(m[1]), 60);
    if (!/^[A-Za-z0-9][A-Za-z0-9 \-]{1,59}$/.test(name)) return fail(res, 422, 'invalid_input', 'Use letters, numbers, spaces and hyphens only (2 to 60 characters).');
    try {
      const out = await openfda.lookup(name);
      return send(res, out.found ? 200 : 404, { ...out, disclaimer: D.DISCLAIMER });
    } catch (e) {
      return fail(res, 502, 'upstream_unavailable', 'The openFDA service could not be reached. The information could not be verified.');
    }
  }

  return fail(res, 404, 'not_found', 'Unknown API route.');
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  const corsHeaders = origin && ALLOWED_ORIGINS.includes(origin)
    ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } : {};
  const url = new URL(req.url, 'http://localhost');
  const ip = req.socket.remoteAddress || 'unknown';
  /* Privacy: log method, path and status only, never request bodies (health-related text). */
  res.on('finish', () => console.log(`${req.method} ${url.pathname} ${res.statusCode}`));

  try {
    if (req.method === 'OPTIONS') return send(res, 204, '', corsHeaders);
    if (url.pathname.startsWith('/api/')) {
      Object.entries(corsHeaders).forEach(([k, v]) => res.setHeader(k, v));
      if (limited(ip)) return fail(res, 429, 'rate_limited', 'Too many requests. Please wait a minute and try again.');
      await handleApi(req, res, url);
    } else if (req.method === 'GET' && STATIC[url.pathname]) {
      const [file, type] = STATIC[url.pathname];
      readStatic(file).then(buf => send(res, 200, buf, { 'Content-Type': type })).catch(() => fail(res, 404, 'not_found', 'File not found.'));
    } else {
      fail(res, 404, 'not_found', 'Not found.');
    }
  } catch (err) {
    if (!res.headersSent) fail(res, err.status || 500, err.status === 413 ? 'payload_too_large' : err.status === 400 ? 'invalid_json' : 'server_error', err.status ? err.message : 'Something went wrong.');
  }
});

server.listen(PORT, () => console.log(`MEDAWARE running at http://localhost:${PORT}  (demo data, not for medical decisions)`));

