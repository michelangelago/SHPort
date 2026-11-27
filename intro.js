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
    const moldura = document.createElement("div");
    moldura.className = "intro-home__moldura";
    const tela = document.createElement("div");
    tela.className = "intro-home__tela";
    const cores = ["#ffedbd", "#ff174d", "#ffdd19", "#9bea14", "#1265ff", "#ff28ad", "#6146e9"];
    cores.forEach((cor, indice) => {
      const feixe = document.createElement("i");
      feixe.className = "intro-home__feixe";
      feixe.style.setProperty("--cor", cor);
      feixe.style.setProperty("--indice", indice);
      feixe.style.setProperty("--angulo", `${(indice - 4) * 6}deg`);
      feixe.style.setProperty("--atraso", `${1050 + indice * 105}ms`);
      tela.append(feixe);
    });
    const chamada = document.createElement("span");
    chamada.className = "intro-home__chamada";
    chamada.textContent = "Canal não encontrado";
    moldura.append(tela, chamada);
    cenaIntro.append(moldura);
    document.body.append(cenaIntro);
    esperaIntro = setTimeout(pararIntro, 3500);
  }, 5000);
}

tituloHome.addEventListener("click", iniciarIntro);
document.addEventListener("visibilitychange", iniciarIntro);
window.addEventListener("pagehide", pararIntro);
window.addEventListener("pageshow", iniciarIntro);
