import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Circle,
  FlaskConical,
  Sparkles,
} from 'lucide-react';
import type { ExperimentData, ExperimentProgress } from '../types/lab';
import { BiologySimulation } from './simulations/BiologySims';
import { ChemistrySimulation } from './simulations/ChemistrySims';
import { PhysicsSimulation } from './simulations/PhysicsSims';

interface ExperimentWorkspaceProps {
  experiment: ExperimentData;
  progress: ExperimentProgress;
  onBack: () => void;
  onToggleStep: (stepIndex: number) => void;
  onLogObservation: (text: string) => void;
  onQuizComplete: (score: number, total: number) => void;
  onMarkComplete: () => void;
}

const SECTIONS = [
  '1. Introduction',
  '2. Objective',
  '3. Apparatus',
  '4. Theory',
  '5. Virtual Lab',
  '6. Procedure',
  '7. Observation',
  '8. Result',
  '9. Explanation',
  '10. Summary',
  '11. Mini Quiz',
];

export function ExperimentWorkspace({
  experiment,
  progress,
  onBack,
  onToggleStep,
  onLogObservation,
  onQuizComplete,
  onMarkComplete,
}: ExperimentWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<number>(progress.lastStepIndex ?? 4);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const celebTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (celebTimerRef.current !== null) {
        window.clearTimeout(celebTimerRef.current);
      }
    };
  }, []);

  const quizScore = experiment.quiz.reduce(
    (sum, q) => sum + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    onQuizComplete(quizScore, experiment.quiz.length);
    setShowCelebration(true);
    if (celebTimerRef.current !== null) window.clearTimeout(celebTimerRef.current);
    celebTimerRef.current = window.setTimeout(() => setShowCelebration(false), 2600);
  };

  const renderSimulation = () => {
    if (experiment.subject === 'biology') {
      return <BiologySimulation simId={experiment.simId} onLogObservation={onLogObservation} />;
    }
    if (experiment.subject === 'chemistry') {
      return <ChemistrySimulation simId={experiment.simId} onLogObservation={onLogObservation} />;
    }
    return <PhysicsSimulation simId={experiment.simId} onLogObservation={onLogObservation} />;
  };

  const allAnswered = experiment.quiz.every((q) => typeof selectedAnswers[q.id] === 'number');

  return (
    <div className="animate-sv-fade-in relative mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8">
      {/* Lightweight completion celebration burst */}
      {showCelebration && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center"
        >
          <div className="animate-sv-fade-in flex items-center gap-2 rounded-full border border-[#0094FF]/40 bg-white px-5 py-2.5 text-sm font-bold text-[#0066E6] shadow-[0_12px_36px_-8px_rgba(0,148,255,0.45)]">
            <Award className="h-4 w-4 text-[#059669]" />
            Practical Completed! Score {quizScore}/{experiment.quiz.length} saved.
          </div>
        </div>
      )}

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0073E6] hover:text-[#004A99]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {experiment.subject.charAt(0).toUpperCase() + experiment.subject.slice(1)} Lab
        </button>

        <div className="flex items-center gap-3 text-xs font-semibold">
          {progress.completed ? (
            <span className="inline-flex items-center gap-1 text-[#059669]">
              <CheckCircle2 className="h-4 w-4" />
              Completed
            </span>
          ) : (
            <button
              type="button"
              onClick={onMarkComplete}
              className="sv-outline-glow-btn cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
            >
              Mark Practical Complete
            </button>
          )}
        </div>
      </div>

      {/* Title card */}
      <div className="sv-glass-panel mt-4 rounded-[28px] p-6">
        <p className="text-xs font-semibold text-[#0073E6]">
          Chapter {experiment.chapterNumber} · {experiment.chapterTitle}
        </p>
        <h1 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F1E33] sm:text-3xl">
          {experiment.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4B627F]">
          {experiment.shortDescription}
        </p>

        {/* 11-step horizontal stepper navigation */}
        <div className="mt-5 flex gap-1.5 overflow-x-auto pb-1">
          {SECTIONS.map((label, idx) => {
            const active = activeTab === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`cursor-pointer whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#0094FF] text-white shadow-[0_0_14px_rgba(0,148,255,0.38)]'
                    : 'bg-[#EEF6FF] text-[#4B627F] hover:bg-[#DCEEFF] hover:text-[#0F1E33]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active step panel */}
      <div className="sv-glass-panel mt-5 rounded-[28px] p-6 sm:p-7">
        {activeTab === 0 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">1. Experiment Introduction</h2>
            <p className="max-w-3xl text-base leading-relaxed text-[#4B627F]">
              {experiment.introduction}
            </p>
          </div>
        )}

        {activeTab === 1 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">2. Objective</h2>
            <p className="max-w-3xl text-base leading-relaxed text-[#0F1E33]">
              {experiment.objective}
            </p>
          </div>
        )}

        {activeTab === 2 && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">3. Required Apparatus</h2>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {experiment.apparatus.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-2xl bg-[#F2F8FF] px-4 py-3 text-sm font-medium text-[#0F1E33]"
                >
                  <FlaskConical className="h-4 w-4 shrink-0 text-[#0094FF]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 3 && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">4. Theory</h2>
            <p className="max-w-3xl text-base leading-relaxed text-[#4B627F]">
              {experiment.theory.summary}
            </p>
            {experiment.theory.keyEquation && (
              <div className="font-mono rounded-2xl border border-[#0084FF]/20 bg-[#F2F8FF] p-4 text-sm font-semibold text-[#005ECB]">
                {experiment.theory.keyEquation}
              </div>
            )}
            <ul className="space-y-2 pt-1">
              {experiment.theory.keyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F1E33]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0094FF]" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 4 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#0F1E33]">
                5. Interactive Virtual Experiment
              </h2>
              <span className="text-xs font-medium text-[#0073E6]">
                Actions automatically log to Step 7 (Observation)
              </span>
            </div>
            {renderSimulation()}
          </div>
        )}

        {activeTab === 5 && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">6. Step-by-Step Procedure</h2>
            <p className="text-sm text-[#4B627F]">Check off each step as you perform it in the virtual lab:</p>
            <div className="space-y-2.5">
              {experiment.procedure.map((stepText, idx) => {
                const checked = progress.checkedSteps.includes(idx);
                return (
                  <button
                    key={stepText}
                    type="button"
                    onClick={() => onToggleStep(idx)}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                      checked
                        ? 'border-[#059669]/35 bg-emerald-50/70'
                        : 'border-[#0084FF]/14 bg-white hover:bg-[#F2F8FF]'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[#93B4D8]" />
                    )}
                    <span className={`text-sm leading-relaxed ${checked ? 'text-[#065F46] line-through' : 'text-[#0F1E33]'}`}>
                      <strong className="mr-1.5 font-mono text-xs">{idx + 1}.</strong>
                      {stepText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 6 && (
          <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">7. Observation</h2>

            {progress.liveObservations.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0073E6]">
                  Your Live Logged Readings
                </h3>
                <ul className="space-y-2">
                  {progress.liveObservations.map((obs, i) => (
                    <li
                      key={`${obs}-${i}`}
                      className="rounded-2xl border border-[#0094FF]/22 bg-[#EEF6FF] px-4 py-3 text-sm text-[#0F1E33]"
                    >
                      {obs}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[#4B627F]">
                Standard Expected Observations
              </h3>
              <ul className="space-y-2">
                {experiment.defaultObservations.map((obs) => (
                  <li key={obs} className="flex items-start gap-2.5 rounded-2xl bg-[#F8FBFF] px-4 py-3 text-sm text-[#4B627F]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0094FF]" />
                    {obs}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 7 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">8. Result</h2>
            <p className="rounded-2xl border border-[#059669]/25 bg-emerald-50/70 p-5 text-base font-medium leading-relaxed text-[#065F46]">
              {experiment.result}
            </p>
          </div>
        )}

        {activeTab === 8 && (
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">9. Scientific Explanation</h2>
            <p className="max-w-3xl text-base leading-relaxed text-[#4B627F]">
              {experiment.explanation}
            </p>
          </div>
        )}

        {activeTab === 9 && (
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F1E33]">10. Quick Summary</h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {experiment.quickSummary.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl bg-[#F2F8FF] p-4 text-sm font-medium leading-relaxed text-[#0F1E33]"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#0094FF]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 10 && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#0F1E33]">11. Mini Quiz</h2>
              {quizSubmitted && (
                <span className="font-mono text-sm font-bold text-[#0066E6] tabular-nums">
                  Score: {quizScore}/{experiment.quiz.length}
                </span>
              )}
            </div>

            <div className="space-y-5">
              {experiment.quiz.map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                return (
                  <div key={q.id} className="rounded-2xl border border-[#0084FF]/14 bg-[#F9FCFF] p-5">
                    <p className="text-sm font-bold text-[#0F1E33]">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let style = 'border-[#0084FF]/16 bg-white text-[#0F1E33] hover:border-[#0094FF]';
                        if (quizSubmitted) {
                          if (isCorrect) style = 'border-[#059669] bg-emerald-50 text-[#065F46] font-semibold';
                          else if (isPicked && !isCorrect) style = 'border-rose-400 bg-rose-50 text-rose-800';
                        } else if (isPicked) {
                          style = 'border-[#0094FF] bg-[#EEF6FF] text-[#005ECB] font-semibold';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors sm:text-sm ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="mt-3 text-xs leading-relaxed text-[#4B627F]">
                        <strong className="text-[#0F1E33]">Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmitQuiz}
                  className="sv-neon-btn cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Check Answers & Save Score
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="sv-outline-glow-btn cursor-pointer rounded-full px-5 py-2 text-sm font-semibold"
                >
                  Retake Quiz
                </button>
              )}
            </div>
          </div>
        )}

        {/* Footer step controls */}
        <div className="mt-8 flex items-center justify-between border-t border-[#0084FF]/12 pt-5">
          <button
            type="button"
            disabled={activeTab === 0}
            onClick={() => setActiveTab((prev) => Math.max(0, prev - 1))}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#4B627F] transition-colors hover:bg-[#EEF6FF] hover:text-[#0066E6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Previous Step
          </button>

          <span className="font-mono text-xs text-[#4B627F] tabular-nums">
            Step {activeTab + 1} / {SECTIONS.length}
          </span>

          <button
            type="button"
            disabled={activeTab === SECTIONS.length - 1}
            onClick={() => setActiveTab((prev) => Math.min(SECTIONS.length - 1, prev + 1))}
            className="sv-neon-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next Step
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
