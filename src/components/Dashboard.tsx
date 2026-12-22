import { ArrowRight, CheckCircle2, ClipboardList, FlaskConical, HelpCircle, Microscope } from 'lucide-react';
import { EXPERIMENTS_BY_SUBJECT, LAB_LIST } from '../data';
import type { SubjectId, UserProgressState } from '../types/lab';
import { getExperimentProgress } from '../utils/storage';
import { SubjectArtwork } from './SubjectArtwork';

interface DashboardProps {
  progress: UserProgressState;
  onEnterLab: (subject: SubjectId) => void;
  onOpenProgress: () => void;
}

const METHOD_STEPS = [
  {
    index: '01',
    title: 'Understand Theory',
    detail: 'Introduction, clear objective, apparatus list, and key scientific equations.',
    icon: ClipboardList,
  },
  {
    index: '02',
    title: 'Run Virtual Practical',
    detail: 'Adjust live sliders, mix real reagents, or build circuits that react accurately.',
    icon: FlaskConical,
  },
  {
    index: '03',
    title: 'Log Observations',
    detail: 'Check procedure steps as you test and review real-time readings automatically.',
    icon: Microscope,
  },
  {
    index: '04',
    title: 'Master with Quiz',
    detail: 'Revise with concise summaries and verify understanding via instant mini quizzes.',
    icon: HelpCircle,
  },
];

export function Dashboard({ progress, onEnterLab, onOpenProgress }: DashboardProps) {
  const totalExperiments =
    EXPERIMENTS_BY_SUBJECT.biology.length +
    EXPERIMENTS_BY_SUBJECT.chemistry.length +
    EXPERIMENTS_BY_SUBJECT.physics.length;

  const totalCompleted = [
    ...EXPERIMENTS_BY_SUBJECT.biology,
    ...EXPERIMENTS_BY_SUBJECT.chemistry,
    ...EXPERIMENTS_BY_SUBJECT.physics,
  ].filter((exp) => getExperimentProgress(progress, exp.id).completed).length;

  return (
    <div className="animate-sv-fade-in mx-auto max-w-6xl px-4 pt-8 pb-28 sm:px-6 sm:pt-12">
      {/* Hero section */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold tracking-wide text-[#0073E6]">
          CBSE Class 10 · Interactive Virtual Laboratory
        </p>
        <h1 className="font-display mt-3 text-[clamp(2.35rem,5vw,3.9rem)] font-extrabold leading-[1.08] tracking-tight text-[#0F1E33] [text-wrap:balance]">
          Explore Science Beyond Textbooks.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4B627F] sm:text-lg">
          Step into an interactive digital lab for Biology, Chemistry, and Physics. Perform real simulations, test hypotheses, observe accurate outcomes, and revise every Class 10 chapter visually.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onEnterLab('chemistry')}
            className="sv-neon-btn flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Start Virtual Practical
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenProgress}
            className="sv-outline-glow-btn cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 tabular-nums"
          >
            {totalCompleted > 0
              ? `View Progress (${totalCompleted}/${totalExperiments})`
              : 'Track Progress Locally'}
          </button>
        </div>
      </section>

      {/* Three interactive subject bubble cards */}
      <section aria-label="Science laboratories" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
        {LAB_LIST.map((lab) => {
          const experiments = EXPERIMENTS_BY_SUBJECT[lab.id];
          const doneCount = experiments.filter(
            (e) => getExperimentProgress(progress, e.id).completed
          ).length;

          return (
            <article
              key={lab.id}
              onClick={() => onEnterLab(lab.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onEnterLab(lab.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Enter ${lab.title}`}
              className="sv-bubble-card group flex cursor-pointer flex-col rounded-[30px] p-5 text-left"
            >
              <SubjectArtwork
                subject={lab.id}
                imagePath={lab.imagePath}
                alt={lab.imageAlt}
                className="aspect-[4/3] w-full border border-[#0084FF]/10"
              />

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#4B627F]">
                  <span className="tabular-nums">{experiments.length} Chapters</span>
                  {doneCount > 0 ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[#059669] tabular-nums">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {doneCount}/{experiments.length} done
                    </span>
                  ) : (
                    <span className="tabular-nums">Interactive Lab</span>
                  )}
                </div>

                <h2 className="font-display mt-2 text-xl font-extrabold tracking-tight text-[#0F1E33]">
                  {lab.cardTitle}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B627F]">
                  {lab.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#0084FF]/10 pt-4">
                  <span className="text-xs font-medium text-[#4B627F]">
                    {lab.topics[0]} & more
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnterLab(lab.id);
                    }}
                    className="sv-neon-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Explore Lab
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Quiet, clean 11-step Practical Lab Method band */}
      <section className="mt-16 rounded-[30px] border border-[#0084FF]/14 bg-white/80 p-6 backdrop-blur-sm sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F1E33]">
              Every Practical Follows One Clear Method
            </h2>
            <p className="mt-1 text-sm text-[#4B627F]">
              From introduction and apparatus to interactive observation logs, scientific explanation, and a mini quiz.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-[#0073E6] tabular-nums">
            11 structured steps · {totalExperiments} CBSE Class 10 practicals
          </span>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {METHOD_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.index} className="flex flex-col gap-2.5 border-t border-[#0084FF]/14 pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#0073E6]">{step.index}</span>
                  <Icon className="h-4 w-4 text-[#0094FF]" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-base font-bold text-[#0F1E33]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#4B627F]">{step.detail}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
