export type SubjectId = 'biology' | 'chemistry' | 'physics';

export type NavRoute = 'home' | SubjectId | 'more';

export type MoreSubView =
  | 'hub'
  | 'progress'
  | 'virtual-lab'
  | 'flashcards'
  | 'assistant'
  | 'arena'
  | 'explorer3d'
  | 'library'
  | 'achievements';

export type SimulationId =
  | 'stomata-photosynthesis'
  | 'reflex-arc'
  | 'flower-reproduction'
  | 'mendel-punnett'
  | 'energy-pyramid'
  | 'chemical-reactions'
  | 'acids-bases-ph'
  | 'metals-reactivity'
  | 'carbon-compounds'
  | 'optics-rays'
  | 'human-eye-prism'
  | 'electricity-circuit'
  | 'magnetic-effects';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ArenaQuestion extends QuizQuestion {
  subject: SubjectId;
  chapter: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface ChallengeResult {
  id: string;
  subject: SubjectId | 'mixed';
  difficulty: 'easy' | 'medium' | 'hard';
  score: number;
  total: number;
  percentage: number;
  timeSeconds: number;
  completedAt: string;
}

export interface ExperimentData {
  id: string;
  subject: SubjectId;
  chapterNumber: number;
  chapterTitle: string;
  title: string;
  shortDescription: string;
  simId: SimulationId;
  estimatedMinutes: number;
  introduction: string;
  objective: string;
  apparatus: string[];
  theory: {
    summary: string;
    keyEquation?: string;
    keyPoints: string[];
  };
  procedure: string[];
  defaultObservations: string[];
  result: string;
  explanation: string;
  quickSummary: string[];
  quiz: QuizQuestion[];
}

export interface LabMeta {
  id: SubjectId;
  title: string;
  cardTitle: string;
  tagline: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  accentHex: string;
  topics: string[];
}

export interface FlashcardItem {
  id: string;
  subject: SubjectId;
  category: 'Formula' | 'Term' | 'Equation' | 'Law';
  front: string;
  hint: string;
  back: string;
  formula?: string;
}

export interface ActivityLogEntry {
  id: string;
  title: string;
  subject: SubjectId | 'general';
  kind: 'experiment' | 'quiz' | 'virtual-lab' | 'flashcard' | 'challenge' | 'explorer3d' | 'assistant' | 'library';
  timestamp: string;
  detail?: string;
}

export interface ExperimentProgress {
  completed: boolean;
  completedAt?: string;
  checkedSteps: number[];
  quizScore?: number;
  quizTotal?: number;
  bestQuizScore?: number;
  quizAttempts?: number;
  liveObservations: string[];
  lastStepIndex?: number;
}

export interface UserProgressState {
  experiments: Record<string, ExperimentProgress>;
  lastVisitedRoute: NavRoute;
  recentActivity: ActivityLogEntry[];
  masteredFlashcards: string[];
  virtualLabSessions: number;
  challengeResults?: ChallengeResult[];
  explored3DModels?: string[];
  assistantQuestionsAsked?: number;
  libraryFormulasCopied?: number;
  xp?: number;
}
