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

const falasDaTransmissao = [
  ["Mei Ling", "Dont forget to save your memories of me too."],
  ["Snake", "You can't save memories, even on that system of yours. Memories are fragile things. After you reduce them to binary numbers and send them through the air, they're not memories anymore."],
  ["Mei Ling", "I wouldn't be so sure of that. There's nothing that my system can't do."],
  ["Snake", "Memories aren't just sounds and pictures. They exist somewhere between the sounds, between the pictures."],
  ["Mei Ling", "I don't get it. Anything can be done digitally."],
  ["Snake", "If that's true, why don't you go ahead and try to save what I'm thinking right now."],
  ["Mei Ling", "I can't save that type of thing. You have to put it into words at least..."],
  ["Snake", "That's right. And that's what memories are... wordless."],
  ["Mei Ling", "I don't know about that...."],
  ["Snake", "No matter how far data technology advances, you'll never be able to penetrate the human heart."],
  ["Mei Ling", "You're wrong. It's just a matter of time..."],
  ["Snufkin", "You can’t ever be really free if you admire somebody too much, I know."],
  ["Snufkin", "I’m coming when it suits me. Perhaps I shan’t come at all. Perhaps I will go somewhere else."],
];

function mostrarTransmissao() {
  if (document.querySelector(".transmissao")) return;
  const painel = document.createElement("aside");
  painel.className = "transmissao";
  painel.setAttribute("aria-label", "Mensagens em inglês");
  painel.innerHTML = `
    <div>
      <div class="transmissao__fala" lang="en" aria-live="polite">
        <strong></strong>
        <p></p>
      </div>
      <div class="transmissao__controles">
        <button type="button" data-avancar>Avançar</button>
        <button type="button" data-fechar>Fechar</button>
      </div>
    </div>
  `;

  const fala = painel.querySelector(".transmissao__fala");
  const personagem = painel.querySelector("strong");
  const legenda = painel.querySelector("p");
  const avancarBotao = painel.querySelector("[data-avancar]");
  let indice = 0;
  let temporizador;
  let quedaDaFala;

  function fechar() {
    clearTimeout(temporizador);
    quedaDaFala?.cancel();
    document.removeEventListener("visibilitychange", ajustarTemporizador);
    painel.remove();
  }

  function avancar() {
    indice += 1;
    if (indice === falasDaTransmissao.length) fechar();
    else mostrarFala();
  }

  function ajustarTemporizador() {
    clearTimeout(temporizador);
    quedaDaFala?.cancel();
    if (document.hidden) return;

    const duracao = Math.max(4000, legenda.textContent.length * 55);
    if (!reduzirMovimento.matches && typeof fala.animate === "function") {
      quedaDaFala = fala.animate([
        { transform: "translate(-50%, -100%) rotate(-3deg)", opacity: 0 },
        { transform: "translate(-54%, 4vh) rotate(2deg)", opacity: 1, offset: 0.13 },
        { transform: "translate(-44%, 25vh) rotate(-2deg)", opacity: 1, offset: 0.48 },
        { transform: "translate(-56%, 49vh) rotate(3deg)", opacity: 0.94, offset: 0.76 },
        { transform: "translate(-47%, 70vh) rotate(-3deg)", opacity: 0 },
      ], { duration: duracao, fill: "both" });
    }
    temporizador = setTimeout(avancar, duracao);
  }

  function mostrarFala() {
    const [nome, texto] = falasDaTransmissao[indice];
    if (nome === "Snufkin" && falasDaTransmissao[indice - 1]?.[0] !== nome) {
      mostrarSnufkin();
    }
    personagem.textContent = nome;
    legenda.textContent = texto;
    avancarBotao.textContent = indice === falasDaTransmissao.length - 1 ? "Concluir" : "Avançar";
    ajustarTemporizador();
  }

  avancarBotao.addEventListener("click", avancar);
  painel.querySelector("[data-fechar]").addEventListener("click", fechar);
  painel.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fechar();
  });
  document.addEventListener("visibilitychange", ajustarTemporizador);
  document.body.append(painel);
  mostrarFala();
}

function mostrarSnufkin() {
  document.querySelector(".aparicao-snufkin")?.remove();
  const aparicao = document.createElement("div");
  aparicao.className = "aparicao-snufkin";
  aparicao.setAttribute("aria-hidden", "true");
  aparicao.innerHTML = `
    <img src="imagens/snufkin.png" alt="">
    <span>♪</span>
    <span>♫</span>
  `;
  document.body.append(aparicao);
  setTimeout(() => aparicao.remove(), 8000);
}

function agendarTransmissao() {
  setTimeout(() => {
    if (document.hidden || document.querySelector(".intro-home, .efeito-materia")) {
      agendarTransmissao();
      return;
    }
    mostrarTransmissao();
  }, 28000 + Math.random() * 22000);
}

agendarTransmissao();

const navegacaoPrincipal = document.querySelector('nav[aria-label="Menu principal"]');
if (navegacaoPrincipal) {
  const menu = document.createElement("details");
  menu.className = "menu-eventos";
  menu.innerHTML = `
    <summary aria-label="Eventos rápidos" title="Eventos rápidos">⋯</summary>
    <div class="menu-eventos__opcoes">
      <button type="button">Faixas coloridas</button>
      <button type="button">Mensagens</button>
      <button type="button">Snufkin</button>
      <button type="button">Reproduzir sequência</button>
    </div>
  `;
  const acoes = [mostrarClarao, mostrarTransmissao, mostrarSnufkin, () => {
    mostrarClarao();
    setTimeout(mostrarTransmissao, 1500);
  }];
  menu.querySelectorAll("button").forEach((botao, indice) => {
    botao.addEventListener("click", () => {
      menu.open = false;
      menu.querySelector("summary").focus();
      acoes[indice]();
    });
  });
  navegacaoPrincipal.append(menu);
}
