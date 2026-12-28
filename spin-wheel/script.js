/* ==========================================================================
   SOLEFRESH — Spin & Win
   Centralized Configuration & Application Logic
   ========================================================================== */

const CONFIG = {
  dailyWinLimit: 3,
  spinDurationMs: 4600,
  reducedMotionDurationMs: 250,
  minFullRotations: 5,
  maxFullRotations: 7,
  maxHistoryItems: 50,
  storageKeys: {
    daily: "solefresh_spin_daily_v1",
    history: "solefresh_spin_history_v1",
  },
  segments: [
    {
      id: "card",
      label: "CARD",
      shortLines: ["CARD"],
      isWin: false,
      weight: 20,
      fill: "#172638",
      accentStroke: "#A5E619",
      textColor: "#A5E619",
      badgeText: "Winning Result",
      title: "CARD",
      message: "Congratulations! You've won a Card reward.",
      actionLabel: "Spin Again",
    },
    {
      id: "better-luck",
      label: "BETTER LUCK NEXT TIME",
      shortLines: ["BETTER LUCK", "NEXT TIME"],
      isWin: false,
      weight: 35,
      fill: "#09111B",
      accentStroke: "#28394B",
      textColor: "#AAB4C1",
      badgeText: "Non-Winning",
      title: "BETTER LUCK NEXT TIME",
      message: "Not this time. Give it another spin!",
      actionLabel: "Try Again",
    },
    {
      id: "try-again",
      label: "TRY AGAIN",
      shortLines: ["TRY AGAIN"],
      isWin: false,
      weight: 30,
      fill: "#111E2D",
      accentStroke: "#28394B",
      textColor: "#FFFFFF",
      badgeText: "Non-Winning",
      title: "TRY AGAIN",
      message: "So close! Try again and see what you get.",
      actionLabel: "Spin Again",
    },
    {
      id: "free",
      label: "FREE",
      shortLines: ["FREE"],
      isWin: true,
      weight: 0,
      fill: "#A5E619",
      accentStroke: "#B9F542",
      textColor: "#09111B",
      badgeText: "Winning Result",
      title: "FREE",
      message: "Amazing! You've unlocked a FREE reward.",
      actionLabel: "Spin Again",
    },
  ],
};

/* --------------------------------------------------------------------------
   State
   -------------------------------------------------------------------------- */
let isSpinning = false;
let currentRotation = 0;
let isSoundEnabled = true;
let audioCtx = null;

/* --------------------------------------------------------------------------
   DOM Elements
   -------------------------------------------------------------------------- */
const wheelSvg = document.getElementById("wheel-svg");
const wheelOuterRing = document.querySelector(".wheel-outer-ring");
const wheelRotator = document.getElementById("wheel-rotator");
const spinBtn = document.getElementById("spin-btn");
const spinBtnText = spinBtn.querySelector(".spin-button-text");

const historyCount = document.getElementById("history-count");
const clearHistoryBtn = document.getElementById("clear-history-btn");
const historyEmpty = document.getElementById("history-empty");
const historyList = document.getElementById("history-list");

const soundToggleBtn = document.getElementById("sound-toggle");
const soundWaves = document.getElementById("sound-waves");
const soundLabel = document.getElementById("sound-label");
const confettiCanvas = document.getElementById("confetti-canvas");

const resultModal = document.getElementById("result-modal");
const modalIcon = document.getElementById("modal-icon");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalActionBtn = document.getElementById("modal-action-btn");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalCloseX = document.getElementById("modal-close-x");

/* --------------------------------------------------------------------------
   Date & Storage Helpers
   -------------------------------------------------------------------------- */
function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

function getDailyState() {
  const today = getLocalDateKey();
  const stored = safeReadStorage(CONFIG.storageKeys.daily, null);

  if (
    !stored ||
    typeof stored !== "object" ||
    stored.date !== today ||
    typeof stored.wins !== "number" ||
    !Number.isFinite(stored.wins) ||
    stored.wins < 0
  ) {
    const fresh = { date: today, wins: 0 };
    safeWriteStorage(CONFIG.storageKeys.daily, fresh);
    return fresh;
  }

  return {
    date: today,
    wins: Math.min(Math.floor(stored.wins), CONFIG.dailyWinLimit),
  };
}

function incrementDailyWins() {
  const state = getDailyState();
  const updated = {
    date: state.date,
    wins: Math.min(state.wins + 1, CONFIG.dailyWinLimit),
  };
  safeWriteStorage(CONFIG.storageKeys.daily, updated);
  return updated;
}

function getHistory() {
  const stored = safeReadStorage(CONFIG.storageKeys.history, []);
  if (!Array.isArray(stored)) return [];
  return stored.filter(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.label === "string" &&
      typeof item.timestamp === "number" &&
      typeof item.isWin === "boolean"
  );
}

function addHistoryEntry(segment) {
  const history = getHistory();
  const entry = {
    id: segment.id,
    label: segment.label,
    isWin: segment.isWin,
    timestamp: Date.now(),
  };
  const updated = [entry, ...history].slice(0, CONFIG.maxHistoryItems);
  safeWriteStorage(CONFIG.storageKeys.history, updated);
  return updated;
}

/* --------------------------------------------------------------------------
   Wheel Rendering (SVG)
   -------------------------------------------------------------------------- */
function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function createSlicePath(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    `M ${cx} ${cy}`,
    `L ${start.x.toFixed(2)} ${start.y.toFixed(2)}`,
    `A ${radius} ${radius} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function renderWheel() {
  const svgNS = "http://www.w3.org/2000/svg";
  const cx = 250;
  const cy = 250;
  const radius = 244;
  const count = CONFIG.segments.length;
  const sliceAngle = 360 / count;

  wheelSvg.innerHTML = "";

  // SVG Gradients for luxury depth
  const defs = document.createElementNS(svgNS, "defs");
  defs.innerHTML = `
    <radialGradient id="grad-card" cx="50%" cy="50%" r="65%">
      <stop offset="0%" stop-color="#1E334B" />
      <stop offset="100%" stop-color="#111E2D" />
    </radialGradient>
    <radialGradient id="grad-free" cx="50%" cy="50%" r="65%">
      <stop offset="0%" stop-color="#B9F542" />
      <stop offset="100%" stop-color="#8CCB12" />
    </radialGradient>
    <radialGradient id="grad-dark-a" cx="50%" cy="50%" r="65%">
      <stop offset="0%" stop-color="#101B29" />
      <stop offset="100%" stop-color="#070E17" />
    </radialGradient>
    <radialGradient id="grad-dark-b" cx="50%" cy="50%" r="65%">
      <stop offset="0%" stop-color="#162436" />
      <stop offset="100%" stop-color="#0C1520" />
    </radialGradient>
  `;
  wheelSvg.appendChild(defs);

  const fillMap = {
    card: "url(#grad-card)",
    free: "url(#grad-free)",
    "better-luck": "url(#grad-dark-a)",
    "try-again": "url(#grad-dark-b)",
  };

  CONFIG.segments.forEach((seg, index) => {
    const startAngle = index * sliceAngle;
    const endAngle = startAngle + sliceAngle;
    const midAngle = startAngle + sliceAngle / 2;

    const group = document.createElementNS(svgNS, "g");

    // Segment wedge
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", createSlicePath(cx, cy, radius, startAngle, endAngle));
    path.setAttribute("fill", fillMap[seg.id] || seg.fill);
    path.setAttribute("stroke", "#28394B");
    path.setAttribute("stroke-width", "2");
    group.appendChild(path);

    // Subtle inner accent arc
    const innerArc = document.createElementNS(svgNS, "path");
    innerArc.setAttribute(
      "d",
      createSlicePath(cx, cy, radius - 10, startAngle + 2, endAngle - 2)
    );
    innerArc.setAttribute("fill", "none");
    innerArc.setAttribute("stroke", seg.accentStroke);
    innerArc.setAttribute("stroke-opacity", seg.isWin ? "0.55" : "0.22");
    innerArc.setAttribute("stroke-width", "1.5");
    group.appendChild(innerArc);

    // Segment label positioned along the radial bisector
    const labelGroup = document.createElementNS(svgNS, "g");
    labelGroup.setAttribute("transform", `rotate(${midAngle} ${cx} ${cy})`);

    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("x", String(cx));
    text.setAttribute("y", seg.shortLines.length > 1 ? "94" : "104");
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("fill", seg.textColor);
    text.setAttribute("font-family", "Space Grotesk, Inter, sans-serif");
    text.setAttribute("font-weight", "700");
    text.setAttribute("font-size", seg.shortLines.length > 1 ? "16" : "24");
    text.setAttribute("letter-spacing", "1.8");

    seg.shortLines.forEach((line, lineIdx) => {
      const tspan = document.createElementNS(svgNS, "tspan");
      tspan.setAttribute("x", String(cx));
      tspan.setAttribute("dy", lineIdx === 0 ? "0" : "21");
      tspan.textContent = line;
      text.appendChild(tspan);
    });

    labelGroup.appendChild(text);
    group.appendChild(labelGroup);
    wheelSvg.appendChild(group);
  });

  // Perimeter precision tick markers
  for (let i = 0; i < 12; i++) {
    const angle = i * 30;
    const pos = polarToCartesian(cx, cy, radius - 6, angle);
    const dot = document.createElementNS(svgNS, "circle");
    dot.setAttribute("cx", pos.x.toFixed(2));
    dot.setAttribute("cy", pos.y.toFixed(2));
    dot.setAttribute("r", i % 3 === 0 ? "3.2" : "2");
    dot.setAttribute("fill", i % 3 === 0 ? "#A5E619" : "rgba(255,255,255,0.28)");
    wheelSvg.appendChild(dot);
  }

  // Center hub ring
  const hubRing = document.createElementNS(svgNS, "circle");
  hubRing.setAttribute("cx", String(cx));
  hubRing.setAttribute("cy", String(cy));
  hubRing.setAttribute("r", "56");
  hubRing.setAttribute("fill", "#09111B");
  hubRing.setAttribute("stroke", "rgba(165, 230, 25, 0.35)");
  hubRing.setAttribute("stroke-width", "2");
  wheelSvg.appendChild(hubRing);
}

/* --------------------------------------------------------------------------
   Prize Selection & Rotation Math
   -------------------------------------------------------------------------- */
function selectPrizeSegment() {
  const daily = getDailyState();
  const canWin = daily.wins < CONFIG.dailyWinLimit;

  // Enforce daily win limit and exclude 0-weight segments before selecting
  const pool = (canWin
    ? CONFIG.segments
    : CONFIG.segments.filter((seg) => !seg.isWin)
  ).filter((seg) => seg.weight > 0);

  const totalWeight = pool.reduce((sum, seg) => sum + seg.weight, 0);
  let roll = Math.random() * totalWeight;

  for (const seg of pool) {
    roll -= seg.weight;
    if (roll <= 0) return seg;
  }

  return pool[pool.length - 1];
}

function computeTargetRotation(segmentIndex) {
  const count = CONFIG.segments.length;
  const sliceAngle = 360 / count;
  const segmentCenter = segmentIndex * sliceAngle + sliceAngle / 2;

  // Add a natural landing offset within the inner 56% of the segment
  const maxOffset = sliceAngle * 0.28;
  const randomOffset = (Math.random() * 2 - 1) * maxOffset;

  // Top pointer is at 0deg; rotating clockwise by (360 - angle) brings `angle` to top
  const desiredMod = (360 - (segmentCenter + randomOffset) + 360) % 360;
  const currentMod = ((currentRotation % 360) + 360) % 360;
  const deltaMod = (desiredMod - currentMod + 360) % 360;

  const extraSpins =
    CONFIG.minFullRotations +
    Math.floor(
      Math.random() * (CONFIG.maxFullRotations - CONFIG.minFullRotations + 1)
    );

  return currentRotation + extraSpins * 360 + deltaMod;
}

/* --------------------------------------------------------------------------
   UI Updates
   -------------------------------------------------------------------------- */
function renderHistory() {
  const history = getHistory();
  historyCount.textContent = `${history.length} ${history.length === 1 ? "spin" : "spins"}`;
  clearHistoryBtn.hidden = history.length === 0;

  if (history.length === 0) {
    historyEmpty.hidden = false;
    historyList.hidden = true;
    historyList.innerHTML = "";
    return;
  }

  historyEmpty.hidden = true;
  historyList.hidden = false;
  historyList.innerHTML = "";

  history.forEach((entry) => {
    const dt = new Date(entry.timestamp);
    const dateStr = dt.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
    const timeStr = dt.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    });

    const li = document.createElement("li");
    li.className = "history-item";

    const left = document.createElement("div");
    left.className = "history-item-left";

    const dot = document.createElement("span");
    dot.className = `history-status-dot ${
      entry.isWin ? "history-status-dot--win" : "history-status-dot--loss"
    }`;
    dot.setAttribute("aria-hidden", "true");

    const info = document.createElement("div");
    info.className = "history-item-info";

    const name = document.createElement("span");
    name.className = "history-item-name";
    name.textContent = entry.label;

    const meta = document.createElement("span");
    meta.className = "history-item-meta";
    meta.textContent = `${dateStr} • ${timeStr}`;

    info.appendChild(name);
    info.appendChild(meta);
    left.appendChild(dot);
    left.appendChild(info);

    const tag = document.createElement("span");
    tag.className = `history-item-tag ${
      entry.isWin ? "history-item-tag--win" : "history-item-tag--loss"
    }`;
    tag.textContent = entry.isWin ? "WIN" : "NO WIN";

    li.appendChild(left);
    li.appendChild(tag);
    historyList.appendChild(li);
  });
}

function showResultModal(segment) {
  modalIcon.className = `modal-icon ${
    segment.isWin ? "modal-icon--win" : "modal-icon--loss"
  }`;
  modalIcon.innerHTML = segment.isWin
    ? `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
         <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" stroke-linejoin="round"/>
       </svg>`
    : `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
         <path d="M21 12a9 9 0 11-3.2-6.86" stroke-linecap="round"/>
         <path d="M21 4v5h-5" stroke-linecap="round" stroke-linejoin="round"/>
       </svg>`;

  modalBadge.className = `modal-badge ${
    segment.isWin ? "modal-badge--win" : "modal-badge--loss"
  }`;
  modalBadge.textContent = segment.badgeText;
  modalTitle.textContent = segment.title;
  modalMessage.textContent = segment.message;
  modalActionBtn.textContent = segment.actionLabel;

  resultModal.hidden = false;
  modalActionBtn.focus();
}

function closeResultModal() {
  resultModal.hidden = true;
  spinBtn.focus();
}

/* --------------------------------------------------------------------------
   Web Audio Sound Effects & Confetti
   -------------------------------------------------------------------------- */
function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTickSound() {
  if (!isSoundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(680, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.03);

  gain.gain.setValueAtTime(0.06, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.035);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.04);
}

function playWinChime() {
  if (!isSoundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + i * 0.075;
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.09, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.34);
  });
}

function launchConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = confettiCanvas.getContext("2d");
  if (!ctx) return;

  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const colors = ["#A5E619", "#B9F542", "#FFFFFF", "#AAB4C1"];
  const particles = Array.from({ length: 70 }, () => ({
    x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 120,
    y: confettiCanvas.height * 0.42,
    vx: (Math.random() - 0.5) * 12,
    vy: Math.random() * -11 - 4,
    size: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 1,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
  }));

  function frame() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let alive = false;
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vRot;
      p.alpha -= 0.014;
      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    });
    if (alive) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  requestAnimationFrame(frame);
}

/* --------------------------------------------------------------------------
   Spin Execution
   -------------------------------------------------------------------------- */
function handleSpin() {
  if (isSpinning) return;

  isSpinning = true;
  spinBtn.disabled = true;
  spinBtnText.textContent = "...";
  wheelOuterRing.classList.add("is-spinning");

  const selectedSegment = selectPrizeSegment();
  const segmentIndex = CONFIG.segments.findIndex(
    (seg) => seg.id === selectedSegment.id
  );

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const duration = prefersReducedMotion
    ? CONFIG.reducedMotionDurationMs
    : CONFIG.spinDurationMs;

  currentRotation = computeTargetRotation(segmentIndex);
  wheelRotator.style.transition = `transform ${duration}ms cubic-bezier(0.12, 0.85, 0.18, 1)`;
  wheelRotator.style.transform = `rotate(${currentRotation}deg)`;

  // Subtle decelerating tick sounds during spin
  let tickCount = 0;
  const maxTicks = prefersReducedMotion ? 1 : 18;
  const tickInterval = window.setInterval(() => {
    tickCount += 1;
    playTickSound();
    if (tickCount >= maxTicks) {
      window.clearInterval(tickInterval);
    }
  }, Math.max(120, Math.floor(duration / maxTicks)));

  window.setTimeout(() => {
    window.clearInterval(tickInterval);
    if (selectedSegment.isWin) {
      incrementDailyWins();
    }
    if (selectedSegment.id === "free" || selectedSegment.id === "card") {
      playWinChime();
      launchConfetti();
    }
    addHistoryEntry(selectedSegment);
    renderHistory();

    isSpinning = false;
    spinBtn.disabled = false;
    spinBtnText.textContent = "SPIN";
    wheelOuterRing.classList.remove("is-spinning");

    showResultModal(selectedSegment);
  }, duration + 60);
}

/* --------------------------------------------------------------------------
   Event Listeners & Initialization
   -------------------------------------------------------------------------- */
spinBtn.addEventListener("click", handleSpin);

modalActionBtn.addEventListener("click", closeResultModal);
modalCloseBtn.addEventListener("click", closeResultModal);
modalCloseX.addEventListener("click", closeResultModal);

resultModal.addEventListener("click", (event) => {
  if (event.target === resultModal) {
    closeResultModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !resultModal.hidden) {
    closeResultModal();
    return;
  }

  if (
    (event.key === " " || event.key === "Enter") &&
    resultModal.hidden &&
    !isSpinning &&
    document.activeElement?.tagName !== "BUTTON"
  ) {
    event.preventDefault();
    handleSpin();
  }
});

soundToggleBtn.addEventListener("click", () => {
  isSoundEnabled = !isSoundEnabled;
  soundToggleBtn.setAttribute("aria-pressed", String(isSoundEnabled));
  soundToggleBtn.title = isSoundEnabled ? "Sound On" : "Sound Off";
  soundWaves.setAttribute(
    "d",
    isSoundEnabled
      ? "M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"
      : "M23 9l-6 6M17 9l6 6"
  );
  soundLabel.textContent = isSoundEnabled ? "SOUND" : "MUTED";
});

clearHistoryBtn.addEventListener("click", () => {
  safeWriteStorage(CONFIG.storageKeys.history, []);
  renderHistory();
});

// Initialize on load
renderWheel();
renderHistory();
