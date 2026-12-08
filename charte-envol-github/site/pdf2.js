/* Charte signée en PDF : vrai document A4 (texte vectoriel, identique sur téléphone et ordinateur).
   En-tête PIVOT + Ambassade à chaque page, tous les articles, case du droit à l'image cochée, bloc signataire en bas. */
(function(){
  var LIB = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
  var GREEN = [11, 110, 58], INK = [20, 33, 27], MUTED = [77, 89, 82], YEL = [249, 186, 0], YSOFT = [255, 246, 219], LINE = [213, 219, 215];
  function load(src){ return new Promise(function(ok, ko){ var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
  function img(src){ return new Promise(function(ok){ var i = new Image(); i.onload = function(){ var c = document.createElement("canvas"); c.width = i.naturalWidth; c.height = i.naturalHeight; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0); ok({ d:c.toDataURL("image/png"), r:i.naturalWidth / i.naturalHeight }); }; i.onerror = function(){ ok(null); }; i.src = src; }); }
  function T(s){ return String(s == null ? "" : s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/…/g, "...").replace(/œ/g, "oe").replace(/Œ/g, "OE").replace(/ | /g, " ").replace(/\s+/g, " "); }

  async function build(){
    if (!window.jspdf) await load(LIB);
    var J = window.jspdf.jsPDF, doc = new J({ unit:"mm", format:"a4" });
    var PW = 210, PH = 297, ML = 20, MR = 20, W = PW - ML - MR, TOP = 34, BOT = 280, y = TOP;
    var L1 = await img("img/pivot.png"), L2 = await img("img/ambassade.png");

    function header(){
      if (L1) doc.addImage(L1.d, "PNG", ML, 10, 12 * L1.r, 12);
      if (L2) doc.addImage(L2.d, "PNG", PW - MR - 12 * L2.r, 10, 12 * L2.r, 12);
      doc.setDrawColor.apply(doc, LINE); doc.setLineWidth(0.3); doc.line(ML, 26, PW - MR, 26);
    }
    function newPage(){ doc.addPage(); header(); y = TOP; }
    function need(h){ if (y + h > BOT) newPage(); }

    function runs(node){
      var out = [];
      (function walk(n, b){ n.childNodes.forEach(function(c){ if (c.nodeType === 3) out.push({ t:c.textContent, b:b }); else if (c.nodeType === 1) walk(c, b || /^(STRONG|B)$/.test(c.tagName)); }); })(node, false);
      return out;
    }
    function words(rs){ var w = [], gap = false; rs.forEach(function(r){ var s = T(r.t); if (/^ /.test(s)) gap = true; s.split(" ").forEach(function(p, i){ if (i > 0) gap = true; if (p){ w.push({ t:p, b:r.b, sp:gap }); gap = false; } }); }); return w; }
    function para(rs, x, width, size, lh, color){
      doc.setFontSize(size); var ws = words(rs), lines = [], cur = [], cw = 0;
      ws.forEach(function(wd){ doc.setFont("helvetica", wd.b ? "bold" : "normal"); var w = doc.getTextWidth(wd.t), sp = wd.sp ? doc.getTextWidth(" ") : 0;
        if (cur.length && cw + sp + w > width){ lines.push(cur); cur = []; cw = 0; }
        cw += (cur.length ? sp : 0) + w; cur.push(wd); });
      if (cur.length) lines.push(cur);
      lines.forEach(function(ln){ need(lh); var cx = x; doc.setTextColor.apply(doc, color || INK);
        ln.forEach(function(wd, i){ doc.setFont("helvetica", wd.b ? "bold" : "normal"); if (i && wd.sp) cx += doc.getTextWidth(" "); doc.text(wd.t, cx, y); cx += doc.getTextWidth(wd.t); });
        y += lh; });
    }
    function box(x, yy, on){ doc.setDrawColor.apply(doc, INK); doc.setLineWidth(0.3); doc.rect(x, yy - 3, 3.4, 3.4); if (on){ doc.setLineWidth(0.5); doc.line(x + 0.6, yy - 2.4, x + 2.8, yy - 0.2); doc.line(x + 2.8, yy - 2.4, x + 0.6, yy - 0.2); } }

    header();
    doc.setFillColor.apply(doc, GREEN); doc.rect(ML, y - 2, W, 24, "F");
    doc.setTextColor.apply(doc, YEL); doc.setFont("helvetica", "bold"); doc.setFontSize(8.5); doc.text("ASSOCIATION PIVOT 4.0  ·  PROGRAMME ENVOL", ML + 6, y + 4.5);
    doc.setTextColor(255, 255, 255); doc.setFontSize(16); doc.text(T("Charte d'engagement des participants"), ML + 6, y + 12);
    doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.text(T("Parcours d'accompagnement entrepreneurial · Décembre 2026 - avril 2027"), ML + 6, y + 18);
    y += 30;
    para([{ t:"En signant cette charte, chaque participant s'engage à suivre le parcours ENVOL jusqu'au bout, à appliquer les règles de vie de l'Association PIVOT 4.0 et à travailler activement sur son projet.", b:false }], ML, W, 10, 5, MUTED);
    y += 2;

    var tpl = document.querySelector("#charte-body"), root = document.createElement("div"); root.innerHTML = tpl.innerHTML;
    var nodes = [];
    root.childNodes.forEach(function(n){ if (n.nodeType === 1 || (n.nodeType === 8 && /IMAGE/.test(n.nodeValue))) nodes.push(n); });
    nodes.forEach(function(n){
      if (n.nodeType === 8){
        var lines = [[true, "J'autorise", " l'Association PIVOT 4.0 et ses partenaires, dont l'Ambassade de France au Gabon, à utiliser les photos et vidéos sur lesquelles j'apparais pour la communication du programme (site internet, réseaux sociaux, rapports, presse), sans contrepartie financière, pour une durée de 3 ans."], [false, "Je n'autorise pas", " l'utilisation des photos et vidéos sur lesquelles j'apparais."]];
        need(30); var y0 = y; y += 5;
        lines.forEach(function(l){ var on = (l[0] === !!P.image); para([{ t:l[1], b:on }, { t:l[2], b:false }], ML + 11, W - 15, 9.5, 4.6); y += 1.5; });
        doc.setDrawColor.apply(doc, YEL); doc.setLineWidth(0.6); doc.setFillColor.apply(doc, YSOFT);
        doc.rect(ML, y0, W, y - y0 + 1, "FD");
        var yEnd = y; y = y0 + 5;
        lines.forEach(function(l){ var on = (l[0] === !!P.image); box(ML + 4.5, y, on); para([{ t:l[1], b:on }, { t:l[2], b:false }], ML + 11, W - 15, 9.5, 4.6); y += 1.5; });
        y = yEnd + 5; return;
      }
      var tag = n.tagName;
      if (tag === "H1"){ need(16); y += 4; doc.setFont("helvetica", "bold"); doc.setFontSize(12); doc.setTextColor.apply(doc, GREEN); doc.text(T(n.textContent), ML, y); y += 2; doc.setDrawColor.apply(doc, GREEN); doc.setLineWidth(0.6); doc.line(ML, y, PW - MR, y); y += 5.5; }
      else if (tag === "H2"){ need(12); y += 2; doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor.apply(doc, INK); doc.text(T(n.textContent), ML, y); y += 5.5; }
      else if (tag === "P"){ para(runs(n), ML, W, 10, 5); y += 1.6; }
      else if (tag === "UL" || tag === "OL"){
        var k = 0;
        n.querySelectorAll(":scope > li").forEach(function(li){ k++; need(5); doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.setTextColor.apply(doc, GREEN); doc.text(tag === "OL" ? k + "." : "•", ML + 2, y); para(runs(li), ML + 7, W - 7, 10, 5); y += 0.8; });
        y += 1.4;
      }
    });

    need(30); y += 4; doc.setFont("helvetica", "bold"); doc.setFontSize(12); doc.setTextColor.apply(doc, GREEN); doc.text(T("Article 12 – Acceptation et signatures"), ML, y); y += 2; doc.setDrawColor.apply(doc, GREEN); doc.setLineWidth(0.6); doc.line(ML, y, PW - MR, y); y += 5.5;
    var who = [{ t:"Je soussigné(e) ", b:false }, { t:P.nom, b:true }];
    if (P.projet) who.push({ t:", membre de l'équipe du projet ", b:false }, { t:P.projet, b:true });
    who.push({ t:", déclare avoir lu et compris la présente charte, ses annexes ainsi que le Manuel du participant de l'Association PIVOT 4.0. Je m'engage à en respecter toutes les dispositions pendant toute la durée du programme ENVOL.", b:false });
    para(who, ML, W, 10, 5); y += 3;

    var d = P.sentAt || new Date();
    var date = d.toLocaleDateString("fr-FR", { day:"numeric", month:"long", year:"numeric" }), heure = d.toLocaleTimeString("fr-FR", { hour:"2-digit", minute:"2-digit" });
    var rows = [
      ["Nom et prénom", P.nom, ""], ["Projet / fonction", P.projet || "-", ""], ["Téléphone", P.telephone, ""], ["E-mail", P.email, ""],
      ["Âge · sexe", P.age + " ans · " + P.sexe, ""], ["Droit à l'image", P.image ? "J'autorise" : "Je n'autorise pas", ""],
      ["Date", date + " à " + heure, ""], ["Lieu", "Libreville", "Libreville"],
      ["Signature (précédée de « Lu et approuvé »)", "Lu et approuvé - charte acceptée et signée en ligne", ""]
    ];
    var c1 = 50, c2 = (W - c1) / 2, pad = 2.2;
    function rowH(r){ doc.setFontSize(9); doc.setFont("helvetica", "bold"); var a = doc.splitTextToSize(T(r[0]), c1 - 2 * pad).length; doc.setFont("helvetica", "normal"); var b = doc.splitTextToSize(T(r[1]), c2 - 2 * pad).length, c = doc.splitTextToSize(T(r[2]), c2 - 2 * pad).length; return Math.max(a, b, c) * 4.2 + 2 * pad; }
    var total = 9 + rows.reduce(function(s, r){ return s + rowH(r); }, 0);
    need(total);
    doc.setDrawColor.apply(doc, LINE); doc.setLineWidth(0.3);
    doc.setFillColor.apply(doc, GREEN); doc.rect(ML + c1, y, c2 * 2, 9, "F");
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold"); doc.setFontSize(9.5);
    doc.text("Le participant", ML + c1 + c2 / 2, y + 5.8, { align:"center" }); doc.text(T("Pour l'Association PIVOT 4.0"), ML + c1 + c2 * 1.5, y + 5.8, { align:"center" });
    y += 9;
    rows.forEach(function(r){
      var h = rowH(r);
      doc.setFillColor(228, 237, 230); doc.rect(ML, y, c1, h, "FD"); doc.rect(ML + c1, y, c2, h); doc.rect(ML + c1 + c2, y, c2, h);
      doc.setFontSize(9); doc.setTextColor.apply(doc, INK); doc.setFont("helvetica", "bold"); doc.text(doc.splitTextToSize(T(r[0]), c1 - 2 * pad), ML + pad, y + pad + 3);
      doc.setFont("helvetica", "normal"); doc.text(doc.splitTextToSize(T(r[1]), c2 - 2 * pad), ML + c1 + pad, y + pad + 3); doc.text(doc.splitTextToSize(T(r[2]), c2 - 2 * pad), ML + c1 + c2 + pad, y + pad + 3);
      y += h;
    });
    y += 5;
    para([{ t:"Charte signée en ligne. Une copie est conservée par l'Association PIVOT 4.0.", b:false }], ML, W, 8.5, 4.2, MUTED);

    var n = doc.getNumberOfPages();
    for (var i = 1; i <= n; i++){ doc.setPage(i); doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor.apply(doc, MUTED);
      doc.setDrawColor.apply(doc, LINE); doc.setLineWidth(0.3); doc.line(ML, 286, PW - MR, 286);
      doc.text(T("Association PIVOT 4.0 · Programme ENVOL · Charte d'engagement des participants"), ML, 290.5); doc.text("Page " + i + " / " + n, PW - MR, 290.5, { align:"right" }); }
    return doc;
  }

  async function download(btn){
    var t = btn.textContent; btn.disabled = true; btn.textContent = "Préparation du PDF…";
    try{
      var doc = await build();
      var name = "Charte-ENVOL-" + (P.nom || "participant").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".pdf";
      doc.save(name);
    }catch(e){ console.error(e); toast("Téléchargement impossible, réessayez."); }
    btn.disabled = false; btn.textContent = t;
  }
  window.__envolCharte = build;
  function patch(){
    var b = document.querySelector('.done-box button[onclick]');
    if (!b) return;
    b.removeAttribute("onclick"); b.className = "btn"; b.textContent = "Télécharger ma charte signée (PDF)";
    b.addEventListener("click", function(){ download(b); });
  }
  new MutationObserver(patch).observe(document.getElementById("app"), { childList:true });
  patch();
})();
