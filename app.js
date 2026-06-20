/* ============================================================
   app.js — Cita Bonita
   Web de invitación romántica por tarjetas
   ============================================================ */

/* ============================
   Configuración EmailJS
   ============================ */
const EMAILJS_PUBLIC_KEY = '';
const SERVICE_ID        = '';
const TEMPLATE_ID       = '';
const TO_EMAIL          = '';

/* ============================
   Estado de la app
   ============================ */
const appState = {
  accepted:       false,
  date:           null,      // objeto Date
  dateFormatted:  '',        // texto legible en español
  dateISO:        '',        // YYYY-MM-DD para el input
  time:           '',
  plan:           '',
  planId:         '',
  notes:          ''
};

const steps = ['welcome', 'thanks', 'datetime', 'plan', 'notes', 'confirm'];
let currentStep = 0;

/* ============================
   Sonidos UI (inicialización perezosa)
   ============================ */
const SOUND_URLS = {
  pop:    'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8b81755a9.mp3',
  swoosh: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_7c15234de3.mp3',
  chime:  'https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c1539c.mp3'
};
const SOUND_VOLUMES = { pop: 0.5, swoosh: 0.3, chime: 0.4 };
const uiSounds = {};
let soundsUnlocked = false;

function getSound(type) {
  if (!uiSounds[type] && SOUND_URLS[type]) {
    const audio = new Audio(SOUND_URLS[type]);
    audio.volume = SOUND_VOLUMES[type] ?? 0.4;
    audio.preload = 'auto';
    uiSounds[type] = audio;
  }
  return uiSounds[type];
}

function playSound(type) {
  const audio = getSound(type);
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

// Precargar sonidos en el primer gesto del usuario
document.addEventListener('click', (e) => {
  if (!soundsUnlocked) {
    soundsUnlocked = true;
    Object.keys(SOUND_URLS).forEach(getSound);
  }
  // Reproducir pop en botones interactivos
  const target = e.target;
  if (!target || !target.closest) return;
  
  if (
    target.closest('.btn') ||
    target.closest('.chip') ||
    target.closest('.option-card') ||
    target.closest('.cal-day:not(.cal-day--disabled)')
  ) {
    playSound('pop');
  }
}, { passive: true });

/* ============================
   Inicialización
   ============================ */
function init() {
  // EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  // Sin fecha preseleccionada: el usuario elige desde el calendario
  appState.date          = null;
  appState.dateFormatted = '';
  appState.dateISO       = '';

  // Efectos de fondo
  createParticles();
  animateBackgroundOrbs();
  createCardGlow();

  // Actualizar año en el footer
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Inicializar componentes interactivos
  initMusic();
  initCursorTrail();
  initEnvelope();
  initVisibilityTitle();

  // Detectar idioma en segundo plano sin bloquear la UI
  if (typeof detectLanguage === 'function') {
    detectLanguage().catch(console.error);
  }
}

let originalTitle = document.title;
function initVisibilityTitle() {
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      document.title = t('tab_miss_you') || '¡Vuelve, te echo de menos! 💖';
    } else {
      document.title = originalTitle;
    }
  });
}

function initEnvelope() {
  const envelopeLayer = document.getElementById('envelope-layer');
  const envelope = document.getElementById('envelope-element');
  const appContainer = document.getElementById('app');
  const hint = document.getElementById('envelope-hint');

  if (hint) {
    const params = new URLSearchParams(window.location.search);
    const nameParam = params.get('n') || params.get('name');
    if (nameParam) {
      const name = nameParam.charAt(0).toUpperCase() + nameParam.slice(1);
      hint.textContent = `Una carta para ${name} 💌`;
    } else {
      hint.textContent = '';
    }
  }

  if (!envelopeLayer || !envelope || !appContainer) {
    finishEnvelopeOpen();
    return;
  }

  envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    
    setTimeout(() => {
      envelopeLayer.style.opacity = '0';
      envelopeLayer.style.visibility = 'hidden';
      
      finishEnvelopeOpen();
      
      // Auto-play music if allowed
      const audio = document.getElementById('bg-music');
      const btnMusic = document.getElementById('btn-music');
      if (audio && audio.paused && btnMusic) {
        audio.volume = 0.4;
        audio.play().then(() => {
          btnMusic.classList.add('playing');
        }).catch(e => console.log('Autoplay bloqueado:', e));
      }
    }, 800);
  }, { once: true });
}

function finishEnvelopeOpen() {
  const appContainer = document.getElementById('app');
  if (appContainer) {
    appContainer.classList.remove('app-hidden');
    appContainer.style.opacity = '1';
    appContainer.style.pointerEvents = 'auto';
    appContainer.style.transform = 'scale(1)';
  }

  // Renderizar la tarjeta inmediatamente, sin esperar a la red
  renderStep(steps[currentStep]);
}

/* ============================
   Música
   ============================ */
function initMusic() {
  const btn = document.getElementById('btn-music');
  const audio = document.getElementById('bg-music');
  if (!btn || !audio) return;
  
  btn.addEventListener('click', () => {
    if (audio.paused) {
      audio.volume = 0.4;
      audio.play().then(() => {
        btn.classList.add('playing');
      }).catch(e => console.log('Autoplay bloqueado:', e));
    } else {
      audio.pause();
      btn.classList.remove('playing');
    }
  });
}

/* ============================
   Rastro de Cursor Mágico
   ============================ */
function initCursorTrail() {
  document.addEventListener('mousemove', handleCursorTrail);
  document.addEventListener('touchmove', handleCursorTrail, { passive: true });
}

let lastTrailTime = 0;
function handleCursorTrail(e) {
  const now = Date.now();
  if (now - lastTrailTime < 45) return;
  lastTrailTime = now;

  let clientX, clientY;
  if (e.touches && e.touches.length > 0) {
    clientX = e.touches[0].clientX;
    clientY = e.touches[0].clientY;
  } else {
    clientX = e.clientX;
    clientY = e.clientY;
  }
  
  if (clientX === undefined || clientY === undefined) return;

  const symbols = ['✨', '💖', '⭐', '💕', '✦'];
  const particle = document.createElement('div');
  particle.className = 'cursor-trail-particle';
  particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  particle.style.left = clientX + 'px';
  particle.style.top = clientY + 'px';
  document.body.appendChild(particle);

  if (typeof gsap !== 'undefined') {
    gsap.to(particle, {
      y: '-=40',
      x: (Math.random() - 0.5) * 40,
      opacity: 0,
      scale: 0.5,
      rotation: (Math.random() - 0.5) * 90,
      duration: 0.8 + Math.random() * 0.5,
      ease: 'power1.out',
      onComplete: () => particle.remove()
    });
  } else {
    setTimeout(() => particle.remove(), 1000);
  }
}

/* ——— helpers de fecha ——— */
function offsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}

function setDate(dateObj) {
  appState.date          = dateObj;
  appState.dateFormatted = formatDateLong(dateObj);
  appState.dateISO       = toISOLocal(dateObj);
}

function formatDateLong(date) {
  const opts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  const str  = date.toLocaleDateString(currentLang, opts);
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDateShort(date) {
  const opts = { weekday: 'long', day: 'numeric', month: 'long' };
  const str  = date.toLocaleDateString(currentLang, opts);
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function toISOLocal(date) {
  const y  = date.getFullYear();
  const m  = String(date.getMonth() + 1).padStart(2, '0');
  const d  = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function todayISO() {
  return toISOLocal(new Date());
}

/* ============================
   Navegación
   ============================ */
function goToStep(index) {
  if (index >= 0 && index < steps.length) {
    currentStep = index;
    playSound('swoosh');
    renderStep(steps[currentStep]);
  }
}
const nextStep = () => goToStep(currentStep + 1);
const prevStep = () => goToStep(currentStep - 1);

/* ============================
   Renderizado principal
   ============================ */
function renderStep(stepName) {
  const scene = document.getElementById('scene');
  const card  = document.createElement('div');
  card.className = 'card';
  card.id        = 'step-' + stepName;

  cleanupEscapedButtons();

  const renderers = {
    welcome:  renderWelcome,
    thanks:   renderThanks,
    datetime: renderDatetime,
    plan:     renderPlan,
    notes:    renderNotes,
    confirm:  renderConfirm
  };

  if (renderers[stepName]) renderers[stepName](card);

  const oldCard = scene.querySelector('.card');
  if (oldCard) {
    animateOut(oldCard, () => {
      scene.innerHTML = '';
      scene.appendChild(card);
      animateIn(card);
      refreshIcons();
      updateCardGlow(card);
    });
  } else {
    scene.innerHTML = '';
    scene.appendChild(card);
    animateIn(card);
    refreshIcons();
    updateCardGlow(card);
  }
}

function refreshIcons() {
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function cleanupEscapedButtons() {
  document.querySelectorAll('.btn-no.escaped').forEach(b => b.remove());
}

/* ============================
   Animaciones GSAP
   ============================ */
function animateIn(el) {
  gsap.fromTo(el,
    { opacity: 0, y: 40, scale: 0.94 },
    { opacity: 1, y: 0,  scale: 1,    duration: 0.7, ease: 'power3.out' }
  );
  const children = el.querySelectorAll('.card-header, .card-body, .card-actions, .card-nav');
  gsap.fromTo(children,
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0,  duration: 0.5, stagger: 0.08, delay: 0.15, ease: 'power2.out' }
  );
}

function animateOut(el, onComplete) {
  if (!el) {
    if (onComplete) onComplete();
    return;
  }
  gsap.to(el, {
    opacity: 0, y: -25, scale: 0.97,
    duration: 0.35, ease: 'power2.in', onComplete
  });
}

function animateBackgroundOrbs() {
  if (typeof gsap === 'undefined') return;
  document.querySelectorAll('.bg-orb').forEach((orb, i) => {
    gsap.to(orb, {
      x: (Math.random() - 0.5) * 70,
      y: (Math.random() - 0.5) * 70,
      duration: 9 + i * 2,
      repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.4
    });
  });
}

/* ============================
   Card Glow / Shimmer pulsante
   ============================ */
function createCardGlow() {
  const glowLayer = document.getElementById('card-glow');
  if (!glowLayer) return;
  const spot = document.createElement('div');
  spot.className = 'card-glow-spot';
  spot.id = 'glow-spot';
  glowLayer.appendChild(spot);
}

function updateCardGlow(cardEl) {
  const spot = document.getElementById('glow-spot');
  if (!spot || !cardEl) return;

  const rect = cardEl.getBoundingClientRect();
  const cx   = rect.left + rect.width  / 2;
  const cy   = rect.top  + rect.height / 2;

  spot.style.left = cx + 'px';
  spot.style.top  = cy + 'px';

  // Aparece con fade in si no era visible
  gsap.to(spot, { opacity: 1, duration: 0.8, ease: 'power2.out', overwrite: true });
}

/* ============================
   Paso 1: Welcome
   ============================ */
function renderWelcome(card) {
  // Personalización con nombre por URL
  const params = new URLSearchParams(window.location.search);
  const nameParam = params.get('n') || params.get('name');
  
  let welcomeTitle = t('welcome_title');
  if (nameParam) {
    const name = nameParam.charAt(0).toUpperCase() + nameParam.slice(1);
    // Cambiamos el inicio para incluir el nombre si está en la URL
    welcomeTitle = `${name}, tengo una pregunta importante…`;
  }

  card.innerHTML = `
    <div class="card-header">
      <div class="card-icon">
        <i data-lucide="heart" class="icon-hero"></i>
      </div>
    </div>
    <div class="card-body">
      <h1 class="card-title">${welcomeTitle}</h1>
      <p class="card-subtitle">${t('welcome_subtitle')}</p>
    </div>
    <div class="card-actions welcome-actions">
      <button class="btn btn-primary btn-heartbeat" id="btn-yes">${t('btn_yes')}</button>
      <button class="btn btn-ghost btn-no" id="btn-no">${t('btn_no')}</button>
    </div>
  `;

  requestAnimationFrame(() => {
    const btnYes = card.querySelector('#btn-yes');
    const btnNo  = card.querySelector('#btn-no');

    btnYes.addEventListener('click', () => {
      appState.accepted = true;
      startPetalsRain();   // 🌸 Activa la lluvia al aceptar
      
      const fav = document.getElementById('dynamic-favicon');
      if (fav) fav.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💖</text></svg>";
      
      nextStep();
    });

    setupNoButton(btnNo);
  });
}

/* ============================
   Botón "No" evasivo
   ============================ */
function setupNoButton(btn) {
  const isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  let tapCount = 0;
  let escapeCount = 0;

  if (isMobile) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      tapCount++;
      if (tapCount === 1) {
        btn.textContent = t('btn_no_sure');
        gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: 'back.out(1.7)' });
      } else if (tapCount <= 4) {
        moveButtonToBody(btn);
        moveButtonRandom(btn);
      } else if (tapCount === 5) {
        btn.textContent = t('btn_no_giveup');
        btn.style.pointerEvents = 'none';
        gsap.to(btn, { scale: 1.05, backgroundColor: 'var(--accent-bg)', borderColor: 'var(--accent)', color: 'var(--accent)', duration: 0.5 });
      }
    });
  } else {
    btn.addEventListener('mouseenter', () => {
      escapeCount++;
      if (escapeCount <= 4) {
        moveButtonToBody(btn);
        moveButtonRandom(btn);
      } else if (escapeCount === 5) {
        btn.textContent = t('btn_no_giveup');
        btn.style.pointerEvents = 'none';
        gsap.to(btn, { scale: 1.05, backgroundColor: 'var(--accent-bg)', borderColor: 'var(--accent)', color: 'var(--accent)', duration: 0.5 });
      }
    });
  }
}

function moveButtonToBody(btn) {
  if (!btn.classList.contains('escaped')) {
    const rect = btn.getBoundingClientRect();
    btn.classList.add('escaped');
    document.body.appendChild(btn);
    Object.assign(btn.style, {
      position: 'fixed',
      left: rect.left + 'px',
      top:  rect.top  + 'px',
      width: rect.width + 'px',
      margin: '0'
    });
  }
}

function moveButtonRandom(btn) {
  const pad = 24;
  const x = pad + Math.random() * (window.innerWidth  - btn.offsetWidth  - pad * 2);
  const y = pad + Math.random() * (window.innerHeight - btn.offsetHeight - pad * 2);
  gsap.to(btn, { left: x, top: y, duration: 0.4, ease: 'back.out(1.4)' });
  gsap.fromTo(btn, { scale: 0.7, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' });
}

/* ============================
   Paso 2: Thanks
   ============================ */
function renderThanks(card) {
  card.innerHTML = `
    <div class="card-header">
      <div class="card-icon">
        <i data-lucide="sparkles" class="icon-hero"></i>
      </div>
    </div>
    <div class="card-body">
      <h1 class="card-title">${t('thanks_title')}</h1>
      <p class="card-subtitle">${t('thanks_subtitle')}</p>
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" id="btn-continue-thanks">${t('btn_lets_go')}</button>
    </div>
  `;

  requestAnimationFrame(() => {
    card.querySelector('#btn-continue-thanks').addEventListener('click', nextStep);
    setTimeout(() => createConfetti(), 300);
  });
}

/* ============================
   Paso 3: DateTime
   — Calendario plegable, solo mes actual
   ============================ */
function renderDatetime(card) {
  const hours = [];
  for (let h = 9; h <= 21; h++) hours.push(h.toString().padStart(2, '0') + ':00');

  const chipsHTML = hours.map(h => {
    const sel = appState.time === h ? 'selected' : '';
    return `<button class="chip ${sel}" data-time="${h}">${h}</button>`;
  }).join('');

  card.innerHTML = `
    <div class="card-header">
      <div class="card-icon">
        <i data-lucide="calendar-heart" class="icon-hero"></i>
      </div>
    </div>
    <div class="card-body">
      <h1 class="card-title">${t('dt_title')}</h1>

      <div class="calendar-wrapper">
        <button class="cal-trigger" id="cal-trigger" type="button"
                aria-expanded="false" aria-controls="cal-panel">
          <span class="cal-trigger-text" id="cal-trigger-text">${t('dt_trigger_placeholder')}</span>
          <svg class="cal-trigger-icon" xmlns="http://www.w3.org/2000/svg"
               viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        <div class="cal-panel" id="cal-panel" role="dialog" aria-label="Calendario del mes">
          <div class="calendar" id="cal-root"></div>
        </div>
      </div>

      <p class="card-label">${t('dt_label_time')}</p>
      <div class="chips-grid">${chipsHTML}</div>
    </div>

    <div class="card-actions">
      <button class="btn btn-primary" id="btn-continue-dt"
        ${(!appState.dateISO || !appState.time) ? 'disabled' : ''}>${t('btn_continue')}</button>
    </div>
    <div class="card-nav">
      <button class="btn-back" id="btn-back-dt">${t('btn_back')}</button>
    </div>
  `;

  requestAnimationFrame(() => {
    const btnContinue = card.querySelector('#btn-continue-dt');
    const trigger     = card.querySelector('#cal-trigger');
    const triggerText = card.querySelector('#cal-trigger-text');
    const panel       = card.querySelector('#cal-panel');
    const chips       = card.querySelectorAll('.chip');

    // Si ya había fecha guardada, reflejarla en el trigger
    if (appState.dateFormatted) {
      triggerText.textContent = '📅 ' + appState.dateFormatted;
      trigger.classList.add('has-date');
    }

    function checkReady() {
      btnContinue.disabled = !(appState.dateISO && appState.time);
    }

    function openCalendar() {
      panel.classList.add('open');
      trigger.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    }
    function closeCalendar() {
      panel.classList.remove('open');
      trigger.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }

    // Toggle al pulsar el trigger
    trigger.addEventListener('click', () => {
      panel.classList.contains('open') ? closeCalendar() : openCalendar();
    });

    // Si no hay fecha aún, abrirlo por defecto
    if (!appState.dateISO) openCalendar();

    // Construir el calendario — al seleccionar se pliega solo
    buildCalendar(card.querySelector('#cal-root'), (dateObj) => {
      setDate(dateObj);
      triggerText.textContent = '📅 ' + appState.dateFormatted;
      trigger.classList.add('has-date');
      // Pequeña pausa para que se vea el día marcado antes de cerrar
      setTimeout(closeCalendar, 300);
      checkReady();
    });

    // Chips de hora
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('selected'));
        chip.classList.add('selected');
        appState.time = chip.dataset.time;
        gsap.fromTo(chip, { scale: 0.88 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
        checkReady();
      });
    });

    btnContinue.addEventListener('click', nextStep);
    card.querySelector('#btn-back-dt').addEventListener('click', prevStep);
  });
}

/* ——— Calendario: solo mes actual, sin navegación ——— */
function buildCalendar(container, onSelect) {
  const getWd = (d) => new Date(2024, 0, d).toLocaleDateString(currentLang, { weekday: 'short' });
  const WEEKDAYS = [1,2,3,4,5,6,7].map(d => {
    let str = getWd(d);
    return str.charAt(0).toUpperCase() + str.slice(1, 2); // To get mostly 2 letters like 'Lu', 'Mo', 'Di'
  });
  const MONTHS = Array.from({length: 12}, (_, i) => new Date(2024, i, 1).toLocaleDateString(currentLang, { month: 'long' }));

  const now    = new Date();
  const todayY = now.getFullYear();
  const todayM = now.getMonth();
  const todayD = now.getDate();

  const year  = todayY;
  const month = todayM;

  const daysInMonth  = new Date(year, month + 1, 0).getDate();
  const firstWeekday = new Date(year, month, 1).getDay();
  const offset       = (firstWeekday + 6) % 7; // semana empieza en lunes

  // Día ya seleccionado (si es del mismo mes)
  let selectedD = null;
  if (appState.date &&
      appState.date.getFullYear() === year &&
      appState.date.getMonth()    === month) {
    selectedD = appState.date.getDate();
  }

  // Header — solo nombre del mes, sin flechas
  const header = document.createElement('div');
  header.className = 'cal-header';
  const monthName = MONTHS[month].charAt(0).toUpperCase() + MONTHS[month].slice(1);
  header.innerHTML = `<span class="cal-month-label">${monthName} ${year}</span>`;
  container.appendChild(header);

  // Días de la semana
  const wdRow = document.createElement('div');
  wdRow.className = 'cal-weekdays';
  WEEKDAYS.forEach(wd => {
    const el = document.createElement('span');
    el.className   = 'cal-weekday';
    el.textContent = wd;
    wdRow.appendChild(el);
  });
  container.appendChild(wdRow);

  // Grid de días
  const grid = document.createElement('div');
  grid.className = 'cal-days';

  // Celdas vacías iniciales
  for (let i = 0; i < offset; i++) {
    const empty = document.createElement('span');
    empty.className = 'cal-day cal-day--empty';
    grid.appendChild(empty);
  }

  // Días del mes
  for (let d = 1; d <= daysInMonth; d++) {
    const btn = document.createElement('button');
    btn.type        = 'button';
    btn.className   = 'cal-day';
    btn.textContent = d;
    btn.setAttribute('aria-label', `${d} de ${monthName}`);

    const isPast     = d < todayD;
    const isToday    = d === todayD;
    const isSelected = d === selectedD;

    if (isPast)              { btn.classList.add('cal-day--disabled'); btn.disabled = true; }
    if (isToday)               btn.classList.add('cal-day--today');
    if (isSelected && !isPast) btn.classList.add('cal-day--selected');

    if (!isPast) {
      btn.addEventListener('click', () => {
        // Quitar selección anterior
        grid.querySelectorAll('.cal-day--selected')
            .forEach(el => el.classList.remove('cal-day--selected'));
        btn.classList.add('cal-day--selected');

        // Micro-animación del día
        gsap.fromTo(btn,
          { scale: 0.75 },
          { scale: 1.12, duration: 0.18, ease: 'back.out(3)',
            onComplete: () => gsap.to(btn, { scale: 1, duration: 0.12 }) }
        );

        onSelect(new Date(year, month, d));
      });
    }

    grid.appendChild(btn);
  }

  container.appendChild(grid);
}

/* ============================
   Paso 4: Plan
   ============================ */
function renderPlan(card) {
  const plans = [
    { id: 'Cafe', name: t('plan_cafe_name'),           emoji: '☕', desc: t('plan_cafe_desc') },
    { id: 'Sushi', name: t('plan_sushi_name'),          emoji: '🍣', desc: t('plan_sushi_desc') },
    { id: 'Icecream', name: t('plan_icecream_name'),       emoji: '🍦', desc: t('plan_icecream_desc') },
    { id: 'Walk', name: t('plan_walk_name'),           emoji: '🌿', desc: t('plan_walk_desc') },
    { id: 'Dinner', name: t('plan_dinner_name'),         emoji: '🍷', desc: t('plan_dinner_desc') },
    { id: 'Surprise', name: t('plan_surprise_name'),       emoji: '✨', desc: t('plan_surprise_desc') }
  ];

  const optionsHTML = plans.map(p => {
    const sel = appState.planId === p.id ? 'selected' : '';
    return `
      <button class="option-card ${sel}" data-plan="${p.name}" data-id="${p.id}">
        <span class="option-emoji">${p.emoji}</span>
        <span class="option-name">${p.name}</span>
        <span class="option-desc">${p.desc}</span>
      </button>`;
  }).join('');

  card.innerHTML = `
    <div class="card-header">
      <div class="card-icon">
        <i data-lucide="utensils" class="icon-hero"></i>
      </div>
    </div>
    <div class="card-body">
      <h1 class="card-title">${t('plan_title')}</h1>
      <div class="options-grid">${optionsHTML}</div>
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" id="btn-continue-plan" ${!appState.plan ? 'disabled' : ''}>${t('btn_continue')}</button>
    </div>
    <div class="card-nav">
      <button class="btn-back" id="btn-back-plan">${t('btn_back')}</button>
    </div>
  `;

  requestAnimationFrame(() => {
    const options     = card.querySelectorAll('.option-card');
    const btnContinue = card.querySelector('#btn-continue-plan');

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        appState.plan = opt.dataset.plan;
        appState.planId = opt.dataset.id;
        btnContinue.disabled = false;
        gsap.fromTo(opt, { scale: 0.93 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
      });
    });

    btnContinue.addEventListener('click', nextStep);
    card.querySelector('#btn-back-plan').addEventListener('click', prevStep);
  });
}

/* ============================
   Paso 5: Notes
   ============================ */
function renderNotes(card) {
  card.innerHTML = `
    <div class="card-header">
      <div class="card-icon">
        <i data-lucide="pen-line" class="icon-hero"></i>
      </div>
    </div>
    <div class="card-body">
      <h1 class="card-title">${t('notes_title')}</h1>
      <p class="card-subtitle">${t('notes_subtitle')}</p>
      <textarea class="notes-textarea" id="notes-input"
        placeholder="${t('notes_placeholder')}" rows="4"
        aria-label="Notas opcionales">${escapeHtml(appState.notes)}</textarea>
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" id="btn-continue-notes">${t('btn_continue')}</button>
      <button class="btn-skip" id="btn-skip-notes">${t('btn_skip')}</button>
    </div>
    <div class="card-nav">
      <button class="btn-back" id="btn-back-notes">${t('btn_back')}</button>
    </div>
  `;

  requestAnimationFrame(() => {
    const textarea = card.querySelector('#notes-input');

    card.querySelector('#btn-continue-notes').addEventListener('click', () => {
      appState.notes = textarea.value.trim();
      nextStep();
    });
    card.querySelector('#btn-skip-notes').addEventListener('click', () => {
      appState.notes = '';
      nextStep();
    });
    card.querySelector('#btn-back-notes').addEventListener('click', prevStep);
  });
}

/* ============================
   Paso 6: Confirm
   ============================ */
function renderConfirm(card) {
  const notesRow = appState.notes
    ? `<div class="summary-row">
         <span class="summary-label">${t('lbl_note')}</span>
         <span class="summary-value">${escapeHtml(appState.notes)}</span>
       </div>`
    : '';

  card.innerHTML = `
    <div class="card-header">
      <div class="card-icon">
        <i data-lucide="check-circle" class="icon-hero"></i>
      </div>
    </div>
    <div class="card-body">
      <h1 class="card-title">${t('confirm_title')}</h1>
      <p class="card-subtitle">${t('confirm_subtitle')}</p>
      <div class="summary">
        <div class="summary-row">
          <span class="summary-label">${t('lbl_date')}</span>
          <span class="summary-value">${appState.dateFormatted}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">${t('lbl_time')}</span>
          <span class="summary-value">${appState.time}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">${t('lbl_plan')}</span>
          <span class="summary-value">${escapeHtml(appState.plan)}</span>
        </div>
        ${notesRow}
      </div>
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" id="btn-send">${t('btn_send')}</button>
    </div>
    <div class="card-nav">
      <button class="btn-back" id="btn-back-confirm">${t('btn_back')}</button>
    </div>
  `;

  requestAnimationFrame(() => {
    card.querySelector('#btn-send').addEventListener('click', handleSend);
    card.querySelector('#btn-back-confirm').addEventListener('click', prevStep);
  });
}

/* ============================
   Envío de correo
   ============================ */
async function handleSend(e) {
  const btn = document.querySelector('#btn-send');
  if (!btn || btn.disabled) return;

  // Estallido justo al pulsar el botón
  if (e && e.clientX) {
    createConfetti(e.clientX, e.clientY);
  } else {
    createConfetti();
  }

  btn.disabled = true;
  btn.innerHTML = `<span class="loading-spinner"></span> ${t('sending')}`;

  // Garantizamos que todos los campos lleguen rellenos
  const templateParams = {
    to_email:  TO_EMAIL,
    plan:      appState.plan      || '(sin selección)',
    date:      appState.dateFormatted || appState.dateISO || '(sin fecha)',
    time:      appState.time      || '(sin hora)',
    notes:     appState.notes     || 'Sin notas adicionales',
    timestamp: new Date().toLocaleString(currentLang, {
      weekday: 'long', year: 'numeric', month: 'long',
      day: 'numeric', hour: '2-digit', minute: '2-digit'
    })
  };

  console.log('📧 Enviando email con:', templateParams);

  try {
    if (typeof emailjs === 'undefined') throw new Error('EmailJS no disponible');
    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
    console.log('✅ Email enviado:', response.status, response.text);
    renderSuccess();
  } catch (err) {
    console.error('❌ Error enviando email:', err);
    renderError(btn);
  }
}

function renderSuccess() {
  const scene = document.getElementById('scene');
  const card  = scene.querySelector('.card');

  animateOut(card, () => {
    const newCard = document.createElement('div');
    newCard.className = 'card';
    newCard.id        = 'step-success';
    
    const finalMessageKey = 'success_' + (appState.planId || 'Surprise');
    const typewriterText = t(finalMessageKey) || t('success_msg');
    
    newCard.innerHTML = `
      <div class="card-header">
        <div class="card-icon success-icon">
          <i data-lucide="heart" class="icon-hero"></i>
        </div>
      </div>
      <div class="card-body">
        <h1 class="card-title">${t('success_title')}</h1>
        <p class="card-subtitle status-success" id="typewriter-container" style="min-height: 48px; text-align: center; font-weight: 500;">
          <!-- Se llena por JS -->
        </p>
        <div id="countdown-wrapper" style="opacity: 0; margin-top: 24px;"></div>
      </div>
      <div class="card-actions" style="margin-top: 16px; opacity: 0;" id="success-actions">
        <button class="btn btn-ghost btn-calendar" id="btn-google-cal" style="width: 100%; justify-content: center; margin-bottom: 8px;">
          <i data-lucide="calendar" class="icon-sm"></i> ${t('btn_google_cal')}
        </button>
        <button class="btn btn-ghost btn-calendar" id="btn-apple-cal" style="width: 100%; justify-content: center;">
          <i data-lucide="download" class="icon-sm"></i> ${t('btn_apple_cal')}
        </button>
      </div>
    `;
    scene.innerHTML = '';
    scene.appendChild(newCard);
    animateIn(newCard);
    refreshIcons();
    updateCardGlow(newCard);
    createConfetti();
    
    // Typewriter effect
    const twContainer = newCard.querySelector('#typewriter-container');
    let charIndex = 0;
    const speed = 40; // ms por letra
    twContainer.innerHTML = '<span id="tw-text"></span><span class="typewriter-cursor">|</span>';
    const textSpan = twContainer.querySelector('#tw-text');
    
    function typeWriter() {
      if (charIndex < typewriterText.length) {
        textSpan.innerHTML += typewriterText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, speed);
      } else {
        // Al terminar de escribir, mostrar botones de calendario y contador
        gsap.to(['#success-actions', '#countdown-wrapper'], { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
        initCountdown(newCard.querySelector('#countdown-wrapper'));
      }
    }
    setTimeout(typeWriter, 800); // Pequeño retraso antes de empezar a escribir

    // Logica botones calendario
    newCard.querySelector('#btn-google-cal').addEventListener('click', () => {
      window.open(getGoogleCalendarUrl(), '_blank');
    });
    newCard.querySelector('#btn-apple-cal').addEventListener('click', () => {
      downloadICS();
    });
  });
}

function getEventDetails() {
  const title = "Cita Bonita 💖";
  const desc = `Plan: ${appState.plan}\\n\\nNotas: ${appState.notes || 'Ninguna'}`;
  let startDate = new Date();
  let endDate = new Date();
  
  if (appState.dateISO) {
    const [y, m, d] = appState.dateISO.split('-').map(Number);
    startDate = new Date(y, m - 1, d);
    endDate = new Date(y, m - 1, d);
  } else {
    // Fallback: tomorrow
    startDate.setDate(startDate.getDate() + 1);
    endDate.setDate(endDate.getDate() + 1);
  }

  if (appState.time) {
    const [h, min] = appState.time.split(':').map(Number);
    startDate.setHours(h, min, 0);
    endDate.setHours(h + 2, min, 0); // Asumimos 2 horas de duración
  } else {
    startDate.setHours(19, 0, 0);
    endDate.setHours(21, 0, 0);
  }
  return { title, desc, startDate, endDate };
}

function formatICSTime(d) {
  return d.toISOString().replace(/-|:|\.\d+/g, '').substring(0, 15) + 'Z';
}

function getGoogleCalendarUrl() {
  const { title, desc, startDate, endDate } = getEventDetails();
  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.append('action', 'TEMPLATE');
  url.searchParams.append('text', title);
  url.searchParams.append('dates', formatICSTime(startDate) + '/' + formatICSTime(endDate));
  url.searchParams.append('details', desc);
  return url.toString();
}

function downloadICS() {
  const { title, desc, startDate, endDate } = getEventDetails();
  
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cita Bonita//ES',
    'BEGIN:VEVENT',
    'DTSTAMP:' + formatICSTime(new Date()),
    'DTSTART:' + formatICSTime(startDate),
    'DTEND:' + formatICSTime(endDate),
    'SUMMARY:' + title,
    'DESCRIPTION:' + desc.replace(/\n/g, '\\n'),
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'cita_bonita.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

let countdownInterval;
function initCountdown(container) {
  if (!container) return;
  if (countdownInterval) clearInterval(countdownInterval);

  const { startDate } = getEventDetails();

  function update() {
    const now = new Date();
    const diff = startDate - now;

    if (diff <= 0) {
      container.innerHTML = `<p class="countdown-passed">${t('cd_passed')}</p>`;
      clearInterval(countdownInterval);
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    container.innerHTML = `
      <p class="countdown-title">${t('cd_title')}</p>
      <div class="countdown-grid">
        <div class="cd-item"><span class="cd-val">${String(d).padStart(2, '0')}</span><span class="cd-lbl">${t('cd_days')}</span></div>
        <div class="cd-item"><span class="cd-val">${String(h).padStart(2, '0')}</span><span class="cd-lbl">${t('cd_hours')}</span></div>
        <div class="cd-item"><span class="cd-val">${String(m).padStart(2, '0')}</span><span class="cd-lbl">${t('cd_mins')}</span></div>
        <div class="cd-item"><span class="cd-val">${String(s).padStart(2, '0')}</span><span class="cd-lbl">${t('cd_secs')}</span></div>
      </div>
    `;
  }
  
  update();
  countdownInterval = setInterval(update, 1000);
}

function renderError(btn) {
  const actions = btn.closest('.card-actions');
  if (!actions.querySelector('.status-error')) {
    const errorEl = document.createElement('p');
    errorEl.className = 'status-error';
    errorEl.textContent = t('error_msg');
    actions.insertBefore(errorEl, btn);
    gsap.fromTo(errorEl, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 });
  }
  btn.disabled = false;
  btn.innerHTML = t('btn_retry');
}

/* ============================
   🌸 Lluvia de flores y corazones
   ============================ */
let petalsActive  = false;
let petalInterval = null;

const PETALS = ['🌸', '🌺', '💗', '💕', '🌷', '💖', '🌹', '💝', '✿', '❤'];

function startPetalsRain() {
  playSound('chime');
  if (petalsActive) return;
  petalsActive = true;

  const layer = document.getElementById('petals-layer');
  if (!layer) return;

  let count = 0;
  const MAX_PETALS = 120;   // total de pétalos que caerán

  function spawnPetal() {
    if (count >= MAX_PETALS) {
      clearInterval(petalInterval);
      return;
    }
    count++;

    const el = document.createElement('span');
    el.className = 'petal';

    const symbol   = PETALS[Math.floor(Math.random() * PETALS.length)];
    const size     = 16 + Math.random() * 22;
    const startX   = Math.random() * window.innerWidth;
    const duration = 4.5 + Math.random() * 5;
    const sway     = (Math.random() - 0.5) * 160;
    const rotation = Math.random() * 720 - 360;

    el.textContent       = symbol;
    el.style.left        = startX + 'px';
    el.style.fontSize    = size + 'px';
    el.style.opacity     = '0';
    el.style.top         = '-60px';

    layer.appendChild(el);

    gsap.to(el, {
      y:        window.innerHeight + 80,
      x:        sway,
      rotation: rotation,
      opacity:  0.85,
      duration: duration,
      ease:     'none',
      delay:    0,
      onStart:  () => gsap.to(el, { opacity: 0.85, duration: 0.3 }),
      onComplete: () => {
        gsap.to(el, { opacity: 0, duration: 0.4, onComplete: () => el.remove() });
      }
    });

    // Pequeño balance lateral
    gsap.to(el, {
      x:        `+=${(Math.random() - 0.5) * 60}`,
      duration: 1.2 + Math.random() * 1.5,
      repeat:   Math.ceil(duration / 1.5),
      yoyo:     true,
      ease:     'sine.inOut'
    });
  }

  // Spawn rápido al principio, luego espaciado
  spawnPetal();
  petalInterval = setInterval(spawnPetal, 250);
}

/* ============================
   Confetti / Estallido de emojis
   ============================ */
function createConfetti(eventX, eventY) {
  const container = document.getElementById('particles');
  if (!container || typeof gsap === 'undefined') return;

  const x = eventX !== undefined ? eventX : window.innerWidth / 2;
  const y = eventY !== undefined ? eventY : window.innerHeight / 2;

  const emojis = ['🌸', '🌺', '💗', '💕', '🌷', '💖', '🌹', '💝', '✿', '❤', '✨'];
  
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('span');
    c.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    c.style.cssText = `
      position:fixed; left:${x}px; top:${y}px;
      font-size:${14 + Math.random() * 24}px;
      pointer-events:none; z-index:9999;
      transform: translate(-50%, -50%);
    `;
    container.appendChild(c);
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = 150 + Math.random() * 350;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity;

    gsap.to(c, {
      x: tx,
      y: ty + 150, // simular algo de gravedad
      rotation: Math.random() * 720 - 360,
      opacity: 0,
      duration: 1.5 + Math.random() * 1.5,
      ease: 'power3.out',
      onComplete: () => c.remove()
    });
  }
}

/* ============================
   Partículas decorativas de fondo
   ============================ */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container || typeof gsap === 'undefined') return;

  const symbols = ['♡', '✦', '·', '♡', '✦', '˚'];
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('span');
    p.className   = 'particle';
    p.textContent = symbols[i % symbols.length];
    p.style.left     = Math.random() * 100 + '%';
    p.style.top      = Math.random() * 100 + '%';
    p.style.fontSize = (8 + Math.random() * 14) + 'px';
    p.style.opacity  = String(0.05 + Math.random() * 0.1);
    container.appendChild(p);

    gsap.to(p, {
      y:        -(20 + Math.random() * 55),
      x:        (Math.random() - 0.5) * 35,
      rotation: Math.random() * 180,
      duration: 7 + Math.random() * 9,
      repeat:   -1, yoyo: true, ease: 'sine.inOut',
      delay:    Math.random() * 6
    });
  }
}

/* ============================
   Utilidades
   ============================ */
function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ============================
   Inicio
   ============================ */
document.addEventListener('DOMContentLoaded', init);
