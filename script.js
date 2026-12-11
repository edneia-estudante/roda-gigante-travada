/**
 * A Roda Gigante Travada - Lógica Principal do Escape Room Pedagógico
 */

/* ==========================================================================
   1. DADOS DE NARRATIVA E MENSAGENS PEDAGÓGICAS
   ========================================================================== */
const NARRATIVAS = [
  {
    titulo: "A chegada ao parque",
    texto: "Caio e Júlia estavam muito animados para conhecer o parque de diversões Estrela do Mar.",
    botao: "CONTINUAR ➔",
    imagem: "assets/imagens/narrativa-1.webp",
    alt: "Caio e Júlia chegando sorridentes ao portal enfeitado com uma estrela-do-mar no parque de diversões.",
    som: "som-narrativa-1.mp3",
    cena: "narrativa-1"
  },
  {
    titulo: "Uma roda gigante impressionante",
    texto: "A atração mais famosa desse parque é a roda gigante, considerada uma das maiores do mundo.",
    botao: "CONTINUAR ➔",
    imagem: "assets/imagens/narrativa-2.webp",
    alt: "Vista panorâmica de baixo para cima da imensa roda gigante com cabines coloridas e nuvens suaves.",
    som: "som-narrativa-2.mp3",
    cena: "narrativa-2"
  },
  {
    titulo: "Embarcando na aventura",
    texto: "Assim que chegaram ao parque, os meninos foram correndo à roda gigante.",
    botao: "CONTINUAR ➔",
    imagem: "assets/imagens/narrativa-3.webp",
    alt: "Caio e Júlia correndo entusiasmados em direção à plataforma de embarque da roda gigante.",
    som: "som-narrativa-3.mp3",
    cena: "narrativa-3"
  },
  {
    titulo: "Algo deu errado!",
    texto: "Mas, quando as crianças estavam no ponto mais alto da roda, o mecanismo travou.",
    botao: "CONTINUAR ➔",
    imagem: "assets/imagens/narrativa-4.webp",
    alt: "Roda gigante parada com Caio e Júlia seguros na cabine mais alta e o funcionário observando uma luz vermelha.",
    som: "som-narrativa-4.mp3",
    cena: "narrativa-4"
  },
  {
    titulo: "A missão dos jogadores",
    texto: "Agora vocês precisam descobrir a senha que destrava o mecanismo e salvar as crianças.",
    botao: "COMEÇAR O JOGO ➔",
    imagem: "assets/imagens/narrativa-5.webp",
    alt: "Painel eletrônico de controle com três espaços vazios para senha e um cadeado fechado.",
    som: "som-narrativa-5.mp3",
    cena: "narrativa-5"
  }
];

const MENSAGENS_ACERTO = [
  "PARABÉNS! Você acertou!",
  "MUITO BEM! Estamos mais perto da solução!",
  "EXCELENTE! Mais um passo para salvar as crianças!",
  "INCRÍVEL! Você está indo muito bem!",
  "ISSO MESMO! Continue assim!",
  "FANTÁSTICO! A senha está cada vez mais perto!"
];

const MENSAGENS_ERRO = [
  "NÃO FOI DESSA VEZ! Ainda temos outras cartas.",
  "QUASE LÁ! Vamos tentar outro desafio.",
  "ATENÇÃO! Confira a resposta correta.",
  "NÃO DESANIME! Ainda podemos descobrir a senha.",
  "CONTINUE TENTANDO! Cada desafio é uma oportunidade de aprender."
];

/* ==========================================================================
   2. SISTEMA DE ÁUDIO (Com fallback via Web Audio API)
   ========================================================================== */
class GerenciadorAudio {
  constructor() {
    this.ativo = localStorage.getItem("roda_gigante_som") !== "false";
    this.musicaAtual = null;
    this.musicaNome = "";
    this.volumeMusicaBase = 0.28;
    this.ctx = null;
    this.interagiu = false;
  }

  desbloquear() {
    this.interagiu = true;
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  alternar() {
    this.desbloquear();
    this.ativo = !this.ativo;
    localStorage.setItem("roda_gigante_som", String(this.ativo));
    if (!this.ativo) {
      this.pararTudo();
    } else if (this.musicaNome) {
      const nome = this.musicaNome;
      this.musicaNome = "";
      this.tocarMusica(nome);
    }
    return this.ativo;
  }

  pararTudo() {
    if (this.musicaAtual) {
      this.musicaAtual.pause();
      this.musicaAtual.currentTime = 0;
    }
  }

  tocarMusica(arquivo) {
    if (this.musicaNome === arquivo && this.musicaAtual && !this.musicaAtual.paused) return;
    this.pararTudo();
    this.musicaNome = arquivo;
    if (!this.ativo || !this.interagiu) return;

    const audio = new Audio(`assets/sons/${arquivo}`);
    audio.loop = true;
    audio.volume = this.volumeMusicaBase;
    this.musicaAtual = audio;
    audio.play().catch(() => {
      // Silencia erro se o arquivo MP3 ainda não estiver na pasta
    });
  }

  tocarEfeito(arquivo, tipoSintetico = "clique") {
    if (!this.ativo || !this.interagiu) return;

    // Reduz temporariamente o volume da música durante efeitos importantes
    if (this.musicaAtual && !this.musicaAtual.paused) {
      this.musicaAtual.volume = 0.08;
      setTimeout(() => {
        if (this.musicaAtual) this.musicaAtual.volume = this.volumeMusicaBase;
      }, 1100);
    }

    const sfx = new Audio(`assets/sons/${arquivo}`);
    sfx.volume = 0.75;
    sfx.play().catch(() => {
      this.sintetizar(tipoSintetico);
    });
  }

  // Fallback sonoro agradável caso os arquivos MP3 ainda não estejam presentes
  sintetizar(tipo) {
    if (!this.ativo) return;
    this.desbloquear();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const tocarNota = (freq, inicio, duracao, onda = "triangle", gainVal = 0.14) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = onda;
      osc.frequency.setValueAtTime(freq, now + inicio);
      gain.gain.setValueAtTime(gainVal, now + inicio);
      gain.gain.exponentialRampToValueAtTime(0.001, now + inicio + duracao);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + inicio);
      osc.stop(now + inicio + duracao);
    };

    switch (tipo) {
      case "acerto":
        tocarNota(523.25, 0, 0.14);
        tocarNota(659.25, 0.12, 0.14);
        tocarNota(783.99, 0.24, 0.25);
        tocarNota(1046.5, 0.36, 0.4, "sine", 0.16);
        break;
      case "erro":
        tocarNota(392.0, 0, 0.2, "sine", 0.12);
        tocarNota(329.63, 0.18, 0.3, "sine", 0.12);
        break;
      case "pista":
        tocarNota(440, 0, 0.12);
        tocarNota(554.37, 0.12, 0.12);
        tocarNota(659.25, 0.24, 0.12);
        tocarNota(880, 0.36, 0.45, "sine", 0.18);
        break;
      case "vitoria":
        [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((n, idx) => {
          tocarNota(n, idx * 0.16, 0.25, "triangle", 0.16);
        });
        break;
      case "tick":
        tocarNota(880, 0, 0.06, "sine", 0.08);
        break;
      default:
        tocarNota(600, 0, 0.08, "sine", 0.09);
    }
  }
}

/* ==========================================================================
   3. FALLBACK VISUAL PARA IMAGENS AINDA NÃO ADICIONADAS
   ========================================================================== */
function configurarFallbacksDeImagem() {
  document.querySelectorAll(".illustration-frame img").forEach((img) => {
    img.addEventListener("error", function () {
      const frame = this.closest(".illustration-frame");
      if (!frame || frame.querySelector(".svg-placeholder")) return;
      this.style.display = "none";
      const tituloAlt = this.alt || "Parque de Diversões Estrela do Mar";
      const placeholder = document.createElement("div");
      placeholder.className = "svg-placeholder";
      placeholder.style.cssText = `
        width:100%; height:100%; display:flex; flex-direction:column;
        align-items:center; justify-content:center; padding:16px; text-align:center;
        background: radial-gradient(circle at 50% 40%, #1e3a8a 0%, #172554 100%);
        color: #FFF7E6; gap: 10px;
      `;
      placeholder.innerHTML = `
        <svg width="110" height="110" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="55" r="42" fill="none" stroke="#38BDF8" stroke-width="5"/>
          <circle cx="60" cy="55" r="24" fill="none" stroke="#FACC15" stroke-width="3" stroke-dasharray="6 4"/>
          <line x1="60" y1="55" x2="36" y2="108" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
          <line x1="60" y1="55" x2="84" y2="108" stroke="#FACC15" stroke-width="5" stroke-linecap="round"/>
          <circle cx="60" cy="13" r="7" fill="#EF4444"/>
          <circle cx="102" cy="55" r="7" fill="#22C55E"/>
          <circle cx="60" cy="97" r="7" fill="#FACC15"/>
          <circle cx="18" cy="55" r="7" fill="#38BDF8"/>
          <circle cx="60" cy="55" r="9" fill="#FACC15"/>
        </svg>
        <p style="font-size:clamp(0.75rem, 1.9vh, 0.95rem); max-width:90%; opacity:0.9;">
          ${tituloAlt}
        </p>
      `;
      frame.appendChild(placeholder);
    });
  });
}

/* ==========================================================================
   4. ESTADO DO JOGO E CONTROLADOR PRINCIPAL
   ========================================================================== */
const audio = new GerenciadorAudio();

const estado = {
  nivel: "facil",
  narrativaIndex: 0,
  blocoAtual: 0, // 0, 1 ou 2
  acertosNoBloco: 0,
  totalAcertosPartida: 0,
  totalRespondidasPartida: 0,
  senha: ["0", "0", "0"], // Armazenada como array de caracteres (permite 0 à esquerda)
  pistasDescobertas: [null, null, null],
  cartasDoBloco: [], // { questao, status: 'disponivel' | 'acertou' | 'errou' }
  cartaSelecionadaIdx: null,
  questaoAtual: null,
  cronometroInterval: null,
  tempoRestante: 120,
  bloqueioInteracao: false,
  indiceMsgAcerto: 0,
  indiceMsgErro: 0
};

let deferredInstallPrompt = null;

/* ==========================================================================
   5. NAVEGAÇÃO ENTRE TELAS
   ========================================================================== */
function mostrarTela(idTela) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const alvo = document.getElementById(idTela);
  if (alvo) alvo.classList.add("active");
}

function atualizarHudGlobal(texto = "") {
  const hud = document.getElementById("hud-global-info");
  if (hud) hud.textContent = texto;
}

/* ==========================================================================
   6. FLUXO DA NARRATIVA E ESCOLHA DE NÍVEL
   ========================================================================== */
function iniciarNarrativa() {
  estado.narrativaIndex = 0;
  renderizarNarrativa();
  mostrarTela("screen-narrative");
}

function renderizarNarrativa() {
  const item = NARRATIVAS[estado.narrativaIndex];
  const img = document.getElementById("narrative-img");
  const art = document.getElementById("narrative-art");

  // Remove placeholder anterior caso exista e recarrega imagem
  const oldSvg = art.querySelector(".svg-placeholder");
  if (oldSvg) oldSvg.remove();
  img.style.display = "block";
  img.src = item.imagem;
  img.alt = item.alt;

  document.getElementById("narrative-heading").textContent = item.titulo;
  document.getElementById("narrative-text").textContent = item.texto;
  document.getElementById("btn-narrative-next").textContent = item.botao;

  const dotsContainer = document.getElementById("narrative-dots");
  dotsContainer.innerHTML = NARRATIVAS.map((_, i) =>
    `<span class="step-dot ${i === estado.narrativaIndex ? "active" : ""}"></span>`
  ).join("");

  atualizarHudGlobal(`HISTÓRIA: ${estado.narrativaIndex + 1} DE ${NARRATIVAS.length}`);
  audio.tocarEfeito(item.som, "transicao");
}

function avancarNarrativa() {
  if (estado.narrativaIndex < NARRATIVAS.length - 1) {
    estado.narrativaIndex++;
    renderizarNarrativa();
  } else {
    audio.tocarEfeito("som-transicao.mp3", "transicao");
    atualizarHudGlobal("ESCOLHA DO DESAFIO");
    mostrarTela("screen-difficulty");
  }
}

/* ==========================================================================
   7. INÍCIO DE PARTIDA E GERAÇÃO DA SENHA DE 3 DÍGITOS
   ========================================================================== */
function gerarSenhaSecreta() {
  const d1 = String(Math.floor(Math.random() * 10));
  const d2 = String(Math.floor(Math.random() * 10));
  const d3 = String(Math.floor(Math.random() * 10));
  return [d1, d2, d3];
}

function iniciarNovaPartida(nivelEscolhido) {
  estado.nivel = nivelEscolhido;
  estado.blocoAtual = 0;
  estado.acertosNoBloco = 0;
  estado.totalAcertosPartida = 0;
  estado.totalRespondidasPartida = 0;
  estado.senha = gerarSenhaSecreta();
  estado.pistasDescobertas = [null, null, null];
  estado.bloqueioInteracao = false;

  audio.tocarEfeito("som-escolha-nivel.mp3", "clique");
  audio.tocarMusica("musica-jogo.mp3");
  prepararBloco(0);
}

/* ==========================================================================
   8. TELA DAS CARTAS E EMBARALHAMENTO
   ========================================================================== */
function embaralharArray(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function prepararBloco(indiceBloco) {
  estado.blocoAtual = indiceBloco;
  estado.acertosNoBloco = 0;
  estado.cartaSelecionadaIdx = null;
  estado.bloqueioInteracao = true;

  const questoesOriginais = BANCO_QUESTOES[estado.nivel].blocos[indiceBloco];
  const questoesEmbaralhadas = embaralharArray(questoesOriginais);

  estado.cartasDoBloco = questoesEmbaralhadas.map((q) => ({
    questao: q,
    status: "disponivel"
  }));

  renderizarTelaCartas(true);
  mostrarTela("screen-cards");
  audio.tocarEfeito("som-embaralhar.mp3", "transicao");

  // Libera interação após animação de embaralhamento
  setTimeout(() => {
    estado.bloqueioInteracao = false;
    document.querySelectorAll(".game-card").forEach((c) => c.classList.remove("shuffling"));
  }, 800);
}

function formatarEstrelas(acertos) {
  let str = "";
  for (let i = 0; i < 5; i++) {
    str += i < acertos ? "★ " : "☆ ";
  }
  return str.trim();
}

function renderizarPainelPistas(prefixoId) {
  for (let i = 0; i < 3; i++) {
    const slot = document.getElementById(`${prefixoId}-${i}`);
    if (!slot) continue;
    const val = estado.pistasDescobertas[i];
    if (val !== null) {
      slot.textContent = `[ ${val} ]`;
      slot.classList.add("unlocked");
    } else {
      slot.textContent = "[ ? ]";
      slot.classList.remove("unlocked");
    }
  }
}

function renderizarTelaCartas(animarEmbaralhamento = false) {
  const infoNivel = BANCO_QUESTOES[estado.nivel];
  document.getElementById("cards-level-badge").textContent = `NÍVEL: ${infoNivel.nome}`;
  document.getElementById("cards-block-badge").textContent = `BLOCO ${estado.blocoAtual + 1} DE 3`;
  document.getElementById("cards-stars-row").textContent = formatarEstrelas(estado.acertosNoBloco);
  document.getElementById("cards-acertos-text").textContent = `ACERTOS: ${estado.acertosNoBloco} DE 5`;
  renderizarPainelPistas("cards-clue");
  atualizarHudGlobal(`${infoNivel.nome} • BLOCO ${estado.blocoAtual + 1}/3`);

  const grid = document.getElementById("cards-grid");
  grid.innerHTML = "";

  estado.cartasDoBloco.forEach((carta, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "game-card";
    if (animarEmbaralhamento) btn.classList.add("shuffling");

    const usada = carta.status !== "disponivel";
    if (usada) {
      btn.classList.add("used");
      btn.classList.add(carta.status === "acertou" ? "used-correct" : "used-wrong");
      btn.disabled = true;
      btn.setAttribute(
        "aria-label",
        `Carta ${index + 1}: ${carta.status === "acertou" ? "Respondida corretamente" : "Tentativa encerrada"}`
      );
    } else {
      btn.setAttribute("aria-label", `Carta ${index + 1} disponível`);
    }

    let overlayHtml = "";
    if (carta.status === "acertou") {
      overlayHtml = `
        <div class="card-status-overlay">
          <span>✔</span>
          <span class="card-status-sub">Acertou</span>
        </div>
      `;
    } else if (carta.status === "errou") {
      overlayHtml = `
        <div class="card-status-overlay">
          <span>✖</span>
          <span class="card-status-sub">Encerrada</span>
        </div>
      `;
    }

    btn.innerHTML = `
      <div class="card-face card-back">
        <img src="assets/imagens/carta.webp" alt="" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="card-back-fallback" style="display:none;">
          <span class="card-back-wheel">🎡</span>
          <span class="card-back-num">CARTA ${index + 1}</span>
        </div>
        ${overlayHtml}
      </div>
      <div class="card-face card-front">
        <span>DESAFIO ${index + 1}</span>
      </div>
    `;

    btn.addEventListener("click", () => selecionarCarta(index, btn));
    grid.appendChild(btn);
  });
}

function selecionarCarta(index, elementoCarta) {
  if (estado.bloqueioInteracao) return;
  const carta = estado.cartasDoBloco[index];
  if (!carta || carta.status !== "disponivel") return;

  estado.bloqueioInteracao = true;
  estado.cartaSelecionadaIdx = index;

  audio.tocarEfeito("som-virar-carta.mp3", "clique");
  elementoCarta.classList.add("flipped");

  setTimeout(() => {
    abrirQuestao(carta.questao, index + 1);
  }, 620);
}

/* ==========================================================================
   9. TELA DA QUESTÃO E CRONÔMETRO REGRESSIVO (2 MINUTOS)
   ========================================================================== */
function abrirQuestao(questao, numeroCarta) {
  estado.questaoAtual = questao;
  estado.bloqueioInteracao = false;

  const infoNivel = BANCO_QUESTOES[estado.nivel];
  document.getElementById("q-level-badge").textContent = infoNivel.nome;
  document.getElementById("q-block-badge").textContent = `BLOCO ${estado.blocoAtual + 1} DE 3`;
  document.getElementById("q-number-badge").textContent = `CARTA ${numeroCarta}`;
  document.getElementById("q-stars-row").textContent = formatarEstrelas(estado.acertosNoBloco);
  document.getElementById("q-acertos-text").textContent = `${estado.acertosNoBloco} DE 5`;

  const promptTag = document.getElementById("question-label");
  const statementEl = document.getElementById("question-statement");

  if (infoNivel.tipo === "problema") {
    promptTag.textContent = "RESOLVA O PROBLEMA:";
    statementEl.classList.add("problem-text");
  } else {
    promptTag.textContent = "QUANTO É?";
    statementEl.classList.remove("problem-text");
  }
  statementEl.textContent = questao.enunciado;

  const input = document.getElementById("answer-input");
  input.value = "";
  input.disabled = false;
  document.getElementById("btn-submit-answer").disabled = false;

  mostrarTela("screen-question");

  // Inicia cronômetro somente após a questão estar completamente visível
  requestAnimationFrame(() => {
    iniciarCronometro();
    input.focus();
  });
}

function iniciarCronometro() {
  pararCronometro();
  estado.tempoRestante = 120; // 02:00
  atualizarVisualCronometro();

  estado.cronometroInterval = setInterval(() => {
    estado.tempoRestante--;
    atualizarVisualCronometro();

    if (estado.tempoRestante > 0 && estado.tempoRestante <= 10) {
      audio.tocarEfeito("som-cronometro.mp3", "tick");
    }

    if (estado.tempoRestante <= 0) {
      pararCronometro();
      tratarTempoEsgotado();
    }
  }, 1000);
}

function pararCronometro() {
  if (estado.cronometroInterval) {
    clearInterval(estado.cronometroInterval);
    estado.cronometroInterval = null;
  }
}

function atualizarVisualCronometro() {
  const min = String(Math.floor(estado.tempoRestante / 60)).padStart(2, "0");
  const seg = String(estado.tempoRestante % 60).padStart(2, "0");
  document.getElementById("timer-display").textContent = `⏱ ${min}:${seg}`;

  const bar = document.getElementById("timer-bar-fill");
  const pct = Math.max(0, (estado.tempoRestante / 120) * 100);
  bar.style.width = `${pct}%`;

  bar.classList.remove("timer-green", "timer-yellow", "timer-red");
  if (estado.tempoRestante > 60) {
    bar.classList.add("timer-green");
  } else if (estado.tempoRestante > 15) {
    bar.classList.add("timer-yellow");
  } else {
    bar.classList.add("timer-red");
  }
}

/* ==========================================================================
   10. VALIDAÇÃO DE RESPOSTA, FEEDBACK E REGRAS DE PROGRESSÃO
   ========================================================================== */
function confirmarResposta() {
  if (estado.bloqueioInteracao) return;

  const input = document.getElementById("answer-input");
  const textoDigitado = input.value.trim();
  if (textoDigitado === "" || !/^\d+$/.test(textoDigitado)) {
    input.focus();
    return;
  }

  // Bloqueia cliques consecutivos para não contabilizar mais de uma vez
  estado.bloqueioInteracao = true;
  pararCronometro();
  input.disabled = true;
  document.getElementById("btn-submit-answer").disabled = true;

  const valorUsuario = parseInt(textoDigitado, 10);
  const gabarito = estado.questaoAtual.resposta;
  const acertou = valorUsuario === gabarito;

  estado.totalRespondidasPartida++;
  const cartaObj = estado.cartasDoBloco[estado.cartaSelecionadaIdx];

  if (acertou) {
    cartaObj.status = "acertou";
    estado.acertosNoBloco++;
    estado.totalAcertosPartida++;
    exibirFeedback("acerto");
  } else {
    cartaObj.status = "errou";
    exibirFeedback("erro", gabarito);
  }
}

function tratarTempoEsgotado() {
  if (estado.bloqueioInteracao) return;
  estado.bloqueioInteracao = true;

  const input = document.getElementById("answer-input");
  input.disabled = true;
  document.getElementById("btn-submit-answer").disabled = true;

  estado.totalRespondidasPartida++;
  const cartaObj = estado.cartasDoBloco[estado.cartaSelecionadaIdx];
  cartaObj.status = "errou";

  exibirFeedback("tempo", estado.questaoAtual.resposta);
}

function definirImagemFeedback(src, alt) {
  const art = document.getElementById("feedback-art");
  const img = document.getElementById("feedback-img");
  const oldSvg = art.querySelector(".svg-placeholder");
  if (oldSvg) oldSvg.remove();
  img.style.display = "block";
  img.src = src;
  img.alt = alt;
}

function exibirFeedback(tipo, respostaCorreta = null) {
  const badge = document.getElementById("feedback-badge");
  const title = document.getElementById("feedback-title");
  const msg = document.getElementById("feedback-message");
  const correctBox = document.getElementById("feedback-correct-box");

  document.getElementById("feedback-stars-row").textContent = formatarEstrelas(estado.acertosNoBloco);
  document.getElementById("feedback-acertos-text").textContent = `ACERTOS: ${estado.acertosNoBloco} DE 5`;

  if (tipo === "acerto") {
    const frase = MENSAGENS_ACERTO[estado.indiceMsgAcerto % MENSAGENS_ACERTO.length];
    estado.indiceMsgAcerto++;

    badge.textContent = "✔";
    badge.className = "feedback-icon-badge ok";
    title.textContent = "RESPOSTA CORRETA!";
    msg.textContent = frase;
    correctBox.classList.add("hidden");

    definirImagemFeedback(
      "assets/imagens/acerto.webp",
      "Painel de controle com luz verde acesa, símbolo de confirmação e estrelas amarelas."
    );
    audio.tocarEfeito("som-acerto.mp3", "acerto");
    setTimeout(() => audio.tocarEfeito("som-progresso.mp3", "pista"), 450);
  } else if (tipo === "erro") {
    const frase = MENSAGENS_ERRO[estado.indiceMsgErro % MENSAGENS_ERRO.length];
    estado.indiceMsgErro++;

    badge.textContent = "✖";
    badge.className = "feedback-icon-badge err";
    title.textContent = "NÃO FOI DESSA VEZ!";
    msg.textContent = frase;
    correctBox.textContent = `Resposta correta: ${respostaCorreta}`;
    correctBox.classList.remove("hidden");

    definirImagemFeedback(
      "assets/imagens/erro.webp",
      "Painel eletrônico com luz vermelha e símbolo de exclamação enquanto o funcionário analisa as engrenagens."
    );
    audio.tocarEfeito("som-erro.mp3", "erro");
  } else {
    badge.textContent = "⏱";
    badge.className = "feedback-icon-badge err";
    title.textContent = "O TEMPO ACABOU!";
    msg.textContent = "Ainda podemos tentar outro caminho para descobrir a senha!";
    correctBox.textContent = `Resposta correta: ${respostaCorreta}`;
    correctBox.classList.remove("hidden");

    definirImagemFeedback(
      "assets/imagens/tempo-esgotado.webp",
      "Grande cronômetro analógico colorido próximo ao painel da roda gigante."
    );
    audio.tocarEfeito("som-tempo-esgotado.mp3", "erro");
  }

  mostrarTela("screen-feedback");
}

function avancarAposFeedback() {
  // 1. Completou 5 acertos no bloco -> libera imediatamente a pista
  if (estado.acertosNoBloco >= 5) {
    liberarPistaDoBloco();
    return;
  }

  // 2. Verifica se ainda é matematicamente possível atingir 5 acertos
  const cartasRestantes = estado.cartasDoBloco.filter((c) => c.status === "disponivel").length;
  const acertosFaltantes = 5 - estado.acertosNoBloco;

  if (cartasRestantes < acertosFaltantes) {
    // Derrota do bloco: não há mais cartas suficientes
    audio.tocarEfeito("som-pista-bloqueada.mp3", "erro");
    mostrarTela("screen-block-fail");
    return;
  }

  // 3. Retorna à tela das cartas do bloco atual
  estado.bloqueioInteracao = false;
  renderizarTelaCartas(false);
  mostrarTela("screen-cards");
}

/* ==========================================================================
   11. LIBERAÇÃO DE PISTA E TRANSIÇÃO DE BLOCOS
   ========================================================================== */
function liberarPistaDoBloco() {
  const b = estado.blocoAtual;
  const digito = estado.senha[b];
  estado.pistasDescobertas[b] = digito;

  const textosEtapa = [
    "Você descobriu o primeiro dígito da senha!",
    "Você descobriu o segundo dígito da senha!",
    "Você descobriu o último dígito da senha! Agora podemos destravar a roda gigante!"
  ];

  document.getElementById("clue-subtitle").textContent = textosEtapa[b];
  document.getElementById("btn-clue-next").textContent =
    b < 2 ? "PRÓXIMO DESAFIO ➔" : "DESAFIO FINAL ➔";

  const padlock = document.getElementById("padlock-anim");
  const digitCard = document.getElementById("revealed-digit-card");
  padlock.textContent = "🔒";
  digitCard.textContent = "?";

  renderizarPainelPistas("unlock-clue");
  mostrarTela("screen-clue-unlocked");
  audio.tocarEfeito("som-pista-liberada.mp3", "pista");

  setTimeout(() => {
    padlock.textContent = "🔓";
    digitCard.textContent = digito;
    renderizarPainelPistas("unlock-clue");
  }, 550);
}

function avancarAposPista() {
  if (estado.blocoAtual < 2) {
    prepararBloco(estado.blocoAtual + 1);
  } else {
    abrirDesafioFinal();
  }
}

/* ==========================================================================
   12. DESAFIO FINAL, VITÓRIA E DERROTA FINAL
   ========================================================================== */
function abrirDesafioFinal() {
  for (let i = 0; i < 3; i++) {
    document.getElementById(`final-hint-${i}`).textContent = estado.pistasDescobertas[i] ?? "?";
  }
  const inputSenha = document.getElementById("final-password-input");
  inputSenha.value = "";
  estado.bloqueioInteracao = false;

  atualizarHudGlobal("DESAFIO FINAL • PAINEL DE CONTROLE");
  mostrarTela("screen-final-challenge");
  inputSenha.focus();
}

function verificarSenhaFinal() {
  if (estado.bloqueioInteracao) return;

  const inputSenha = document.getElementById("final-password-input");
  const digitada = inputSenha.value.trim();

  if (digitada.length !== 3 || !/^\d{3}$/.test(digitada)) {
    inputSenha.focus();
    return;
  }

  estado.bloqueioInteracao = true;
  audio.tocarEfeito("som-verificar-senha.mp3", "clique");

  const senhaCorreta = estado.senha.join("");

  setTimeout(() => {
    if (digitada === senhaCorreta) {
      exibirVitoriaFinal();
    } else {
      exibirDerrotaFinal();
    }
  }, 650);
}

function exibirVitoriaFinal() {
  audio.pararTudo();
  audio.tocarEfeito("som-destravar-mecanismo.mp3", "pista");
  setTimeout(() => audio.tocarEfeito("som-vitoria-final.mp3", "vitoria"), 500);

  const infoNivel = BANCO_QUESTOES[estado.nivel];
  const senhaStr = estado.senha.join("");
  const pistasStr = estado.pistasDescobertas.join(" - ");

  document.getElementById("victory-summary").innerHTML = `
    <li><strong>Dificuldade:</strong> ${infoNivel.nome}</li>
    <li><strong>Senha descoberta:</strong> ${senhaStr}</li>
    <li><strong>Acertos totais:</strong> ${estado.totalAcertosPartida}</li>
    <li><strong>Questões respondidas:</strong> ${estado.totalRespondidasPartida}</li>
    <li style="grid-column: 1 / -1;"><strong>Pistas conquistadas:</strong> ${pistasStr}</li>
  `;

  mostrarTela("screen-victory");
  dispararConfetes();
}

function dispararConfetes() {
  const container = document.getElementById("confetti-container");
  container.innerHTML = "";
  const cores = ["#FACC15", "#38BDF8", "#22C55E", "#EF4444", "#FFFFFF"];

  for (let i = 0; i < 45; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = cores[i % cores.length];
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    container.appendChild(piece);
  }

  setTimeout(() => {
    container.innerHTML = "";
  }, 4500);
}

function exibirDerrotaFinal() {
  audio.pararTudo();
  audio.tocarEfeito("som-derrota-final.mp3", "erro");
  mostrarTela("screen-defeat");
}

function voltarAoInicio() {
  pararCronometro();
  estado.bloqueioInteracao = false;
  atualizarHudGlobal("");
  mostrarTela("screen-start");
  audio.tocarMusica("musica-abertura.mp3");
}

/* ==========================================================================
   13. EVENTOS DE INTERFACE, TECLADO, TELA CHEIA E PWA
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  configurarFallbacksDeImagem();

  // Atualiza estado visual inicial do botão de som
  const btnSound = document.getElementById("btn-sound");
  const iconSound = document.getElementById("icon-sound");
  btnSound.setAttribute("aria-pressed", String(audio.ativo));
  iconSound.textContent = audio.ativo ? "🔊" : "🔇";

  // Botão Som
  btnSound.addEventListener("click", () => {
    const ligado = audio.alternar();
    btnSound.setAttribute("aria-pressed", String(ligado));
    btnSound.setAttribute("aria-label", ligado ? "Desativar som" : "Ativar som");
    iconSound.textContent = ligado ? "🔊" : "🔇";
  });

  // Botão Tela Cheia
  const btnFullscreen = document.getElementById("btn-fullscreen");
  btnFullscreen.addEventListener("click", () => {
    audio.desbloquear();
    audio.tocarEfeito("som-clique.mp3", "clique");
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      btnFullscreen.setAttribute("aria-pressed", "true");
    } else {
      document.exitFullscreen().catch(() => {});
      btnFullscreen.setAttribute("aria-pressed", "false");
    }
  });

  // Instalação PWA
  const btnInstall = document.getElementById("btn-install");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    btnInstall.classList.remove("hidden");
  });

  btnInstall.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    btnInstall.classList.add("hidden");
  });

  // Tela Inicial -> Iniciar
  document.getElementById("btn-start-game").addEventListener("click", () => {
    audio.desbloquear();
    audio.tocarEfeito("som-iniciar.mp3", "pista");
    audio.tocarMusica("musica-abertura.mp3");
    iniciarNarrativa();
  });

  // Narrativa -> Continuar
  document.getElementById("btn-narrative-next").addEventListener("click", () => {
    audio.desbloquear();
    avancarNarrativa();
  });

  // Escolha de Nível
  document.querySelectorAll(".btn-diff").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.desbloquear();
      iniciarNovaPartida(btn.dataset.level);
    });
  });

  // Teclado Numérico Virtual da Questão
  const answerInput = document.getElementById("answer-input");
  document.querySelectorAll("[data-num]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (answerInput.disabled) return;
      if (answerInput.value.length < 4) {
        answerInput.value += btn.dataset.num;
        audio.tocarEfeito("som-teclado.mp3", "clique");
      }
      answerInput.focus();
    });
  });

  document.getElementById("btn-clear-answer").addEventListener("click", () => {
    if (answerInput.disabled) return;
    answerInput.value = answerInput.value.slice(0, -1);
    audio.tocarEfeito("som-clique.mp3", "clique");
    answerInput.focus();
  });

  answerInput.addEventListener("input", () => {
    answerInput.value = answerInput.value.replace(/\D/g, "");
  });

  answerInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      confirmarResposta();
    }
  });

  document.getElementById("btn-submit-answer").addEventListener("click", confirmarResposta);

  // Feedback -> Continuar
  document.getElementById("btn-feedback-continue").addEventListener("click", () => {
    audio.tocarEfeito("som-clique.mp3", "clique");
    avancarAposFeedback();
  });

  // Pista Liberada -> Próximo Desafio / Desafio Final
  document.getElementById("btn-clue-next").addEventListener("click", () => {
    audio.tocarEfeito("som-transicao.mp3", "transicao");
    avancarAposPista();
  });

  // Derrota do Bloco -> Tentar Novamente / Voltar ao Início
  document.getElementById("btn-retry-block").addEventListener("click", () => {
    audio.tocarEfeito("som-clique.mp3", "clique");
    // Reinicia apenas o bloco atual, preservando pistas conquistadas e a senha
    prepararBloco(estado.blocoAtual);
  });

  document.getElementById("btn-fail-home").addEventListener("click", () => {
    audio.tocarEfeito("som-clique.mp3", "clique");
    voltarAoInicio();
  });

  // Desafio Final -> Teclado Virtual e Confirmação
  const finalInput = document.getElementById("final-password-input");
  document.querySelectorAll("[data-final-num]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (finalInput.value.length < 3) {
        finalInput.value += btn.dataset.finalNum;
        audio.tocarEfeito("som-teclado.mp3", "clique");
      }
      finalInput.focus();
    });
  });

  document.getElementById("btn-clear-final").addEventListener("click", () => {
    finalInput.value = finalInput.value.slice(0, -1);
    audio.tocarEfeito("som-clique.mp3", "clique");
    finalInput.focus();
  });

  finalInput.addEventListener("input", () => {
    finalInput.value = finalInput.value.replace(/\D/g, "");
    if (finalInput.value.length > 0) {
      audio.tocarEfeito("som-teclado.mp3", "clique");
    }
  });

  finalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      verificarSenhaFinal();
    }
  });

  document.getElementById("btn-unlock-wheel").addEventListener("click", verificarSenhaFinal);

  // Vitória Final -> Jogar Novamente / Voltar ao Início
  document.getElementById("btn-victory-again").addEventListener("click", () => {
    iniciarNovaPartida(estado.nivel);
  });
  document.getElementById("btn-victory-home").addEventListener("click", voltarAoInicio);

  // Derrota Final -> Jogar Novamente (mesmo nível, nova senha) / Voltar ao Início
  document.getElementById("btn-defeat-again").addEventListener("click", () => {
    iniciarNovaPartida(estado.nivel);
  });
  document.getElementById("btn-defeat-home").addEventListener("click", voltarAoInicio);

  // Registro do Service Worker para PWA Offline
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});