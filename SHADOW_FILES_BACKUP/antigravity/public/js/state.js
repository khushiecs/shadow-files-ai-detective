/**
 * Game state management, scoring, detective ranks, achievements, and LocalStorage persistence.
 */

export const STORAGE_KEY = 'shadow_files_save_v1';

export const DETECTIVE_RANKS = [
  { name: 'Rookie Detective', minXp: 0, icon: '◈', color: '#8e9ab0' },
  { name: 'Junior Detective', minXp: 700, icon: '◆', color: '#5fa4c7' },
  { name: 'Senior Detective', minXp: 1800, icon: '✦', color: '#3fa37c' },
  { name: 'Expert Investigator', minXp: 3200, icon: '❖', color: '#d4a84f' },
  { name: 'Master Detective', minXp: 5000, icon: '♛', color: '#f6d379' }
];

export const ACHIEVEMENTS = [
  { id: 'first_case', title: 'First File Closed', desc: 'Solve your first mystery case.', icon: '⚖', check: s => s.stats.casesSolved >= 1 },
  { id: 'diamond_recovered', title: 'Gala Guardian', desc: 'Solve Case 1: The Missing Diamond.', icon: '◆', check: s => Boolean(s.completedCases['case-1']) },
  { id: 'midnight_justice', title: 'Midnight Justice', desc: 'Solve Case 2: Murder at Midnight.', icon: '☽', check: s => Boolean(s.completedCases['case-2']) },
  { id: 'scientist_saved', title: 'Project Helix', desc: 'Solve Case 3: The Vanished Scientist.', icon: '⚛', check: s => Boolean(s.completedCases['case-3']) },
  { id: 'vault_closed', title: 'Vault Breaker', desc: 'Solve Case 4: The Bank Heist.', icon: '⛨', check: s => Boolean(s.completedCases['case-4']) },
  { id: 'codex_found', title: 'Keeper of Seals', desc: 'Solve Case 5: The Secret Letter.', icon: '✉', check: s => Boolean(s.completedCases['case-5']) },
  { id: 'lie_detector', title: 'Lie Detector', desc: 'Expose 3 contradictions during interrogations.', icon: '⚡', check: s => s.stats.contradictions >= 3 },
  { id: 'sharp_eye', title: 'Forensic Eye', desc: 'Collect 15 pieces of evidence across cases.', icon: '⌕', check: s => s.stats.cluesCollected >= 15 },
  { id: 'master_connector', title: 'Red Yarn Tactician', desc: 'Verify 5 logical links on the Evidence Board.', icon: '☍', check: s => s.stats.linksVerified >= 5 },
  { id: 'no_hints', title: 'Pure Deduction', desc: 'Solve any case without requesting Sherlock AI hints.', icon: '♛', check: s => s.stats.solvedWithoutHints >= 1 },
  { id: 'perfect_verdict', title: 'S-Rank Investigator', desc: 'Earn an S performance rating on any case.', icon: '★', check: s => Object.values(s.completedCases).some(c => c.rating === 'S') },
  { id: 'all_solved', title: 'Shadow Legend', desc: 'Close all 5 Shadow Files mystery cases.', icon: '✦', check: s => s.stats.casesSolved >= 5 }
];

export function createDefaultCaseProgress(caseId) {
  return {
    caseId,
    startedAt: Date.now(),
    elapsedMs: 0,
    currentRoomId: null,
    inspectedHotspots: [],
    collectedClues: [],
    analyzedClues: [],
    uvRevealedHotspots: [],
    askedQuestions: {},       // { suspectId: [questionId, ...] }
    exposedContradictions: [], // ['suspectId:clueId']
    unlockedSecrets: [],       // suspectIds whose secret was revealed
    boardLinks: [],            // [{ from, to, valid, note }]
    verifiedLinkIds: [],
    theoryNote: '',
    hintsUsed: 0,
    wrongAccusations: 0,
    suspectStress: {},         // { suspectId: 0..100 }
    selectedSuspectId: null,
    boardPositions: {},
    chatHistory: [],
    solved: false
  };
}

export function createDefaultState() {
  return {
    profile: {
      name: 'Detective Mercer',
      badge: 'SF-409',
      xp: 0
    },
    settings: {
      musicVolume: 0.35,
      sfxVolume: 0.65,
      rainEnabled: true,
      muted: false,
      typewriter: true,
      unlockAllCases: false,
      textScale: 'normal'
    },
    unlockedCases: ['case-1'],
    activeCaseId: null,
    caseProgress: {},      // { [caseId]: progress }
    completedCases: {},    // { [caseId]: { score, rating, solvedAt, durationSec, mistakes } }
    achievements: {},      // { [achId]: timestamp }
    stats: {
      casesSolved: 0,
      cluesCollected: 0,
      contradictions: 0,
      linksVerified: 0,
      smartQuestions: 0,
      solvedWithoutHints: 0,
      wrongAccusations: 0,
      hintsUsed: 0,
      fastestSolveSec: null,
      bestScore: 0
    },
    history: []            // recent verdict entries
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    return {
      ...def,
      ...parsed,
      profile: { ...def.profile, ...(parsed.profile || {}) },
      settings: { ...def.settings, ...(parsed.settings || {}) },
      stats: { ...def.stats, ...(parsed.stats || {}) },
      unlockedCases: Array.isArray(parsed.unlockedCases) && parsed.unlockedCases.length
        ? parsed.unlockedCases
        : ['case-1'],
      caseProgress: parsed.caseProgress || {},
      completedCases: parsed.completedCases || {},
      achievements: parsed.achievements || {},
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota full or blocked
  }
}

export function getRankForXp(xp) {
  let current = DETECTIVE_RANKS[0];
  let next = DETECTIVE_RANKS[1];
  for (let i = 0; i < DETECTIVE_RANKS.length; i++) {
    if (xp >= DETECTIVE_RANKS[i].minXp) {
      current = DETECTIVE_RANKS[i];
      next = DETECTIVE_RANKS[i + 1] || null;
    }
  }
  const pct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, pct };
}

export function isCaseUnlocked(state, caseId, allCaseIds) {
  if (state.settings.unlockAllCases) return true;
  if (state.unlockedCases.includes(caseId)) return true;
  const idx = allCaseIds.indexOf(caseId);
  if (idx <= 0) return true;
  return Boolean(state.completedCases[allCaseIds[idx - 1]]);
}

export function computeVerdictScore(caseData, progress, accusation, durationSec) {
  const criticalClues = caseData.clues.filter(c => c.critical);
  const criticalIds = criticalClues.map(c => c.id);
  const foundCritical = criticalIds.filter(id => progress.collectedClues.includes(id));
  const missedCritical = criticalIds.filter(id => !progress.collectedClues.includes(id));
  const selectedCritical = accusation.clueIds.filter(id => criticalIds.includes(id));

  const culpritCorrect = accusation.suspectId === caseData.solution.culpritId;
  const motiveCorrect = accusation.motiveId === caseData.solution.motiveId;
  const methodCorrect = accusation.methodId === caseData.solution.methodId;

  const isSolved = culpritCorrect && motiveCorrect && methodCorrect;

  // Score breakdown
  const cluePoints = progress.collectedClues.length * 60 + foundCritical.length * 40;
  const analyzedBonus = progress.analyzedClues.length * 35;
  const contradictionPoints = progress.exposedContradictions.length * 150;
  const linkPoints = progress.verifiedLinkIds.length * 100;
  const questionCount = Object.values(progress.askedQuestions).reduce((acc, arr) => acc + arr.length, 0);
  const questionPoints = Math.min(240, questionCount * 20);
  const deductionPoints = (culpritCorrect ? 400 : 0) + (motiveCorrect ? 200 : 0) + (methodCorrect ? 200 : 0) + selectedCritical.length * 70;
  const speedBonus = isSolved ? Math.max(0, Math.round(300 - Math.max(0, durationSec - 180) * 0.5)) : 0;

  const hintPenalty = progress.hintsUsed * 60;
  const wrongPenalty = (progress.wrongAccusations + (isSolved ? 0 : 1)) * 120;
  const missedPenalty = missedCritical.length * 45;

  const rawTotal = cluePoints + analyzedBonus + contradictionPoints + linkPoints + questionPoints + deductionPoints + speedBonus - hintPenalty - wrongPenalty - missedPenalty;
  const totalScore = Math.max(100, Math.round(rawTotal));

  let rating = 'D';
  if (isSolved && totalScore >= 1650) rating = 'S';
  else if (isSolved && totalScore >= 1300) rating = 'A';
  else if (isSolved && totalScore >= 980) rating = 'B';
  else if (isSolved) rating = 'C';

  return {
    isSolved,
    culpritCorrect,
    motiveCorrect,
    methodCorrect,
    foundCritical,
    missedCritical,
    selectedCritical,
    breakdown: {
      cluePoints,
      analyzedBonus,
      contradictionPoints,
      linkPoints,
      questionPoints,
      deductionPoints,
      speedBonus,
      hintPenalty,
      wrongPenalty,
      missedPenalty
    },
    totalScore,
    rating,
    xpEarned: isSolved ? Math.round(totalScore * 0.65) : 100
  };
}

export function evaluateAchievements(state) {
  const newlyUnlocked = [];
  for (const ach of ACHIEVEMENTS) {
    if (!state.achievements[ach.id] && ach.check(state)) {
      state.achievements[ach.id] = Date.now();
      newlyUnlocked.push(ach);
    }
  }
  return newlyUnlocked;
}
