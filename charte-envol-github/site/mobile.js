/* Mobile : en-tête sur deux lignes (logos PIVOT et Ambassade, puis Participant / Équipe) et menu équipe en tiroir, comme PAI. */
(function(){
  var css = `
.mbar,.mov,.mclose{display:none}
@media (max-width:900px){
 .top-in{flex-wrap:wrap;row-gap:10px;padding-block:10px}
 .top-in .lft{order:1}
 .top-in img.amb{display:block!important;order:2;margin-left:auto;height:34px}
 .top-in .brk{order:3;flex-basis:100%;height:0}
 .modes{order:4;margin:0 auto 0 0}
 .modes a span{display:inline!important}
 .modes a{padding:9px 16px;font-size:15px}
 .mbar{display:flex;align-items:center;gap:14px;padding:12px 16px;border-bottom:1px solid var(--line);background:#fff}
 .mbar button{display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border:1px solid var(--line);background:#fff;font:inherit;font-size:15px;font-weight:500;color:var(--green);cursor:pointer}
 .mbar span{color:var(--muted);font-size:15px}
 .shell{display:block}
 .side{position:fixed!important;top:0;left:0;bottom:0;height:100%!important;width:min(86vw,340px);z-index:60;transform:translateX(-102%);transition:transform .22s ease;border-right:1px solid var(--line)!important;border-bottom:0!important;box-shadow:none}
 .shell.mopen .side{transform:none}
 .shell.mopen .mov{display:block;position:fixed;inset:0;background:rgba(15,26,20,.38);z-index:55}
 .side .side-h{display:flex!important;padding:22px 16px 18px 20px}
 .side .side-h div{display:block!important}
 .side-t{display:none!important}
 .mclose{display:grid!important;width:40px;height:40px;border:1px solid var(--line);background:#fff;place-items:center;cursor:pointer;color:var(--muted);font-size:20px;flex:none}
 .side .nav{flex-direction:column!important;flex-wrap:nowrap!important;padding:14px 12px!important}
 .side .nav .sec{display:block!important}
 .side .nav button{width:100%!important;padding:12px!important;font-size:16px!important;border-bottom:0!important;border-left:3px solid transparent!important}
 .side .nav button.on{border-left-color:var(--green)!important}
 .side .nav span{display:inline!important}
 .side .side-f{display:block!important;padding:10px 12px!important;flex:none}
 .content{padding:26px 16px 50px}
 body.mlock{overflow:hidden}
}`;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var top = document.querySelector(".top-in"), brk = document.createElement("div"); brk.className = "brk"; top.appendChild(brk);

  var orig = renderAdmin;
  renderAdmin = function(){
    orig.apply(this, arguments);
    document.body.classList.remove("mlock");
    var shell = app.querySelector(".shell"); if (!shell) return;
    var bar = document.createElement("div"); bar.className = "mbar";
    bar.innerHTML = '<button type="button" id="mopen" aria-label="Ouvrir le menu"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>Menu</button><span>Espace équipe</span>';
    shell.insertBefore(bar, shell.firstChild);
    var ov = document.createElement("div"); ov.className = "mov"; shell.appendChild(ov);
    var sh = shell.querySelector(".side-h"), x = document.createElement("button");
    x.type = "button"; x.className = "mclose"; x.setAttribute("aria-label", "Fermer le menu"); x.textContent = "✕"; sh.appendChild(x);
    var open = function(){ shell.classList.add("mopen"); document.body.classList.add("mlock"); };
    var close = function(){ shell.classList.remove("mopen"); document.body.classList.remove("mlock"); };
    bar.querySelector("#mopen").onclick = open; ov.onclick = close; x.onclick = close;
    shell.querySelectorAll(".side [data-a]").forEach(function(b){ b.addEventListener("click", close); });
  };
  if (location.hash === "#equipe" && app.querySelector(".shell")) renderAdmin();
})();
