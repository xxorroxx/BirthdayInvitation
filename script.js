/* =========================================================
   MIRCO FEST 2026 - SCRIPT DEL DELIRIO ABSOLUTO
   Konami code, contador nuclear, elementos flotantes,
   musica de fondo procedural, confetti, shakes, etc.
   ========================================================= */

// ---------- CONFIGURACION ----------
const FECHA_EVENTO   = new Date("2026-06-27T11:00:00-03:00");
const WHATSAPP_LINK  = "https://wa.me/5493512587180?text=" + encodeURIComponent(
  "PAPÁ CONFIRMO ASISTENCIA AL LEOKILLER FEST 2026!!! VOY A TODO OJETE 🔥🍖🍻"
);
const MAPS_LINK      = "https://maps.app.goo.gl/D7ZUdP9uCD2Pp3h67";

// ---------- ESTADO ----------
let audioContext     = null;       // Para sirenas y sonidos generados
let modoOjete        = false;
let modoDescontrol   = false;
let fiestaIniciada   = false;      // Marca si ya arrancó la fiesta

// ---------- HELPERS ----------
const $ = (sel) => document.querySelector(sel);
const rand   = (min, max) => Math.random() * (max - min) + min;
const randInt= (min, max) => Math.floor(rand(min, max + 1));
const pick   = (arr) => arr[randInt(0, arr.length - 1)];

// =========================================================
// CONTADOR REGRESIVO NUCLEAR
// =========================================================
function actualizarContador() {
  const ahora    = new Date();
  const diff     = FECHA_EVENTO - ahora;

  if (diff <= 0) {
    $("#dias").textContent     = "00";
    $("#horas").textContent    = "00";
    $("#minutos").textContent  = "00";
    $("#segundos").textContent = "00";
    return;
  }

  const dias     = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas    = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos  = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  $("#dias").textContent     = String(dias).padStart(2, "0");
  $("#horas").textContent    = String(horas).padStart(2, "0");
  $("#minutos").textContent  = String(minutos).padStart(2, "0");
  $("#segundos").textContent = String(segundos).padStart(2, "0");
}
setInterval(actualizarContador, 1000);
actualizarContador();

// =========================================================
// ELEMENTOS FLOTANTES TIPO DVD
// Lista de memes y figuras que rebotan por la pantalla
// =========================================================
const MEMES_FLOTANTES = [
  { emoji: "🍌", nombre: "BANANA" },
  { emoji: "😺", nombre: "GATO BAILANDO" },
  { emoji: "🐕", nombre: "DOGE" },
  { emoji: "🌈", nombre: "NYAN CAT" },
  { emoji: "😈", nombre: "TROLLFACE" },
  { emoji: "😐", nombre: "WOJAK" },
  { emoji: "🐸", nombre: "PEPE" },
  { emoji: "🧌", nombre: "SHREK" },
  { emoji: "💎", nombre: "RICARDO FORT" },
  { emoji: "🏆", nombre: "MESSI COPA" },
  { emoji: "⚽", nombre: "MARADONA D10S" },
  { emoji: "🍩", nombre: "HOMERO" },
  { emoji: "🍌", nombre: "BANANERO" },
  { emoji: "🔥", nombre: "CARBÓN PRENDIDO" },
  { emoji: "🥤", nombre: "COCA COLA" },
  { emoji: "🥟", nombre: "EMPANADAS" },
  { emoji: "🧉", nombre: "MATE" },
  { emoji: "🔫", nombre: "COUNTER STRIKE" },
  { emoji: "💻", nombre: "DEPLOY EN VIERNES" },
  { emoji: "🐛", nombre: "BUG EN PROD" },
  { emoji: "☕", nombre: "JAVA SCRIPT" },
  { emoji: "🐳", nombre: "DOCKER" },
  { emoji: "🤖", nombre: "STACK OVERFLOW" },
  { emoji: "🔥", nombre: "DESCONTROL" },
  { emoji: "🇦🇷", nombre: "ARGENTINA" },
  { emoji: "📋", nombre: "JIRA TICKET" }
];

const flotantes = [];

function crearFlotantes() {
  const contenedor = $("#contenedor-flotantes");
  // En mobile mostramos menos flotantes para no tapar todo
  const esMobile = window.innerWidth < 768;
  const lista    = esMobile ? MEMES_FLOTANTES.slice(0, 12) : MEMES_FLOTANTES;
  const tamFlot  = esMobile ? 70 : 120;

  lista.forEach((meme) => {
    const div = document.createElement("div");
    div.className = "flotante";
    div.innerHTML = `<span class="emoji">${meme.emoji}</span><span class="nombre">${meme.nombre}</span>`;
    contenedor.appendChild(div);

    const speed = esMobile ? rand(1, 2.8) : rand(1.5, 4.5);

    flotantes.push({
      el: div,
      x: rand(0, window.innerWidth  - tamFlot),
      y: rand(0, window.innerHeight - tamFlot),
      vx: speed * (Math.random() < 0.5 ? -1 : 1),
      vy: speed * (Math.random() < 0.5 ? -1 : 1)
    });
  });
}

// Bucle de animacion para los rebotes estilo DVD
function animarFlotantes() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const speedMult = modoOjete ? 2.5 : (modoDescontrol ? 1.6 : 1);

  flotantes.forEach((f) => {
    const w = f.el.offsetWidth  || 120;
    const h = f.el.offsetHeight || 120;

    f.x += f.vx * speedMult;
    f.y += f.vy * speedMult;

    if (f.x <= 0)        { f.x = 0;     f.vx *= -1; }
    if (f.x + w >= W)    { f.x = W - w; f.vx *= -1; }
    if (f.y <= 0)        { f.y = 0;     f.vy *= -1; }
    if (f.y + h >= H)    { f.y = H - h; f.vy *= -1; }

    f.el.style.left = f.x + "px";
    f.el.style.top  = f.y + "px";
  });

  requestAnimationFrame(animarFlotantes);
}

// =========================================================
// TEXTOS RANDOM EXPLOTANDO EN PANTALLA
// =========================================================
const TEXTOS_RANDOM = [
  "SE VIENE EL CUMPLE DEL SIGLO",
  "NO FALTES CULIAU",
  "ARMEMOS UN ASADOOO",
  "HAY ASADO",
  "HAY BIRRA",
  "CONFIRMA O SOS GAY",
  "DEPLOY EN VIERNES PROHIBIDO",
  "BUG EN PROD DETECTADO",
  "GG EZ",
  "SE PICA",
  "SE DESCONTROLA",
  "VIERNES A TODO OJETE",
  "SE FESTEJA COMO SI HUBIERAMOS GANADO EL MUNDIAL",
  "PUSHEAR A MAIN ES UN PECADO",
  "CTRL Z A LA VIDA",
  "STACK OVERFLOW SALVA VIDAS",
  "EL ASADO COMPILA SOLO"
];

function mostrarTextoRandom() {
  const contenedor = $("#contenedor-textos-random");
  const div = document.createElement("div");
  div.className   = "texto-random";
  div.textContent = pick(TEXTOS_RANDOM);
  div.style.left  = rand(5, 65) + "%";
  div.style.top   = rand(10, 80) + "%";
  div.style.color = pick(["#ff0000","#ffff00","#00ff00","#00ffff","#ff00ff","#ff8800","white"]);
  contenedor.appendChild(div);
  setTimeout(() => div.remove(), 2500);
}

// =========================================================
// CONFETTI
// =========================================================
function lanzarConfetti(cantidad = 60) {
  const cont   = $("#confetti-container");
  const colors = ["#ff0000","#ffff00","#00ff00","#00ffff","#ff00ff","#ff8800","white"];
  for (let i = 0; i < cantidad; i++) {
    const p = document.createElement("div");
    p.className = "confetti-piece";
    p.style.left            = rand(0, 100) + "vw";
    p.style.background      = pick(colors);
    p.style.animationDuration = rand(2, 5) + "s";
    p.style.animationDelay    = rand(0, 0.8) + "s";
    cont.appendChild(p);
    setTimeout(() => p.remove(), 6000);
  }
}

// =========================================================
// SHAKE DE PANTALLA
// =========================================================
function shakearPantalla() {
  const page = $("#page-shake");
  page.classList.add("shake-now");
  setTimeout(() => page.classList.remove("shake-now"), 500);
}

// =========================================================
// WARNING ALERTA
// =========================================================
function mostrarWarning(duracion = 1200) {
  const w = $("#warning-overlay");
  w.classList.add("activo");
  setTimeout(() => w.classList.remove("activo"), duracion);
}

// =========================================================
// LLUVIA DE POROS (Konami)
// =========================================================
function lluviaDePoros() {
  const cont = $("#lluvia-poros");
  const poro = document.createElement("div");
  poro.className   = "poro";
  poro.textContent = pick(["👻","🐱","🐹","💀","🐸","🍄"]);
  poro.style.left = rand(0, 100) + "vw";
  poro.style.animationDuration = rand(2.5, 5) + "s";
  poro.style.fontSize = rand(30, 70) + "px";
  cont.appendChild(poro);
  setTimeout(() => poro.remove(), 6000);
}

// =========================================================
// SIRENAS POLICIALES (Web Audio API)
// Tono que oscila entre dos frecuencias estilo sirena nee-naw
// =========================================================
function tocarSirenas(duracionMs = 700) {
  asegurarAudioContext();
  const t   = audioContext.currentTime;
  const dur = duracionMs / 1000;

  const osc  = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = "sawtooth";

  // Sirena bien shitpost: oscila rapido entre 800Hz y 1300Hz cada 0.12s
  const cycles = Math.floor(dur / 0.12);
  for (let i = 0; i <= cycles; i++) {
    osc.frequency.setValueAtTime(i % 2 === 0 ? 800 : 1300, t + i * 0.12);
  }

  gain.gain.setValueAtTime(0.0, t);
  gain.gain.linearRampToValueAtTime(0.2, t + 0.02);
  gain.gain.setValueAtTime(0.2, t + dur - 0.1);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

function asegurarAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === "suspended") audioContext.resume();
}

// =========================================================
// MUSICA DE FONDO: WACHINANGA EN LOOP
// =========================================================
function iniciarWachinanga() {
  const wachi = $("#audio-wachinanga");
  if (!wachi) return Promise.resolve();
  wachi.muted  = false;
  wachi.volume = 0.35; // un poquito mas fuerte para que se escuche
  wachi.loop   = true;
  try { wachi.currentTime = 0; } catch (e) {}
  const p = wachi.play();
  if (p && p.catch) {
    p.catch((err) => {
      console.warn("wachinanga play() bloqueado, reintentando al primer click:", err);
      const retry = () => {
        wachi.play().catch(() => {});
        document.removeEventListener("click", retry, true);
        document.removeEventListener("touchstart", retry, true);
      };
      document.addEventListener("click", retry, { capture: true, once: true });
      document.addEventListener("touchstart", retry, { capture: true, once: true });
    });
  }
  return p || Promise.resolve();
}

function acelerarMusica() {
  // En modo ojete acelera la wachinanga y el TTS
  const wachi = $("#audio-wachinanga");
  if (wachi) {
    wachi.playbackRate = 1.4;
    wachi.volume       = 0.28;
  }
  const tts = $("#audio-tts");
  if (tts) tts.playbackRate = 1.5;
}

// =========================================================
// SONIDO DE ERROR (cuando aprietan NO VOY)
// =========================================================
function sonidoError() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  const t = audioContext.currentTime;
  // Beep grave bajando, estilo XP error
  const osc  = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type            = "square";
  osc.frequency.setValueAtTime(400, t);
  osc.frequency.exponentialRampToValueAtTime(80, t + 0.6);
  gain.gain.setValueAtTime(0.3, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start(t);
  osc.stop(t + 0.75);
}

// =========================================================
// SECUENCIA DE INICIO DE LA FIESTA
// Sirenas -> Wachinanga -> TTS sobre la wachinanga
// =========================================================
async function iniciarFiesta() {
  if (fiestaIniciada) return;
  fiestaIniciada = true;

  asegurarAudioContext();

  // 1. Sirenas cortas y violentas (0.7s)
  tocarSirenas(700);

  // 2. Wachinanga arranca enseguida en volumen bajo (loop)
  iniciarWachinanga().catch(() => {});

  // 3. Modo descontrol y efectos visuales
  modoDescontrol = true;
  document.body.classList.add("modo-descontrol");
  shakearPantalla();
  lanzarConfetti(150);
  mostrarWarning(900);

  // 4. TTS arranca apenas terminan las sirenas
  setTimeout(() => {
    const tts = $("#audio-tts");
    tts.currentTime = 0;
    tts.play().catch(() => {});
  }, 700);

  // 5. Actualizar boton
  const b = $("#boton-empezar");
  b.classList.add("ya-apretado");
  b.textContent = "🔊 SONANDO A TODO OJETE 🔊";

  // 6. Esconder aviso si estuviera visible
  $("#aviso-click").classList.remove("aviso-activo");
}

// El boton tambien dispara la fiesta (manualmente)
$("#boton-empezar").addEventListener("click", () => {
  if (fiestaIniciada) {
    // Si ya empezó, replay del TTS
    const tts = $("#audio-tts");
    tts.currentTime = 0;
    tts.play().catch(() => {});
    shakearPantalla();
    lanzarConfetti(80);
  } else {
    iniciarFiesta();
  }
});

// =========================================================
// AUTOPLAY: INTENTAMOS ARRANCAR APENAS SE RENDERIZA
// Si el navegador bloquea, mostramos aviso y enganchamos al
// primer gesto del usuario (click, mousemove, scroll, tecla).
// =========================================================
function intentarAutoplay() {
  // Los navegadores modernos requieren un gesto del usuario para reproducir audio
  // no muteado (mousemove y scroll NO siempre cuentan). Mostramos el aviso y
  // disparamos la fiesta con el primer gesto VALIDO (click, tap o tecla).
  $("#aviso-click").classList.add("aviso-activo");

  const eventos = ["click","touchstart","pointerdown","keydown"];
  const desbloquear = () => {
    $("#aviso-click").classList.remove("aviso-activo");
    iniciarFiesta();
    eventos.forEach(ev => document.removeEventListener(ev, desbloquear, true));
  };
  eventos.forEach(ev =>
    document.addEventListener(ev, desbloquear, { capture: true, once: true })
  );
}

// =========================================================
// BOTONES DE ACCION
// =========================================================
$("#btn-confirmar").addEventListener("click", () => {
  lanzarConfetti(100);
  shakearPantalla();
  window.open(WHATSAPP_LINK, "_blank");
});

$("#btn-ubicacion").addEventListener("click", () => {
  window.open(MAPS_LINK, "_blank");
});

$("#btn-no-voy").addEventListener("click", () => {
  // Temblor, sonido de error y overlay
  for (let i = 0; i < 3; i++) {
    setTimeout(shakearPantalla, i * 500);
  }
  sonidoError();
  mostrarWarning(2000);
  $("#error-cagon").classList.remove("error-cagon-oculto");
  $("#error-cagon").classList.add("error-cagon-visible");
});

$("#cerrar-error").addEventListener("click", () => {
  $("#error-cagon").classList.remove("error-cagon-visible");
  $("#error-cagon").classList.add("error-cagon-oculto");
  lanzarConfetti(80);
});

// =========================================================
// KONAMI CODE - MODO A TODO OJETE
// =========================================================
const KONAMI = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
  "b","a"
];
let konamiIdx = 0;

document.addEventListener("keydown", (e) => {
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (key === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) {
      activarModoOjete();
      konamiIdx = 0;
    }
  } else {
    konamiIdx = 0;
  }
});

function activarModoOjete() {
  if (modoOjete) return;
  modoOjete = true;
  document.body.classList.add("modo-ojete");
  acelerarMusica();
  lanzarConfetti(300);
  mostrarWarning(2500);

  // Texto gigante de activacion
  const div = document.createElement("div");
  div.className = "texto-random";
  div.style.left = "10%";
  div.style.top  = "30%";
  div.style.fontSize = "90px";
  div.style.color = "#ff00ff";
  div.textContent = "★ MODO A TODO OJETE ACTIVADO ★";
  $("#contenedor-textos-random").appendChild(div);
  setTimeout(() => div.remove(), 3000);

  // Lluvia de poros continua mientras dure el modo
  setInterval(() => {
    if (modoOjete) lluviaDePoros();
  }, 100);
}

// =========================================================
// INTERVALOS DE EFECTOS PERIODICOS
// =========================================================

// Textos random cada 2-4 segundos
setInterval(() => {
  if (Math.random() < (modoOjete ? 0.95 : 0.7)) {
    mostrarTextoRandom();
  }
}, 2500);

// Shake aleatorio cada 8-15 segundos
setInterval(() => {
  if (Math.random() < 0.6) shakearPantalla();
}, 10000);

// Confetti cada cierto tiempo
setInterval(() => {
  if (modoDescontrol && Math.random() < 0.5) lanzarConfetti(40);
}, 7000);

// Warning ocasional
setInterval(() => {
  if (modoDescontrol && Math.random() < 0.3) mostrarWarning(700);
}, 15000);

// Contador de visitas que va subiendo (puro chamuyo)
let visitas = 69420;
setInterval(() => {
  visitas += randInt(1, 4);
  const el = $("#contador-visitas");
  if (el) el.textContent = String(visitas).padStart(9, "0");
}, 3000);

// =========================================================
// INICIALIZACION
// =========================================================
window.addEventListener("load", () => {
  crearFlotantes();
  animarFlotantes();
  // Intentamos arrancar la fiesta apenas se renderice
  intentarAutoplay();
});

// Al redimensionar la ventana, reubicar los flotantes que se salgan
window.addEventListener("resize", () => {
  flotantes.forEach((f) => {
    if (f.x > window.innerWidth - 120)  f.x = window.innerWidth - 120;
    if (f.y > window.innerHeight - 120) f.y = window.innerHeight - 120;
  });
});

// Resumimos AudioContext en la primera interaccion (politica de autoplay)
document.addEventListener("click", () => {
  if (audioContext && audioContext.state === "suspended") {
    audioContext.resume();
  }
}, { once: false });
