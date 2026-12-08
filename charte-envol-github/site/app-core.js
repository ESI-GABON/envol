"use strict";
const CONFIG = { supabaseUrl: "https://rfhqvkenoxwarjdvhrvt.supabase.co", supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmaHF2a2Vub3h3YXJqZHZocnZ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwNjk4NjYsImV4cCI6MjExMTY0NTg2Nn0.JZmsR8HIPRvcdId9kbNAxxqsjWn-M0VKJY_WA6aZUKw" };
const DRAFT = "envol_charte_draft", ADMIN = "envol_charte_admin", TTL = 7 * 24 * 3600 * 1000;

const $ = s => document.querySelector(s);
const app = $("#app");
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
function toast(t){ const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("on"), 2600); }
function store(k, v){ try{ v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function load(k){ try{ return JSON.parse(localStorage.getItem(k) || "null"); }catch(e){ return null; } }

async function rpc(fn, body){
  const r = await fetch(CONFIG.supabaseUrl + "/rest/v1/rpc/" + fn, { method:"POST",
    headers:{ "apikey":CONFIG.supabaseKey, "Authorization":"Bearer " + CONFIG.supabaseKey, "Content-Type":"application/json" },
    body: JSON.stringify(body) });
  const t = await r.text(); let d = null; try{ d = t ? JSON.parse(t) : null; }catch(e){}
  if (!r.ok){ const err = new Error((d && d.message) || "Erreur " + r.status); err.code = d && d.code; err.status = r.status; throw err; }
  return d;
}

/* Espace participant */
const P = Object.assign({ step:1, nom:"", telephone:"", email:"", age:"", sexe:"", projet:"", image:null, accepte:false }, load(DRAFT) || {});
if (P.step === 3) P.step = 1;
const saveDraft = () => store(DRAFT, { step:P.step, nom:P.nom, telephone:P.telephone, email:P.email, age:P.age, sexe:P.sexe, projet:P.projet, image:P.image });

function stepsBar(){
  const lab = ["Vos informations", "Lecture de la charte", "Confirmation"];
  return `<div class="steps" aria-label="Étapes">${lab.map((l, i) => `<div class="${i + 1 === P.step ? "on" : i + 1 < P.step ? "done" : ""}"><b>${i + 1 < P.step ? "✓" : i + 1}</b>${l}</div>`).join("")}</div>`;
}
function hero(){
  return `<section class="hero"><p class="eyebrow">Association PIVOT 4.0 · Programme ENVOL</p><h1>Charte d'engagement des participants</h1>
  <p>Parcours d'accompagnement entrepreneurial, décembre 2026 – avril 2027. Renseignez vos informations, lisez la charte, puis signez-la en ligne.</p></section>`;
}

function renderStep1(){
  app.innerHTML = hero() + stepsBar() + `
  <form class="card" id="f1" novalidate>
    <div class="grid">
      <label class="f full">Nom et prénom<input type="text" name="nom" autocomplete="name" required maxlength="150" value="${esc(P.nom)}"><span class="msg-err" data-e="nom"></span></label>
      <label class="f">Numéro de téléphone<input type="tel" name="telephone" autocomplete="tel" inputmode="tel" required maxlength="30" placeholder="+241 …" value="${esc(P.telephone)}"><span class="msg-err" data-e="telephone"></span></label>
      <label class="f">Adresse e-mail<input type="email" name="email" autocomplete="email" inputmode="email" required maxlength="200" value="${esc(P.email)}"><span class="msg-err" data-e="email"></span></label>
      <label class="f">Âge<input type="number" name="age" inputmode="numeric" min="10" max="99" required value="${esc(P.age)}"><span class="msg-err" data-e="age"></span></label>
      <div class="f"><span class="f" id="sexe-l" style="font-size:13.5px;font-weight:500;color:var(--ink);margin-bottom:6px;display:block">Sexe</span>
        <div class="seg" role="radiogroup" aria-labelledby="sexe-l">
          <label><input type="radio" name="sexe" value="Femme" ${P.sexe === "Femme" ? "checked" : ""}>Femme</label>
          <label><input type="radio" name="sexe" value="Homme" ${P.sexe === "Homme" ? "checked" : ""}>Homme</label>
        </div><span class="msg-err" data-e="sexe"></span></div>
      <label class="f full">Nom du projet <small>(facultatif)</small><input type="text" name="projet" maxlength="200" value="${esc(P.projet)}"></label>
    </div>
    <div class="actions"><button class="btn" type="submit">Valider et lire la charte →</button></div>
    <p class="note">Ces informations servent uniquement à l'organisation, au suivi et à l'évaluation du programme (article 7 de la charte).</p>
  </form>`;
  const f = $("#f1");
  f.addEventListener("input", () => { const d = new FormData(f); ["nom","telephone","email","age","sexe","projet"].forEach(k => P[k] = (d.get(k) || "").toString()); saveDraft(); });
  f.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(f); ["nom","telephone","email","age","sexe","projet"].forEach(k => P[k] = (d.get(k) || "").toString().trim());
    const errs = {};
    if (P.nom.length < 2) errs.nom = "Indiquez votre nom et votre prénom.";
    if ((P.telephone.match(/\d/g) || []).length < 6 || /[^\d+\s().-]/.test(P.telephone)) errs.telephone = "Numéro de téléphone invalide.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(P.email)) errs.email = "Adresse e-mail invalide.";
    const a = +P.age; if (!Number.isInteger(a) || a < 10 || a > 99) errs.age = "Indiquez votre âge (en années).";
    if (!P.sexe) errs.sexe = "Choisissez Femme ou Homme.";
    f.querySelectorAll(".msg-err").forEach(s => s.textContent = errs[s.dataset.e] || "");
    f.querySelectorAll("input[name]").forEach(i => i.classList.toggle("inv", !!errs[i.name] && i.type !== "radio"));
    const first = Object.keys(errs)[0];
    if (first){ const el = f.querySelector(`[name="${first}"]`); el && el.focus(); return; }
    P.step = 2; saveDraft(); render(); window.scrollTo(0, 0);
  });
}

function renderStep2(){
  const body = $("#charte-body").innerHTML;
  const consent = `<div class="consent" id="consent" role="group" aria-labelledby="consent-q">
    <p class="q" id="consent-q">Cochez l'une des deux cases (obligatoire) :</p>
    <label class="chk"><input type="checkbox" name="image" value="oui" ${P.image === true ? "checked" : ""}><span><strong>J'autorise</strong> l'Association PIVOT 4.0 et ses partenaires, dont l'Ambassade de France au Gabon, à utiliser les photos et vidéos sur lesquelles j'apparais pour la communication du programme (site internet, réseaux sociaux, rapports, presse), sans contrepartie financière, pour une durée de 3 ans.</span></label>
    <label class="chk"><input type="checkbox" name="image" value="non" ${P.image === false ? "checked" : ""}><span><strong>Je n'autorise pas</strong> l'utilisation des photos et vidéos sur lesquelles j'apparais.</span></label>
    <p class="msg-err" id="consent-err"></p></div>`;
  const today = new Date().toLocaleDateString("fr-FR", { day:"numeric", month:"long", year:"numeric" });
  app.innerHTML = hero() + stepsBar() + `
  <article class="doc">
    <div class="doc-head"><p class="eyebrow">Association PIVOT 4.0 · Programme ENVOL</p><h2>Charte d'engagement des participants</h2><p>Parcours d'accompagnement entrepreneurial · Décembre 2026 – avril 2027</p></div>
    <div class="doc-intro">En signant cette charte, chaque participant s'engage à suivre le parcours ENVOL jusqu'au bout, à appliquer les règles de vie de l'Association PIVOT 4.0 et à travailler activement sur son projet.</div>
    <div class="doc-body">${body.replace("<!--IMAGE-->", consent)}
      <h1>Article 12 – Acceptation et signatures</h1></div>
    <div class="sign">
      <p class="who">Je soussigné(e) <strong>${esc(P.nom)}</strong>${P.projet ? `, membre de l'équipe du projet <strong>${esc(P.projet)}</strong>` : ""}, déclare avoir lu et compris la présente charte, ses annexes ainsi que le Manuel du participant de l'Association PIVOT 4.0. Je m'engage à en respecter toutes les dispositions pendant toute la durée du programme ENVOL.</p>
      <table><tbody>
        <tr><td>Nom et prénom</td><td>${esc(P.nom)}</td></tr>
        <tr><td>Projet</td><td>${esc(P.projet) || "—"}</td></tr>
        <tr><td>Téléphone</td><td>${esc(P.telephone)}</td></tr>
        <tr><td>E-mail</td><td>${esc(P.email)}</td></tr>
        <tr><td>Date</td><td>${today}</td></tr>
        <tr><td>Lieu</td><td>Libreville</td></tr>
      </tbody></table>
      <label class="chk"><input type="checkbox" id="accepte" ${P.accepte ? "checked" : ""}><span><strong>Lu et approuvé.</strong> J'accepte les conditions de la charte d'engagement des participants du programme ENVOL.</span></label>
      <p class="msg-err" id="send-err"></p>
      <div class="actions">
        <button class="btn" id="send" type="button" ${P.accepte ? "" : "disabled"}>Envoyer ma charte signée</button>
        <button class="btn ghost" id="back" type="button">← Modifier mes informations</button>
      </div>
    </div>
  </article>`;
  const boxes = [...document.querySelectorAll('input[name="image"]')];
  boxes.forEach(b => b.addEventListener("change", () => {
    boxes.forEach(o => { if (o !== b) o.checked = false; });
    P.image = b.checked ? b.value === "oui" : null;
    $("#consent").classList.remove("inv"); $("#consent-err").textContent = ""; saveDraft();
  }));
  $("#accepte").addEventListener("change", e => { P.accepte = e.target.checked; $("#send").disabled = !P.accepte; });
  $("#back").addEventListener("click", () => { P.step = 1; saveDraft(); render(); window.scrollTo(0, 0); });
  $("#send").addEventListener("click", async () => {
    if (P.image === null){
      $("#consent").classList.add("inv"); $("#consent-err").textContent = "Indiquez votre choix sur le droit à l'image avant d'envoyer.";
      $("#consent").scrollIntoView({ behavior:"smooth", block:"center" }); return;
    }
    if (!P.accepte) return;
    const btn = $("#send"); btn.disabled = true; btn.textContent = "Envoi en cours…"; $("#send-err").textContent = "";
    try{
      await rpc("charte_submit", { p_nom:P.nom, p_telephone:P.telephone, p_email:P.email, p_age:+P.age, p_sexe:P.sexe, p_projet:P.projet || null, p_droit_image:P.image, p_accepte:true });
      P.step = 3; P.sentAt = new Date(); store(DRAFT, null); render(); window.scrollTo(0, 0);
    }catch(e){
      btn.disabled = false; btn.textContent = "Envoyer ma charte signée";
      $("#send-err").textContent = "L'envoi n'a pas abouti. Vérifiez votre connexion internet et réessayez.";
    }
  });
}

function renderStep3(){
  const d = (P.sentAt || new Date()).toLocaleString("fr-FR", { day:"numeric", month:"long", year:"numeric", hour:"2-digit", minute:"2-digit" });
  app.innerHTML = hero() + stepsBar() + `
  <section class="done-box">
    <div class="ic" aria-hidden="true">✓</div>
    <h2 style="margin:0 0 6px">Merci ${esc(P.nom.split(" ")[0])}, votre charte est signée.</h2>
    <p style="margin:0;color:var(--muted)">Votre engagement a bien été enregistré par l'équipe ENVOL. Bienvenue dans le programme !</p>
    <div class="recap">
      <div><span>Nom et prénom</span><b>${esc(P.nom)}</b></div>
      ${P.projet ? `<div><span>Projet</span><b>${esc(P.projet)}</b></div>` : ""}
      <div><span>Téléphone</span><b>${esc(P.telephone)}</b></div>
      <div><span>E-mail</span><b>${esc(P.email)}</b></div>
      <div><span>Âge · sexe</span><b>${esc(P.age)} ans · ${esc(P.sexe)}</b></div>
      <div><span>Droit à l'image</span><b>${P.image ? "J'autorise" : "Je n'autorise pas"}</b></div>
      <div><span>Charte acceptée le</span><b>${esc(d)}</b></div>
    </div>
    <div class="actions"><button class="btn ghost" type="button" onclick="window.print()">Imprimer ou enregistrer en PDF</button></div>
  </section>`;
}

/* Espace équipe */
const A = { pin:null, rows:[], q:"", confirm:null };
(function(){ const o = load(ADMIN); if (o && o.pin && o.exp > Date.now()){ A.pin = o.pin; store(ADMIN, { pin:o.pin, exp:Date.now() + TTL }); } else store(ADMIN, null); })();

function renderLogin(err){
  app.innerHTML = `<form class="card login" id="lg"><p class="eyebrow">Espace équipe</p><h2 style="margin:0 0 6px">Statistiques de la charte</h2>
    <p class="note" style="margin:0 0 16px">Entrez le code équipe (le même que pour l'outil d'évaluation des formations).</p>
    <label class="f">Code équipe<input type="password" name="pin" autocomplete="current-password" required autofocus></label>
    <p class="msg-err">${err ? esc(err) : ""}</p>
    <div class="actions" style="margin-top:8px"><button class="btn" type="submit">Se connecter</button><a class="btn ghost" href="#">← Formulaire</a></div></form>`;
  $("#lg").addEventListener("submit", async e => {
    e.preventDefault(); const pin = new FormData(e.target).get("pin");
    const b = e.target.querySelector("button"); b.disabled = true; b.textContent = "Vérification…";
    try{ A.rows = await rpc("charte_admin_data", { pin }) || []; A.pin = pin; A.loaded = true; store(ADMIN, { pin, exp:Date.now() + TTL }); renderAdmin(); }
    catch(x){ renderLogin(x.code === "28000" ? "Code incorrect." : "Connexion impossible pour le moment."); }
  });
}

function bars(items, total, alt){
  if (!total) return `<p class="empty">Aucune signature pour l'instant.</p>`;
  return items.map(([l, n]) => `<div class="bar${alt ? " alt" : ""}"><span>${esc(l)}</span><span class="t"><i style="width:${pct(n, total)}%"></i></span><span class="n">${n} · ${pct(n, total)} %</span></div>`).join("");
}
function ageGroup(a){ return a < 18 ? "Moins de 18" : a <= 24 ? "18 – 24 ans" : a <= 29 ? "25 – 29 ans" : a <= 35 ? "30 – 35 ans" : "Plus de 35"; }
const fmtDate = s => new Date(s).toLocaleString("fr-FR", { day:"2-digit", month:"2-digit", year:"numeric", hour:"2-digit", minute:"2-digit" });

function renderAdmin(){
  const R = A.rows, n = R.length;
  const f = R.filter(r => r.sexe === "Femme").length, h = n - f;
  const img = R.filter(r => r.droit_image).length;
  const avg = n ? (R.reduce((s, r) => s + r.age, 0) / n).toFixed(1).replace(".", ",") : "—";
  const groups = ["Moins de 18","18 – 24 ans","25 – 29 ans","30 – 35 ans","Plus de 35"].map(g => [g, R.filter(r => ageGroup(r.age) === g).length]).filter(([g, c]) => c || !/Moins|Plus/.test(g));
  const proj = {}; R.forEach(r => { const k = (r.projet || "Non renseigné").trim(); proj[k] = (proj[k] || 0) + 1; });
  const projList = Object.entries(proj).sort((a, b) => b[1] - a[1]);
  const imgBySexe = ["Femme","Homme"].map(s => { const g = R.filter(r => r.sexe === s); return [s + " · autorise", g.filter(r => r.droit_image).length, g.length]; });
  const q = A.q.toLowerCase();
  const list = R.filter(r => !q || [r.nom, r.email, r.telephone, r.projet].join(" ").toLowerCase().includes(q));
  const link = location.origin + location.pathname;
  app.innerHTML = `
  <div class="adm-top"><div><p class="eyebrow">Espace équipe · Programme ENVOL</p><h1>Signatures de la charte</h1></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost sm" id="refresh">Actualiser</button><button class="btn ghost sm" id="csv" ${n ? "" : "disabled"}>Exporter (Excel / CSV)</button><button class="btn ghost sm" id="logout">Se déconnecter</button></div></div>
  <div class="linkbox"><strong style="font-size:13px">Lien à envoyer aux participants :</strong><code>${esc(link)}</code><button class="btn sm" id="copy">Copier le lien</button></div>
  <div class="kpis">
    <div class="kpi"><div class="l">Chartes signées</div><div class="v">${n}</div><div class="s">au total</div></div>
    <div class="kpi"><div class="l">Femmes</div><div class="v">${pct(f, n)} %</div><div class="s">${f} femme${f > 1 ? "s" : ""} · ${h} homme${h > 1 ? "s" : ""}</div></div>
    <div class="kpi"><div class="l">Âge moyen</div><div class="v">${avg}</div><div class="s">${n ? `de ${Math.min(...R.map(r => r.age))} à ${Math.max(...R.map(r => r.age))} ans` : "ans"}</div></div>
    <div class="kpi"><div class="l">Droit à l'image accordé</div><div class="v">${pct(img, n)} %</div><div class="s">${img} sur ${n}</div></div>
  </div>
  <div class="panels">
    <div class="panel"><h3>Répartition par sexe</h3>${bars([["Femmes", f], ["Hommes", h]], n)}</div>
    <div class="panel"><h3>Répartition par âge</h3>${bars(groups, n)}</div>
    <div class="panel"><h3>Droit à l'image</h3>${bars([["Autorise", img], ["N'autorise pas", n - img]], n)}
      ${n ? imgBySexe.map(([l, c, t]) => `<div class="bar alt"><span>${esc(l)}</span><span class="t"><i style="width:${pct(c, t)}%"></i></span><span class="n">${c}/${t} · ${pct(c, t)} %</span></div>`).join("") : ""}</div>
    <div class="panel"><h3>Par projet</h3>${bars(projList, n)}</div>
  </div>
  <div class="toolbar"><h3 style="margin:0;font-size:16px">Liste des participants (${list.length})</h3><input type="search" id="q" placeholder="Rechercher un nom, un e-mail, un projet…" value="${esc(A.q)}"></div>
  <div class="tbl-wrap"><table class="list cards"><thead><tr><th>Nom et prénom</th><th>Téléphone</th><th>E-mail</th><th>Âge</th><th>Sexe</th><th>Projet</th><th>Droit à l'image</th><th>Signée le</th><th></th></tr></thead><tbody>
  ${list.length ? list.map(r => `<tr>
    <td data-l="Nom"><b>${esc(r.nom)}</b></td><td data-l="Téléphone"><a href="tel:${esc(r.telephone.replace(/[^\d+]/g, ""))}">${esc(r.telephone)}</a></td><td data-l="E-mail"><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></td>
    <td data-l="Âge">${r.age}</td><td data-l="Sexe">${esc(r.sexe)}</td><td data-l="Projet">${esc(r.projet) || "—"}</td>
    <td data-l="Droit à l'image"><span class="pill ${r.droit_image ? "y" : "n"}">${r.droit_image ? "Autorise" : "N'autorise pas"}</span></td>
    <td data-l="Signée le">${fmtDate(r.created_at)}</td>
    <td data-l="">${A.confirm === r.id ? `<button class="btn danger sm" data-yes="${r.id}">Confirmer</button> <button class="btn ghost sm" data-no>Annuler</button>` : `<button class="btn danger sm" data-del="${r.id}" title="Retirer cette signature">Retirer</button>`}</td></tr>`).join("") : `<tr><td colspan="9" class="empty" style="padding:16px">${n ? "Aucun résultat pour cette recherche." : "Aucune charte signée pour l'instant. Envoyez le lien ci-dessus aux participants."}</td></tr>`}
  </tbody></table></div>`;
  $("#refresh").onclick = async () => { try{ A.rows = await rpc("charte_admin_data", { pin:A.pin }) || []; renderAdmin(); toast("Données à jour"); }catch(e){ toast("Actualisation impossible"); } };
  $("#logout").onclick = () => { A.pin = null; A.rows = []; A.loaded = false; store(ADMIN, null); location.hash = ""; };
  $("#copy").onclick = async () => { try{ await navigator.clipboard.writeText(link); toast("Lien copié"); }catch(e){ toast(link); } };
  $("#csv").onclick = exportCsv;
  const qi = $("#q"); qi.oninput = () => { A.q = qi.value; const pos = qi.selectionStart; renderAdmin(); const n2 = $("#q"); n2.focus(); n2.setSelectionRange(pos, pos); };
  app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { A.confirm = +b.dataset.del; renderAdmin(); });
  app.querySelectorAll("[data-no]").forEach(b => b.onclick = () => { A.confirm = null; renderAdmin(); });
  app.querySelectorAll("[data-yes]").forEach(b => b.onclick = async () => {
    try{ await rpc("charte_admin_delete", { pin:A.pin, p_id:+b.dataset.yes }); A.rows = A.rows.filter(r => r.id !== +b.dataset.yes); A.confirm = null; renderAdmin(); toast("Signature retirée"); }
    catch(e){ toast("Suppression impossible"); }
  });
}

function exportCsv(){
  const head = ["Nom et prénom","Téléphone","E-mail","Âge","Sexe","Projet","Droit à l'image","Charte acceptée","Date de signature"];
  const cell = v => { const s = String(v == null ? "" : v); return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const lines = [head].concat(A.rows.slice().reverse().map(r => [r.nom, r.telephone, r.email, r.age, r.sexe, r.projet || "", r.droit_image ? "Autorise" : "N'autorise pas", "Oui", fmtDate(r.created_at)]));
  const blob = new Blob(["﻿" + lines.map(l => l.map(cell).join(";")).join("\r\n")], { type:"text/csv;charset=utf-8" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "charte-envol-signatures-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* Routage */
async function render(){
  if (location.hash === "#equipe"){
    if (!A.pin) return renderLogin();
    if (!A.loaded){ app.innerHTML = `<p class="note">Chargement…</p>`; try{ A.rows = await rpc("charte_admin_data", { pin:A.pin }) || []; A.loaded = true; }catch(e){ A.pin = null; store(ADMIN, null); return renderLogin(e.code === "28000" ? "Code expiré, reconnectez-vous." : "Connexion impossible pour le moment."); } }
    return renderAdmin();
  }
  if (P.step === 3) return renderStep3();
  if (P.step === 2 && P.nom) return renderStep2();
  P.step = 1; renderStep1();
}
$("#goAdmin").addEventListener("click", () => { location.hash = "equipe"; window.scrollTo(0, 0); });
window.addEventListener("hashchange", () => render());
render();
