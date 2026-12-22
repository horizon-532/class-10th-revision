import type {
  ActivityLogEntry,
  ChallengeResult,
  ExperimentProgress,
  NavRoute,
  UserProgressState,
} from '../types/lab';

const STORAGE_KEY = 'scienceverse_progress_v1';

const DEFAULT_STATE: UserProgressState = {
  experiments: {},
  lastVisitedRoute: 'home',
  recentActivity: [],
  masteredFlashcards: [],
  virtualLabSessions: 0,
  challengeResults: [],
  explored3DModels: [],
  assistantQuestionsAsked: 0,
  libraryFormulasCopied: 0,
  xp: 0,
};

function isValidRoute(value: unknown): value is NavRoute {
  return (
    value === 'home' ||
    value === 'biology' ||
    value === 'chemistry' ||
    value === 'physics' ||
    value === 'more'
  );
}

export function loadProgress(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      experiments:
        parsed.experiments && typeof parsed.experiments === 'object' ? parsed.experiments : {},
      lastVisitedRoute: isValidRoute(parsed.lastVisitedRoute) ? parsed.lastVisitedRoute : 'home',
      recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity.slice(0, 20) : [],
      masteredFlashcards: Array.isArray(parsed.masteredFlashcards) ? parsed.masteredFlashcards : [],
      virtualLabSessions:
        typeof parsed.virtualLabSessions === 'number' && Number.isFinite(parsed.virtualLabSessions)
          ? parsed.virtualLabSessions
          : 0,
      challengeResults: Array.isArray(parsed.challengeResults)
        ? parsed.challengeResults.slice(0, 30)
        : [],
      explored3DModels: Array.isArray(parsed.explored3DModels) ? parsed.explored3DModels : [],
      assistantQuestionsAsked:
        typeof parsed.assistantQuestionsAsked === 'number' ? parsed.assistantQuestionsAsked : 0,
      libraryFormulasCopied:
        typeof parsed.libraryFormulasCopied === 'number' ? parsed.libraryFormulasCopied : 0,
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveProgress(state: UserProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore storage quota issues in restricted browsers
  }
}

export function getExperimentProgress(
  state: UserProgressState,
  experimentId: string
): ExperimentProgress {
  return (
    state.experiments[experimentId] ?? {
      completed: false,
      checkedSteps: [],
      liveObservations: [],
      lastStepIndex: 4,
      quizAttempts: 0,
    }
  );
}

export function updateExperimentProgress(
  state: UserProgressState,
  experimentId: string,
  updater: (prev: ExperimentProgress) => ExperimentProgress
): UserProgressState {
  const prev = getExperimentProgress(state, experimentId);
  const next: UserProgressState = {
    ...state,
    experiments: {
      ...state.experiments,
      [experimentId]: updater(prev),
    },
  };
  saveProgress(next);
  return next;
}

export function appendActivity(
  state: UserProgressState,
  entry: Omit<ActivityLogEntry, 'id' | 'timestamp'>
): UserProgressState {
  const newEntry: ActivityLogEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
  };
  const next: UserProgressState = {
    ...state,
    recentActivity: [newEntry, ...state.recentActivity].slice(0, 20),
  };
  saveProgress(next);
  return next;
}

export function toggleFlashcardMastered(
  state: UserProgressState,
  cardId: string,
  cardTitle: string,
  subject: ActivityLogEntry['subject']
): UserProgressState {
  const exists = state.masteredFlashcards.includes(cardId);
  const masteredFlashcards = exists
    ? state.masteredFlashcards.filter((id) => id !== cardId)
    : [...state.masteredFlashcards, cardId];

  const base: UserProgressState = {
    ...state,
    masteredFlashcards,
  };

  if (!exists) {
    return appendActivity(base, {
      title: `Mastered flashcard: ${cardTitle}`,
      subject,
      kind: 'flashcard',
    });
  }
  saveProgress(base);
  return base;
}

export function incrementVirtualLabSession(
  state: UserProgressState,
  labSubject: ActivityLogEntry['subject'],
  labTitle: string
): UserProgressState {
  const base: UserProgressState = {
    ...state,
    virtualLabSessions: state.virtualLabSessions + 1,
  };
  return appendActivity(base, {
    title: `Explored ${labTitle}`,
    subject: labSubject,
    kind: 'virtual-lab',
  });
}

export function recordChallengeResult(
  state: UserProgressState,
  result: Omit<ChallengeResult, 'id' | 'completedAt'>
): UserProgressState {
  const entry: ChallengeResult = {
    ...result,
    id: `ch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    completedAt: new Date().toISOString(),
  };
  const earnedXp = result.score * 20 + (result.percentage >= 90 ? 50 : 0);
  const base: UserProgressState = {
    ...state,
    challengeResults: [entry, ...(state.challengeResults ?? [])].slice(0, 30),
    xp: (state.xp ?? 0) + earnedXp,
  };
  return appendActivity(base, {
    title: `Challenge Arena (${result.subject}, ${result.difficulty})`,
    detail: `Scored ${result.score}/${result.total} (${result.percentage}%) · +${earnedXp} XP`,
    subject: result.subject === 'mixed' ? 'general' : result.subject,
    kind: 'challenge',
  });
}

export function record3DModelExplored(
  state: UserProgressState,
  modelId: string,
  modelName: string,
  subject: ActivityLogEntry['subject']
): UserProgressState {
  const existing = state.explored3DModels ?? [];
  if (existing.includes(modelId)) {
    return state;
  }
  const base: UserProgressState = {
    ...state,
    explored3DModels: [...existing, modelId],
  };
  return appendActivity(base, {
    title: `Explored 3D model: ${modelName}`,
    subject,
    kind: 'explorer3d',
  });
}

export function recordAssistantQuestion(state: UserProgressState): UserProgressState {
  const next: UserProgressState = {
    ...state,
    assistantQuestionsAsked: (state.assistantQuestionsAsked ?? 0) + 1,
  };
  saveProgress(next);
  return next;
}

export function recordFormulaCopied(state: UserProgressState, title: string): UserProgressState {
  const next: UserProgressState = {
    ...state,
    libraryFormulasCopied: (state.libraryFormulasCopied ?? 0) + 1,
  };
  saveProgress(next);
  return appendActivity(next, {
    title: `Copied formula: ${title}`,
    subject: 'general',
    kind: 'library',
  });
}

/**
 * Computes real earned XP strictly from actual student achievements and saved activities.
 */
export function computeTotalXP(state: UserProgressState): number {
  const completedExperiments = Object.values(state.experiments).filter((e) => e.completed).length;
  const expXP = completedExperiments * 100;
  const quizXP = Object.values(state.experiments).reduce(
    (sum, e) => sum + (e.bestQuizScore ?? 0) * 20,
    0
  );
  const flashcardXP = state.masteredFlashcards.length * 15;
  const sandboxXP = Math.min(state.virtualLabSessions, 20) * 15;
  const challengeXP = (state.challengeResults ?? []).reduce(
    (sum, c) => sum + c.score * 20 + (c.percentage >= 90 ? 50 : 0),
    0
  );
  const model3DXP = (state.explored3DModels ?? []).length * 25;
  const assistantXP = Math.min(state.assistantQuestionsAsked ?? 0, 20) * 10;
  return expXP + quizXP + flashcardXP + sandboxXP + challengeXP + model3DXP + assistantXP;
}

export function clearAllProgress(): UserProgressState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
  return { ...DEFAULT_STATE };
}

export function setLastRoute(state: UserProgressState, route: NavRoute): UserProgressState {
  const next = { ...state, lastVisitedRoute: route };
  saveProgress(next);
  return next;
}
