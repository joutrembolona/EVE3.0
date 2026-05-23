/* ═══════════════════════════════════════════
   EVE — PERSONAL OPERATING SYSTEM
   CORE SCRIPT
════════════════════════════════════════════ */

"use strict";

// ═══════════════════════════════
// DATA
// ═══════════════════════════════

const BIBLE_VERSES = [
  { text: "I can do all things through Christ who strengthens me.", ref: "Philippians 4:13" },
  { text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", ref: "Jeremiah 29:11" },
  { text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", ref: "Joshua 1:9" },
  { text: "Trust in the Lord with all your heart and lean not on your own understanding.", ref: "Proverbs 3:5" },
  { text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles.", ref: "Isaiah 40:31" },
  { text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.", ref: "Romans 8:28" },
  { text: "Have I not commanded you? Be strong and courageous. Do not be terrified; do not be discouraged.", ref: "Joshua 1:9" },
  { text: "The Lord is my shepherd, I lack nothing.", ref: "Psalm 23:1" },
  { text: "Do not be anxious about anything, but in every situation present your requests to God.", ref: "Philippians 4:6" },
  { text: "No weapon forged against you will prevail.", ref: "Isaiah 54:17" },
  { text: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.", ref: "2 Timothy 1:7" },
  { text: "Commit to the Lord whatever you do, and he will establish your plans.", ref: "Proverbs 16:3" },
];

const ANIME_QUOTES = [
  { text: "Set your heart ablaze.", source: "Rengoku — Demon Slayer" },
  { text: "Wake up to reality. Nothing ever goes as planned in this world.", source: "Madara Uchiha — Naruto" },
  { text: "Power comes in response to a need, not a desire.", source: "Goku — Dragon Ball Z" },
  { text: "A lesson without pain is meaningless. That's because no one can gain without sacrificing something.", source: "Edward Elric — FMA: Brotherhood" },
  { text: "It's not the face that makes someone a monster; it's the choices they make with their lives.", source: "Naruto Uzumaki" },
  { text: "The world is not beautiful; therefore, it is.", source: "Kino's Journey" },
  { text: "If you don't take risks, you can't create a future.", source: "Monkey D. Luffy — One Piece" },
  { text: "People's lives don't end when they die. It ends when they lose faith.", source: "Itachi Uchiha — Naruto" },
  { text: "Hard work is worthless for those that don't believe in themselves.", source: "Naruto Uzumaki" },
  { text: "Even if I'm worthless and carry demon blood... I won't let that be the reason I die.", source: "Kanao Tsuyuri — Demon Slayer" },
  { text: "I'll keep moving forward. Even if it costs me everything.", source: "Eren Yeager — Attack on Titan" },
  { text: "The only thing we're allowed to do is to believe that we won't regret the choice we made.", source: "Levi Ackermann — AOT" },
];

const IDLE_TAGLINES = [
  "The mission continues.",
  "Discipline shapes destiny.",
  "Stay focused.",
  "Set your heart ablaze.",
  "Built through repetition.",
  "One more step.",
  "Earn it every day.",
  "The work is the answer.",
  "Silence the noise. Begin.",
  "No shortcuts. No excuses.",
];

// ═══════════════════════════════
// STATE
// ═══════════════════════════════

let currentView = 'dashboard';
let timerInterval = null;
let timerElapsed = 0;
let timerTarget = 0;
let timerRunning = false;
let timerMode = 'stopwatch';
let focusProductivity = 0;

const RING_CIRCUMFERENCE = 2 * Math.PI * 130; // ≈ 816.8

// ═══════════════════════════════
// IDLE SCREEN
// ═══════════════════════════════

function initIdle() {
  initParticles();
  updateIdleTime();
  setInterval(updateIdleTime, 1000);

  const hour = new Date().getHours();
  let greeting = "Good Morning";
  if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
  else if (hour >= 17 && hour < 21) greeting = "Good Evening";
  else if (hour >= 21 || hour < 5) greeting = "Good Night";

  document.getElementById('idle-greeting').textContent = greeting;
  document.getElementById('idle-tagline').textContent =
    IDLE_TAGLINES[Math.floor(Math.random() * IDLE_TAGLINES.length)];

  const enterFn = () => enterApp();
  document.getElementById('idle-screen').addEventListener('click', enterFn);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.getElementById('idle-screen').style.display !== 'none') {
      enterFn();
    }
  });
}

function updateIdleTime() {
  const now = new Date();
  const t = now.toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' });
  const d = now.toLocaleDateString('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'long', month: 'long', day: 'numeric' });
  document.getElementById('idle-time').textContent = t;
  document.getElementById('idle-date').textContent = d.toUpperCase();
  const el = document.getElementById('idle-corner-time');
  if (el) el.textContent = t;
}

function enterApp() {
  const idle = document.getElementById('idle-screen');
  idle.classList.add('exiting');
  setTimeout(() => {
    idle.style.display = 'none';
    document.getElementById('app').classList.remove('hidden');
    initApp();
  }, 800);
}

// ═══════════════════════════════
// PARTICLES
// ═══════════════════════════════

function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function makeParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.2 + 0.2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.4 + 0.05,
      pulse: Math.random() * Math.PI * 2,
    };
  }

  particles = Array.from({ length: 120 }, makeParticle);

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Ambient gradient
    const g = ctx.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.4, W * 0.7);
    g.addColorStop(0, 'rgba(10, 30, 60, 0.6)');
    g.addColorStop(1, 'rgba(0, 4, 8, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Horizontal scan lines (very subtle)
    for (let y = 0; y < H; y += 80) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.strokeStyle = 'rgba(62, 207, 255, 0.015)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Particles
    particles.forEach(p => {
      p.pulse += 0.012;
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
      const a = p.alpha * (0.7 + 0.3 * Math.sin(p.pulse));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(62, 207, 255, ${a})`;
      ctx.fill();
    });

    // Connection lines for nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(62, 207, 255, ${0.06 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
}

// ═══════════════════════════════
// APP INIT
// ═══════════════════════════════

function initApp() {
  startClocks();
  loadDashboard();
  initNavigation();
  initFocus();
  initTraining();
  initJournal();
  initReading();
  initTasks();
  updateDashboardStats();
}

// ═══════════════════════════════
// CLOCK
// ═══════════════════════════════

function startClocks() {
  function tick() {
    const now = new Date();
    const brt = new Date(now.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));

    const hh = String(brt.getHours()).padStart(2, '0');
    const mm = String(brt.getMinutes()).padStart(2, '0');
    const ss = String(brt.getSeconds()).padStart(2, '0');
    const timeStr = `${hh}:${mm}:${ss}`;
    const shortTime = `${hh}:${mm}`;

    const dateStr = brt.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    }).toUpperCase();

    const el = document.getElementById('dash-clock');
    if (el) el.textContent = timeStr;

    const de = document.getElementById('dash-date');
    if (de) de.textContent = dateStr;

    const st = document.getElementById('sidebar-time');
    if (st) st.textContent = shortTime;

    const sds = document.getElementById('sidebar-date-short');
    if (sds) sds.textContent = brt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();

    const mt = document.getElementById('mobile-time');
    if (mt) mt.textContent = shortTime;
  }
  tick();
  setInterval(tick, 1000);
}

// ═══════════════════════════════
// DASHBOARD
// ═══════════════════════════════

function loadDashboard() {
  // Greeting
  const hour = new Date().getHours();
  let greet = "Good Morning";
  if (hour >= 12 && hour < 17) greet = "Good Afternoon";
  else if (hour >= 17 && hour < 21) greet = "Good Evening";
  else if (hour >= 21 || hour < 5) greet = "Good Night";
  const ge = document.getElementById('dash-greeting');
  if (ge) ge.textContent = greet.toUpperCase();

  // Bible verse — daily based on day of year
  const dayIndex = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000) % BIBLE_VERSES.length;
  const verse = BIBLE_VERSES[dayIndex];
  const vt = document.getElementById('verse-text');
  const vr = document.getElementById('verse-ref');
  if (vt) vt.textContent = `"${verse.text}"`;
  if (vr) vr.textContent = verse.ref.toUpperCase();

  // Anime quote — random each session
  const quote = ANIME_QUOTES[Math.floor(Math.random() * ANIME_QUOTES.length)];
  const qt = document.getElementById('quote-text');
  const qs = document.getElementById('quote-source');
  if (qt) qt.textContent = `"${quote.text}"`;
  if (qs) qs.textContent = `— ${quote.source.toUpperCase()}`;
}

function updateDashboardStats() {
  const today = todayKey();

  // Focus sessions today
  const focusSessions = loadData('focus_sessions') || [];
  const todayFocus = focusSessions.filter(s => s.date === today).length;
  const fs = document.getElementById('focus-stat');
  if (fs) fs.textContent = `${todayFocus} session${todayFocus !== 1 ? 's' : ''} today`;

  // Training today
  const workouts = loadData('workouts') || [];
  const hasWorkout = workouts.some(w => w.date === today);
  const ts = document.getElementById('training-stat');
  if (ts) ts.textContent = hasWorkout ? 'Session logged ✓' : 'No session today';

  // Journal today
  const journals = loadData('journals') || [];
  const hasJournal = journals.some(j => j.date === today);
  const js2 = document.getElementById('journal-stat');
  if (js2) js2.textContent = hasJournal ? 'Entry written ✓' : 'No entry today';

  // Books
  const books = loadData('books') || [];
  const rs = document.getElementById('reading-stat');
  if (rs) rs.textContent = `${books.length} book${books.length !== 1 ? 's' : ''} tracked`;

  // Tasks pending
  const tasks = loadData('tasks') || [];
  const pending = tasks.filter(t => !t.done).length;
  const tstat = document.getElementById('tasks-stat');
  if (tstat) tstat.textContent = `${pending} pending`;
}

// ═══════════════════════════════
// NAVIGATION
// ═══════════════════════════════

function initNavigation() {
  // Sidebar nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const view = item.dataset.view;
      switchView(view);
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Nav cards on dashboard
  document.querySelectorAll('.nav-card').forEach(card => {
    card.addEventListener('click', () => switchView(card.dataset.view));
  });

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const overlay = document.getElementById('mobile-nav-overlay');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      overlay.classList.toggle('hidden');
    });
  }

  document.querySelectorAll('.mobile-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      switchView(item.dataset.view);
      document.querySelectorAll('.mobile-nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      overlay.classList.add('hidden');
    });
  });
}

function switchView(name) {
  document.querySelectorAll('.view').forEach(v => {
    v.classList.add('hidden');
    v.classList.remove('active');
  });
  const target = document.getElementById(`view-${name}`);
  if (target) {
    target.classList.remove('hidden');
    target.classList.add('active');
  }

  // Update sidebar active
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.view === name);
  });

  currentView = name;

  if (name === 'dashboard') updateDashboardStats();
  if (name === 'training') renderWorkoutHistory();
  if (name === 'journal') renderJournal();
  if (name === 'reading') renderBooks();
  if (name === 'tasks') renderTasks();
  if (name === 'focus') renderFocusHistory();
}

// ═══════════════════════════════
// FOCUS MODULE
// ═══════════════════════════════

function initFocus() {
  const ring = document.getElementById('ring-progress');
  if (ring) ring.style.strokeDasharray = RING_CIRCUMFERENCE;

  document.querySelectorAll('.focus-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (timerRunning) return;
      document.querySelectorAll('.focus-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      timerMode = btn.dataset.mode;
      timerTarget = parseInt(btn.dataset.seconds);
      timerElapsed = 0;
      updateTimerDisplay();
      updateRing();
      document.getElementById('focus-status').textContent = 'READY';
      document.getElementById('focus-mode-label').textContent = btn.textContent;
      hideFocusLog();
    });
  });

  document.getElementById('focus-start-btn').addEventListener('click', toggleTimer);
  document.getElementById('focus-reset-btn').addEventListener('click', resetTimer);

  // Star rating
  document.querySelectorAll('#focus-productivity span').forEach(star => {
    star.addEventListener('click', () => {
      const val = parseInt(star.dataset.val);
      focusProductivity = val;
      document.querySelectorAll('#focus-productivity span').forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.val) <= val);
      });
    });
  });

  document.getElementById('focus-log-save')?.addEventListener('click', saveFocusSession);

  updateTimerDisplay();
  renderFocusHistory();
}

function toggleTimer() {
  const btn = document.getElementById('focus-start-btn');
  if (!timerRunning) {
    timerRunning = true;
    btn.textContent = 'PAUSE';
    document.getElementById('focus-status').textContent = 'ACTIVE';
    timerInterval = setInterval(() => {
      timerElapsed++;
      if (timerMode !== 'stopwatch' && timerElapsed >= timerTarget) {
        clearInterval(timerInterval);
        timerRunning = false;
        timerElapsed = timerTarget;
        updateTimerDisplay();
        updateRing();
        document.getElementById('focus-status').textContent = 'COMPLETE';
        btn.textContent = 'START';
        showFocusLog();
        return;
      }
      updateTimerDisplay();
      updateRing();
    }, 1000);
  } else {
    timerRunning = false;
    clearInterval(timerInterval);
    btn.textContent = 'RESUME';
    document.getElementById('focus-status').textContent = 'PAUSED';
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerElapsed = 0;
  document.getElementById('focus-start-btn').textContent = 'START';
  document.getElementById('focus-status').textContent = 'READY';
  updateTimerDisplay();
  updateRing();
  hideFocusLog();
}

function updateTimerDisplay() {
  const secs = timerMode === 'stopwatch' ? timerElapsed : timerTarget - timerElapsed;
  const display = timerMode === 'stopwatch' ? timerElapsed : Math.max(0, timerTarget - timerElapsed);
  const h = Math.floor(display / 3600);
  const m = Math.floor((display % 3600) / 60);
  const s = display % 60;
  const el = document.getElementById('focus-timer');
  if (!el) return;
  if (h > 0) {
    el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  } else {
    el.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }
}

function updateRing() {
  const ring = document.getElementById('ring-progress');
  if (!ring) return;
  let progress = 0;
  if (timerMode === 'stopwatch') {
    // For stopwatch, fill over 90 minutes max
    progress = Math.min(timerElapsed / 5400, 1);
  } else {
    progress = timerTarget > 0 ? timerElapsed / timerTarget : 0;
  }
  const offset = RING_CIRCUMFERENCE * (1 - progress);
  ring.style.strokeDashoffset = offset;
}

function showFocusLog() {
  const el = document.getElementById('focus-log');
  if (el) el.style.display = 'flex';
}

function hideFocusLog() {
  const el = document.getElementById('focus-log');
  if (el) {
    el.style.display = 'none';
    document.getElementById('focus-log-subject').value = '';
    document.getElementById('focus-log-notes').value = '';
    focusProductivity = 0;
    document.querySelectorAll('#focus-productivity span').forEach(s => s.classList.remove('active'));
  }
}

function saveFocusSession() {
  const subject = document.getElementById('focus-log-subject').value.trim() || 'Unnamed session';
  const notes = document.getElementById('focus-log-notes').value.trim();

  const session = {
    id: Date.now(),
    date: todayKey(),
    timestamp: new Date().toISOString(),
    subject,
    mode: timerMode,
    duration: timerElapsed,
    productivity: focusProductivity,
    notes,
  };

  const sessions = loadData('focus_sessions') || [];
  sessions.unshift(session);
  saveData('focus_sessions', sessions);

  hideFocusLog();
  resetTimer();
  renderFocusHistory();
  updateDashboardStats();
}

function renderFocusHistory() {
  const list = document.getElementById('focus-history-list');
  if (!list) return;
  const sessions = loadData('focus_sessions') || [];
  if (!sessions.length) {
    list.innerHTML = `<div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);letter-spacing:0.1em;padding:16px 0;">No sessions recorded yet.</div>`;
    return;
  }
  list.innerHTML = sessions.slice(0, 10).map(s => {
    const dur = formatDuration(s.duration);
    const modeLabel = { stopwatch: 'Stopwatch', pomodoro: '25 min', deep50: '50 min', deep90: '90 min' }[s.mode] || s.mode;
    const stars = s.productivity ? '◆'.repeat(s.productivity) + '◇'.repeat(5 - s.productivity) : '—';
    return `
      <div class="history-item">
        <div class="history-item-header">
          <div class="history-item-title">${escHtml(s.subject)}</div>
          <div class="history-item-date">${formatDate(s.timestamp)}</div>
        </div>
        <div class="history-item-body">
          ${dur} · ${modeLabel}${s.productivity ? ` · ${stars}` : ''}
          ${s.notes ? `<br><span style="opacity:0.7">${escHtml(s.notes)}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ═══════════════════════════════
// TRAINING MODULE
// ═══════════════════════════════

let currentExercises = [];

function initTraining() {
  document.getElementById('new-workout-btn')?.addEventListener('click', showWorkoutForm);
  document.getElementById('save-workout-btn')?.addEventListener('click', saveWorkout);
  document.getElementById('cancel-workout-btn')?.addEventListener('click', hideWorkoutForm);
  document.getElementById('add-exercise-btn')?.addEventListener('click', addExercise);

  // Set today's date
  const wd = document.getElementById('workout-date');
  if (wd) wd.value = todayKey();

  renderWorkoutHistory();
}

function showWorkoutForm() {
  document.getElementById('workout-form').style.display = 'block';
  document.getElementById('new-workout-btn').style.display = 'none';
  currentExercises = [];
  document.getElementById('exercises-list').innerHTML = '';
  document.getElementById('workout-date').value = todayKey();
}

function hideWorkoutForm() {
  document.getElementById('workout-form').style.display = 'none';
  document.getElementById('new-workout-btn').style.display = 'inline-flex';
}

function addExercise() {
  const id = Date.now();
  currentExercises.push({ id, name: '', sets: [{ reps: '', weight: '', rir: '' }] });

  const container = document.getElementById('exercises-list');
  const div = document.createElement('div');
  div.className = 'exercise-row';
  div.dataset.eid = id;
  div.innerHTML = exerciseHTML(id);
  container.appendChild(div);
  bindExerciseEvents(div, id);
}

function exerciseHTML(id) {
  return `
    <div class="exercise-row-header">
      <input type="text" class="exercise-name-input" placeholder="Exercise name" data-eid="${id}">
      <button class="remove-exercise-btn" data-eid="${id}">✕</button>
    </div>
    <div class="sets-grid">
      <div class="sets-grid-header">
        <span>#</span><span>Reps</span><span>Weight (kg)</span><span class="rir-col">RIR</span><span></span>
      </div>
    </div>
    <button class="add-set-btn" data-eid="${id}">+ Add Set</button>
  `;
}

function bindExerciseEvents(div, id) {
  div.querySelector('.remove-exercise-btn').addEventListener('click', () => {
    div.remove();
    currentExercises = currentExercises.filter(e => e.id !== id);
  });

  div.querySelector('.add-set-btn').addEventListener('click', () => {
    const ex = currentExercises.find(e => e.id === id);
    if (ex) ex.sets.push({ reps: '', weight: '', rir: '' });
    addSetRow(div, id, ex ? ex.sets.length - 1 : 0);
  });

  div.querySelector('.exercise-name-input').addEventListener('input', e => {
    const ex = currentExercises.find(ex => ex.id === id);
    if (ex) ex.name = e.target.value;
  });

  // Add first set
  addSetRow(div, id, 0);
}

function addSetRow(div, eid, setIndex) {
  const grid = div.querySelector('.sets-grid');
  const num = setIndex + 1;
  const row = document.createElement('div');
  row.style.display = 'contents';
  row.innerHTML = `
    <div class="set-num">${num}</div>
    <input type="number" class="set-input" placeholder="—" data-field="reps">
    <input type="number" class="set-input" placeholder="—" data-field="weight">
    <input type="number" class="set-input rir-col" placeholder="—" data-field="rir">
    <button class="remove-set-btn">✕</button>
  `;
  row.querySelector('.remove-set-btn').addEventListener('click', () => {
    row.remove();
  });
  grid.appendChild(row);
}

function saveWorkout() {
  const name = document.getElementById('workout-name').value.trim() || 'Unnamed Session';
  const date = document.getElementById('workout-date').value || todayKey();

  const exercises = [];
  document.querySelectorAll('.exercise-row').forEach(row => {
    const eid = parseInt(row.dataset.eid);
    const exName = row.querySelector('.exercise-name-input')?.value.trim() || 'Exercise';
    const sets = [];
    row.querySelectorAll('.sets-grid > div').forEach(cell => {
      if (!cell.classList.contains('sets-grid-header') && !cell.classList.contains('set-num')) return;
    });

    // Collect set rows from the grid
    const grid = row.querySelector('.sets-grid');
    const allRows = grid.querySelectorAll('[data-field="reps"]');
    allRows.forEach(repsEl => {
      const parent = repsEl.parentNode === grid ? null : repsEl.closest('[style="display: contents;"]') || repsEl;
      // Navigate to sibling inputs
      const siblings = Array.from(grid.querySelectorAll(`[data-field]`)).filter(el => {
        // Find same "row group" - elements between the same set-num
        return true;
      });
    });

    // Simpler: iterate by the set-num divs
    const setNums = grid.querySelectorAll('.set-num');
    setNums.forEach((numDiv, i) => {
      const inputs = [];
      let next = numDiv.nextElementSibling;
      while (next && !next.classList.contains('set-num') && !next.classList.contains('add-set-btn')) {
        if (next.tagName === 'INPUT') inputs.push(next);
        next = next.nextElementSibling;
      }
      sets.push({
        num: i + 1,
        reps: inputs[0]?.value || '',
        weight: inputs[1]?.value || '',
        rir: inputs[2]?.value || '',
      });
    });

    exercises.push({ name: exName, sets });
  });

  const workout = {
    id: Date.now(),
    name, date,
    exercises,
    cardio: {
      duration: document.getElementById('cardio-duration')?.value || '',
      distance: document.getElementById('cardio-distance')?.value || '',
      speed: document.getElementById('cardio-speed')?.value || '',
      incline: document.getElementById('cardio-incline')?.value || '',
      calories: document.getElementById('cardio-calories')?.value || '',
    },
    observations: {
      energy: document.getElementById('obs-energy')?.value || '',
      sleep: document.getElementById('obs-sleep')?.value || '',
      motivation: document.getElementById('obs-motivation')?.value || '',
      fatigue: document.getElementById('obs-fatigue')?.value || '',
    },
    notes: document.getElementById('workout-notes')?.value || '',
    timestamp: new Date().toISOString(),
  };

  const workouts = loadData('workouts') || [];
  workouts.unshift(workout);
  saveData('workouts', workouts);

  hideWorkoutForm();
  renderWorkoutHistory();
  updateDashboardStats();
}

function renderWorkoutHistory() {
  const list = document.getElementById('workout-history');
  if (!list) return;
  const workouts = loadData('workouts') || [];
  if (!workouts.length) {
    list.innerHTML = `<div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);letter-spacing:0.1em;padding:16px 0;">No sessions recorded yet.</div>`;
    return;
  }
  list.innerHTML = workouts.map(w => {
    const exList = w.exercises.map(e => `${e.name} (${e.sets.length} sets)`).join(', ');
    const cardioInfo = w.cardio.duration ? `Cardio: ${w.cardio.duration}min` : '';
    return `
      <div class="history-item">
        <div class="history-item-header">
          <div class="history-item-title">${escHtml(w.name)}</div>
          <div class="history-item-date">${w.date}</div>
        </div>
        <div class="history-item-body">
          ${exList || 'No exercises logged'}
          ${cardioInfo ? `<br>${cardioInfo}` : ''}
          ${w.notes ? `<br><span style="opacity:0.7">${escHtml(w.notes)}</span>` : ''}
        </div>
        ${w.observations.energy ? `<div class="history-item-tags"><span class="tag">Energy ${w.observations.energy.charAt(0)}</span>${w.observations.sleep ? `<span class="tag">Sleep ${w.observations.sleep.charAt(0)}</span>` : ''}</div>` : ''}
      </div>
    `;
  }).join('');
}

// ═══════════════════════════════
// JOURNAL MODULE
// ═══════════════════════════════

function initJournal() {
  document.getElementById('new-journal-btn')?.addEventListener('click', () => {
    const form = document.getElementById('journal-form');
    form.style.display = form.style.display === 'none' ? 'flex' : 'none';
    document.getElementById('journal-date').value = todayKey();
  });
  document.getElementById('save-journal-btn')?.addEventListener('click', saveJournal);
  document.getElementById('cancel-journal-btn')?.addEventListener('click', () => {
    document.getElementById('journal-form').style.display = 'none';
  });
  renderJournal();
}

function saveJournal() {
  const entry = {
    id: Date.now(),
    date: document.getElementById('journal-date')?.value || todayKey(),
    mood: document.getElementById('journal-mood')?.value || '',
    reflection: document.getElementById('journal-reflection')?.value || '',
    wins: document.getElementById('journal-wins')?.value || '',
    struggles: document.getElementById('journal-struggles')?.value || '',
    thoughts: document.getElementById('journal-thoughts')?.value || '',
    timestamp: new Date().toISOString(),
  };

  const journals = loadData('journals') || [];
  journals.unshift(entry);
  saveData('journals', journals);

  // Clear form
  ['journal-reflection', 'journal-wins', 'journal-struggles', 'journal-thoughts'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('journal-mood').value = '';
  document.getElementById('journal-form').style.display = 'none';

  renderJournal();
  updateDashboardStats();
}

function renderJournal() {
  const list = document.getElementById('journal-list');
  if (!list) return;
  const journals = loadData('journals') || [];
  if (!journals.length) {
    list.innerHTML = `<div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);letter-spacing:0.1em;padding:16px 0;">No entries yet. Begin your record.</div>`;
    return;
  }
  list.innerHTML = journals.map(j => `
    <div class="journal-entry">
      <div class="journal-entry-header">
        <div class="journal-entry-date">${j.date}</div>
        <div class="journal-entry-mood">${j.mood || ''}</div>
      </div>
      <div class="journal-entry-content">${escHtml(j.reflection || j.thoughts || '—')}</div>
      ${j.wins ? `<div style="margin-top:8px;font-family:var(--font-mono);font-size:0.7rem;color:var(--accent);opacity:0.7;">✓ ${escHtml(j.wins)}</div>` : ''}
    </div>
  `).join('');
}

// ═══════════════════════════════
// READING MODULE
// ═══════════════════════════════

function initReading() {
  document.getElementById('add-book-btn')?.addEventListener('click', () => {
    const form = document.getElementById('book-form');
    form.style.display = form.style.display === 'none' ? 'flex' : 'none';
  });
  document.getElementById('save-book-btn')?.addEventListener('click', saveBook);
  document.getElementById('cancel-book-btn')?.addEventListener('click', () => {
    document.getElementById('book-form').style.display = 'none';
  });
  renderBooks();
}

function saveBook() {
  const book = {
    id: Date.now(),
    title: document.getElementById('book-title')?.value.trim() || 'Untitled',
    author: document.getElementById('book-author')?.value.trim() || 'Unknown',
    pagesTotal: parseInt(document.getElementById('book-pages-total')?.value) || 0,
    pagesRead: parseInt(document.getElementById('book-pages-read')?.value) || 0,
    status: document.getElementById('book-status')?.value || 'Reading',
    notes: document.getElementById('book-notes')?.value || '',
    dateAdded: todayKey(),
  };

  const books = loadData('books') || [];
  books.unshift(book);
  saveData('books', books);

  // Clear
  ['book-title','book-author','book-pages-total','book-pages-read','book-notes'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('book-form').style.display = 'none';

  renderBooks();
  updateDashboardStats();
}

function updateBookPages(id, delta) {
  const books = loadData('books') || [];
  const book = books.find(b => b.id === id);
  if (!book) return;
  book.pagesRead = Math.max(0, Math.min(book.pagesTotal || 9999, (book.pagesRead || 0) + delta));
  if (book.pagesTotal && book.pagesRead >= book.pagesTotal) book.status = 'Completed';
  saveData('books', books);
  renderBooks();
}

function renderBooks() {
  const grid = document.getElementById('books-list');
  if (!grid) return;
  const books = loadData('books') || [];
  if (!books.length) {
    grid.innerHTML = `<div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);letter-spacing:0.1em;padding:16px 0;grid-column:span 3;">No books tracked yet.</div>`;
    return;
  }
  grid.innerHTML = books.map(b => {
    const pct = b.pagesTotal ? Math.round((b.pagesRead / b.pagesTotal) * 100) : 0;
    const statusClass = b.status.toLowerCase();
    return `
      <div class="book-card">
        <div class="book-status ${statusClass}">${b.status.toUpperCase()}</div>
        <div class="book-title">${escHtml(b.title)}</div>
        <div class="book-author">${escHtml(b.author)}</div>
        ${b.pagesTotal ? `
          <div class="book-progress-wrap">
            <div class="book-progress-label">
              <span>${b.pagesRead} / ${b.pagesTotal} pages</span>
              <span>${pct}%</span>
            </div>
            <div class="book-progress-bar">
              <div class="book-progress-fill" style="width:${pct}%"></div>
            </div>
          </div>` : ''}
        ${b.notes ? `<div class="book-notes-preview">${escHtml(b.notes)}</div>` : ''}
        <div class="book-actions">
          <button class="book-action-btn" onclick="updateBookPages(${b.id}, -10)">−10p</button>
          <button class="book-action-btn" onclick="updateBookPages(${b.id}, 10)">+10p</button>
          <button class="book-action-btn" onclick="deleteBook(${b.id})" style="margin-left:auto">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function deleteBook(id) {
  const books = (loadData('books') || []).filter(b => b.id !== id);
  saveData('books', books);
  renderBooks();
  updateDashboardStats();
}

// ═══════════════════════════════
// TASKS MODULE
// ═══════════════════════════════

function initTasks() {
  const input = document.getElementById('task-input');
  const addBtn = document.getElementById('add-task-btn');

  addBtn?.addEventListener('click', addTask);
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });

  renderTasks();
}

function addTask() {
  const input = document.getElementById('task-input');
  const priority = document.getElementById('task-priority');
  const text = input?.value.trim();
  if (!text) return;

  const task = {
    id: Date.now(),
    text,
    priority: priority?.value || 'med',
    done: false,
    created: new Date().toISOString(),
  };

  const tasks = loadData('tasks') || [];
  tasks.unshift(task);
  saveData('tasks', tasks);
  if (input) input.value = '';

  renderTasks();
  updateDashboardStats();
}

function toggleTask(id) {
  const tasks = loadData('tasks') || [];
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    saveData('tasks', tasks);
    renderTasks();
    updateDashboardStats();
  }
}

function deleteTask(id) {
  const tasks = (loadData('tasks') || []).filter(t => t.id !== id);
  saveData('tasks', tasks);
  renderTasks();
  updateDashboardStats();
}

function renderTasks() {
  const activeList = document.getElementById('tasks-active');
  const doneList = document.getElementById('tasks-done');
  if (!activeList || !doneList) return;

  const tasks = loadData('tasks') || [];
  const active = tasks.filter(t => !t.done);
  const done = tasks.filter(t => t.done);

  const renderItem = (t) => `
    <div class="task-item ${t.done ? 'done' : ''}">
      <div class="task-checkbox ${t.done ? 'checked' : ''}" onclick="toggleTask(${t.id})"></div>
      <div class="task-content">
        <div class="task-text">${escHtml(t.text)}</div>
        <div class="task-priority ${t.priority}">${t.priority.toUpperCase()}</div>
      </div>
      <button class="task-delete-btn" onclick="deleteTask(${t.id})">✕</button>
    </div>
  `;

  activeList.innerHTML = active.length ? active.map(renderItem).join('') :
    `<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);letter-spacing:0.1em;padding:12px 0;">All clear.</div>`;

  doneList.innerHTML = done.length ? done.map(renderItem).join('') :
    `<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);letter-spacing:0.1em;padding:12px 0;">Nothing completed yet.</div>`;
}

// ═══════════════════════════════
// UTILITIES
// ═══════════════════════════════

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch { return iso; }
}

function formatDuration(secs) {
  if (!secs) return '0s';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadData(key) {
  try {
    const raw = localStorage.getItem(`eve_${key}`);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveData(key, data) {
  try {
    localStorage.setItem(`eve_${key}`, JSON.stringify(data));
  } catch (e) { console.warn('Storage error:', e); }
}

// ═══════════════════════════════
// BOOT
// ═══════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  initIdle();
});
