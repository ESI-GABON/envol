/* PDF : le contenu s'adapte à la largeur de la page (rapport équipe en paysage, charte en portrait). */
(function(){
  var cur;
  function patch(h){
    var W = h && h.Worker; if (!W || W.prototype.__envol) return h;
    var set = W.prototype.set, from = W.prototype.from;
    W.prototype.set = function(o){
      if (o && /rapport/.test(o.filename || "")){
        o.jsPDF = Object.assign({}, o.jsPDF, { orientation:"landscape" });
        o.html2canvas = Object.assign({}, o.html2canvas, { windowWidth:1120 });
      }
      return set.call(this, o);
    };
    W.prototype.from = function(src){
      if (src && src.querySelectorAll){
        src.querySelectorAll('[style*="width:1000px"]').forEach(function(e){ e.style.width = "auto"; e.style.padding = "8px"; });
        var s = document.createElement("style"); s.textContent = ".pdf{width:auto!important;padding:6px 4px!important}.box{page-break-inside:auto}.tbl{font-size:12.5px}.tbl th,.tbl td{padding:8px 8px!important}";
        src.insertBefore(s, src.firstChild);
      }
      return from.apply(this, arguments);
    };
    W.prototype.__envol = true;
    return h;
  }
  Object.defineProperty(window, "html2pdf", { configurable:true, get:function(){ return cur; }, set:function(v){ cur = patch(v); } });
})();
