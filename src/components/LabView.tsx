import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { EXPERIMENTS_BY_SUBJECT, LAB_METADATA } from '../data';
import type { ExperimentData, SubjectId, UserProgressState } from '../types/lab';
import { getExperimentProgress } from '../utils/storage';
import { SubjectArtwork } from './SubjectArtwork';

interface LabViewProps {
  subject: SubjectId;
  progress: UserProgressState;
  onBackHome: () => void;
  onSelectExperiment: (exp: ExperimentData) => void;
}

export function LabView({ subject, progress, onBackHome, onSelectExperiment }: LabViewProps) {
  const lab = LAB_METADATA[subject];
  const experiments = EXPERIMENTS_BY_SUBJECT[subject];
  const completedCount = experiments.filter(
    (e) => getExperimentProgress(progress, e.id).completed
  ).length;
  const pct = Math.round((completedCount / experiments.length) * 100);

  return (
    <div className="animate-sv-fade-in mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-6 sm:pt-10">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0073E6] transition-colors hover:text-[#004A99]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      {/* Lab header panel */}
      <section className="sv-glass-panel mt-5 grid grid-cols-1 items-center gap-6 rounded-[30px] p-6 md:grid-cols-12 sm:p-8">
        <div className="md:col-span-7">
          <p className="text-xs font-semibold tracking-wide text-[#0073E6]">
            CBSE Class 10 · {experiments.length} Interactive Practicals
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
            {lab.title}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4B627F] sm:text-base">
            {lab.description}
          </p>

          <div className="mt-6 max-w-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F1E33]">
              <span>Chapter Progress</span>
              <span className="font-mono text-[#0073E6] tabular-nums">
                {completedCount}/{experiments.length} ({pct}%)
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#E6F1FE]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0094FF] to-[#00B8FF] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <SubjectArtwork
            subject={lab.id}
            imagePath={lab.imagePath}
            alt={lab.imageAlt}
            className="aspect-[4/3] w-full border border-[#0084FF]/14"
          />
        </div>
      </section>

      {/* Chapter experiment cards */}
      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {experiments.map((exp) => {
          const ep = getExperimentProgress(progress, exp.id);
          return (
            <article
              key={exp.id}
              onClick={() => onSelectExperiment(exp)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectExperiment(exp);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open experiment ${exp.title}`}
              className="sv-bubble-card group flex cursor-pointer flex-col justify-between rounded-[26px] p-6 text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#4B627F]">
                  <span className="font-mono font-semibold text-[#0073E6]">
                    Chapter {exp.chapterNumber}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5" />
                      {exp.estimatedMinutes} min
                    </span>
                    {ep.completed && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#059669]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Done
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="font-display mt-3 text-xl font-bold tracking-tight text-[#0F1E33]">
                  {exp.chapterTitle}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#0066E6]">
                  Practical: {exp.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B627F]">
                  {exp.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
                <span className="font-mono text-xs text-[#4B627F] tabular-nums">
                  {typeof ep.bestQuizScore === 'number'
                    ? `Best Quiz: ${ep.bestQuizScore}/${ep.quizTotal ?? exp.quiz.length}`
                    : `${exp.quiz.length} quiz questions · 11 steps`}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectExperiment(exp);
                  }}
                  className="sv-neon-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  {ep.completed ? 'Review Lab' : 'Open Practical'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
