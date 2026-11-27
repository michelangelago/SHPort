const marcadorDeChegada = "#efeito-materia";
const podeAnimar = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
let animandoMateria = false;

if (location.hash === marcadorDeChegada) {
  const tituloDaPagina = document.querySelector(".titulo-materia[data-materia]");
  history.replaceState(history.state, "", location.href.split("#")[0]);
  if (tituloDaPagina && podeAnimar()) animarMateria(tituloDaPagina.dataset.materia);
}

document.addEventListener("click", (evento) => {
  if (evento.defaultPrevented || evento.button !== 0 || evento.ctrlKey ||
      evento.metaKey || evento.shiftKey || evento.altKey) return;

  const link = evento.target.closest("a[data-materia]");
  if (!link || !podeAnimar()) return;

  evento.preventDefault();
  const destino = new URL(link.href);
  if (destino.pathname !== location.pathname) {
    destino.hash = marcadorDeChegada;
    location.assign(destino.href);
    return;
  }

  animarMateria(link.dataset.materia);
});

function animarMateria(materia) {
  if (animandoMateria) return;
  animandoMateria = true;

  const camada = document.createElement("div");
  camada.className = "efeito-materia";
  camada.setAttribute("aria-hidden", "true");

  const tela = document.createElement("div");
  tela.className = "intro-home__tela efeito-materia__tela";
  const titulo = document.createElement("code");
  titulo.className = "efeito-materia__titulo";
  titulo.textContent = `</${materia}>`;

  const feixes = document.createElement("div");
  feixes.className = "efeito-materia__feixes";
  const cores = ["#dd261a", "#fff", "#6ed62c", "#ffec5a", "#fff4af", "#ff8c12", "#e8ed24", "#40e9c2"];
  cores.forEach((cor, indice) => {
    const feixe = document.createElement("span");
    feixe.style.setProperty("--cor", cor);
    feixe.style.setProperty("--atraso", `${720 + indice * 42}ms`);
    feixes.append(feixe);
  });

  tela.append(titulo, feixes);
  camada.append(tela);
  document.body.append(camada);
  camada.addEventListener("animationend", (evento) => {
    if (evento.target !== camada || evento.animationName !== "intro-cena") return;
    camada.remove();
    animandoMateria = false;
  });
}
