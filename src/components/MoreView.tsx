import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Box,
  CheckCircle2,
  FlaskConical,
  Layers,
  Library,
  Lock,
  Trophy,
} from 'lucide-react';
import { ALL_EXPERIMENTS, EXPERIMENTS_BY_SUBJECT } from '../data';
import { FLASHCARDS } from '../data/flashcards';
import { LIBRARY_ENTRIES, PERIODIC_ELEMENTS } from '../data/libraryData';
import type { MoreSubView, UserProgressState } from '../types/lab';
import { computeTotalXP, getExperimentProgress } from '../utils/storage';

interface MoreViewProps {
  progress: UserProgressState;
  onOpenSubView: (view: MoreSubView) => void;
}

export function MoreView({ progress, onOpenSubView }: MoreViewProps) {
  const completedCount = ALL_EXPERIMENTS.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;
  const quizAttempts = ALL_EXPERIMENTS.reduce(
    (sum, e) => sum + (getExperimentProgress(progress, e.id).quizAttempts ?? (getExperimentProgress(progress, e.id).bestQuizScore !== undefined ? 1 : 0)),
    0
  );
  const perfectQuiz = ALL_EXPERIMENTS.some((e) => {
    const ep = getExperimentProgress(progress, e.id);
    return typeof ep.bestQuizScore === 'number' && ep.bestQuizScore === ep.quizTotal;
  });

  const bioDone = EXPERIMENTS_BY_SUBJECT.biology.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;
  const chemDone = EXPERIMENTS_BY_SUBJECT.chemistry.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;
  const phyDone = EXPERIMENTS_BY_SUBJECT.physics.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;

  const expPct = completedCount / ALL_EXPERIMENTS.length;
  const fcPct = progress.masteredFlashcards.length / FLASHCARDS.length;
  const overallPct = Math.round((expPct * 0.75 + fcPct * 0.25) * 100);

  const achievements = [
    {
      id: 'first-step',
      title: 'First Practical',
      detail: 'Complete any 1 virtual experiment',
      unlocked: completedCount >= 1,
    },
    {
      id: 'sandbox-explorer',
      title: 'Lab Explorer',
      detail: 'Visit the free-explore Virtual Lab',
      unlocked: progress.virtualLabSessions >= 1,
    },
    {
      id: 'quiz-whiz',
      title: 'Perfect Score',
      detail: 'Score 100% on any chapter quiz',
      unlocked: perfectQuiz,
    },
    {
      id: 'flashcard-scholar',
      title: 'Memory Builder',
      detail: 'Master 5 or more revision flashcards',
      unlocked: progress.masteredFlashcards.length >= 5,
    },
    {
      id: 'bio-complete',
      title: 'Biology Specialist',
      detail: 'Complete all 5 Biology chapters',
      unlocked: bioDone === EXPERIMENTS_BY_SUBJECT.biology.length,
    },
    {
      id: 'all-round',
      title: 'Triple Lab Scholar',
      detail: 'Complete at least 1 lab in each subject',
      unlocked: bioDone >= 1 && chemDone >= 1 && phyDone >= 1,
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="animate-sv-fade-in mx-auto max-w-6xl px-4 pt-8 pb-28 sm:px-6 sm:pt-10">
      <section className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-[#0073E6]">
          More Tools · Progress & Exploration
        </p>
        <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
          More Inside SCIENCEVERSE
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4B627F] sm:text-base">
          Track your real learning progress, freely experiment in the open Virtual Lab sandbox, or revise Class 10 terms and formulas with interactive flashcards.
        </p>
      </section>

      {/* Main clickable feature cards */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Progress Tracker Card */}
        <article
          onClick={() => onOpenSubView('progress')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenSubView('progress');
            }
          }}
          tabIndex={0}
          role="button"
          className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
              <BarChart3 className="h-6 w-6" strokeWidth={2} />
            </div>
            <h2 className="font-display mt-5 text-xl font-bold text-[#0F1E33]">
              Progress Tracker
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
              View your live completion ring, Biology/Chemistry/Physics bars, quiz scores, and recent study timeline saved in your browser.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
            <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
              {overallPct}% overall · {quizAttempts} quiz{quizAttempts === 1 ? '' : 'zes'}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073E6]">
              Open
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </article>

        {/* Virtual Lab Sandbox Card */}
        <article
          onClick={() => onOpenSubView('virtual-lab')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenSubView('virtual-lab');
            }
          }}
          tabIndex={0}
          role="button"
          className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
              <FlaskConical className="h-6 w-6" strokeWidth={2} />
            </div>
            <h2 className="font-display mt-5 text-xl font-bold text-[#0F1E33]">
              Virtual Lab — Explore
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
              Freely experiment inside dedicated Biology, Chemistry, and Physics sandboxes with live cell explorers, chemical mixing, and circuits.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
            <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
              3 open lab environments
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073E6]">
              Enter
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </article>

        {/* Quick-Revision Flashcards Card */}
        <article
          onClick={() => onOpenSubView('flashcards')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenSubView('flashcards');
            }
          }}
          tabIndex={0}
          role="button"
          className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
              <Layers className="h-6 w-6" strokeWidth={2} />
            </div>
            <h2 className="font-display mt-5 text-xl font-bold text-[#0F1E33]">
              Revision Flashcards
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
              Flip interactive 3D flashcards covering key CBSE Class 10 equations, laws, formulas, and scientific definitions.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
            <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
              {progress.masteredFlashcards.length}/{FLASHCARDS.length} mastered
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073E6]">
              Study
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </article>
      </section>

      {/* New interactive learning tools */}
      <section className="mt-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#0F1E33]">
            Explore New Lab Features
          </h2>
          <p className="text-xs text-[#4B627F]">
            All activities sync automatically with your Progress Tracker
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* AI Science Assistant Card */}
          <article
            onClick={() => onOpenSubView('assistant')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenSubView('assistant');
              }
            }}
            tabIndex={0}
            role="button"
            className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
                <Bot className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E33]">
                AI Science Assistant
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
                Ask Class 10 Biology, Chemistry, or Physics questions for step-by-step explanations, formulas, and practical guidance.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
              <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
                {progress.assistantQuestionsAsked ?? 0} questions asked
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073E6]">
                Ask
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </article>

          {/* Challenge Arena Card */}
          <article
            onClick={() => onOpenSubView('arena')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenSubView('arena');
              }
            }}
            tabIndex={0}
            role="button"
            className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
                <Trophy className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E33]">
                Challenge Arena
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
                Test yourself with timed Biology, Chemistry, Physics, and mixed MCQ quizzes across Easy, Medium, and Hard levels.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
              <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
                {(progress.challengeResults ?? []).length} runs completed
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073E6]">
                Play
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </article>

          {/* 3D Science Explorer Card */}
          <article
            onClick={() => onOpenSubView('explorer3d')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenSubView('explorer3d');
              }
            }}
            tabIndex={0}
            role="button"
            className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
                <Box className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E33]">
                3D Science Explorer
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
                Rotate, zoom, and click parts on interactive 3D models of organs, cells, molecules, lenses, mirrors, magnets, and circuits.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
              <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
                {(progress.explored3DModels ?? []).length}/14 models explored
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073E6]">
                Explore
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </article>

          {/* Science Library Card */}
          <article
            onClick={() => onOpenSubView('library')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenSubView('library');
              }
            }}
            tabIndex={0}
            role="button"
            className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
                <Library className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E33]">
                Science Library
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
                Search concise Class 10 notes, balanced equations, physics laws with one-click Copy Formula, and an interactive Periodic Table.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
              <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
                {LIBRARY_ENTRIES.length} notes · {PERIODIC_ELEMENTS.length} elements
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073E6]">
                Browse
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </article>

          {/* Achievement System Card */}
          <article
            onClick={() => onOpenSubView('achievements')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenSubView('achievements');
              }
            }}
            tabIndex={0}
            role="button"
            className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 text-left sm:col-span-2 lg:col-span-2"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
                <Award className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E33]">
                Achievement System
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B627F]">
                Earn real XP points, advance from Lab Novice to Science Master, and unlock 12 subject, quiz, 3D exploration, and revision badges saved directly in your browser.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
              <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
                {computeTotalXP(progress)} XP earned
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073E6]">
                View Badges
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </article>
        </div>
      </section>

      {/* Learning Achievements */}
      <section className="sv-glass-panel mt-8 rounded-[28px] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">
              Learning Achievements
            </h2>
            <p className="mt-0.5 text-sm text-[#4B627F]">
              Unlocked automatically as you complete experiments, quizzes, and revisions.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-[#0066E6] tabular-nums">
            {unlockedCount} / {achievements.length} unlocked
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`flex items-start gap-3 rounded-2xl border p-4 transition-all ${
                ach.unlocked
                  ? 'border-[#0094FF]/40 bg-white shadow-[0_6px_20px_-10px_rgba(0,148,255,0.28)]'
                  : 'border-[#0084FF]/10 bg-[#F6FAFF]/80 opacity-75'
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  ach.unlocked ? 'bg-[#0094FF] text-white' : 'bg-[#E2EEFC] text-[#6B82A0]'
                }`}
              >
                {ach.unlocked ? (
                  <Award className="h-4 w-4" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-[#0F1E33]">{ach.title}</h3>
                  {ach.unlocked && <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#4B627F]">{ach.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About ScienceVerse */}
      <section className="sv-glass-panel mt-6 rounded-[28px] p-6 sm:p-7">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EEF6FF] text-[#0094FF]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">
              About SCIENCEVERSE
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4B627F]">
              SCIENCEVERSE is an interactive virtual science laboratory crafted for CBSE Class 10 students. Instead of memorizing static textbook diagrams, you can mix scientifically verified reagents, inspect cell organelles, trace real ray intersections, construct circuits obeying Ohm’s Law, and track your mastery offline in your browser—with zero sign-up or backend fees required.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
