const tituloHome = document.querySelector(".titulo-home");
let esperaIntro;
let cenaIntro;

function pararIntro() {
  clearTimeout(esperaIntro);
  cenaIntro?.remove();
  cenaIntro = null;
}

function iniciarIntro() {
  pararIntro();
  if (document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  esperaIntro = setTimeout(() => {
    cenaIntro = document.createElement("div");
    cenaIntro.className = "intro-home";
    cenaIntro.setAttribute("aria-hidden", "true");
    for (const nome of ["azul", "vermelha", "sol", "onda-branca", "onda-amarela", "onda-clara", "centro"]) {
      const forma = document.createElement("i");
      forma.className = nome;
      cenaIntro.append(forma);
    }
    document.body.append(cenaIntro);
    esperaIntro = setTimeout(pararIntro, 4700);
  }, 5000);
}

tituloHome.addEventListener("click", iniciarIntro);
document.addEventListener("visibilitychange", iniciarIntro);
window.addEventListener("pagehide", pararIntro);
window.addEventListener("pageshow", iniciarIntro);
