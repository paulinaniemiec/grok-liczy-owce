// Od 1 grudnia do 6 stycznia Grok i Beata noszą czapki Mikołaja.
// Podmienia obrazki img/grok.png i img/beata.png (także te wstawiane później przez grę).
(function () {
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  if (!(m === 11 || (m === 0 && day <= 6))) return;
  var zmiany = { "grok.png": "grok-swieta.png", "beata.png": "beata-swieta.png" };
  function popraw(img) {
    var src = img.getAttribute("src") || "", m = src.match(/^(.*img\/)(grok|beata)\.png$/);
    if (m) img.setAttribute("src", m[1] + zmiany[m[2] + ".png"]);
  }
  function przejrzyj(el) {
    if (el.tagName === "IMG") popraw(el);
    if (el.querySelectorAll) [].forEach.call(el.querySelectorAll("img"), popraw);
  }
  przejrzyj(document.body);
  new MutationObserver(function (lista) {
    lista.forEach(function (z) {
      if (z.type === "attributes") popraw(z.target);
      else [].forEach.call(z.addedNodes, przejrzyj);
    });
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
})();
