/* Barra promocional (arriba de la barra roja de envíos).
   Se puede cambiar desde js/config.js, dentro de window.COSMICAS:
     promo: "OTRO TEXTO",        (texto; con "" se oculta la barra)
     promoColor: "#165B33",      (color de fondo)
     promoTexto: "#ffffff",      (color de las letras)
   Al hacer clic, lleva al catálogo. */
(function () {
  var C = window.COSMICAS || {};
  var txt = C.promo !== undefined ? C.promo : "DSCTO EARLY XMAS";
  if (!txt) return;
  var fondo = C.promoColor || "#165B33";
  var letras = C.promoTexto || "#ffffff";

  var st = document.createElement("style");
  st.textContent =
    ".bar2{display:block;background:" + fondo + ";color:" + letras + ";text-align:center;padding:7px 12px;font-size:11px;font-weight:700;letter-spacing:.12em;text-decoration:none}" +
    ".bar2:hover,.bar2:focus-visible{text-decoration:underline;text-underline-offset:4px}" +
    ".bar2:focus-visible{outline:2px solid " + letras + ";outline-offset:-4px}" +
    ".hero{height:calc(100vh - 68px);height:calc(100svh - 68px)}";
  document.head.appendChild(st);

  var a = document.createElement("a");
  a.className = "bar2";
  a.href = "catalogo.html";
  a.textContent = txt;

  var roja = document.querySelector(".bar");
  if (roja) roja.parentNode.insertBefore(a, roja);
  else document.body.insertBefore(a, document.body.firstChild);
})();
