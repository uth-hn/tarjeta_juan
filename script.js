/* =========================================================
   Tarjeta de cumpleaños de Juan — Lógica
   JavaScript puro, sin dependencias.
   ========================================================= */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const sceneIntro = $("sceneIntro");
  const sceneCard = $("sceneCard");
  const envelope = $("envelope");
  const btnOpen = $("btnOpen");
  const btnPlay = $("btnPlay");
  const btnPause = $("btnPause");
  const btnMute = $("btnMute");
  const btnReplay = $("btnReplay");
  const btnShare = $("btnShare");
  const audio = $("musica");
  const status = $("playerStatus");
  const eq = $("eq");
  const player = document.querySelector(".player");
  const controls = $("controls");
  const lines = Array.from(document.querySelectorAll("#dedication .line"));
  const sparklesBox = $("sparkles");
  const balloonsBox = $("balloons");
  const particlesBox = $("particles");
  const toastEl = $("toast");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timers = [];
  let opened = false;
  let audioError = false;

  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  /* ---------------- Aviso ---------------- */
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3500);
  }

  /* ---------------- Partículas de fondo ---------------- */
  function createParticles() {
    if (reduceMotion.matches) return;
    const count = window.innerWidth < 600 ? 18 : 32;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      const size = Math.random() * 3 + 1.5;
      p.style.width = p.style.height = size + "px";
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = (Math.random() * 10 + 10) + "s";
      p.style.animationDelay = (Math.random() * -20) + "s";
      p.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
      particlesBox.appendChild(p);
    }
  }

  /* ---------------- Confeti (Canvas) ---------------- */
  const canvas = $("confetti");
  const ctx = canvas.getContext("2d");
  const colors = ["#f7c873", "#e85d8a", "#8f6bff", "#4fd1c5", "#ffffff", "#ff9f43"];
  let pieces = [];
  let rafId = null;
  let dpr = 1;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burst(amount, fromTop) {
    if (reduceMotion.matches) amount = Math.min(amount, 30);
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < amount; i++) {
      pieces.push({
        x: fromTop ? Math.random() * w : w / 2 + (Math.random() - .5) * 80,
        y: fromTop ? -20 - Math.random() * h * .5 : h * .45,
        vx: fromTop ? (Math.random() - .5) * 2 : (Math.random() - .5) * 14,
        vy: fromTop ? Math.random() * 2 + 2 : -(Math.random() * 12 + 6),
        size: Math.random() * 7 + 5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - .5) * .3,
        tilt: Math.random() * Math.PI,
        color: colors[(Math.random() * colors.length) | 0],
        shape: Math.random() < .3 ? "circle" : "rect",
        life: 0
      });
    }
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  function tick() {
    const h = window.innerHeight;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.vy += 0.12;               // gravedad
      p.vx *= 0.99;               // fricción
      p.vy = Math.min(p.vy, 4.5); // velocidad terminal
      p.x += p.vx + Math.sin(p.tilt) * .6;
      p.y += p.vy;
      p.rot += p.vr;
      p.tilt += .05;
      p.life++;
      if (p.y > h + 30) { pieces.splice(i, 1); continue; }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.scale(1, Math.cos(p.tilt));
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    }
    rafId = pieces.length ? requestAnimationFrame(tick) : null;
  }

  function stopConfetti() {
    pieces = [];
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /* ---------------- Globos ---------------- */
  const balloonColors = ["#e85d8a", "#f7c873", "#8f6bff", "#4fd1c5", "#ff9f43", "#ff6b6b"];
  function launchBalloons(n) {
    if (reduceMotion.matches) return;
    for (let i = 0; i < n; i++) {
      later(() => {
        const b = document.createElement("span");
        b.className = "balloon";
        b.style.left = (Math.random() * 92) + "%";
        b.style.setProperty("--c", balloonColors[(Math.random() * balloonColors.length) | 0]);
        b.style.setProperty("--dur", (Math.random() * 6 + 10) + "s");
        b.style.setProperty("--sway", (Math.random() * 60 - 30) + "px");
        const scale = Math.random() * .5 + .75;
        b.style.width = 64 * scale + "px";
        b.style.height = 80 * scale + "px";
        b.addEventListener("animationend", (e) => { if (e.target === b) b.remove(); });
        balloonsBox.appendChild(b);
      }, i * 700);
    }
  }

  /* ---------------- Destellos ---------------- */
  function sparkle(n) {
    for (let i = 0; i < n; i++) {
      later(() => {
        const s = document.createElement("span");
        s.className = "sparkle";
        s.style.left = Math.random() * 94 + "%";
        s.style.top = Math.random() * 94 + "%";
        const size = Math.random() * 10 + 8;
        s.style.width = s.style.height = size + "px";
        s.addEventListener("animationend", () => s.remove());
        sparklesBox.appendChild(s);
      }, i * 260);
    }
  }

  /* ---------------- Música ---------------- */
  function setStatus() {
    const playing = !audio.paused && !audio.ended;
    eq.classList.toggle("is-playing", playing && !audio.muted);
    if (audioError) status.textContent = "Música no disponible";
    else if (playing && audio.muted) status.textContent = "Silenciada";
    else if (playing) status.textContent = "Sonando ♪";
    else status.textContent = "Música en pausa";
    btnMute.textContent = audio.muted ? "🔇" : "🔊";
    btnMute.setAttribute("aria-pressed", String(audio.muted));
    btnMute.setAttribute("aria-label", audio.muted ? "Activar sonido" : "Silenciar música");
    if (playing) player.classList.remove("needs-action");
  }

  function playMusic(fromUser) {
    if (audioError) { toast("No fue posible cargar la canción."); return; }
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(setStatus).catch(() => {
        player.classList.add("needs-action");
        status.textContent = "Toca ▶️ para escuchar";
        if (fromUser) toast("El navegador bloqueó el audio. Presiona ▶️ para iniciar la música.");
      });
    }
  }

  audio.addEventListener("play", setStatus);
  audio.addEventListener("pause", setStatus);
  audio.addEventListener("volumechange", setStatus);
  audio.addEventListener("error", () => {
    audioError = true;
    setStatus();
    toast("No se pudo cargar Rey.mp3. Verifica que esté en la carpeta del proyecto.");
  });

  btnPlay.addEventListener("click", () => playMusic(true));
  btnPause.addEventListener("click", () => audio.pause());
  btnMute.addEventListener("click", () => { audio.muted = !audio.muted; });

  /* ---------------- Secuencia principal ---------------- */
  function openSurprise() {
    if (opened) return;
    opened = true;
    btnOpen.disabled = true;

    // La música se intenta en el mismo gesto del usuario (requisito de los navegadores).
    playMusic(false);

    envelope.classList.add("is-open");
    sceneIntro.classList.add("is-leaving");

    const fast = reduceMotion.matches;
    later(showCard, fast ? 300 : 2000);
  }

  function showCard() {
    sceneIntro.hidden = true;
    sceneCard.hidden = false;
    // reinicia animación de entrada
    sceneCard.style.animation = "none";
    void sceneCard.offsetWidth;
    sceneCard.style.animation = "";

    burst(160, false);
    burst(120, true);
    launchBalloons(window.innerWidth < 600 ? 8 : 12);

    const step = reduceMotion.matches ? 120 : 700;
    lines.forEach((line, i) => later(() => line.classList.add("is-visible"), 600 + i * step));

    const afterText = 600 + lines.length * step;
    // Escena 4 — celebración
    later(() => {
      burst(200, true);
      sparkle(14);
      launchBalloons(6);
      controls.classList.add("is-visible");
      $("cardTitle").setAttribute("tabindex", "-1");
      btnReplay.focus({ preventScroll: true });
    }, afterText);

    // Destellos suaves y continuos
    later(function loop() {
      if (sceneCard.hidden) return;
      sparkle(3);
      if (!reduceMotion.matches && Math.random() < .5) launchBalloons(1);
      later(loop, 3500);
    }, afterText + 3000);
  }

  function replay() {
    clearTimers();
    stopConfetti();
    balloonsBox.innerHTML = "";
    sparklesBox.innerHTML = "";
    lines.forEach((l) => l.classList.remove("is-visible"));
    controls.classList.remove("is-visible");

    sceneCard.hidden = true;
    sceneIntro.hidden = false;
    sceneIntro.classList.remove("is-leaving");
    envelope.classList.remove("is-open");
    btnOpen.disabled = false;
    opened = false;

    // reinicia animaciones de la escena inicial
    sceneIntro.style.animation = "none";
    void sceneIntro.offsetWidth;
    sceneIntro.style.animation = "";

    btnOpen.focus({ preventScroll: true });
    // La música continúa sonando; se reinicia desde el principio al abrir de nuevo.
    try { audio.currentTime = 0; } catch (e) { /* metadatos aún no cargados */ }
  }

  /* ---------------- Compartir ---------------- */
  async function share() {
    const url = window.location.href;
    if (window.location.protocol === "file:") {
      toast("Para compartir, primero publica la tarjeta (por ejemplo, en GitHub Pages).");
      return;
    }
    const data = { title: "¡Feliz cumpleaños, Juan!", text: "🎁 ¡Juan, tienes una sorpresa especial!", url };
    if (navigator.share) {
      try { await navigator.share(data); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("Enlace copiado al portapapeles 📋");
    } catch (e) {
      window.prompt("Copia este enlace para compartir la tarjeta:", url);
    }
  }

  /* ---------------- Eventos ---------------- */
  btnOpen.addEventListener("click", openSurprise);
  envelope.addEventListener("click", openSurprise);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSurprise(); }
  });
  envelope.addEventListener("touchstart", () => envelope.classList.add("is-touched"), { passive: true });
  envelope.addEventListener("touchend", () => setTimeout(() => envelope.classList.remove("is-touched"), 250));
  btnReplay.addEventListener("click", replay);
  btnShare.addEventListener("click", share);

  window.addEventListener("resize", resizeCanvas);

  resizeCanvas();
  createParticles();
  setStatus();
})();
