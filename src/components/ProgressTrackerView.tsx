import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bot,
  Box,
  CheckCircle2,
  Clock,
  FlaskConical,
  HelpCircle,
  Layers,
  Library,
  RotateCcw,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_EXPERIMENTS, EXPERIMENTS_BY_SUBJECT, LAB_METADATA } from '../data';
import { FLASHCARDS } from '../data/flashcards';
import type { ExperimentData, SubjectId, UserProgressState } from '../types/lab';
import { computeTotalXP, getExperimentProgress } from '../utils/storage';

interface ProgressTrackerViewProps {
  progress: UserProgressState;
  onBack: () => void;
  onSelectExperiment: (exp: ExperimentData) => void;
  onOpenFlashcards: () => void;
  onResetProgress: () => void;
}

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(iso).toLocaleDateString();
}

export function ProgressTrackerView({
  progress,
  onBack,
  onSelectExperiment,
  onOpenFlashcards,
  onResetProgress,
}: ProgressTrackerViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalExperiments = ALL_EXPERIMENTS.length;
  const completedList = ALL_EXPERIMENTS.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  );
  const completedCount = completedList.length;
  const remainingCount = totalExperiments - completedCount;

  // Overall weighted percentage: experiments (75%) + flashcards mastered (25%)
  const expPct = totalExperiments > 0 ? completedCount / totalExperiments : 0;
  const flashcardPct = FLASHCARDS.length > 0 ? progress.masteredFlashcards.length / FLASHCARDS.length : 0;
  const overallPct = Math.round((expPct * 0.75 + flashcardPct * 0.25) * 100);

  const subjectStats = (['biology', 'chemistry', 'physics'] as SubjectId[]).map((subjectId) => {
    const list = EXPERIMENTS_BY_SUBJECT[subjectId];
    const done = list.filter((e) => getExperimentProgress(progress, e.id).completed).length;
    const pct = Math.round((done / list.length) * 100);
    return {
      subjectId,
      title: LAB_METADATA[subjectId].title,
      done,
      total: list.length,
      pct,
    };
  });

  const quizRecords = ALL_EXPERIMENTS.map((exp) => ({
    exp,
    ep: getExperimentProgress(progress, exp.id),
  })).filter(({ ep }) => typeof ep.bestQuizScore === 'number' && typeof ep.quizTotal === 'number');

  const totalQuizAttempts = ALL_EXPERIMENTS.reduce(
    (sum, exp) => sum + (getExperimentProgress(progress, exp.id).quizAttempts ?? (getExperimentProgress(progress, exp.id).bestQuizScore !== undefined ? 1 : 0)),
    0
  );
  const sumCorrect = quizRecords.reduce((sum, r) => sum + (r.ep.bestQuizScore ?? 0), 0);
  const sumQuestions = quizRecords.reduce((sum, r) => sum + (r.ep.quizTotal ?? 0), 0);
  const avgQuizPct = sumQuestions > 0 ? Math.round((sumCorrect / sumQuestions) * 100) : null;

  // Animated circular gauge math
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - overallPct / 100);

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

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0084FF]/18 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4B627F] transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Progress
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1">
            <span className="text-xs font-medium text-rose-700">Erase all saved progress?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="cursor-pointer rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="cursor-pointer rounded-full px-2 py-1 text-xs font-semibold text-[#4B627F] hover:text-[#0F1E33]"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Hero circular progress card */}
      <section className="sv-bubble-card mt-5 grid grid-cols-1 items-center gap-8 rounded-[30px] p-6 md:grid-cols-12 sm:p-8">
        <div className="flex items-center justify-center md:col-span-4">
          <div className="relative h-40 w-40">
            <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" role="img" aria-label={`Overall learning progress ${overallPct}%`}>
              <defs>
                <linearGradient id="svProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0094FF" />
                  <stop offset="100%" stopColor="#00C6FF" />
                </linearGradient>
              </defs>
              <circle cx="70" cy="70" r={radius} fill="none" stroke="#E6F1FE" strokeWidth="12" />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="url(#svProgressGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="sv-ring-transition"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-3xl font-bold text-[#0F1E33] tabular-nums">
                {overallPct}%
              </span>
              <span className="text-[11px] font-semibold text-[#0073E6]">Overall</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-8">
          <p className="text-xs font-semibold text-[#0073E6]">
            Live Browser Progress · Saved Locally
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-[#0F1E33]">
            Progress Tracker
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4B627F]">
            Every percentage below is calculated directly from your completed experiments (75% weight) and mastered revision flashcards (25% weight).
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-[#F2F8FF] p-3.5">
              <p className="text-[11px] font-medium text-[#4B627F]">Completed</p>
              <p className="font-mono mt-1 text-xl font-bold text-[#0F1E33] tabular-nums">{completedCount}</p>
            </div>
            <div className="rounded-2xl bg-[#F2F8FF] p-3.5">
              <p className="text-[11px] font-medium text-[#4B627F]">Remaining</p>
              <p className="font-mono mt-1 text-xl font-bold text-[#0F1E33] tabular-nums">{remainingCount}</p>
            </div>
            <div className="rounded-2xl bg-[#F2F8FF] p-3.5">
              <p className="text-[11px] font-medium text-[#4B627F]">Quizzes Attempted</p>
              <p className="font-mono mt-1 text-xl font-bold text-[#0066E6] tabular-nums">{totalQuizAttempts}</p>
            </div>
            <div className="rounded-2xl bg-[#F2F8FF] p-3.5">
              <p className="text-[11px] font-medium text-[#4B627F]">Quiz Accuracy</p>
              <p className="font-mono mt-1 text-xl font-bold text-[#059669] tabular-nums">
                {avgQuizPct !== null ? `${avgQuizPct}%` : '—'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subject Progress Bars */}
      <section className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {subjectStats.map((stat) => (
          <div key={stat.subjectId} className="sv-glass-panel rounded-[26px] p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-[#0F1E33]">{stat.title}</h2>
              <span className="font-mono text-sm font-bold text-[#0066E6] tabular-nums">
                {stat.pct}%
              </span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#E6F1FE]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0094FF] to-[#00C6FF] transition-all duration-500"
                style={{ width: `${stat.pct}%` }}
              />
            </div>
            <p className="font-mono mt-2.5 text-xs text-[#4B627F] tabular-nums">
              {stat.done} of {stat.total} practicals completed
            </p>
          </div>
        ))}
      </section>

      {/* Flashcards & Virtual Lab quick row */}
      <section className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="sv-glass-panel flex items-center justify-between gap-4 rounded-[24px] p-5">
          <div>
            <p className="text-xs font-semibold text-[#0073E6]">Revision Deck</p>
            <p className="font-mono mt-1 text-lg font-bold text-[#0F1E33] tabular-nums">
              {progress.masteredFlashcards.length} / {FLASHCARDS.length} flashcards mastered
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenFlashcards}
            className="sv-outline-glow-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
          >
            <Layers className="h-3.5 w-3.5" />
            Review Cards
          </button>
        </div>

        <div className="sv-glass-panel flex items-center justify-between gap-4 rounded-[24px] p-5">
          <div>
            <p className="text-xs font-semibold text-[#0073E6]">Free-Explore Sandbox</p>
            <p className="font-mono mt-1 text-lg font-bold text-[#0F1E33] tabular-nums">
              {progress.virtualLabSessions} lab sessions logged
            </p>
          </div>
          <FlaskConical className="h-8 w-8 shrink-0 text-[#0094FF]/70" strokeWidth={1.6} />
        </div>
      </section>

      {/* XP, Challenge Arena & 3D Explorer stats */}
      <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sv-glass-panel flex items-center justify-between gap-3 rounded-[24px] p-5">
          <div>
            <p className="text-xs font-semibold text-[#0073E6]">Earned XP</p>
            <p className="font-mono mt-1 text-lg font-bold text-[#0F1E33] tabular-nums">
              {computeTotalXP(progress)} XP
            </p>
          </div>
          <Zap className="h-7 w-7 shrink-0 text-[#0094FF]/75" strokeWidth={1.7} />
        </div>
        <div className="sv-glass-panel flex items-center justify-between gap-3 rounded-[24px] p-5">
          <div>
            <p className="text-xs font-semibold text-[#0073E6]">Challenge Arena</p>
            <p className="font-mono mt-1 text-lg font-bold text-[#0F1E33] tabular-nums">
              {(progress.challengeResults ?? []).length} runs completed
            </p>
          </div>
          <Trophy className="h-7 w-7 shrink-0 text-[#0094FF]/75" strokeWidth={1.7} />
        </div>
        <div className="sv-glass-panel flex items-center justify-between gap-3 rounded-[24px] p-5">
          <div>
            <p className="text-xs font-semibold text-[#0073E6]">3D Science Explorer</p>
            <p className="font-mono mt-1 text-lg font-bold text-[#0F1E33] tabular-nums">
              {(progress.explored3DModels ?? []).length} / 14 models explored
            </p>
          </div>
          <Box className="h-7 w-7 shrink-0 text-[#0094FF]/75" strokeWidth={1.7} />
        </div>
      </section>

      {/* Detailed lists: Completed Practicals + Quiz Scores + Recent Activity */}
      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="sv-glass-panel rounded-[26px] p-6">
          <h2 className="font-display text-lg font-bold text-[#0F1E33]">
            Completed Practicals & Quiz Scores
          </h2>
          {completedList.length === 0 && quizRecords.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-[#F2F8FF] p-5 text-sm leading-relaxed text-[#4B627F]">
              No completed practicals yet. Open any chapter in Biology, Chemistry, or Physics, complete the experiment, and take the mini quiz to see your real scores appear here.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#0084FF]/10">
              {ALL_EXPERIMENTS.filter(
                (exp) =>
                  getExperimentProgress(progress, exp.id).completed ||
                  getExperimentProgress(progress, exp.id).bestQuizScore !== undefined
              ).map((exp) => {
                const ep = getExperimentProgress(progress, exp.id);
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => onSelectExperiment(exp)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left transition-colors hover:text-[#0066E6]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0F1E33]">
                          {exp.chapterTitle}
                        </p>
                        <p className="text-xs capitalize text-[#4B627F]">
                          {exp.subject} · {exp.title}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono shrink-0 text-xs font-semibold text-[#0066E6] tabular-nums">
                      {typeof ep.bestQuizScore === 'number'
                        ? `${ep.bestQuizScore}/${ep.quizTotal ?? exp.quiz.length}`
                        : 'Done'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="sv-glass-panel rounded-[26px] p-6">
          <h2 className="font-display text-lg font-bold text-[#0F1E33]">
            Recently Completed Activities
          </h2>
          {progress.recentActivity.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-[#F2F8FF] p-5 text-sm leading-relaxed text-[#4B627F]">
              Your learning timeline will populate automatically as you finish practicals, submit quizzes, explore the Virtual Lab, or master flashcards.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {progress.recentActivity.slice(0, 8).map((entry) => {
                const Icon =
                  entry.kind === 'quiz'
                    ? HelpCircle
                    : entry.kind === 'flashcard'
                      ? Layers
                      : entry.kind === 'virtual-lab'
                        ? FlaskConical
                        : entry.kind === 'challenge'
                          ? Trophy
                          : entry.kind === 'explorer3d'
                            ? Box
                            : entry.kind === 'assistant'
                              ? Bot
                              : entry.kind === 'library'
                                ? Library
                                : Award;
                return (
                  <li
                    key={entry.id}
                    className="flex items-start justify-between gap-3 rounded-2xl bg-[#F6FAFF] px-4 py-3"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#0094FF]" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#0F1E33]">{entry.title}</p>
                        {entry.detail && (
                          <p className="text-xs text-[#4B627F]">{entry.detail}</p>
                        )}
                      </div>
                    </div>
                    <span className="font-mono inline-flex shrink-0 items-center gap-1 text-[11px] text-[#4B627F] tabular-nums">
                      <Clock className="h-3 w-3" />
                      {formatRelativeTime(entry.timestamp)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
