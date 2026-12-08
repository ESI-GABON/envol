/* Confirmation : remplace « Imprimer » par un téléchargement direct de la charte signée en PDF. */
(function(){
  var LIB = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
  function lib(){ return window.html2pdf ? Promise.resolve() : new Promise(function(ok, ko){ var s = document.createElement("script"); s.src = LIB; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
  function build(){
    var d = (P.sentAt || new Date()).toLocaleString("fr-FR", { day:"numeric", month:"long", year:"numeric", hour:"2-digit", minute:"2-digit" });
    var img = P.image
      ? '<p class="pc">☒ <b>J\'autorise</b> l\'Association PIVOT 4.0 et ses partenaires, dont l\'Ambassade de France au Gabon, à utiliser les photos et vidéos sur lesquelles j\'apparais pour la communication du programme (site internet, réseaux sociaux, rapports, presse), sans contrepartie financière, pour une durée de 3 ans.<br>☐ Je n\'autorise pas l\'utilisation des photos et vidéos sur lesquelles j\'apparais.</p>'
      : '<p class="pc">☐ J\'autorise l\'Association PIVOT 4.0 et ses partenaires, dont l\'Ambassade de France au Gabon, à utiliser les photos et vidéos sur lesquelles j\'apparais pour la communication du programme.<br>☒ <b>Je n\'autorise pas</b> l\'utilisation des photos et vidéos sur lesquelles j\'apparais.</p>';
    var row = function(k, v){ return "<tr><td>" + k + "</td><td>" + esc(v) + "</td></tr>"; };
    var el = document.createElement("div");
    el.innerHTML = '<style>.pdf{font-family:Poppins,Arial,sans-serif;color:#0f1a14;font-size:11.5px;line-height:1.5;width:760px;padding:24px 28px;background:#fff}.pdf .hd{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e5e3;padding-bottom:10px;margin-bottom:14px}.pdf .hd img{height:40px}.pdf .ti{background:#0b6e3a;color:#fff;padding:14px 18px;margin-bottom:12px}.pdf .ti small{color:#f9ba00;letter-spacing:.12em;font-weight:600;font-size:10px}.pdf .ti h1{color:#fff;font-size:19px;margin:2px 0;border:0;padding:0}.pdf h1{font-size:14px;color:#0b6e3a;border-bottom:2px solid #0b6e3a;padding-bottom:3px;margin:16px 0 6px;page-break-after:avoid}.pdf h2{font-size:12.5px;margin:10px 0 4px}.pdf p{margin:0 0 6px}.pdf ul,.pdf ol{margin:0 0 8px;padding-left:20px}.pdf li{margin:0 0 3px}.pdf .pc{border:1.5px solid #f9ba00;background:#fff6db;padding:8px 10px}.pdf table{border-collapse:collapse;width:100%;margin:8px 0}.pdf td{border:1px solid #d5dbd7;padding:5px 8px}.pdf td:first-child{width:36%;color:#4d5952}.pdf li,.pdf p,.pdf tr{page-break-inside:avoid}</style>'
      + '<div class="pdf"><div class="hd"><img src="img/pivot.png"><img src="img/ambassade.png"></div>'
      + '<div class="ti"><small>ASSOCIATION PIVOT 4.0 · PROGRAMME ENVOL</small><h1>Charte d\'engagement des participants</h1>Parcours d\'accompagnement entrepreneurial · Décembre 2026 – avril 2027</div>'
      + '<p>En signant cette charte, chaque participant s\'engage à suivre le parcours ENVOL jusqu\'au bout, à appliquer les règles de vie de l\'Association PIVOT 4.0 et à travailler activement sur son projet.</p>'
      + document.querySelector("#charte-body").innerHTML.replace("<!--IMAGE-->", img)
      + '<h1>Article 12 – Acceptation et signatures</h1>'
      + '<p>Je soussigné(e) <b>' + esc(P.nom) + '</b>' + (P.projet ? ', membre de l\'équipe du projet <b>' + esc(P.projet) + '</b>' : '') + ', déclare avoir lu et compris la présente charte, ses annexes ainsi que le Manuel du participant de l\'Association PIVOT 4.0. Je m\'engage à en respecter toutes les dispositions pendant toute la durée du programme ENVOL.</p>'
      + '<table>' + row("Nom et prénom", P.nom) + row("Projet", P.projet || "—") + row("Téléphone", P.telephone) + row("E-mail", P.email) + row("Âge · sexe", P.age + " ans · " + P.sexe) + row("Droit à l'image", P.image ? "J'autorise" : "Je n'autorise pas") + row("Lieu", "Libreville") + row("Signature", "☒ Lu et approuvé · J'accepte les conditions — signée en ligne le " + d) + '</table></div>';
    return el;
  }
  async function download(btn){
    var t = btn.textContent; btn.disabled = true; btn.textContent = "Préparation du PDF…";
    try{
      await lib();
      var name = "Charte-ENVOL-" + (P.nom || "participant").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".pdf";
      await html2pdf().set({ margin:[10, 8, 12, 8], filename:name, image:{ type:"jpeg", quality:0.95 }, html2canvas:{ scale:2, useCORS:true, windowWidth:900 }, jsPDF:{ unit:"mm", format:"a4", orientation:"portrait" }, pagebreak:{ mode:["css", "legacy"] } }).from(build()).save();
    }catch(e){ toast("Téléchargement impossible, réessayez."); }
    btn.disabled = false; btn.textContent = t;
  }
  function patch(){
    var b = document.querySelector('.done-box button[onclick]');
    if (!b) return;
    b.removeAttribute("onclick"); b.className = "btn"; b.textContent = "Télécharger ma charte signée (PDF)";
    b.addEventListener("click", function(){ download(b); });
  }
  new MutationObserver(patch).observe(document.getElementById("app"), { childList:true });
  patch();
})();
