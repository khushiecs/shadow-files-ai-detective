import { CASES, CASE_IDS, getCaseById } from './cases/index.js';
import {
  ACHIEVEMENTS,
  DETECTIVE_RANKS,
  computeVerdictScore,
  createDefaultCaseProgress,
  createDefaultState,
  evaluateAchievements,
  getRankForXp,
  isCaseUnlocked,
  loadState,
  saveState
} from './state.js';
import { audio } from './audio.js';
import { renderEvidenceIllustration, renderSuspectPortrait } from './portraits.js';
import { askSherlock, checkAiStatus } from './sherlock.js';

/* =========================================================
   App Runtime State
   ========================================================= */
let appState = loadState();
let currentScreen = 'menu';
let activeTool = 'inspect'; // 'inspect' | 'magnifier' | 'uv'
let evidenceFilter = 'All';
let selectedBoardNode = null;
let lastVerdict = null;
let timerInterval = null;
let accusationDraft = { suspectId: null, motiveId: null, methodId: null, clueIds: [] };
let sherlockOpen = false;
let typewriterHandle = null;

// DOM refs
const screenContainer = document.getElementById('screen-container');
const globalHud = document.getElementById('global-hud');
const hudCasePill = document.getElementById('hud-case-pill');
const hudCaseNum = document.getElementById('hud-case-num');
const hudCaseTitle = document.getElementById('hud-case-title');
const hudCaseNav = document.getElementById('hud-case-nav');
const hudTimer = document.getElementById('hud-timer');
const hudTimerValue = document.getElementById('hud-timer-value');
const hudSherlockBtn = document.getElementById('hud-sherlock-btn');
const hudMuteBtn = document.getElementById('hud-mute-btn');
const navClueCount = document.getElementById('nav-clue-count');
const sherlockDrawer = document.getElementById('sherlock-drawer');
const sherlockMessages = document.getElementById('sherlock-messages');
const sherlockModeBadge = document.getElementById('sherlock-mode-badge');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalDialog = document.getElementById('modal-dialog');
const toastContainer = document.getElementById('toast-container');

/* =========================================================
   Helpers
   ========================================================= */
function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatRichText(text) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function formatTime(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getActiveCase() {
  return getCaseById(appState.activeCaseId || 'case-1');
}

function getProgress(caseId) {
  if (!appState.caseProgress[caseId]) {
    const c = getCaseById(caseId);
    const p = createDefaultCaseProgress(caseId);
    p.currentRoomId = c.rooms[0].id;
    p.selectedSuspectId = c.suspects[0].id;
    appState.caseProgress[caseId] = p;
    saveState(appState);
  }
  return appState.caseProgress[caseId];
}

function toast(message, kind = 'info', icon = '◈') {
  const el = document.createElement('div');
  el.className = `toast ${kind === 'success' ? 'toast-success' : kind === 'danger' ? 'toast-danger' : ''}`;
  el.innerHTML = `<span class="${kind === 'success' ? 'emerald' : kind === 'danger' ? 'crimson' : 'gold'}">${icon}</span><span>${escapeHtml(message)}</span>`;
  toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = '220ms ease';
    setTimeout(() => el.remove(), 240);
  }, 3100);
}

function openModal(html, { maxWidth = '680px' } = {}) {
  modalDialog.style.maxWidth = maxWidth;
  modalDialog.innerHTML = html;
  modalBackdrop.classList.remove('hidden');
}

function closeModal() {
  modalBackdrop.classList.add('hidden');
  modalDialog.innerHTML = '';
}

function stopTypewriter() {
  if (typewriterHandle) {
    clearInterval(typewriterHandle);
    typewriterHandle = null;
  }
}

function checkAndNotifyAchievements() {
  const unlocked = evaluateAchievements(appState);
  if (unlocked.length > 0) {
    saveState(appState);
    unlocked.forEach((a, idx) => {
      setTimeout(() => toast(`Achievement Unlocked: ${a.title}`, 'success', a.icon), idx * 550);
    });
  }
  return unlocked;
}

function applySettings() {
  audio.setSettings(appState.settings);
  document.body.classList.toggle('text-large', appState.settings.textScale === 'large');
  hudMuteBtn.textContent = appState.settings.muted ? '🔇' : '🔊';
  hudMuteBtn.title = appState.settings.muted ? 'Unmute Audio' : 'Mute Audio';
}

/* =========================================================
   Ambient Rain & Dust Particle Canvas
   ========================================================= */
function startParticleCanvas() {
  const canvas = document.getElementById('fx-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  const drops = [];
  const motes = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 65; i++) {
    drops.push({
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      len: 14 + Math.random() * 20,
      speed: 7 + Math.random() * 7,
      alpha: 0.05 + Math.random() * 0.1
    });
  }
  for (let i = 0; i < 34; i++) {
    motes.push({
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      r: 0.9 + Math.random() * 1.9,
      vx: -0.18 + Math.random() * 0.36,
      vy: -0.14 + Math.random() * 0.28,
      alpha: 0.14 + Math.random() * 0.28
    });
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    if (appState.settings.rainEnabled && (currentScreen === 'menu' || currentScreen === 'cases' || currentScreen === 'intro')) {
      ctx.strokeStyle = 'rgba(180, 205, 240, 0.25)';
      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.globalAlpha = d.alpha;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 2.5, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        d.x -= 0.9;
        if (d.y > h) { d.y = -d.len; d.x = Math.random() * (w + 120); }
      }
    }
    ctx.fillStyle = '#f0ca72';
    for (const m of motes) {
      ctx.globalAlpha = m.alpha;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
      m.x += m.vx;
      m.y += m.vy;
      if (m.x < 0) m.x = w;
      if (m.x > w) m.x = 0;
      if (m.y < 0) m.y = h;
      if (m.y > h) m.y = 0;
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* =========================================================
   Timer & HUD Updates
   ========================================================= */
function updateTimerLoop() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const inInvestigation = ['investigation', 'evidence', 'interrogation', 'board', 'accusation'].includes(currentScreen);
    if (inInvestigation && appState.activeCaseId) {
      const p = getProgress(appState.activeCaseId);
      if (!p.solved) {
        p.elapsedMs = (p.elapsedMs || 0) + 1000;
        hudTimerValue.textContent = formatTime(p.elapsedMs / 1000);
        if (Math.floor(p.elapsedMs / 1000) % 10 === 0) saveState(appState);
      }
    }
  }, 1000);
}

function updateHud() {
  const inMenu = currentScreen === 'menu';
  const inCase = ['investigation', 'evidence', 'interrogation', 'board', 'accusation'].includes(currentScreen);
  globalHud.classList.toggle('hidden', inMenu);
  hudCasePill.classList.toggle('hidden', !inCase && currentScreen !== 'intro' && currentScreen !== 'result');
  hudCaseNav.classList.toggle('hidden', !inCase);
  hudTimer.classList.toggle('hidden', !inCase);
  hudSherlockBtn.classList.toggle('hidden', !inCase);

  if (appState.activeCaseId) {
    const c = getActiveCase();
    const p = getProgress(c.id);
    hudCaseNum.textContent = `CASE ${c.number}`;
    hudCaseTitle.textContent = c.title;
    navClueCount.textContent = String(p.collectedClues.length);
    hudTimerValue.textContent = formatTime((p.elapsedMs || 0) / 1000);
  }

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.screen === currentScreen);
  });

  if (!inCase && sherlockOpen) {
    sherlockOpen = false;
    sherlockDrawer.classList.add('hidden');
  }
}

/* =========================================================
   Navigation Controller
   ========================================================= */
function navigate(screen, { playSfx = true } = {}) {
  stopTypewriter();
  if (playSfx) audio.playTransition();
  currentScreen = screen;
  selectedBoardNode = null;
  updateHud();

  switch (screen) {
    case 'menu': renderMenu(); break;
    case 'cases': renderCases(); break;
    case 'profile': renderProfile(); break;
    case 'achievements': renderAchievements(); break;
    case 'intro': renderCaseIntro(); break;
    case 'investigation': renderInvestigation(); break;
    case 'evidence': renderEvidence(); break;
    case 'interrogation': renderInterrogation(); break;
    case 'board': renderBoard(); break;
    case 'accusation': renderAccusation(); break;
    case 'result': renderResult(); break;
    default: renderMenu();
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function startCase(caseId, { reset = false } = {}) {
  if (reset || !appState.caseProgress[caseId]) {
    const c = getCaseById(caseId);
    const p = createDefaultCaseProgress(caseId);
    p.currentRoomId = c.rooms[0].id;
    p.selectedSuspectId = c.suspects[0].id;
    appState.caseProgress[caseId] = p;
  }
  appState.activeCaseId = caseId;
  accusationDraft = { suspectId: null, motiveId: null, methodId: null, clueIds: [] };
  saveState(appState);
  navigate('intro');
}

/* =========================================================
   Screen 1: Main Menu
   ========================================================= */
function renderMenu() {
  const hasContinue = Boolean(appState.activeCaseId && appState.caseProgress[appState.activeCaseId] && !appState.caseProgress[appState.activeCaseId].solved);
  const continueCase = hasContinue ? getCaseById(appState.activeCaseId) : null;
  const rank = getRankForXp(appState.profile.xp);

  screenContainer.innerHTML = `
    <div class="menu-screen">
      <div class="menu-bg" style="background-image: url('./assets/hero_bg.jpg')"></div>
      <div class="menu-vignette"></div>

      <div class="menu-content">
        <div class="menu-kicker"><span>◈</span><span>Interactive AI Mystery</span></div>
        <h1 class="menu-title">SHADOW<br/>FILES</h1>
        <div class="menu-subtitle-line">The AI Detective</div>
        <p class="menu-tagline">
          Five sealed crime dossiers. One ruthless mind behind every lie. Explore atmospheric crime scenes, expose false alibis, connect the red yarn, and solve each mystery alongside SHERLOCK AI.
        </p>

        <div class="menu-nav-list">
          <button class="menu-btn menu-btn-primary" id="btn-menu-start" type="button">
            <span>Start New Investigation</span><span>→</span>
          </button>
          <button class="menu-btn menu-btn-continue" id="btn-menu-continue" type="button" ${hasContinue ? '' : 'disabled'}>
            <span>${hasContinue ? `Continue: Case ${continueCase.number} — ${escapeHtml(continueCase.title)}` : 'Continue Investigation (No Active File)'}</span>
            <span>${hasContinue ? '▸' : '—'}</span>
          </button>
          <button class="menu-btn" id="btn-menu-cases" type="button"><span>Case Files</span><span class="gold">${appState.stats.casesSolved}/5</span></button>
          <button class="menu-btn" id="btn-menu-profile" type="button"><span>Detective Profile</span><span>◈</span></button>
          <button class="menu-btn" id="btn-menu-achievements" type="button"><span>Achievements</span><span>${Object.keys(appState.achievements).length}/${ACHIEVEMENTS.length}</span></button>
          <button class="menu-btn" id="btn-menu-settings" type="button"><span>Settings</span><span>⚙</span></button>
          <button class="menu-btn" id="btn-menu-howto" type="button"><span>How to Play</span><span>?</span></button>
          <button class="menu-btn" id="btn-menu-audio" type="button"><span>${appState.settings.muted ? 'Audio: Muted' : 'Audio: Live'}</span><span>${appState.settings.muted ? '🔇' : '🔊'}</span></button>
        </div>
      </div>

      <div class="menu-footer-badge">
        <div>
          <div class="menu-badge-rank">${rank.current.icon} ${rank.current.name}</div>
          <div class="menu-badge-meta">${escapeHtml(appState.profile.name)} · ${appState.profile.xp} XP · BADGE ${escapeHtml(appState.profile.badge)}</div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-menu-start').onclick = () => {
    audio.init();
    audio.playClick();
    // Pick first unsolved unlocked case, or Case 1
    const nextUnsolved = CASES.find(c => !appState.completedCases[c.id] && isCaseUnlocked(appState, c.id, CASE_IDS));
    startCase((nextUnsolved || CASES[0]).id, { reset: true });
  };
  document.getElementById('btn-menu-continue').onclick = () => {
    if (!hasContinue) return;
    audio.init();
    navigate('investigation');
  };
  document.getElementById('btn-menu-cases').onclick = () => { audio.init(); navigate('cases'); };
  document.getElementById('btn-menu-profile').onclick = () => { audio.init(); navigate('profile'); };
  document.getElementById('btn-menu-achievements').onclick = () => { audio.init(); navigate('achievements'); };
  document.getElementById('btn-menu-settings').onclick = () => { audio.init(); openSettingsModal(); };
  document.getElementById('btn-menu-howto').onclick = () => { audio.init(); openHowToModal(); };
  document.getElementById('btn-menu-audio').onclick = () => {
    audio.init();
    appState.settings.muted = !appState.settings.muted;
    saveState(appState);
    applySettings();
    renderMenu();
  };
}

/* =========================================================
   Screen 2: Detective Profile
   ========================================================= */
function renderProfile() {
  const rank = getRankForXp(appState.profile.xp);
  const recent = appState.history.slice(0, 8);

  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="section-header">
        <div>
          <span class="eyebrow">Personnel Dossier</span>
          <h1 class="page-title">${escapeHtml(appState.profile.name)}</h1>
          <p class="page-subtitle">Badge <span class="mono gold">${escapeHtml(appState.profile.badge)}</span> · Currently holding rank of <strong class="gold">${rank.current.name}</strong>.</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="btn btn-ghost" id="btn-edit-name" type="button">Edit Name</button>
          <button class="btn btn-gold" id="btn-profile-cases" type="button">Open Case Files</button>
        </div>
      </div>

      <div class="card card-gold" style="padding:22px; margin-bottom:22px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="chip chip-gold">${rank.current.icon} ${rank.current.name}</span>
            <p class="muted" style="margin:8px 0 0; font-size:0.86rem;">
              ${rank.next ? `${rank.next.minXp - appState.profile.xp} XP required for ${rank.next.name}.` : 'Maximum detective rank attained.'}
            </p>
          </div>
          <div class="mono gold" style="font-size:1.4rem; font-weight:700;">${appState.profile.xp} XP</div>
        </div>
        <div class="xp-track"><div class="xp-fill" style="width:${rank.pct}%"></div></div>
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:14px;">
          ${DETECTIVE_RANKS.map(r => `
            <span class="chip ${appState.profile.xp >= r.minXp ? 'chip-gold' : ''}">${r.icon} ${r.name}</span>
          `).join('')}
        </div>
      </div>

      <div class="profile-stats-grid">
        <div class="card stat-tile"><span class="eyebrow">Cases Solved</span><div class="stat-value">${appState.stats.casesSolved}/5</div></div>
        <div class="card stat-tile"><span class="eyebrow">Clues Found</span><div class="stat-value">${appState.stats.cluesCollected}</div></div>
        <div class="card stat-tile"><span class="eyebrow">Contradictions</span><div class="stat-value">${appState.stats.contradictions}</div></div>
        <div class="card stat-tile"><span class="eyebrow">Links Verified</span><div class="stat-value">${appState.stats.linksVerified}</div></div>
        <div class="card stat-tile"><span class="eyebrow">Best Score</span><div class="stat-value">${appState.stats.bestScore}</div></div>
        <div class="card stat-tile"><span class="eyebrow">Fastest Solve</span><div class="stat-value">${appState.stats.fastestSolveSec != null ? formatTime(appState.stats.fastestSolveSec) : '—'}</div></div>
      </div>

      <div class="card" style="padding:22px;">
        <h3 style="margin-bottom:12px;">Closed Case Log</h3>
        ${recent.length === 0 ? `<p class="muted" style="margin:0;">No verdicts recorded yet. Close your first Shadow File to build your service history.</p>` : `
          <table class="score-table">
            ${recent.map(entry => `
              <tr>
                <td><strong>${escapeHtml(entry.caseTitle)}</strong><br/><span class="muted mono" style="font-size:0.74rem;">${new Date(entry.solvedAt).toLocaleString()}</span></td>
                <td><span class="chip ${entry.solved ? 'chip-emerald' : 'chip-crimson'}">${entry.solved ? `SOLVED · ${entry.rating}` : 'WRONG ACCUSATION'}</span></td>
                <td class="gold">${entry.score} pts</td>
              </tr>
            `).join('')}
          </table>
        `}
      </div>
    </div>
  `;

  document.getElementById('btn-profile-cases').onclick = () => navigate('cases');
  document.getElementById('btn-edit-name').onclick = () => {
    openModal(`
      <div class="modal-header">
        <div><span class="eyebrow">Credentials</span><h2>Update Detective Name</h2></div>
        <button class="icon-close" id="m-close" type="button">✕</button>
      </div>
      <form id="name-form" style="display:flex; flex-direction:column; gap:14px;">
        <input id="name-input" type="text" maxlength="28" value="${escapeHtml(appState.profile.name)}" style="padding:12px; border-radius:8px; background:rgba(255,255,255,0.06); border:1px solid var(--gold-border); color:var(--text-primary); font-size:1rem;" />
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button class="btn btn-ghost" type="button" id="m-cancel">Cancel</button>
          <button class="btn btn-gold" type="submit">Save Badge</button>
        </div>
      </form>
    `, { maxWidth: '420px' });
    document.getElementById('m-close').onclick = closeModal;
    document.getElementById('m-cancel').onclick = closeModal;
    document.getElementById('name-form').onsubmit = e => {
      e.preventDefault();
      const val = document.getElementById('name-input').value.trim();
      if (val) {
        appState.profile.name = val;
        saveState(appState);
        toast('Detective badge updated.', 'success');
      }
      closeModal();
      renderProfile();
    };
  };
}

/* =========================================================
   Screen 3: Case Selection (Case Files)
   ========================================================= */
function renderCases() {
  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="section-header">
        <div>
          <span class="eyebrow">Classified Archive</span>
          <h1 class="page-title">Case Files</h1>
          <p class="page-subtitle">Five independent noir mysteries. Solve each dossier to unlock the next — or enable Unlock All Cases inside Settings.</p>
        </div>
        <button class="btn btn-ghost" id="btn-cases-settings" type="button">Unlock Settings</button>
      </div>

      <div class="cases-grid">
        ${CASES.map(c => {
          const unlocked = isCaseUnlocked(appState, c.id, CASE_IDS);
          const done = appState.completedCases[c.id];
          const prog = appState.caseProgress[c.id];
          const hasInProgress = prog && !done && (prog.collectedClues.length > 0 || prog.inspectedHotspots.length > 0);
          return `
            <article class="case-card ${unlocked ? '' : 'locked'}">
              <div class="case-card-thumb" style="background-image:url('${c.bgImage}')">
                <div class="case-card-top">
                  <span class="chip chip-gold">FILE ${c.number}</span>
                  ${done ? `<span class="chip chip-emerald">SOLVED · ${done.rating}</span>` : unlocked ? (hasInProgress ? `<span class="chip chip-cyan">IN PROGRESS</span>` : `<span class="chip">OPEN</span>`) : `<span class="chip chip-crimson">🔒 LOCKED</span>`}
                </div>
              </div>
              <div class="case-card-body">
                <h2 class="case-card-title">${escapeHtml(c.title)}</h2>
                <div class="case-card-meta">
                  <span>◎ ${escapeHtml(c.location)}</span>
                  <span>◷ ${c.estimatedTime}</span>
                </div>
                <p class="case-card-desc">${escapeHtml(c.subtitle)}</p>
                <div class="case-card-footer">
                  <div>
                    <div class="stars">${'★'.repeat(c.difficulty)}${'☆'.repeat(4 - c.difficulty)}</div>
                    <span class="muted mono" style="font-size:0.7rem;">${c.difficultyLabel}${done ? ` · BEST ${done.score}` : ''}</span>
                  </div>
                  <div style="display:flex; gap:8px;">
                    ${unlocked && hasInProgress ? `<button class="btn btn-ghost btn-sm" data-replay-case="${c.id}" type="button">Restart</button>` : ''}
                    <button class="btn ${unlocked ? 'btn-gold' : 'btn-ghost'} btn-sm" data-open-case="${c.id}" type="button" ${unlocked ? '' : 'disabled'}>
                      ${!unlocked ? 'Locked' : done ? 'Replay' : hasInProgress ? 'Resume' : 'Open File'}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `;

  document.getElementById('btn-cases-settings').onclick = openSettingsModal;
  screenContainer.querySelectorAll('[data-open-case]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.openCase;
      const done = appState.completedCases[id];
      const prog = appState.caseProgress[id];
      if (prog && !done && (prog.collectedClues.length > 0 || prog.inspectedHotspots.length > 0)) {
        appState.activeCaseId = id;
        saveState(appState);
        navigate('investigation');
      } else {
        startCase(id, { reset: true });
      }
    };
  });
  screenContainer.querySelectorAll('[data-replay-case]').forEach(btn => {
    btn.onclick = () => startCase(btn.dataset.replayCase, { reset: true });
  });
}

/* =========================================================
   Screen 4: Case Introduction
   ========================================================= */
function renderCaseIntro() {
  const c = getActiveCase();
  const fullStory = c.briefing.join('\n\n');

  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="intro-layout">
        <div class="intro-hero" style="background-image:url('${c.bgImage}')">
          <div class="intro-hero-content">
            <span class="chip chip-gold" style="margin-bottom:12px;">CASE ${c.number} · ${escapeHtml(c.location)}</span>
            <h1 class="page-title" style="font-size:clamp(2rem,3.6vw,3rem);">${escapeHtml(c.title)}</h1>
            <div class="mono muted" style="font-size:0.8rem; margin:8px 0 18px;">${escapeHtml(c.date)} · ${c.rooms.length} Locations · ${c.clues.length} Evidence Items</div>
            <div class="intro-story" id="intro-story-text"></div>
            <div style="display:flex; gap:12px; margin-top:22px; flex-wrap:wrap;">
              <button class="btn btn-gold btn-lg" id="btn-begin-investigation" type="button">Begin Investigation →</button>
              <button class="btn btn-ghost" id="btn-intro-back" type="button">Back to Case Files</button>
            </div>
          </div>
        </div>

        <aside class="intro-sidebar">
          <div class="card intro-panel">
            <span class="eyebrow">Primary Subject</span>
            <h3 style="margin-top:4px;">${escapeHtml(c.victim.name)}</h3>
            <p class="muted" style="font-size:0.84rem; margin:2px 0 8px;">${escapeHtml(c.victim.role)}</p>
            <p style="margin:0; font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(c.victim.note)}</p>
          </div>
          <div class="card intro-panel card-gold">
            <span class="eyebrow">Mission Objective</span>
            <p style="margin:6px 0 0; font-size:0.9rem;">${escapeHtml(c.objective)}</p>
          </div>
          <div class="card intro-panel" style="flex:1;">
            <span class="eyebrow">Persons of Interest (${c.suspects.length})</span>
            <div class="intro-suspect-mini-grid">
              ${c.suspects.map(s => `
                <div class="intro-suspect-mini">
                  ${renderSuspectPortrait(s, { size: 44 })}
                  <div><strong>${escapeHtml(s.name)}</strong><span>${escapeHtml(s.role)}</span></div>
                </div>
              `).join('')}
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  const storyEl = document.getElementById('intro-story-text');
  if (appState.settings.typewriter) {
    let i = 0;
    const renderStory = (text) => {
      storyEl.innerHTML = text.split('\n\n').map(p => `<p>${escapeHtml(p)}</p>`).join('');
    };
    typewriterHandle = setInterval(() => {
      i += 4;
      if (i >= fullStory.length) {
        renderStory(fullStory);
        stopTypewriter();
        return;
      }
      renderStory(fullStory.slice(0, i));
      if (i % 12 === 0) audio.playTypeTick();
    }, 18);
    storyEl.onclick = () => {
      stopTypewriter();
      renderStory(fullStory);
    };
  } else {
    storyEl.innerHTML = c.briefing.map(p => `<p>${escapeHtml(p)}</p>`).join('');
  }

  document.getElementById('btn-begin-investigation').onclick = () => {
    stopTypewriter();
    navigate('investigation');
  };
  document.getElementById('btn-intro-back').onclick = () => {
    stopTypewriter();
    navigate('cases');
  };
}

/* =========================================================
   Screen 5: Interactive Investigation Environment
   ========================================================= */
function renderInvestigation() {
  const c = getActiveCase();
  const p = getProgress(c.id);
  const room = c.rooms.find(r => r.id === p.currentRoomId) || c.rooms[0];
  p.currentRoomId = room.id;

  const roomCollected = room.hotspots.filter(h => h.clueId && p.collectedClues.includes(h.clueId)).length;
  const roomTotalClues = room.hotspots.filter(h => h.clueId).length;

  screenContainer.innerHTML = `
    <div class="investigation-shell">
      <div class="scene-topbar">
        <div class="room-tabs">
          ${c.rooms.map(r => {
            const total = r.hotspots.filter(h => h.clueId).length;
            const found = r.hotspots.filter(h => h.clueId && p.collectedClues.includes(h.clueId)).length;
            return `
              <button class="room-tab ${r.id === room.id ? 'active' : ''}" data-room-id="${r.id}" type="button">
                <span class="room-dot ${found >= total ? 'done' : ''}"></span>
                <span>${escapeHtml(r.name)}</span>
                <span class="mono muted" style="font-size:0.74rem;">${found}/${total}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="scene-tools">
          <button class="tool-btn ${activeTool === 'inspect' ? 'active' : ''}" data-tool="inspect" type="button">◎ Inspect</button>
          <button class="tool-btn ${activeTool === 'magnifier' ? 'active' : ''}" data-tool="magnifier" type="button">⌕ Magnifier</button>
          <button class="tool-btn ${activeTool === 'uv' ? 'uv-active' : ''}" data-tool="uv" type="button">✦ UV Light</button>
          <button class="btn btn-ghost btn-sm" id="btn-scene-interrogate" type="button">Interrogate Suspects →</button>
        </div>
      </div>

      <div class="scene-stage ${activeTool === 'magnifier' ? 'tool-magnifier' : activeTool === 'uv' ? 'tool-uv' : ''}" id="scene-stage">
        <div class="scene-backdrop" id="scene-backdrop" style="background-image:url('${room.image}')"></div>
        <div class="scene-tint" style="background:${room.tint};"></div>
        <div class="scene-spotlight"></div>

        ${room.hotspots.map(h => {
          const isCollected = Boolean(h.clueId && p.collectedClues.includes(h.clueId));
          const isInspected = p.inspectedHotspots.includes(h.id);
          return `
            <button
              class="hotspot ${isCollected ? 'collected' : ''} ${isInspected ? 'inspected' : ''}"
              style="left:${h.x}%; top:${h.y}%;"
              data-hotspot-id="${h.id}"
              type="button"
              title="Inspect ${escapeHtml(h.label)}"
            >
              <span class="hotspot-ring">${isCollected ? '✓' : h.icon}</span>
              <span class="hotspot-label">${escapeHtml(h.label)}</span>
            </button>
          `;
        }).join('')}

        <div class="scene-caption-bar">
          <div>
            <strong class="gold" style="font-family:var(--font-display); letter-spacing:0.06em;">${escapeHtml(room.name)}</strong>
            <p>${escapeHtml(room.atmosphere)}</p>
          </div>
          <div class="scene-progress-stats">
            <span>ROOM ${roomCollected}/${roomTotalClues}</span>
            <span>TOTAL ${p.collectedClues.length}/${c.clues.length}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Parallax + spotlight tracking
  const stage = document.getElementById('scene-stage');
  const backdrop = document.getElementById('scene-backdrop');
  stage.addEventListener('mousemove', e => {
    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    stage.style.setProperty('--mx', `${px * 100}%`);
    stage.style.setProperty('--my', `${py * 100}%`);
    backdrop.style.transform = `translate3d(${(0.5 - px) * 14}px, ${(0.5 - py) * 10}px, 0) scale(1.03)`;
  });

  // Room switching
  screenContainer.querySelectorAll('[data-room-id]').forEach(btn => {
    btn.onclick = () => {
      audio.playTransition();
      p.currentRoomId = btn.dataset.roomId;
      saveState(appState);
      renderInvestigation();
    };
  });

  // Tool toggles
  screenContainer.querySelectorAll('[data-tool]').forEach(btn => {
    btn.onclick = () => {
      activeTool = btn.dataset.tool;
      if (activeTool === 'uv') audio.playUvToggle();
      else audio.playClick();
      renderInvestigation();
    };
  });

  document.getElementById('btn-scene-interrogate').onclick = () => navigate('interrogation');

  // Hotspots
  screenContainer.querySelectorAll('[data-hotspot-id]').forEach(btn => {
    btn.onclick = () => {
      const h = room.hotspots.find(x => x.id === btn.dataset.hotspotId);
      if (h) openHotspotModal(c, p, h);
    };
  });
}

function openHotspotModal(caseData, progress, hotspot) {
  audio.playInspect();
  if (!progress.inspectedHotspots.includes(hotspot.id)) {
    progress.inspectedHotspots.push(hotspot.id);
    saveState(appState);
  }

  let modalZoomed = activeTool === 'magnifier';
  let modalUv = activeTool === 'uv' || progress.uvRevealedHotspots.includes(hotspot.id);
  const alreadyCollected = Boolean(hotspot.clueId && progress.collectedClues.includes(hotspot.clueId));
  const linkedClue = hotspot.clueId ? caseData.clues.find(c => c.id === hotspot.clueId) : null;

  function drawModal() {
    if (modalUv && !progress.uvRevealedHotspots.includes(hotspot.id)) {
      progress.uvRevealedHotspots.push(hotspot.id);
      saveState(appState);
    }

    openModal(`
      <div class="modal-header">
        <div>
          <span class="chip ${linkedClue ? 'chip-gold' : ''}">${linkedClue ? 'POTENTIAL EVIDENCE' : 'OBSERVATION'}</span>
          <h2 style="margin-top:8px;">${escapeHtml(hotspot.title)}</h2>
        </div>
        <button class="icon-close" id="m-close" type="button">✕</button>
      </div>

      ${renderEvidenceIllustration(hotspot, { uvActive: modalUv, zoomed: modalZoomed })}

      <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
        <button class="btn btn-ghost btn-sm" id="m-toggle-zoom" type="button">${modalZoomed ? 'Reset Zoom' : '⌕ Zoom In'}</button>
        <button class="btn btn-ghost btn-sm" id="m-toggle-uv" type="button" style="${modalUv ? 'border-color:var(--violet); color:#e2d7ff;' : ''}">${modalUv ? 'UV Active' : '✦ Run UV Scan'}</button>
      </div>

      <p style="margin:14px 0 8px; color:#f2f3f7; font-weight:500;">${escapeHtml(hotspot.summary)}</p>
      <p style="margin:0; color:var(--text-secondary); font-size:0.92rem;">${escapeHtml(hotspot.detail)}</p>

      ${modalUv ? `<div class="inspect-uv-box"><strong class="mono" style="font-size:0.74rem; letter-spacing:0.1em;">UV FORENSIC READOUT:</strong><br/>${escapeHtml(hotspot.uvHint)}</div>` : `<p class="muted" style="font-size:0.8rem; margin-top:12px;">Tip: Click <strong>Run UV Scan</strong> to reveal latent traces, ink, or smudges.</p>`}

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; gap:12px; flex-wrap:wrap;">
        <button class="btn btn-ghost" id="m-close-2" type="button">Close</button>
        ${linkedClue ? `
          <button class="btn ${alreadyCollected ? 'btn-ghost' : 'btn-gold'}" id="m-collect" type="button" ${alreadyCollected ? 'disabled' : ''}>
            ${alreadyCollected ? '✓ Collected in Evidence Locker' : '◆ Collect Evidence (+60 pts)'}
          </button>
        ` : `<span class="chip">Logged in Field Notes</span>`}
      </div>
    `);

    document.getElementById('m-close').onclick = () => { closeModal(); renderInvestigation(); };
    document.getElementById('m-close-2').onclick = () => { closeModal(); renderInvestigation(); };
    document.getElementById('m-toggle-zoom').onclick = () => {
      audio.playClick();
      modalZoomed = !modalZoomed;
      drawModal();
    };
    document.getElementById('m-toggle-uv').onclick = () => {
      audio.playUvToggle();
      modalUv = !modalUv;
      drawModal();
    };
    const collectBtn = document.getElementById('m-collect');
    if (collectBtn && linkedClue && !alreadyCollected) {
      collectBtn.onclick = () => {
        audio.playCollect();
        progress.collectedClues.push(linkedClue.id);
        appState.stats.cluesCollected++;
        saveState(appState);
        updateHud();
        checkAndNotifyAchievements();
        toast(`Evidence collected: ${linkedClue.title}`, 'success', '◆');
        closeModal();
        renderInvestigation();
      };
    }
  }
  drawModal();
}

/* =========================================================
   Screen 6: Evidence Collection Locker
   ========================================================= */
function renderEvidence() {
  const c = getActiveCase();
  const p = getProgress(c.id);
  const collected = c.clues.filter(cl => p.collectedClues.includes(cl.id));
  const categories = ['All', 'Physical', 'Document', 'Forensic', 'Digital'];
  const filtered = evidenceFilter === 'All' ? collected : collected.filter(x => x.category === evidenceFilter);

  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="section-header">
        <div>
          <span class="eyebrow">Forensic Evidence Locker</span>
          <h1 class="page-title">Collected Evidence</h1>
          <p class="page-subtitle">${collected.length} of ${c.clues.length} items recovered in <strong>${escapeHtml(c.title)}</strong>. Run lab analysis on collected items for bonus insight and points.</p>
        </div>
        <button class="btn btn-gold" id="btn-ev-board" type="button">Open Evidence Board →</button>
      </div>

      <div class="filter-bar">
        ${categories.map(cat => `
          <button class="btn btn-sm ${evidenceFilter === cat ? 'btn-gold' : 'btn-ghost'}" data-filter="${cat}" type="button">${cat}</button>
        `).join('')}
      </div>

      ${filtered.length === 0 ? `
        <div class="card" style="padding:36px; text-align:center;">
          <h3 class="muted">No evidence items in this category yet.</h3>
          <p class="muted" style="margin:8px 0 18px;">Explore each room inside the crime scene and inspect highlighted objects with UV Light.</p>
          <button class="btn btn-gold" id="btn-back-scene" type="button">Return to Crime Scene</button>
        </div>
      ` : `
        <div class="evidence-grid">
          ${filtered.map(cl => {
            const analyzed = p.analyzedClues.includes(cl.id);
            const room = c.rooms.find(r => r.id === cl.roomId);
            return `
              <article class="card evidence-card ${cl.critical ? 'card-gold' : ''}">
                ${renderEvidenceIllustration(cl, { uvActive: analyzed })}
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <span class="chip ${cl.critical ? 'chip-gold' : ''}">${cl.category}</span>
                  <span class="mono muted" style="font-size:0.7rem;">${escapeHtml(room?.shortName || '')}</span>
                </div>
                <h3>${escapeHtml(cl.title)}</h3>
                <p style="margin:0; font-size:0.86rem; color:var(--text-secondary); flex:1;">${escapeHtml(cl.summary)}</p>
                ${analyzed ? `<div class="evidence-lab-box"><strong>LAB RESULT:</strong> ${escapeHtml(cl.labNote)}</div>` : ''}
                <div style="display:flex; gap:8px; margin-top:4px;">
                  <button class="btn ${analyzed ? 'btn-ghost' : 'btn-gold'} btn-sm" data-analyze-id="${cl.id}" type="button" ${analyzed ? 'disabled' : ''}>
                    ${analyzed ? '✓ Analyzed' : 'Lab Analysis (+35)'}
                  </button>
                  <button class="btn btn-ghost btn-sm" data-ask-clue="${escapeHtml(cl.title)}" type="button">Ask AI</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;

  document.getElementById('btn-ev-board').onclick = () => navigate('board');
  const backScene = document.getElementById('btn-back-scene');
  if (backScene) backScene.onclick = () => navigate('investigation');

  screenContainer.querySelectorAll('[data-filter]').forEach(btn => {
    btn.onclick = () => {
      audio.playClick();
      evidenceFilter = btn.dataset.filter;
      renderEvidence();
    };
  });
  screenContainer.querySelectorAll('[data-analyze-id]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.analyzeId;
      if (!p.analyzedClues.includes(id)) {
        audio.playUvToggle();
        p.analyzedClues.push(id);
        saveState(appState);
        toast('Forensic lab report completed (+35 pts).', 'success', '✦');
        renderEvidence();
      }
    };
  });
  screenContainer.querySelectorAll('[data-ask-clue]').forEach(btn => {
    btn.onclick = () => openSherlockAndAsk(`Explain the significance of the clue "${btn.dataset.askClue}".`);
  });
}

/* =========================================================
   Screen 7: Suspect Interrogation
   ========================================================= */
function renderInterrogation() {
  const c = getActiveCase();
  const p = getProgress(c.id);
  const suspect = c.suspects.find(s => s.id === p.selectedSuspectId) || c.suspects[0];
  p.selectedSuspectId = suspect.id;
  if (!p.askedQuestions[suspect.id]) p.askedQuestions[suspect.id] = [];
  if (typeof p.suspectStress[suspect.id] !== 'number') p.suspectStress[suspect.id] = 18;
  if (!p.chatHistory) p.chatHistory = [];

  const transcript = p.chatHistory.filter(m => m.suspectId === suspect.id);
  const stress = Math.min(100, p.suspectStress[suspect.id]);
  const secretUnlocked = p.unlockedSecrets.includes(suspect.id);
  const collectedClues = c.clues.filter(cl => p.collectedClues.includes(cl.id));

  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="section-header">
        <div>
          <span class="eyebrow">Interrogation Room</span>
          <h1 class="page-title">Suspect Interviews</h1>
          <p class="page-subtitle">Ask probing questions, unlock evidence-based lines, and <strong>Present Evidence</strong> directly to expose contradictions.</p>
        </div>
        <button class="btn btn-gold" id="btn-int-board" type="button">Evidence Board →</button>
      </div>

      <div class="suspect-strip">
        ${c.suspects.map(s => {
          const exposed = p.exposedContradictions.some(key => key.startsWith(`${s.id}:`));
          return `
            <button class="suspect-card-btn ${s.id === suspect.id ? 'active' : ''}" data-suspect-id="${s.id}" type="button">
              ${renderSuspectPortrait(s, { size: 58 })}
              <div>
                <strong>${escapeHtml(s.name)}</strong>
                <span>${escapeHtml(s.role)}</span>
                ${exposed ? `<span class="crimson mono" style="font-size:0.66rem; margin-top:2px;">⚡ LIE EXPOSED</span>` : ''}
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="interrogation-grid">
        <aside class="card interrogation-profile">
          <div class="interrogation-portrait-wrap">
            ${renderSuspectPortrait(suspect, { size: 106 })}
            <div>
              <h2 style="font-size:1.18rem;">${escapeHtml(suspect.name)}</h2>
              <div class="gold mono" style="font-size:0.75rem; margin-top:3px;">${escapeHtml(suspect.role)} · Age ${suspect.age}</div>
              <div class="stress-wrap">
                <div class="stress-label-row"><span>STRESS</span><span>${stress}%</span></div>
                <div class="stress-bar"><div class="stress-fill" style="width:${stress}%"></div></div>
              </div>
            </div>
          </div>

          <div class="dossier-field"><label>Personality</label><p>${escapeHtml(suspect.personality)}</p></div>
          <div class="dossier-field"><label>Relationship</label><p>${escapeHtml(suspect.relationship)}</p></div>
          <div class="dossier-field"><label>Suspected Motive</label><p>${escapeHtml(suspect.motive)}</p></div>
          <div class="dossier-field"><label>Claimed Alibi</label><p>"${escapeHtml(suspect.alibi)}"</p></div>
          ${secretUnlocked ? `<div class="secret-revealed-box"><strong>UNCOVERED SECRET:</strong><br/>${escapeHtml(suspect.secretNote)}</div>` : ''}
        </aside>

        <section class="card interrogation-room" id="int-room-panel">
          <div class="transcript-box" id="int-transcript">
            ${transcript.length === 0 ? `<p class="muted" style="margin:auto; text-align:center;">Choose a question below to begin questioning ${escapeHtml(suspect.name)}, or present collected evidence to confront their alibi.</p>` : transcript.map(m => `
              <div class="chat-bubble ${m.speaker === 'detective' ? 'chat-detective' : m.contradiction ? 'chat-contradiction' : 'chat-suspect'}">
                <div class="mono" style="font-size:0.66rem; opacity:0.7; margin-bottom:3px;">${m.speaker === 'detective' ? escapeHtml(appState.profile.name.toUpperCase()) : escapeHtml(suspect.name.toUpperCase())}${m.contradiction ? ' · ⚡ CONTRADICTION' : ''}</div>
                ${escapeHtml(m.text)}
              </div>
            `).join('')}
          </div>

          <div>
            <span class="eyebrow">Interrogation Questions</span>
            <div class="question-list" style="margin-top:8px;">
              ${suspect.questions.map(q => {
                const locked = q.requiresClue && !p.collectedClues.includes(q.requiresClue);
                const asked = p.askedQuestions[suspect.id].includes(q.id);
                if (locked) {
                  return `<button class="question-btn" disabled type="button" style="opacity:0.42;"><span>🔒 Locked Follow-Up</span><span class="muted mono" style="font-size:0.7rem;">Find supporting evidence first</span></button>`;
                }
                return `
                  <button class="question-btn ${asked ? 'asked' : ''}" data-q-id="${q.id}" type="button">
                    <span>${asked ? '✓ ' : ''}${escapeHtml(q.label)}</span>
                    ${q.requiresClue ? `<span class="gold mono" style="font-size:0.68rem;">EVIDENCE LINE</span>` : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="present-strip">
            <span class="eyebrow">Present Evidence (Expose Lies)</span>
            ${collectedClues.length === 0 ? `<p class="muted" style="font-size:0.84rem; margin:6px 0 0;">Collect clues inside the crime scene first to confront suspects.</p>` : `
              <div class="present-chips">
                ${collectedClues.map(cl => {
                  const exposedKey = `${suspect.id}:${cl.id}`;
                  const already = p.exposedContradictions.includes(exposedKey);
                  return `<button class="btn btn-sm ${already ? 'btn-danger' : 'btn-ghost'}" data-present-clue="${cl.id}" type="button">${already ? '⚡ ' : '◆ '}${escapeHtml(cl.title)}</button>`;
                }).join('')}
              </div>
            `}
          </div>
        </section>
      </div>
    </div>
  `;

  const tBox = document.getElementById('int-transcript');
  tBox.scrollTop = tBox.scrollHeight;

  document.getElementById('btn-int-board').onclick = () => navigate('board');

  screenContainer.querySelectorAll('[data-suspect-id]').forEach(btn => {
    btn.onclick = () => {
      audio.playClick();
      p.selectedSuspectId = btn.dataset.suspectId;
      saveState(appState);
      renderInterrogation();
    };
  });

  screenContainer.querySelectorAll('[data-q-id]').forEach(btn => {
    btn.onclick = () => {
      const q = suspect.questions.find(x => x.id === btn.dataset.qId);
      if (!q) return;
      audio.playInspect();
      if (!p.askedQuestions[suspect.id].includes(q.id)) {
        p.askedQuestions[suspect.id].push(q.id);
        appState.stats.smartQuestions++;
      }
      if (q.tone === 'nervous' || q.tone === 'stressed' || q.tone === 'angry') {
        p.suspectStress[suspect.id] = Math.min(100, (p.suspectStress[suspect.id] || 18) + 12);
      }
      p.chatHistory.push({ suspectId: suspect.id, speaker: 'detective', text: q.label });
      p.chatHistory.push({ suspectId: suspect.id, speaker: 'suspect', text: q.text, contradiction: false });
      saveState(appState);
      renderInterrogation();
    };
  });

  screenContainer.querySelectorAll('[data-present-clue]').forEach(btn => {
    btn.onclick = () => {
      const clueId = btn.dataset.presentClue;
      const clue = c.clues.find(cl => cl.id === clueId);
      const reaction = suspect.presentReactions?.[clueId] || suspect.presentReactions?.default;
      if (!clue || !reaction) return;

      const key = `${suspect.id}:${clueId}`;
      const firstExpose = reaction.contradiction && !p.exposedContradictions.includes(key);

      p.chatHistory.push({ suspectId: suspect.id, speaker: 'detective', text: `[Presented Evidence: ${clue.title}]` });
      p.chatHistory.push({ suspectId: suspect.id, speaker: 'suspect', text: reaction.reply, contradiction: Boolean(reaction.contradiction) });
      p.suspectStress[suspect.id] = Math.min(100, (p.suspectStress[suspect.id] || 18) + (reaction.stressDelta || 5));

      if (reaction.secretUnlocked && !p.unlockedSecrets.includes(suspect.id)) {
        p.unlockedSecrets.push(suspect.id);
      }

      if (reaction.contradiction) {
        audio.playContradiction();
        if (firstExpose) {
          p.exposedContradictions.push(key);
          appState.stats.contradictions++;
          toast(`Contradiction exposed! (+150 pts)`, 'danger', '⚡');
          checkAndNotifyAchievements();
        } else {
          toast('Contradiction confirmed.', 'info', '⚡');
        }
      } else {
        audio.playClick();
      }
      saveState(appState);
      renderInterrogation();

      if (reaction.contradiction) {
        const panel = document.getElementById('int-room-panel');
        panel?.classList.add('flash-lie');
      }
    };
  });
}

/* =========================================================
   Screen 8: Detective Evidence Board
   ========================================================= */
function renderBoard() {
  const c = getActiveCase();
  const p = getProgress(c.id);
  const collected = c.clues.filter(cl => p.collectedClues.includes(cl.id));
  const verifiedLinks = (c.boardLinks || []).filter(l => p.verifiedLinkIds.includes(l.id));

  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="section-header">
        <div>
          <span class="eyebrow">Tactical Deduction Board</span>
          <h1 class="page-title">Evidence Board</h1>
          <p class="page-subtitle">Click a suspect or clue node, then click another node to stretch red yarn and verify logical connections (+100 pts each).</p>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="btn btn-ghost" id="btn-board-clear" type="button">Cancel Selection</button>
          <button class="btn btn-gold" id="btn-board-accuse" type="button">Proceed to Accusation →</button>
        </div>
      </div>

      <div class="board-layout">
        <div class="evidence-board-canvas" id="evidence-board-canvas">
          <svg class="board-svg-layer" id="board-svg-layer"></svg>
          <div class="board-columns">
            <div class="board-col">
              <div class="board-col-label">Suspects</div>
              ${c.suspects.map(s => {
                const isLinked = verifiedLinks.some(l => l.a === s.id || l.b === s.id);
                return `
                  <button class="board-node ${selectedBoardNode === s.id ? 'selected' : ''} ${isLinked ? 'linked' : ''}" data-node-id="${s.id}" type="button">
                    <strong>${escapeHtml(s.name)}</strong>
                    <span>${escapeHtml(s.role)}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="board-col">
              <div class="board-col-label">Collected Evidence (${collected.length}/${c.clues.length})</div>
              ${collected.length === 0 ? `<div class="card" style="padding:14px; font-size:0.84rem; color:var(--text-muted);">No clues pinned yet. Visit the crime scene to collect evidence.</div>` : collected.map(cl => {
                const isLinked = verifiedLinks.some(l => l.a === cl.id || l.b === cl.id);
                return `
                  <button class="board-node clue-node ${selectedBoardNode === cl.id ? 'selected' : ''} ${isLinked ? 'linked' : ''}" data-node-id="${cl.id}" type="button">
                    <strong>${cl.icon} ${escapeHtml(cl.title)}</strong>
                    <span>${cl.category}${cl.critical ? ' · Key Evidence' : ''}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <aside class="board-sidebar">
          <div class="card board-panel card-gold">
            <span class="eyebrow">Verified Connections (${verifiedLinks.length}/${(c.boardLinks || []).length})</span>
            ${verifiedLinks.length === 0 ? `<p class="muted" style="font-size:0.82rem; margin:8px 0 0;">Click two related cards on the board to pin your first deduction.</p>` : verifiedLinks.map(l => {
              const a = c.suspects.find(s => s.id === l.a) || c.clues.find(cl => cl.id === l.a);
              const b = c.suspects.find(s => s.id === l.b) || c.clues.find(cl => cl.id === l.b);
              return `<div class="board-link-item"><strong>${escapeHtml(a?.name || a?.title)} ↔ ${escapeHtml(b?.name || b?.title)}</strong><br/>${escapeHtml(l.note)}</div>`;
            }).join('')}
          </div>

          <div class="card board-panel">
            <span class="eyebrow">Contradictions Exposed (${p.exposedContradictions.length})</span>
            ${p.exposedContradictions.length === 0 ? `<p class="muted" style="font-size:0.82rem; margin:8px 0 0;">Present contradicting clues during Interrogation to log lies here.</p>` : p.exposedContradictions.map(key => {
              const [sid, cid] = key.split(':');
              const s = c.suspects.find(x => x.id === sid);
              const cl = c.clues.find(x => x.id === cid);
              return `<div style="margin-top:8px; padding:8px 10px; border-radius:8px; background:var(--crimson-soft); border:1px solid rgba(201,70,70,0.4); font-size:0.79rem; color:#ffcbcb;">⚡ <strong>${escapeHtml(s?.name)}</strong> caught lying via <strong>${escapeHtml(cl?.title)}</strong></div>`;
            }).join('')}
          </div>

          <div class="card board-panel">
            <span class="eyebrow">Detective Theory Notes</span>
            <textarea class="theory-textarea" id="theory-textarea" placeholder="Record your working theory, motives, and timelines...">${escapeHtml(p.theoryNote || '')}</textarea>
          </div>
        </aside>
      </div>
    </div>
  `;

  function drawYarnLines() {
    const board = document.getElementById('evidence-board-canvas');
    const svg = document.getElementById('board-svg-layer');
    if (!board || !svg) return;
    const bRect = board.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${bRect.width} ${bRect.height}`);
    const lines = [];

    for (const link of verifiedLinks) {
      const elA = board.querySelector(`[data-node-id="${link.a}"]`);
      const elB = board.querySelector(`[data-node-id="${link.b}"]`);
      if (!elA || !elB) continue;
      const rA = elA.getBoundingClientRect();
      const rB = elB.getBoundingClientRect();
      const x1 = rA.left - bRect.left + rA.width / 2;
      const y1 = rA.top - bRect.top + rA.height / 2;
      const x2 = rB.left - bRect.left + rB.width / 2;
      const y2 = rB.top - bRect.top + rB.height / 2;
      lines.push(`<path d="M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + 22} ${x2} ${y2}" stroke="#e05656" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.88" />`);
      lines.push(`<circle cx="${x1}" cy="${y1}" r="4.5" fill="#f0ca72" />`);
      lines.push(`<circle cx="${x2}" cy="${y2}" r="4.5" fill="#f0ca72" />`);
    }
    svg.innerHTML = lines.join('');
  }

  requestAnimationFrame(drawYarnLines);
  window.addEventListener('resize', drawYarnLines, { once: true });

  document.getElementById('btn-board-clear').onclick = () => {
    selectedBoardNode = null;
    renderBoard();
  };
  document.getElementById('btn-board-accuse').onclick = () => navigate('accusation');
  document.getElementById('theory-textarea').addEventListener('input', e => {
    p.theoryNote = e.target.value;
    saveState(appState);
  });

  screenContainer.querySelectorAll('[data-node-id]').forEach(btn => {
    btn.onclick = () => {
      const clicked = btn.dataset.nodeId;
      audio.playClick();
      if (!selectedBoardNode) {
        selectedBoardNode = clicked;
        renderBoard();
        return;
      }
      if (selectedBoardNode === clicked) {
        selectedBoardNode = null;
        renderBoard();
        return;
      }
      // Attempt link
      const a = selectedBoardNode;
      const b = clicked;
      const match = (c.boardLinks || []).find(l => (l.a === a && l.b === b) || (l.a === b && l.b === a));
      selectedBoardNode = null;
      if (match) {
        if (!p.verifiedLinkIds.includes(match.id)) {
          p.verifiedLinkIds.push(match.id);
          appState.stats.linksVerified++;
          saveState(appState);
          audio.playLink();
          toast('Logical connection verified! (+100 pts)', 'success', '☍');
          checkAndNotifyAchievements();
        } else {
          toast('That connection is already pinned.', 'info', '☍');
        }
      } else {
        audio.playWrong();
        toast('No direct forensic link between those two cards.', 'danger', '✕');
      }
      renderBoard();
    };
  });
}

/* =========================================================
   Screen 9: Final Accusation
   ========================================================= */
function renderAccusation() {
  const c = getActiveCase();
  const p = getProgress(c.id);
  const collected = c.clues.filter(cl => p.collectedClues.includes(cl.id));
  const ready = accusationDraft.suspectId && accusationDraft.motiveId && accusationDraft.methodId && accusationDraft.clueIds.length >= 2;

  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="section-header">
        <div>
          <span class="eyebrow">Final Indictment · Case ${c.number}</span>
          <h1 class="page-title">Submit Final Accusation</h1>
          <p class="page-subtitle">Identify the culprit, their motive, their exact method, and select at least <strong>2 supporting clues</strong> from your Evidence Locker.</p>
        </div>
        <button class="btn btn-ghost" id="btn-acc-back" type="button">Keep Investigating</button>
      </div>

      <div class="accusation-grid">
        <div class="card accusation-step">
          <h3>1. Who is the criminal?</h3>
          <div class="accusation-suspects">
            ${c.suspects.map(s => `
              <button class="pick-card ${accusationDraft.suspectId === s.id ? 'selected' : ''}" data-acc-suspect="${s.id}" type="button">
                ${renderSuspectPortrait(s, { size: 78 })}
                <strong>${escapeHtml(s.name)}</strong>
                <span class="muted" style="font-size:0.78rem;">${escapeHtml(s.role)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="card accusation-step">
          <h3>2. What was the motive?</h3>
          <div class="option-stack">
            ${c.accusationOptions.motives.map(m => `
              <button class="option-row ${accusationDraft.motiveId === m.id ? 'selected' : ''}" data-acc-motive="${m.id}" type="button">${escapeHtml(m.label)}</button>
            `).join('')}
          </div>
        </div>

        <div class="card accusation-step">
          <h3>3. How was the crime committed?</h3>
          <div class="option-stack">
            ${c.accusationOptions.methods.map(h => `
              <button class="option-row ${accusationDraft.methodId === h.id ? 'selected' : ''}" data-acc-method="${h.id}" type="button">${escapeHtml(h.label)}</button>
            `).join('')}
          </div>
        </div>

        <div class="card accusation-step">
          <h3>4. Which clues support your conclusion? (${accusationDraft.clueIds.length}/4 selected)</h3>
          ${collected.length < 2 ? `<p class="crimson">You must collect at least 2 clues from the crime scene before filing an indictment.</p>` : `
            <div class="option-stack">
              ${collected.map(cl => {
                const picked = accusationDraft.clueIds.includes(cl.id);
                return `
                  <button class="option-row ${picked ? 'selected' : ''}" data-acc-clue="${cl.id}" type="button">
                    ${picked ? '☑ ' : '☐ '}<strong>${escapeHtml(cl.title)}</strong><br/>
                    <span class="muted" style="font-size:0.78rem;">${cl.category}</span>
                  </button>
                `;
              }).join('')}
            </div>
          `}
        </div>

        <div style="display:flex; justify-content:flex-end; align-items:center; gap:14px; flex-wrap:wrap;">
          ${!ready ? `<span class="muted" style="font-size:0.86rem;">Select suspect, motive, method, and at least 2 clues to submit.</span>` : ''}
          <button class="btn btn-gold btn-lg" id="btn-submit-verdict" type="button" ${ready ? '' : 'disabled'}>⚖ File Official Indictment</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-acc-back').onclick = () => navigate('investigation');

  screenContainer.querySelectorAll('[data-acc-suspect]').forEach(btn => {
    btn.onclick = () => { audio.playClick(); accusationDraft.suspectId = btn.dataset.accSuspect; renderAccusation(); };
  });
  screenContainer.querySelectorAll('[data-acc-motive]').forEach(btn => {
    btn.onclick = () => { audio.playClick(); accusationDraft.motiveId = btn.dataset.accMotive; renderAccusation(); };
  });
  screenContainer.querySelectorAll('[data-acc-method]').forEach(btn => {
    btn.onclick = () => { audio.playClick(); accusationDraft.methodId = btn.dataset.accMethod; renderAccusation(); };
  });
  screenContainer.querySelectorAll('[data-acc-clue]').forEach(btn => {
    btn.onclick = () => {
      audio.playClick();
      const id = btn.dataset.accClue;
      if (accusationDraft.clueIds.includes(id)) {
        accusationDraft.clueIds = accusationDraft.clueIds.filter(x => x !== id);
      } else if (accusationDraft.clueIds.length < 4) {
        accusationDraft.clueIds.push(id);
      }
      renderAccusation();
    };
  });

  document.getElementById('btn-submit-verdict').onclick = () => {
    if (!ready) return;
    const suspect = c.suspects.find(s => s.id === accusationDraft.suspectId);
    openModal(`
      <div class="modal-header">
        <div><span class="eyebrow">Confirm Indictment</span><h2>Arrest ${escapeHtml(suspect.name)}?</h2></div>
        <button class="icon-close" id="m-close" type="button">✕</button>
      </div>
      <p style="color:var(--text-secondary);">Once filed, the official verdict and true solution for <strong>${escapeHtml(c.title)}</strong> will be revealed. Wrong accusations deduct 120 points.</p>
      <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:20px;">
        <button class="btn btn-ghost" id="m-cancel" type="button">Review Board</button>
        <button class="btn btn-gold" id="m-confirm" type="button">Confirm & Reveal Verdict</button>
      </div>
    `, { maxWidth: '480px' });
    document.getElementById('m-close').onclick = closeModal;
    document.getElementById('m-cancel').onclick = closeModal;
    document.getElementById('m-confirm').onclick = () => {
      closeModal();
      finalizeVerdict();
    };
  };
}

function finalizeVerdict() {
  const c = getActiveCase();
  const p = getProgress(c.id);
  const durationSec = Math.max(10, Math.round((p.elapsedMs || 0) / 1000));
  const verdict = computeVerdictScore(c, p, accusationDraft, durationSec);

  lastVerdict = { caseId: c.id, durationSec, ...verdict };

  if (verdict.isSolved) {
    audio.playSolved();
    p.solved = true;
    const prev = appState.completedCases[c.id];
    if (!prev) {
      appState.stats.casesSolved++;
    }
    if (!prev || verdict.totalScore > prev.score) {
      appState.completedCases[c.id] = {
        score: verdict.totalScore,
        rating: verdict.rating,
        solvedAt: Date.now(),
        durationSec,
        mistakes: p.wrongAccusations
      };
    }
    if (p.hintsUsed === 0) appState.stats.solvedWithoutHints++;
    if (appState.stats.fastestSolveSec == null || durationSec < appState.stats.fastestSolveSec) {
      appState.stats.fastestSolveSec = durationSec;
    }
    // Unlock next case
    const idx = CASE_IDS.indexOf(c.id);
    if (idx >= 0 && idx + 1 < CASE_IDS.length) {
      const nextId = CASE_IDS[idx + 1];
      if (!appState.unlockedCases.includes(nextId)) {
        appState.unlockedCases.push(nextId);
      }
    }
  } else {
    audio.playWrong();
    p.wrongAccusations++;
    appState.stats.wrongAccusations++;
  }

  appState.profile.xp += verdict.xpEarned;
  if (verdict.totalScore > appState.stats.bestScore) appState.stats.bestScore = verdict.totalScore;
  appState.history.unshift({
    caseId: c.id,
    caseTitle: c.title,
    solved: verdict.isSolved,
    rating: verdict.rating,
    score: verdict.totalScore,
    solvedAt: Date.now()
  });
  appState.history = appState.history.slice(0, 20);

  checkAndNotifyAchievements();
  saveState(appState);
  navigate('result', { playSfx: false });
}

/* =========================================================
   Screen 10: Case Result / Verdict
   ========================================================= */
function renderResult() {
  if (!lastVerdict) {
    navigate('cases');
    return;
  }
  const c = getCaseById(lastVerdict.caseId);
  const culprit = c.suspects.find(s => s.id === c.solution.culpritId);
  const b = lastVerdict.breakdown;
  const idx = CASE_IDS.indexOf(c.id);
  const nextCase = idx >= 0 && idx + 1 < CASE_IDS.length ? CASES[idx + 1] : null;
  const criticalClues = c.clues.filter(cl => cl.critical);

  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="verdict-hero ${lastVerdict.isSolved ? 'solved' : 'failed'}">
        <div style="display:flex; align-items:center; gap:20px; flex-wrap:wrap;">
          ${renderSuspectPortrait(culprit, { size: 96 })}
          <div>
            <span class="chip ${lastVerdict.isSolved ? 'chip-emerald' : 'chip-crimson'}">${lastVerdict.isSolved ? 'CASE SOLVED' : 'WRONG ACCUSATION'}</span>
            <h1 class="page-title" style="margin-top:8px;">${lastVerdict.isSolved ? 'Justice Delivered' : 'The Real Culprit Escaped'}</h1>
            <p style="margin:6px 0 0; color:var(--text-secondary);">True Criminal: <strong class="gold">${escapeHtml(culprit.name)}</strong> (${escapeHtml(culprit.role)}) · Time: <span class="mono">${formatTime(lastVerdict.durationSec)}</span></p>
          </div>
        </div>
        <div class="rating-stamp">
          <strong>${lastVerdict.rating}</strong>
          <span>RATING</span>
        </div>
      </div>

      <div class="verdict-grid">
        <div style="display:flex; flex-direction:column; gap:18px;">
          <div class="card" style="padding:22px;">
            <span class="eyebrow">Accusation Breakdown</span>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:10px;">
              <span class="chip ${lastVerdict.culpritCorrect ? 'chip-emerald' : 'chip-crimson'}">${lastVerdict.culpritCorrect ? '✓' : '✕'} Culprit</span>
              <span class="chip ${lastVerdict.motiveCorrect ? 'chip-emerald' : 'chip-crimson'}">${lastVerdict.motiveCorrect ? '✓' : '✕'} Motive</span>
              <span class="chip ${lastVerdict.methodCorrect ? 'chip-emerald' : 'chip-crimson'}">${lastVerdict.methodCorrect ? '✓' : '✕'} Method</span>
            </div>
          </div>

          <div class="card card-gold" style="padding:22px;">
            <span class="eyebrow">Complete Case Reconstruction</span>
            <h3 style="margin:6px 0 12px;">How the Crime Actually Happened</h3>
            ${c.solution.explanation.map(par => `<p style="color:var(--text-secondary); margin:10px 0; line-height:1.65;">${escapeHtml(par)}</p>`).join('')}
          </div>

          <div class="card" style="padding:22px;">
            <span class="eyebrow">Critical Evidence Checklist</span>
            <div style="display:flex; flex-direction:column; gap:8px; margin-top:12px;">
              ${criticalClues.map(cl => {
                const found = lastVerdict.foundCritical.includes(cl.id);
                return `
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:9px 12px; border-radius:8px; background:rgba(255,255,255,0.03); border:1px solid ${found ? 'rgba(63,163,124,0.4)' : 'rgba(201,70,70,0.35)'};">
                    <span>${found ? '<span class="emerald">✓</span>' : '<span class="crimson">✕</span>'} <strong>${escapeHtml(cl.title)}</strong></span>
                    <span class="chip ${found ? 'chip-emerald' : 'chip-crimson'}">${found ? 'COLLECTED' : 'MISSED'}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <aside style="display:flex; flex-direction:column; gap:18px;">
          <div class="card" style="padding:22px;">
            <span class="eyebrow">Performance Scoring</span>
            <table class="score-table" style="margin-top:10px;">
              <tr><td>Evidence Collected</td><td class="emerald">+${b.cluePoints}</td></tr>
              <tr><td>Lab Analyses</td><td class="emerald">+${b.analyzedBonus}</td></tr>
              <tr><td>Contradictions Exposed</td><td class="emerald">+${b.contradictionPoints}</td></tr>
              <tr><td>Board Links Verified</td><td class="emerald">+${b.linkPoints}</td></tr>
              <tr><td>Interrogation Questions</td><td class="emerald">+${b.questionPoints}</td></tr>
              <tr><td>Deduction Accuracy</td><td class="emerald">+${b.deductionPoints}</td></tr>
              <tr><td>Speed Bonus</td><td class="emerald">+${b.speedBonus}</td></tr>
              ${b.hintPenalty > 0 ? `<tr><td>Hint Penalty</td><td class="crimson">-${b.hintPenalty}</td></tr>` : ''}
              ${b.wrongPenalty > 0 ? `<tr><td>Wrong Accusation Penalty</td><td class="crimson">-${b.wrongPenalty}</td></tr>` : ''}
              ${b.missedPenalty > 0 ? `<tr><td>Missed Critical Clues</td><td class="crimson">-${b.missedPenalty}</td></tr>` : ''}
              <tr class="score-total"><td>FINAL SCORE</td><td>${lastVerdict.totalScore}</td></tr>
            </table>
            <p class="gold mono" style="margin:12px 0 0; font-size:0.84rem;">+${lastVerdict.xpEarned} Detective XP awarded</p>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${nextCase && lastVerdict.isSolved ? `<button class="btn btn-gold btn-lg" id="btn-res-next" type="button">Next: Case ${nextCase.number} →</button>` : ''}
            ${!lastVerdict.isSolved ? `<button class="btn btn-gold btn-lg" id="btn-res-retry" type="button">Retry Investigation</button>` : ''}
            <button class="btn btn-ghost" id="btn-res-cases" type="button">Back to Case Files</button>
            <button class="btn btn-ghost" id="btn-res-menu" type="button">Main Menu</button>
          </div>
        </aside>
      </div>
    </div>
  `;

  const nextBtn = document.getElementById('btn-res-next');
  if (nextBtn && nextCase) nextBtn.onclick = () => startCase(nextCase.id, { reset: true });
  const retryBtn = document.getElementById('btn-res-retry');
  if (retryBtn) retryBtn.onclick = () => startCase(c.id, { reset: true });
  document.getElementById('btn-res-cases').onclick = () => navigate('cases');
  document.getElementById('btn-res-menu').onclick = () => navigate('menu');
}

/* =========================================================
   Screen 11: Achievements
   ========================================================= */
function renderAchievements() {
  const unlockedCount = Object.keys(appState.achievements).length;
  screenContainer.innerHTML = `
    <div class="screen-padded">
      <div class="section-header">
        <div>
          <span class="eyebrow">Commendations</span>
          <h1 class="page-title">Achievements</h1>
          <p class="page-subtitle">${unlockedCount} of ${ACHIEVEMENTS.length} detective commendations earned.</p>
        </div>
        <button class="btn btn-gold" id="btn-ach-profile" type="button">Detective Profile</button>
      </div>
      <div class="achievements-grid">
        ${ACHIEVEMENTS.map(a => {
          const ts = appState.achievements[a.id];
          return `
            <div class="card ach-card ${ts ? 'unlocked' : 'locked'}">
              <div class="ach-icon">${a.icon}</div>
              <div>
                <strong>${escapeHtml(a.title)}</strong>
                <p class="muted" style="margin:3px 0 0; font-size:0.8rem;">${escapeHtml(a.desc)}</p>
                <span class="mono ${ts ? 'gold' : 'muted'}" style="font-size:0.68rem;">${ts ? `UNLOCKED ${new Date(ts).toLocaleDateString()}` : 'LOCKED'}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
  document.getElementById('btn-ach-profile').onclick = () => navigate('profile');
}

/* =========================================================
   SHERLOCK AI Drawer Logic
   ========================================================= */
function renderSherlockMessages() {
  const c = getActiveCase();
  const p = getProgress(c.id);
  const msgs = p.sherlockLog || [];
  if (msgs.length === 0) {
    sherlockMessages.innerHTML = `
      <div class="ai-msg ai-msg-bot">
        I am <strong>SHERLOCK AI</strong>, standing by on <strong>Case ${c.number}: ${escapeHtml(c.title)}</strong>.<br/><br/>
        Ask me to explain a clue, highlight suspect contradictions, suggest evidence-board links, or guide your next room. (I will never spoil the culprit.)
        <span class="ai-msg-meta">SYSTEM ONLINE</span>
      </div>
    `;
    return;
  }
  sherlockMessages.innerHTML = msgs.map(m => `
    <div class="ai-msg ${m.role === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}">
      ${formatRichText(m.text)}
      ${m.meta ? `<span class="ai-msg-meta">${escapeHtml(m.meta)}</span>` : ''}
    </div>
  `).join('');
  sherlockMessages.scrollTop = sherlockMessages.scrollHeight;
}

async function openSherlockAndAsk(promptText) {
  sherlockOpen = true;
  sherlockDrawer.classList.remove('hidden');
  audio.playSherlock();
  renderSherlockMessages();
  if (promptText) {
    await sendSherlockQuestion(promptText);
  }
}

async function sendSherlockQuestion(question) {
  const c = getActiveCase();
  const p = getProgress(c.id);
  if (!p.sherlockLog) p.sherlockLog = [];
  p.sherlockLog.push({ role: 'user', text: question });
  p.hintsUsed = (p.hintsUsed || 0) + 1;
  appState.stats.hintsUsed++;
  saveState(appState);
  renderSherlockMessages();

  const typingEl = document.createElement('div');
  typingEl.className = 'ai-msg ai-msg-bot';
  typingEl.textContent = 'Analyzing evidence & statements...';
  sherlockMessages.appendChild(typingEl);
  sherlockMessages.scrollTop = sherlockMessages.scrollHeight;

  const response = await askSherlock({
    caseData: c,
    progress: p,
    question,
    roomId: p.currentRoomId
  });
  typingEl.remove();

  p.sherlockLog.push({
    role: 'bot',
    text: response.text,
    meta: response.source === 'local' ? 'SHERLOCK LOCAL ENGINE · -60 HINT PTS' : `LIVE AI (${response.source.toUpperCase()}) · -60 HINT PTS`
  });
  saveState(appState);
  audio.playSherlock();
  renderSherlockMessages();
}

/* =========================================================
   Modals: Settings & How to Play
   ========================================================= */
async function openSettingsModal() {
  const aiStatus = await checkAiStatus();
  openModal(`
    <div class="modal-header">
      <div><span class="eyebrow">System Configuration</span><h2>Settings</h2></div>
      <button class="icon-close" id="m-close" type="button">✕</button>
    </div>

    <div class="setting-row">
      <div><label>Ambient Music Volume</label><small>Procedural noir soundtrack pad</small></div>
      <input type="range" id="set-music" min="0" max="1" step="0.05" value="${appState.settings.musicVolume}" />
    </div>
    <div class="setting-row">
      <div><label>Sound Effects Volume</label><small>Clicks, UV sweeps, evidence chimes & brass hits</small></div>
      <input type="range" id="set-sfx" min="0" max="1" step="0.05" value="${appState.settings.sfxVolume}" />
    </div>
    <div class="setting-row">
      <div><label>Atmospheric Rain</label><small>Soft rain audio & background particles</small></div>
      <input type="checkbox" id="set-rain" ${appState.settings.rainEnabled ? 'checked' : ''} />
    </div>
    <div class="setting-row">
      <div><label>Typewriter Briefings</label><small>Animated text reveal on case introductions</small></div>
      <input type="checkbox" id="set-typewriter" ${appState.settings.typewriter ? 'checked' : ''} />
    </div>
    <div class="setting-row">
      <div><label>Larger Text Mode</label><small>Improves readability across dossiers</small></div>
      <input type="checkbox" id="set-large" ${appState.settings.textScale === 'large' ? 'checked' : ''} />
    </div>
    <div class="setting-row">
      <div><label>Unlock All 5 Cases</label><small>Allow instant access to every mystery dossier</small></div>
      <input type="checkbox" id="set-unlock" ${appState.settings.unlockAllCases ? 'checked' : ''} />
    </div>
    <div class="setting-row">
      <div><label>SHERLOCK AI Mode</label><small>${aiStatus.aiEnabled ? `Connected via server (${aiStatus.provider.toUpperCase()})` : 'Local Hint Engine active (set GEMINI_API_KEY or OPENAI_API_KEY on server for live LLM)'}</small></div>
      <span class="chip ${aiStatus.aiEnabled ? 'chip-emerald' : 'chip-gold'}">${aiStatus.aiEnabled ? 'LIVE AI' : 'LOCAL'}</span>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:22px; flex-wrap:wrap; gap:10px;">
      <button class="btn btn-danger btn-sm" id="set-reset" type="button">Reset All Progress</button>
      <button class="btn btn-gold" id="m-done" type="button">Done</button>
    </div>
  `, { maxWidth: '560px' });

  const sync = () => {
    appState.settings.musicVolume = Number(document.getElementById('set-music').value);
    appState.settings.sfxVolume = Number(document.getElementById('set-sfx').value);
    appState.settings.rainEnabled = document.getElementById('set-rain').checked;
    appState.settings.typewriter = document.getElementById('set-typewriter').checked;
    appState.settings.textScale = document.getElementById('set-large').checked ? 'large' : 'normal';
    appState.settings.unlockAllCases = document.getElementById('set-unlock').checked;
    saveState(appState);
    applySettings();
  };

  ['set-music', 'set-sfx', 'set-rain', 'set-typewriter', 'set-large', 'set-unlock'].forEach(id => {
    document.getElementById(id).addEventListener('change', sync);
  });

  document.getElementById('set-reset').onclick = () => {
    if (confirm('Erase all saved cases, XP, scores, and achievements?')) {
      appState = createDefaultState();
      saveState(appState);
      applySettings();
      closeModal();
      toast('All investigation progress cleared.', 'info', '◈');
      navigate('menu');
    }
  };
  document.getElementById('m-close').onclick = () => { closeModal(); if (currentScreen === 'cases') renderCases(); };
  document.getElementById('m-done').onclick = () => { closeModal(); if (currentScreen === 'cases') renderCases(); };
}

function openHowToModal() {
  openModal(`
    <div class="modal-header">
      <div><span class="eyebrow">Field Manual</span><h2>How to Play</h2></div>
      <button class="icon-close" id="m-close" type="button">✕</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:12px; color:var(--text-secondary); font-size:0.92rem;">
      <div><strong class="gold">1. Investigate Crime Scenes</strong><br/>Switch between all 3 rooms in every case. Click glowing hotspots, use <strong>Magnifier</strong> to zoom closely, and switch on <strong>UV Light</strong> to expose hidden traces and invisible ink.</div>
      <div><strong class="gold">2. Collect & Analyze Evidence</strong><br/>Open the <strong>Evidence</strong> tab to filter clues and run <strong>Lab Analysis</strong> for forensic details and bonus score.</div>
      <div><strong class="gold">3. Interrogate & Expose Lies</strong><br/>Question every suspect. Collect key items to unlock hidden dialogue lines, then click <strong>Present Evidence</strong> to shatter false alibis and reveal secrets (+150 pts each!).</div>
      <div><strong class="gold">4. Connect the Evidence Board</strong><br/>Click two related cards on the <strong>Board</strong> to draw red yarn and verify logical links (+100 pts each). Jot down theories in the scratchpad.</div>
      <div><strong class="gold">5. Consult SHERLOCK AI</strong><br/>Stuck? Open <strong>SHERLOCK AI</strong> anytime for smart, spoiler-free hints. Note: excessive hints deduct score (-60 pts per hint).</div>
      <div><strong class="gold">6. File Final Accusation</strong><br/>When confident, submit the culprit, motive, method, and at least 2 supporting clues to receive your full reconstruction and detective rating (S–D).</div>
    </div>
    <div style="display:flex; justify-content:flex-end; margin-top:20px;">
      <button class="btn btn-gold" id="m-ok" type="button">Got It, Detective</button>
    </div>
  `, { maxWidth: '580px' });
  document.getElementById('m-close').onclick = closeModal;
  document.getElementById('m-ok').onclick = closeModal;
}

/* =========================================================
   Global Event Bindings & Boot
   ========================================================= */
document.getElementById('hud-home-btn').onclick = () => navigate('menu');
document.getElementById('hud-settings-btn').onclick = openSettingsModal;
document.getElementById('hud-mute-btn').onclick = () => {
  audio.init();
  appState.settings.muted = !appState.settings.muted;
  saveState(appState);
  applySettings();
};
document.getElementById('hud-sherlock-btn').onclick = () => {
  sherlockOpen = !sherlockOpen;
  sherlockDrawer.classList.toggle('hidden', !sherlockOpen);
  if (sherlockOpen) {
    audio.playSherlock();
    renderSherlockMessages();
  }
};
document.getElementById('sherlock-close-btn').onclick = () => {
  sherlockOpen = false;
  sherlockDrawer.classList.add('hidden');
};
document.querySelectorAll('.nav-tab').forEach(btn => {
  btn.onclick = () => navigate(btn.dataset.screen);
});
document.querySelectorAll('[data-sherlock-prompt]').forEach(chip => {
  chip.onclick = () => sendSherlockQuestion(chip.dataset.sherlockPrompt);
});
document.getElementById('sherlock-form').onsubmit = e => {
  e.preventDefault();
  const input = document.getElementById('sherlock-input');
  const q = input.value.trim();
  if (!q) return;
  input.value = '';
  sendSherlockQuestion(q);
};
modalBackdrop.addEventListener('click', e => {
  if (e.target === modalBackdrop) closeModal();
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!modalBackdrop.classList.contains('hidden')) closeModal();
    else if (sherlockOpen) {
      sherlockOpen = false;
      sherlockDrawer.classList.add('hidden');
    }
  }
});

// Initialize
applySettings();
startParticleCanvas();
updateTimerLoop();
checkAiStatus().then(status => {
  sherlockModeBadge.textContent = status.aiEnabled
    ? `Live AI (${status.provider.toUpperCase()})`
    : 'Local Reasoning Engine';
});
navigate('menu', { playSfx: false });
