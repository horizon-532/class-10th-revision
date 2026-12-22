import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, X } from 'lucide-react';
import { ALL_EXPERIMENTS, EXPERIMENTS_BY_SUBJECT, LAB_METADATA } from '../data';
import type { ExperimentData, SubjectId, UserProgressState } from '../types/lab';
import { getExperimentProgress } from '../utils/storage';

interface ProgressModalProps {
  open: boolean;
  progress: UserProgressState;
  onClose: () => void;
  onSelectExperiment: (exp: ExperimentData) => void;
  onResetProgress: () => void;
}

export function ProgressModal({
  open,
  progress,
  onClose,
  onSelectExperiment,
  onResetProgress,
}: ProgressModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const totalExperiments = ALL_EXPERIMENTS.length;
  const completedExperiments = ALL_EXPERIMENTS.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;
  const completionPct = Math.round((completedExperiments / totalExperiments) * 100);

  const quizScores = ALL_EXPERIMENTS.map((e) => getExperimentProgress(progress, e.id))
    .filter((p) => typeof p.bestQuizScore === 'number' && typeof p.quizTotal === 'number');
  const totalCorrect = quizScores.reduce((sum, p) => sum + (p.bestQuizScore ?? 0), 0);
  const totalAttempted = quizScores.reduce((sum, p) => sum + (p.quizTotal ?? 0), 0);

  const subjects: SubjectId[] = ['biology', 'chemistry', 'physics'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E33]/35 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-sv-fade-in max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#0094FF]/30 bg-white p-6 shadow-[0_24px_64px_-16px_rgba(0,94,203,0.32)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#0084FF]/12 pb-5">
          <div>
            <h2 id="progress-modal-title" className="font-display text-2xl font-bold text-[#0F1E33]">
              Your Laboratory Progress
            </h2>
            <p className="mt-1 text-sm text-[#4B627F]">
              Saved locally in your browser · CBSE Class 10 Science
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close progress window"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#0084FF]/20 text-[#4B627F] transition-colors hover:bg-[#EEF6FF] hover:text-[#0066E6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary KPI row */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#F2F8FF] p-4">
            <p className="text-xs font-medium text-[#4B627F]">Practicals Completed</p>
            <p className="font-mono mt-1 text-2xl font-semibold text-[#0F1E33] tabular-nums">
              {completedExperiments}/{totalExperiments}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F2F8FF] p-4">
            <p className="text-xs font-medium text-[#4B627F]">Overall Mastery</p>
            <p className="font-mono mt-1 text-2xl font-semibold text-[#0066E6] tabular-nums">
              {completionPct}%
            </p>
          </div>
          <div className="rounded-2xl bg-[#F2F8FF] p-4">
            <p className="text-xs font-medium text-[#4B627F]">Best Quiz Accuracy</p>
            <p className="font-mono mt-1 text-2xl font-semibold text-[#0F1E33] tabular-nums">
              {totalAttempted > 0 ? `${Math.round((totalCorrect / totalAttempted) * 100)}%` : '—'}
            </p>
          </div>
        </div>

        {/* Subject breakdown */}
        <div className="mt-6 space-y-6">
          {subjects.map((subjectId) => {
            const meta = LAB_METADATA[subjectId];
            const list = EXPERIMENTS_BY_SUBJECT[subjectId];
            const done = list.filter((e) => getExperimentProgress(progress, e.id).completed).length;

            return (
              <div key={subjectId}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-[#0F1E33]">{meta.title}</h3>
                  <span className="font-mono text-xs font-medium text-[#4B627F] tabular-nums">
                    {done} of {list.length} done
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E6F1FE]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0094FF] to-[#00B8FF] transition-all duration-300"
                    style={{ width: `${(done / list.length) * 100}%` }}
                  />
                </div>
                <div className="mt-3 divide-y divide-[#0084FF]/10">
                  {list.map((exp) => {
                    const ep = getExperimentProgress(progress, exp.id);
                    return (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => {
                          onSelectExperiment(exp);
                          onClose();
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left transition-colors hover:text-[#0066E6]"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {ep.completed ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                          ) : (
                            <Award className="h-4 w-4 shrink-0 text-[#93B4D8]" />
                          )}
                          <span className="truncate text-sm font-medium text-[#0F1E33]">
                            {exp.chapterNumber}. {exp.chapterTitle}
                          </span>
                        </div>
                        <span className="font-mono shrink-0 text-xs text-[#4B627F] tabular-nums">
                          {typeof ep.bestQuizScore === 'number'
                            ? `Quiz ${ep.bestQuizScore}/${ep.quizTotal ?? exp.quiz.length}`
                            : ep.completed
                              ? 'Completed'
                              : 'Open'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Reset control */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#0084FF]/12 pt-5">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-[#4B627F] transition-colors hover:bg-rose-50 hover:text-rose-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset saved progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-rose-700">Clear all saved scores and steps?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="cursor-pointer rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer rounded-full px-3 py-1 text-xs font-semibold text-[#4B627F] hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="sv-neon-btn cursor-pointer rounded-full px-5 py-2 text-sm font-semibold"
          >
            Continue Learning
          </button>
        </div>
      </div>
    </div>
  );
}
