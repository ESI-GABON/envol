/* Espace équipe au même format que PAI (barre latérale, cartes, tableaux), aux couleurs ENVOL. */
(function(){
  var css = `
.modes{display:flex;border:1px solid var(--line);padding:3px;gap:2px;margin-left:auto;margin-right:14px}
.modes a{display:flex;align-items:center;gap:7px;padding:8px 14px;font-size:14px;font-weight:500;color:var(--ink);text-decoration:none}
.modes a.on{background:var(--green);color:#fff}
.modes svg{width:16px;height:16px}
body.adm main{max-width:none;padding:0}
body.adm footer{display:none}
.shell{display:grid;grid-template-columns:280px 1fr;min-height:calc(100vh - 69px)}
.shell.col{grid-template-columns:72px 1fr}
.side{border-right:1px solid var(--line);display:flex;flex-direction:column;position:sticky;top:69px;height:calc(100vh - 69px);background:#fff}
.side-h{display:flex;justify-content:space-between;align-items:flex-start;padding:22px 18px 18px 22px;border-bottom:1px solid var(--line)}
.side-h b{font-family:var(--display);font-size:18px;color:var(--ink);display:block}
.side-h span{font-size:13px;color:var(--muted)}
.side-t{width:36px;height:36px;border:1px solid var(--line);background:#fff;display:grid;place-items:center;cursor:pointer;color:var(--muted);flex:none}
.nav{padding:14px 12px;display:flex;flex-direction:column;gap:2px;flex:1;overflow:auto}
.nav .sec{font-size:11px;letter-spacing:.12em;color:var(--subtle);font-weight:600;padding:18px 12px 6px}
.nav button{display:flex;align-items:center;gap:12px;width:100%;padding:11px 12px;border:0;background:none;font:inherit;font-size:15px;color:var(--ink);cursor:pointer;text-align:left;border-left:3px solid transparent}
.nav button:hover{background:var(--bg2)}
.nav button.on{background:var(--green-soft);color:var(--green);font-weight:600;border-left-color:var(--green)}
.nav svg{width:20px;height:20px;flex:none}
.side-f{border-top:1px solid var(--line);padding:10px 12px}
.side-f button.out{color:var(--err)}
.shell.col .side-h div,.shell.col .nav span,.shell.col .nav .sec,.shell.col .side-f span{display:none}
.shell.col .side-h{padding:18px 16px;justify-content:center}
.content{padding:34px clamp(16px,4vw,56px) 60px;min-width:0}
.crumb{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--muted);margin:0 0 4px}
.crumb::before{content:"";width:7px;height:7px;background:var(--green)}
.content h1.big,h1.big{font-family:var(--display);font-size:clamp(28px,4vw,44px);margin:0 0 16px;color:var(--fg)}
.tbar{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.tbar select,.tbar input{width:auto;min-width:200px;background:var(--bg2)}
.tb{display:inline-flex;align-items:center;gap:9px;padding:11px 18px;border:1px solid var(--line);background:#fff;font:inherit;font-size:15px;color:var(--ink);cursor:pointer;min-height:48px}
.tb:hover{background:var(--bg2)}
.tb svg{width:18px;height:18px}
.src{font-size:13.5px;color:var(--muted);margin:0 0 22px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));border:1px solid var(--line);margin-bottom:24px}
.cards>div{padding:20px 26px;border-right:1px solid var(--line)}
.cards>div:last-child{border-right:0}
.cards .l{font-size:14px;color:var(--muted)}
.cards .v{font-family:var(--display);font-size:38px;font-weight:700;line-height:1.15;color:var(--fg);margin:4px 0}
.cards .s{font-size:13.5px;color:var(--muted)}
.box{border:1px solid var(--line);padding:24px 30px;margin-bottom:24px}
.box h3{margin:0 0 14px;font-size:17px}
.box p{color:var(--muted);margin:0 0 14px}
.tbl{width:100%;border-collapse:collapse;font-size:14px}
.tbl th{background:var(--bg2);text-align:left;font-weight:500;color:var(--muted);padding:12px 12px;border-bottom:1px solid var(--line);white-space:nowrap}
.tbl td{padding:12px 12px;border-bottom:1px solid var(--line);vertical-align:top}
.tbl td.num,.tbl th.num{text-align:right;font-variant-numeric:tabular-nums}
.tbl tr:last-child td{border-bottom:0}
.meter{display:inline-block;width:120px;height:8px;background:var(--bg2);vertical-align:middle;margin-right:8px}
.meter i{display:block;height:100%;background:var(--green)}
.linkrow{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.linkrow code{background:var(--green-soft);padding:10px 12px;font-size:14px;flex:1;min-width:220px;word-break:break-all}
.seg{border:0;gap:12px}
.seg label{border:1px solid #c9cfcb!important;justify-content:flex-start;padding:11px 14px;gap:10px}
.seg input{position:static;opacity:1;pointer-events:auto;width:20px;height:20px;margin:0;accent-color:var(--green);cursor:pointer}
.seg label:has(input:checked){background:var(--green-soft);color:var(--ink);border-color:var(--green)!important}
.lg-wrap{max-width:440px;margin:60px auto;padding:0 16px}
@media (max-width:900px){
 .shell,.shell.col{grid-template-columns:1fr}
 .side{position:static;height:auto;border-right:0;border-bottom:1px solid var(--line)}
 .side-h{display:none}
 .nav{flex-direction:row;flex-wrap:wrap;padding:8px}
 .nav .sec{display:none}
 .nav button{width:auto;padding:9px 10px;font-size:14px;border-left:0;border-bottom:3px solid transparent}
 .nav button.on{border-bottom-color:var(--green)}
 .side-f{display:flex;gap:4px;padding:4px 8px}
 .side-f button{width:auto}
 .modes a span{display:none}
 .top-in img.amb{display:none}
 .tbl.resp thead{display:none}
 .tbl.resp tr{display:block;border-bottom:1px solid var(--line);padding:8px 0}
 .tbl.resp td{display:flex;gap:10px;border:0;padding:4px 10px}
 .tbl.resp td::before{content:attr(data-l);color:var(--subtle);width:40%;flex:none}
 .cards>div{border-right:0;border-bottom:1px solid var(--line)}
}`;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var I = {
    dash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    stats:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h16M7 16V10M11 16V6M15 16v-4M19 16V8"/></svg>',
    users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.8.7 3 2.5 3.5 5.2"/></svg>',
    pdf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    xls:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
    ref:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg>',
    clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/></svg>',
    side:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><rect x="3" y="4" width="18" height="16"/><path d="M9 4v16"/></svg>',
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 11l8-7 8 7v9H4z"/></svg>',
    gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
    link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
  };

  var top = document.querySelector(".top-in"), modes = document.createElement("nav");
  modes.className = "modes"; modes.setAttribute("aria-label", "Espace");
  modes.innerHTML = '<a href="#" data-m="p">' + I.home + '<span>Participant</span></a><a href="#equipe" data-m="e">' + I.gear + '<span>Équipe</span></a>';
  top.insertBefore(modes, top.querySelector("img.amb"));
  function syncMode(){ var e = location.hash === "#equipe"; document.body.classList.toggle("adm", e && !!A.pin); modes.querySelector('[data-m=p]').classList.toggle("on", !e); modes.querySelector('[data-m=e]').classList.toggle("on", e); }
  window.addEventListener("hashchange", syncMode);

  var V = { view:"dash", col:false, sexe:"", projet:"" };
  var oldLogin = renderLogin;
  renderLogin = function(err){ document.body.classList.remove("adm"); syncMode(); oldLogin(err); app.querySelector(".login").classList.add("lg-wrap"); };

  function filtered(){ return A.rows.filter(function(r){ return (!V.sexe || r.sexe === V.sexe) && (!V.projet || (r.projet || "Non renseigné") === V.projet); }); }
  function stats(R){
    var n = R.length, f = R.filter(function(r){ return r.sexe === "Femme"; }).length, img = R.filter(function(r){ return r.droit_image; }).length;
    var ages = R.map(function(r){ return r.age; });
    var groups = ["Moins de 18","18 – 24 ans","25 – 29 ans","30 – 35 ans","Plus de 35"].map(function(g){ return [g, R.filter(function(r){ return ageGroup(r.age) === g; }).length]; }).filter(function(x){ return x[1] || !/Moins|Plus/.test(x[0]); });
    var pj = {}; R.forEach(function(r){ var k = (r.projet || "Non renseigné").trim(); pj[k] = pj[k] || { n:0, f:0, img:0 }; pj[k].n++; if (r.sexe === "Femme") pj[k].f++; if (r.droit_image) pj[k].img++; });
    return { n:n, f:f, h:n - f, img:img, avg: n ? (ages.reduce(function(a, b){ return a + b; }, 0) / n).toFixed(1).replace(".", ",") : "—", min: n ? Math.min.apply(null, ages) : null, max: n ? Math.max.apply(null, ages) : null, groups:groups, proj: Object.keys(pj).sort(function(a, b){ return pj[b].n - pj[a].n; }).map(function(k){ return [k, pj[k]]; }) };
  }
  function meter(c, t){ return '<span class="meter"><i style="width:' + pct(c, t) + '%"></i></span>'; }
  function rows(list){ return list.map(function(x){ return '<tr><td>' + esc(x[0]) + '</td><td class="num">' + x[1] + '</td><td>' + meter(x[1], x[2]) + pct(x[1], x[2]) + ' %</td></tr>'; }).join(""); }

  function viewDash(S){
    var link = location.origin + location.pathname;
    return '<div class="cards"><div><div class="l">Chartes signées</div><div class="v">' + S.n + '</div><div class="s">participants</div></div>'
      + '<div><div class="l">Femmes</div><div class="v">' + pct(S.f, S.n) + ' %</div><div class="s">' + S.f + ' femme' + (S.f > 1 ? "s" : "") + ' · ' + S.h + ' homme' + (S.h > 1 ? "s" : "") + '</div></div>'
      + '<div><div class="l">Âge moyen</div><div class="v">' + S.avg + '</div><div class="s">' + (S.n ? "de " + S.min + " à " + S.max + " ans" : "ans") + '</div></div>'
      + '<div><div class="l">Droit à l\'image accordé</div><div class="v">' + pct(S.img, S.n) + ' %</div><div class="s">' + S.img + ' sur ' + S.n + '</div></div></div>'
      + '<div class="box"><h3>Lien à envoyer aux participants</h3><p>Chaque personne ouvre ce lien, renseigne ses informations, lit la charte, coche son choix sur le droit à l\'image et accepte les conditions.</p><div class="linkrow"><code>' + esc(link) + '</code><button class="tb" id="copy">' + I.link + 'Copier le lien</button></div></div>'
      + '<div class="box"><h3>Synthèse par projet</h3>' + (S.n ? '<table class="tbl resp"><thead><tr><th>Projet</th><th class="num">Chartes</th><th class="num">Femmes</th><th>Droit à l\'image</th></tr></thead><tbody>'
      + S.proj.map(function(p){ return '<tr><td data-l="Projet">' + esc(p[0]) + '</td><td data-l="Chartes" class="num">' + p[1].n + '</td><td data-l="Femmes" class="num">' + p[1].f + '</td><td data-l="Droit à l\'image">' + meter(p[1].img, p[1].n) + pct(p[1].img, p[1].n) + ' %</td></tr>'; }).join("") + '</tbody></table>' : '<p>Aucune charte signée pour l\'instant.</p>') + '</div>';
  }
  function viewStats(S, R){
    if (!S.n) return '<div class="box"><p>Aucune charte signée pour l\'instant.</p></div>';
    var bySexe = ["Femme","Homme"].map(function(s){ var g = R.filter(function(r){ return r.sexe === s; }); return [s + "s", g.filter(function(r){ return r.droit_image; }).length, g.length]; });
    return '<div class="box"><h3>Répartition par sexe</h3><table class="tbl"><thead><tr><th>Sexe</th><th class="num">Nombre</th><th>Part</th></tr></thead><tbody>' + rows([["Femmes", S.f, S.n], ["Hommes", S.h, S.n]]) + '</tbody></table></div>'
      + '<div class="box"><h3>Répartition par âge</h3><table class="tbl"><thead><tr><th>Tranche d\'âge</th><th class="num">Nombre</th><th>Part</th></tr></thead><tbody>' + rows(S.groups.map(function(g){ return [g[0], g[1], S.n]; })) + '</tbody></table></div>'
      + '<div class="box"><h3>Droit à l\'image</h3><table class="tbl"><thead><tr><th>Choix</th><th class="num">Nombre</th><th>Part</th></tr></thead><tbody>' + rows([["J'autorise", S.img, S.n], ["Je n'autorise pas", S.n - S.img, S.n]]) + rows(bySexe.map(function(b){ return [b[0] + " qui autorisent", b[1], b[2]]; })) + '</tbody></table></div>';
  }
  function viewList(R){
    var q = A.q.toLowerCase(), list = R.filter(function(r){ return !q || [r.nom, r.email, r.telephone, r.projet].join(" ").toLowerCase().indexOf(q) >= 0; });
    return '<div class="tbar"><input type="search" id="q" placeholder="Rechercher un nom, un e-mail, un projet…" value="' + esc(A.q) + '"></div>'
      + '<div class="box" style="padding:0;overflow-x:auto"><table class="tbl resp"><thead><tr><th>Nom et prénom</th><th>Téléphone</th><th>E-mail</th><th class="num">Âge</th><th>Sexe</th><th>Projet</th><th>Droit à l\'image</th><th>Signée le</th><th></th></tr></thead><tbody>'
      + (list.length ? list.map(function(r){ return '<tr><td data-l="Nom"><b>' + esc(r.nom) + '</b></td><td data-l="Téléphone"><a href="tel:' + esc(r.telephone.replace(/[^\d+]/g, "")) + '">' + esc(r.telephone) + '</a></td><td data-l="E-mail"><a href="mailto:' + esc(r.email) + '">' + esc(r.email) + '</a></td><td data-l="Âge" class="num">' + r.age + '</td><td data-l="Sexe">' + esc(r.sexe) + '</td><td data-l="Projet">' + (esc(r.projet) || "—") + '</td><td data-l="Droit à l\'image"><span class="pill ' + (r.droit_image ? "y" : "n") + '">' + (r.droit_image ? "Autorise" : "N'autorise pas") + '</span></td><td data-l="Signée le">' + fmtDate(r.created_at) + '</td><td data-l="">' + (A.confirm === r.id ? '<button class="btn danger sm" data-yes="' + r.id + '">Confirmer</button> <button class="btn ghost sm" data-no>Annuler</button>' : '<button class="btn danger sm" data-del="' + r.id + '">Retirer</button>') + '</td></tr>'; }).join("")
        : '<tr><td colspan="9" style="padding:18px;color:var(--subtle)">' + (R.length ? "Aucun résultat pour cette recherche." : "Aucune charte signée pour l'instant.") + '</td></tr>') + '</tbody></table></div>';
  }

  renderAdmin = function(){
    syncMode(); document.body.classList.add("adm");
    var R = filtered(), S = stats(R), projets = Array.from(new Set(A.rows.map(function(r){ return r.projet || "Non renseigné"; }))).sort();
    var titles = { dash:"Suivi des signatures", stats:"Répartitions", list:"Participants" };
    var nb = function(v, ic, t){ return '<button data-v="' + v + '" class="' + (V.view === v ? "on" : "") + '" title="' + t + '">' + ic + '<span>' + t + '</span></button>'; };
    app.innerHTML = '<div class="shell' + (V.col ? " col" : "") + '"><aside class="side"><div class="side-h"><div><b>Espace équipe</b><span>Charte ENVOL</span></div><button class="side-t" id="col" title="Réduire le menu">' + I.side + '</button></div>'
      + '<nav class="nav">' + nb("dash", I.dash, "Tableau de bord") + nb("stats", I.stats, "Répartitions") + nb("list", I.users, "Participants")
      + '<div class="sec">EXPORTS</div><button data-a="pdf" title="Exporter en PDF">' + I.pdf + '<span>Exporter en PDF</span></button><button data-a="xls" title="Exporter en Excel">' + I.xls + '<span>Exporter en Excel</span></button><button data-a="ref" title="Actualiser les données">' + I.ref + '<span>Actualiser les données</span></button></nav>'
      + '<div class="side-f nav"><button data-a="home" title="Espace participant">' + I.back + '<span>Espace participant</span></button><button data-a="out" class="out" title="Se déconnecter">' + I.out + '<span>Se déconnecter</span></button></div></aside>'
      + '<section class="content" id="report"><p class="crumb">Équipe ENVOL</p><h1 class="big">' + titles[V.view] + '</h1>'
      + '<div class="tbar"><select id="fs"><option value="">Femmes et hommes</option><option' + (V.sexe === "Femme" ? " selected" : "") + '>Femme</option><option' + (V.sexe === "Homme" ? " selected" : "") + '>Homme</option></select>'
      + '<select id="fp"><option value="">Tous les projets</option>' + projets.map(function(p){ return '<option' + (V.projet === p ? " selected" : "") + '>' + esc(p) + '</option>'; }).join("") + '</select>'
      + '<button class="tb" data-a="ref">' + I.clock + 'Actualiser</button><button class="tb" data-a="pdf">' + I.pdf + 'Exporter en PDF</button><button class="tb" data-a="xls">' + I.xls + 'Exporter en Excel</button></div>'
      + '<p class="src">Source : base en ligne · ' + A.rows.length + ' charte' + (A.rows.length > 1 ? "s" : "") + ' signée' + (A.rows.length > 1 ? "s" : "") + ' au total' + (R.length !== A.rows.length ? ", " + R.length + " avec ce filtre" : "") + '.</p>'
      + (V.view === "dash" ? viewDash(S) : V.view === "stats" ? viewStats(S, R) : viewList(R)) + '</section></div>';
    bind();
  };

  async function refresh(){ try{ A.rows = await rpc("charte_admin_data", { pin:A.pin }) || []; renderAdmin(); toast("Données à jour"); }catch(e){ toast("Actualisation impossible"); } }
  function load(src){ return new Promise(function(ok, ko){ var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
  async function exportPdf(){
    try{
      if (!window.html2pdf) await load("https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js");
      var R = filtered(), S = stats(R), el = document.createElement("div");
      el.innerHTML = '<div style="font-family:Poppins,Arial,sans-serif;width:1000px;padding:28px;background:#fff;color:#0f1a14"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e5e3;padding-bottom:12px;margin-bottom:16px"><img src="img/pivot.png" style="height:44px"><img src="img/ambassade.png" style="height:40px"></div>'
        + '<p class="crumb">Programme ENVOL · rapport du ' + new Date().toLocaleDateString("fr-FR", { day:"numeric", month:"long", year:"numeric" }) + (V.sexe || V.projet ? " · filtre : " + esc([V.sexe, V.projet].filter(Boolean).join(", ")) : "") + '</p><h1 class="big" style="font-size:30px">Signatures de la charte d\'engagement</h1>'
        + viewDash(S).replace(/<div class="box"><h3>Lien[\s\S]*?<\/div><\/div>/, "") + viewStats(S, R)
        + '<div class="box"><h3>Liste des participants</h3><table class="tbl"><thead><tr><th>Nom et prénom</th><th>Téléphone</th><th>E-mail</th><th class="num">Âge</th><th>Sexe</th><th>Projet</th><th>Droit à l\'image</th><th>Signée le</th></tr></thead><tbody>'
        + R.map(function(r){ return "<tr><td>" + esc(r.nom) + "</td><td>" + esc(r.telephone) + "</td><td>" + esc(r.email) + '</td><td class="num">' + r.age + "</td><td>" + esc(r.sexe) + "</td><td>" + (esc(r.projet) || "—") + "</td><td>" + (r.droit_image ? "Autorise" : "N'autorise pas") + "</td><td>" + fmtDate(r.created_at) + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
      await html2pdf().set({ margin:8, filename:"Charte-ENVOL-rapport-" + new Date().toISOString().slice(0, 10) + ".pdf", image:{ type:"jpeg", quality:0.95 }, html2canvas:{ scale:2, windowWidth:1100 }, jsPDF:{ unit:"mm", format:"a4", orientation:"portrait" }, pagebreak:{ mode:["css", "legacy"], avoid:["tr", ".cards", "h3"] } }).from(el).save();
    }catch(e){ toast("Export PDF impossible"); }
  }
  async function exportXls(){
    try{
      if (!window.ExcelJS) await load("https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js");
      var R = filtered(), S = stats(R), wb = new ExcelJS.Workbook(), green = "FF0B6E3A";
      var head = function(ws){ var r = ws.getRow(1); r.font = { bold:true, color:{ argb:"FFFFFFFF" } }; r.fill = { type:"pattern", pattern:"solid", fgColor:{ argb:green } }; r.alignment = { vertical:"middle" }; r.height = 22; ws.views = [{ state:"frozen", ySplit:1 }]; };
      var ws = wb.addWorksheet("Participants");
      ws.columns = [{ header:"Nom et prénom", width:28 }, { header:"Téléphone", width:18 }, { header:"E-mail", width:30 }, { header:"Âge", width:7 }, { header:"Sexe", width:9 }, { header:"Projet", width:24 }, { header:"Droit à l'image", width:16 }, { header:"Charte acceptée", width:15 }, { header:"Date de signature", width:18 }];
      R.slice().reverse().forEach(function(r){ ws.addRow([r.nom, r.telephone, r.email, r.age, r.sexe, r.projet || "", r.droit_image ? "Autorise" : "N'autorise pas", "Oui", new Date(r.created_at)]); });
      ws.getColumn(9).numFmt = "dd/mm/yyyy hh:mm"; head(ws); ws.autoFilter = { from:"A1", to:"I1" };
      var ss = wb.addWorksheet("Statistiques"); ss.columns = [{ header:"Indicateur", width:34 }, { header:"Nombre", width:12 }, { header:"Part", width:10 }];
      var add = function(l, c, t){ var row = ss.addRow([l, c, t ? c / t : null]); row.getCell(3).numFmt = "0%"; };
      add("Chartes signées", S.n); add("Femmes", S.f, S.n); add("Hommes", S.h, S.n); add("Droit à l'image accordé", S.img, S.n); add("Droit à l'image refusé", S.n - S.img, S.n);
      ss.addRow(["Âge moyen", S.n ? +S.avg.replace(",", ".") : null]);
      S.groups.forEach(function(g){ add("Âge : " + g[0], g[1], S.n); }); S.proj.forEach(function(p){ add("Projet : " + p[0], p[1].n, S.n); });
      head(ss);
      var buf = await wb.xlsx.writeBuffer(), a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([buf], { type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })); a.download = "Charte-ENVOL-signatures-" + new Date().toISOString().slice(0, 10) + ".xlsx"; a.click();
      setTimeout(function(){ URL.revokeObjectURL(a.href); }, 3000);
    }catch(e){ toast("Export Excel impossible"); }
  }

  function bind(){
    app.querySelectorAll("[data-v]").forEach(function(b){ b.onclick = function(){ V.view = b.dataset.v; A.confirm = null; renderAdmin(); window.scrollTo(0, 0); }; });
    app.querySelectorAll("[data-a]").forEach(function(b){ b.onclick = function(){ var a = b.dataset.a;
      if (a === "ref") refresh(); else if (a === "pdf") exportPdf(); else if (a === "xls") exportXls();
      else if (a === "home") location.hash = "";
      else if (a === "out"){ A.pin = null; A.rows = []; A.loaded = false; store(ADMIN, null); document.body.classList.remove("adm"); location.hash = ""; } }; });
    var c = app.querySelector("#col"); if (c) c.onclick = function(){ V.col = !V.col; renderAdmin(); };
    var fs = app.querySelector("#fs"), fp = app.querySelector("#fp");
    fs.onchange = function(){ V.sexe = fs.value; renderAdmin(); }; fp.onchange = function(){ V.projet = fp.value; renderAdmin(); };
    var cp = app.querySelector("#copy"); if (cp) cp.onclick = async function(){ var l = location.origin + location.pathname; try{ await navigator.clipboard.writeText(l); toast("Lien copié"); }catch(e){ toast(l); } };
    var qi = app.querySelector("#q"); if (qi) qi.oninput = function(){ A.q = qi.value; var p = qi.selectionStart; renderAdmin(); var n = app.querySelector("#q"); n.focus(); n.setSelectionRange(p, p); };
    app.querySelectorAll("[data-del]").forEach(function(b){ b.onclick = function(){ A.confirm = +b.dataset.del; renderAdmin(); }; });
    app.querySelectorAll("[data-no]").forEach(function(b){ b.onclick = function(){ A.confirm = null; renderAdmin(); }; });
    app.querySelectorAll("[data-yes]").forEach(function(b){ b.onclick = async function(){ try{ await rpc("charte_admin_delete", { pin:A.pin, p_id:+b.dataset.yes }); A.rows = A.rows.filter(function(r){ return r.id !== +b.dataset.yes; }); A.confirm = null; renderAdmin(); toast("Signature retirée"); }catch(e){ toast("Suppression impossible"); } }; });
  }

  window.addEventListener("hashchange", function(){ if (location.hash !== "#equipe") document.body.classList.remove("adm"); });
  syncMode();
  if (location.hash === "#equipe") render();
})();
