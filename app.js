let ordem = PERGUNTAS.map((_, i) => i);
let indiceAtual = 0;

const card = document.getElementById("card");
const perguntaTexto = document.getElementById("perguntaTexto");
const respostaTexto = document.getElementById("respostaTexto");
const templateTexto = document.getElementById("templateTexto");
const progresso = document.getElementById("progresso");
const categoriaAtual = document.getElementById("categoriaAtual");

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderCard() {
  card.classList.remove("flipped");
  const p = PERGUNTAS[ordem[indiceAtual]];
  perguntaTexto.textContent = p.pergunta;
  respostaTexto.textContent = p.resposta;
  templateTexto.textContent = p.template;
  categoriaAtual.textContent = p.categoria;
  progresso.textContent = `${indiceAtual + 1} / ${PERGUNTAS.length}`;
}

card.addEventListener("click", () => card.classList.toggle("flipped"));

document.getElementById("btnProximo").addEventListener("click", () => {
  indiceAtual = (indiceAtual + 1) % ordem.length;
  renderCard();
});

document.getElementById("btnAnterior").addEventListener("click", () => {
  indiceAtual = (indiceAtual - 1 + ordem.length) % ordem.length;
  renderCard();
});

document.getElementById("btnEmbaralhar").addEventListener("click", () => {
  ordem = shuffle(ordem);
  indiceAtual = 0;
  renderCard();
});

renderCard();

// Cronômetro
let segundos = 0;
let intervalo = null;

const timerDisplay = document.getElementById("timerDisplay");

function formatarTempo(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const r = (s % 60).toString().padStart(2, "0");
  return `${m}:${r}`;
}

document.getElementById("btnStart").addEventListener("click", () => {
  if (intervalo) return;
  intervalo = setInterval(() => {
    segundos++;
    timerDisplay.textContent = formatarTempo(segundos);
  }, 1000);
});

document.getElementById("btnPause").addEventListener("click", () => {
  clearInterval(intervalo);
  intervalo = null;
});

document.getElementById("btnReset").addEventListener("click", () => {
  clearInterval(intervalo);
  intervalo = null;
  segundos = 0;
  timerDisplay.textContent = formatarTempo(segundos);
});
