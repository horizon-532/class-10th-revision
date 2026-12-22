import {
  ArrowLeft,
  Award,
  Box,
  Brain,
  CheckCircle2,
  FlaskConical,
  Layers,
  Lock,
  MessageSquare,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_EXPERIMENTS, EXPERIMENTS_BY_SUBJECT } from '../data';
import { FLASHCARDS } from '../data/flashcards';
import type { UserProgressState } from '../types/lab';
import { computeTotalXP, getExperimentProgress } from '../utils/storage';

interface AchievementsViewProps {
  progress: UserProgressState;
  onBack: () => void;
}

interface RankInfo {
  title: string;
  minXp: number;
  nextXp: number | null;
}

const RANKS: RankInfo[] = [
  { title: 'Lab Novice', minXp: 0, nextXp: 200 },
  { title: 'Science Explorer', minXp: 200, nextXp: 500 },
  { title: 'Field Researcher', minXp: 500, nextXp: 1000 },
  { title: 'Lab Scholar', minXp: 1000, nextXp: 1800 },
  { title: 'Science Master', minXp: 1800, nextXp: null },
];

function getRank(xp: number): RankInfo {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].minXp) return RANKS[i];
  }
  return RANKS[0];
}

interface BadgeDef {
  id: string;
  title: string;
  description: string;
  current: number;
  target: number;
  unlocked: boolean;
  xpReward: string;
}

export function AchievementsView({ progress, onBack }: AchievementsViewProps) {
  const totalXp = computeTotalXP(progress);
  const rank = getRank(totalXp);
  const nextPct = rank.nextXp
    ? Math.min(100, Math.round(((totalXp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100))
    : 100;

  const completedCount = ALL_EXPERIMENTS.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;
  const bioDone = EXPERIMENTS_BY_SUBJECT.biology.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;
  const chemDone = EXPERIMENTS_BY_SUBJECT.chemistry.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;
  const phyDone = EXPERIMENTS_BY_SUBJECT.physics.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;

  const chapterQuizAttempts = ALL_EXPERIMENTS.reduce((sum, exp) => {
    const ep = getExperimentProgress(progress, exp.id);
    return sum + (ep.quizAttempts ?? (ep.bestQuizScore !== undefined ? 1 : 0));
  }, 0);

  const highChapterQuiz = ALL_EXPERIMENTS.some((exp) => {
    const ep = getExperimentProgress(progress, exp.id);
    if (typeof ep.bestQuizScore !== 'number' || typeof ep.quizTotal !== 'number' || ep.quizTotal === 0) {
      return false;
    }
    return ep.bestQuizScore / ep.quizTotal >= 0.9;
  });

  const challengeResults = progress.challengeResults ?? [];
  const highChallengeQuiz = challengeResults.some((c) => c.percentage >= 90);
  const explored3DCount = (progress.explored3DModels ?? []).length;
  const assistantCount = progress.assistantQuestionsAsked ?? 0;
  const flashcardsCount = progress.masteredFlashcards.length;

  const badges: BadgeDef[] = [
    {
      id: 'first-experiment',
      title: 'First Experiment',
      description: 'Complete your first CBSE Class 10 virtual practical.',
      current: Math.min(completedCount, 1),
      target: 1,
      unlocked: completedCount >= 1,
      xpReward: '100 XP / lab',
    },
    {
      id: 'lab-explorer',
      title: 'Sandbox Explorer',
      description: 'Open and experiment in the free-explore Virtual Lab.',
      current: Math.min(progress.virtualLabSessions, 1),
      target: 1,
      unlocked: progress.virtualLabSessions >= 1,
      xpReward: '15 XP / session',
    },
    {
      id: 'biology-explorer',
      title: 'Biology Explorer',
      description: 'Complete all 5 Biology Lab practical chapters.',
      current: bioDone,
      target: EXPERIMENTS_BY_SUBJECT.biology.length,
      unlocked: bioDone >= EXPERIMENTS_BY_SUBJECT.biology.length,
      xpReward: '500 XP total',
    },
    {
      id: 'chemistry-explorer',
      title: 'Chemistry Explorer',
      description: 'Complete all 4 Chemistry Lab practical chapters.',
      current: chemDone,
      target: EXPERIMENTS_BY_SUBJECT.chemistry.length,
      unlocked: chemDone >= EXPERIMENTS_BY_SUBJECT.chemistry.length,
      xpReward: '400 XP total',
    },
    {
      id: 'physics-master',
      title: 'Physics Master',
      description: 'Complete all 4 Physics Lab practical chapters.',
      current: phyDone,
      target: EXPERIMENTS_BY_SUBJECT.physics.length,
      unlocked: phyDone >= EXPERIMENTS_BY_SUBJECT.physics.length,
      xpReward: '400 XP total',
    },
    {
      id: 'triple-scholar',
      title: 'Triple Lab Scholar',
      description: 'Complete at least 1 practical in Biology, Chemistry, and Physics.',
      current: [bioDone >= 1, chemDone >= 1, phyDone >= 1].filter(Boolean).length,
      target: 3,
      unlocked: bioDone >= 1 && chemDone >= 1 && phyDone >= 1,
      xpReward: 'Cross-subject',
    },
    {
      id: 'quiz-champion',
      title: 'Quiz Champion',
      description: 'Score 90% or higher on any chapter quiz or Challenge Arena run.',
      current: highChapterQuiz || highChallengeQuiz ? 1 : 0,
      target: 1,
      unlocked: highChapterQuiz || highChallengeQuiz,
      xpReward: '+50 bonus XP',
    },
    {
      id: 'arena-challenger',
      title: 'Arena Challenger',
      description: 'Finish 3 quiz runs inside the Challenge Arena.',
      current: Math.min(challengeResults.length, 3),
      target: 3,
      unlocked: challengeResults.length >= 3,
      xpReward: '20 XP / correct',
    },
    {
      id: '3d-explorer',
      title: '3D Explorer',
      description: 'Inspect 5 interactive models in the 3D Science Explorer.',
      current: Math.min(explored3DCount, 5),
      target: 5,
      unlocked: explored3DCount >= 5,
      xpReward: '25 XP / model',
    },
    {
      id: 'memory-builder',
      title: 'Memory Builder',
      description: 'Master 5 or more revision flashcards.',
      current: Math.min(flashcardsCount, 5),
      target: 5,
      unlocked: flashcardsCount >= 5,
      xpReward: '15 XP / card',
    },
    {
      id: 'curious-mind',
      title: 'Curious Mind',
      description: 'Ask 3 questions to the AI Science Assistant.',
      current: Math.min(assistantCount, 3),
      target: 3,
      unlocked: assistantCount >= 3,
      xpReward: '10 XP / question',
    },
    {
      id: 'science-master',
      title: 'Science Master',
      description: 'Complete every single practical across all 3 laboratories.',
      current: completedCount,
      target: ALL_EXPERIMENTS.length,
      unlocked: completedCount === ALL_EXPERIMENTS.length,
      xpReward: 'All 13 labs',
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  const milestones = [
    { label: 'Experiments', value: `${completedCount}/${ALL_EXPERIMENTS.length}`, icon: FlaskConical },
    { label: 'Chapter Quizzes', value: String(chapterQuizAttempts), icon: Brain },
    { label: 'Arena Runs', value: String(challengeResults.length), icon: Trophy },
    { label: '3D Models', value: `${explored3DCount}/14`, icon: Box },
    { label: 'Flashcards', value: `${flashcardsCount}/${FLASHCARDS.length}`, icon: Layers },
    { label: 'AI Questions', value: String(assistantCount), icon: MessageSquare },
  ];

  return (
    <div className="animate-sv-fade-in mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0073E6] hover:text-[#004A99]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to More
        </button>
        <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
          {unlockedCount} / {badges.length} badges unlocked
        </span>
      </div>

      {/* Hero XP & Rank Card */}
      <section className="sv-bubble-card mt-5 rounded-[30px] p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#0073E6]">
              Achievement System · Earned From Real Activity
            </p>
            <h1 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
              {rank.title}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4B627F]">
              Every XP point and badge below is calculated strictly from your real completed experiments, quizzes, flashcards, 3D model inspections, and Challenge Arena scores.
            </p>
          </div>

          <div className="rounded-3xl border border-[#0094FF]/20 bg-[#F2F8FF] p-5 md:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066E6]">
                <Zap className="h-4 w-4" />
                Total Earned XP
              </span>
              <span className="font-mono text-2xl font-extrabold text-[#0F1E33] tabular-nums">
                {totalXp} XP
              </span>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0094FF] to-[#00C6FF] transition-all duration-500"
                style={{ width: `${nextPct}%` }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#4B627F] tabular-nums">
              <span>{rank.minXp} XP</span>
              <span>
                {rank.nextXp ? `${rank.nextXp - totalXp} XP to next rank` : 'Max Rank Reached'}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {milestones.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="rounded-2xl bg-[#F6FAFF] p-3.5 text-center">
                <Icon className="mx-auto h-4 w-4 text-[#0094FF]" />
                <p className="font-mono mt-1.5 text-base font-bold text-[#0F1E33] tabular-nums">
                  {m.value}
                </p>
                <p className="text-[11px] font-medium text-[#4B627F]">{m.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Badges Grid */}
      <section className="mt-6">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#0F1E33]">
            Badges & Milestones
          </h2>
          <p className="text-xs text-[#4B627F]">Progress saves automatically in your browser</p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((badge) => {
            const pct = Math.min(100, Math.round((badge.current / badge.target) * 100));
            return (
              <article
                key={badge.id}
                className={`rounded-[24px] border p-5 transition-all ${
                  badge.unlocked
                    ? 'border-[#0094FF]/45 bg-white shadow-[0_10px_28px_-14px_rgba(0,148,255,0.4)]'
                    : 'border-[#0084FF]/12 bg-[#F8FBFF]/90'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                        badge.unlocked
                          ? 'bg-[#0094FF] text-white shadow-[0_6px_16px_-6px_rgba(0,148,255,0.65)]'
                          : 'bg-[#E5EFFB] text-[#6B82A0]'
                      }`}
                    >
                      {badge.unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-display text-sm font-bold text-[#0F1E33]">
                          {badge.title}
                        </h3>
                        {badge.unlocked && <CheckCircle2 className="h-4 w-4 text-[#059669]" />}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#4B627F]">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] tabular-nums">
                    <span className={badge.unlocked ? 'font-semibold text-[#059669]' : 'text-[#4B627F]'}>
                      {badge.unlocked ? 'Unlocked' : `${badge.current} / ${badge.target}`}
                    </span>
                    <span className="text-[#0073E6]">{badge.xpReward}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#E6F1FE]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        badge.unlocked
                          ? 'bg-emerald-500'
                          : 'bg-gradient-to-r from-[#0094FF] to-[#00C6FF]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
