const coresDasParticulas = ["#ff1744", "#ff6d00", "#ffdf00", "#00d649", "#00b8ff", "#6200ff", "#ff00b8"];
const instanteDaExplosao = 0.68;
const duracao = 700;
const marcadorDeChegada = "#efeito-materia";
const podeAnimar = () => !matchMedia("(prefers-reduced-motion: reduce)").matches &&
  typeof Element.prototype.animate === "function";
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

async function animarMateria(materia) {
  if (animandoMateria) return;
  animandoMateria = true;

  const camada = document.createElement("div");
  camada.className = "efeito-materia";
  camada.setAttribute("aria-hidden", "true");

  const titulo = document.createElement("code");
  titulo.className = "efeito-materia__titulo";
  titulo.textContent = `<${materia}> </${materia}>`;
  camada.append(titulo);
  document.body.append(camada);

  try {
    const movimento = titulo.animate([
      { transform: "rotate(25deg) scale(0.12)", opacity: 0 },
      { transform: "rotate(25deg) scale(0.3)", opacity: 1, offset: 0.12 },
      { transform: "rotate(-25deg) scale(0.82)", offset: 0.5 },
      { transform: "rotate(25deg) scale(1.12)", offset: instanteDaExplosao },
      { transform: "translateY(-0.1875em) rotate(25deg)", offset: 0.79 },
      { transform: "translateY(0.0375em) rotate(25deg) scale(0.98)", offset: 0.9 },
      { transform: "rotate(25deg)" },
    ], { duration: duracao, fill: "both" });

    const particulas = criarParticulas(camada);
    await Promise.all([movimento.finished, ...particulas.map((animacao) => animacao.finished)]);
  } finally {
    camada.remove();
    animandoMateria = false;
  }
}

function criarParticulas(camada) {
  const quantidade = 42;
  const alcance = Math.min(innerWidth, innerHeight, 800);
  return Array.from({ length: quantidade }, (_, indice) => {
    const particula = document.createElement("span");
    const angulo = (indice / quantidade) * 2 * Math.PI;
    const distancia = alcance * (0.29 + (indice % 5) * 0.042);
    const x = Math.cos(angulo) * distancia;
    const y = Math.sin(angulo) * distancia;

    particula.className = "efeito-materia__particula";
    particula.style.backgroundColor = coresDasParticulas[indice % coresDasParticulas.length];
    camada.append(particula);

    return particula.animate([
      { transform: "translate(-50%, -50%) scale(0.8)", opacity: 1 },
      { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(140deg)`, opacity: 1 },
    ], { delay: duracao * instanteDaExplosao, duration: 290, easing: "ease-out", fill: "forwards" });
  });
}
