// Od 1 grudnia do 6 stycznia: klasa „swieta” na <html> (śnieg na stronie głównej)
// czapki Mikołaja i rogi renifera: podmiana img/grok.png, img/beata.png i img/kosmita.png (także obrazków wstawianych później przez grę).
// Skrypt jest w <head>, więc klasa jest gotowa przed pierwszym rysowaniem strony.
(function () {
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  if (!(m === 11 || (m === 0 && day <= 6))) return;
  document.documentElement.classList.add("swieta");
  var zmiany = { grok: "grok-swieta.png", beata: "beata-swieta.png", kosmita: "kosmita-swieta.png" };
  function popraw(img) {
    var src = img.getAttribute("src") || "", t = src.match(/^(.*img\/)(grok|beata|kosmita)\.png$/);
    if (t) img.setAttribute("src", t[1] + zmiany[t[2]]);
  }
  function przejrzyj(el) {
    if (el.tagName === "IMG") popraw(el);
    if (el.querySelectorAll) [].forEach.call(el.querySelectorAll("img"), popraw);
  }
  function start() {
    przejrzyj(document.body);
    new MutationObserver(function (lista) {
      lista.forEach(function (z) {
        if (z.type === "attributes") popraw(z.target);
        else [].forEach.call(z.addedNodes, przejrzyj);
      });
    }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
