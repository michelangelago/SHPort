const reduzirMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const faixasDoClarao = [
  ["#ffdf00", 3], ["#ff3600", 6], ["#fff", 3], ["#b4ed00", 9],
  ["#779900", 3], ["#fff78a", 7], ["#ffdf00", 16], ["#ff9c00", 7],
  ["#ff5300", 3], ["#b4ed00", 6], ["#00a86b", 3], ["#fff78a", 6],
  ["#ffdf00", 6], ["#fff", 2], ["#42eafa", 9], ["#b4ed00", 7], ["#007437", 4],
];

function agendarClarao() {
  const intervalo = 5000 + Math.random() * 5000;
  setTimeout(() => {
    if (!document.hidden && !reduzirMovimento.matches) mostrarClarao();
    agendarClarao();
  }, intervalo);
}

function mostrarClarao() {
  const clarao = document.createElement("div");
  clarao.className = "clarao-fundo";
  clarao.setAttribute("aria-hidden", "true");

  let bordaEsquerda = 0;
  faixasDoClarao.forEach(([cor, largura], indice) => {
    const faixa = document.createElement("span");
    faixa.className = "clarao-fundo__faixa";
    faixa.style.width = `${largura}%`;
    faixa.style.setProperty("--cor-faixa", cor);
    faixa.style.height = `${60 + Math.random() * 25}vh`;
    faixa.style.animationDelay = `${Math.random() * 220}ms`;
    faixa.style.animationDuration = `${920 + Math.random() * 280}ms`;

    clarao.append(faixa);

    if ([1, 3, 6, 11, 14, 15].includes(indice)) {
      const estrela = document.createElement("span");
      estrela.className = "clarao-fundo__estrela";
      estrela.textContent = "✦";
      estrela.style.left = `${bordaEsquerda + largura / 2}%`;
      estrela.style.top = `${18 + Math.random() * 55}%`;
      estrela.style.animationDelay = `${180 + Math.random() * 460}ms`;
      clarao.append(estrela);
    }

    bordaEsquerda += largura;
  });

  document.body.append(clarao);
  setTimeout(() => clarao.remove(), 1500);
}

agendarClarao();

const navegacaoPrincipal = document.querySelector('nav[aria-label="Menu principal"]');
if (navegacaoPrincipal) {
  const botaoFaixas = document.createElement("button");
  botaoFaixas.type = "button";
  botaoFaixas.className = "botao-faixas";
  botaoFaixas.textContent = "⋯";
  botaoFaixas.title = "Mostrar faixas coloridas";
  botaoFaixas.setAttribute("aria-label", botaoFaixas.title);
  botaoFaixas.addEventListener("click", () => {
    if (!reduzirMovimento.matches && !document.querySelector(".clarao-fundo")) mostrarClarao();
  });
  navegacaoPrincipal.append(botaoFaixas);
}
