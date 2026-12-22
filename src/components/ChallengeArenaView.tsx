import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ARENA_QUESTIONS } from '../data/arenaQuestions';
import type { ArenaQuestion, ChallengeResult, SubjectId } from '../types/lab';

interface ChallengeArenaViewProps {
  pastResults: ChallengeResult[];
  onBack: () => void;
  onSaveResult: (result: Omit<ChallengeResult, 'id' | 'completedAt'>) => void;
}

type ArenaSubject = 'mixed' | SubjectId;
type Difficulty = 'all' | 'easy' | 'medium' | 'hard';

export function ChallengeArenaView({
  pastResults,
  onBack,
  onSaveResult,
}: ChallengeArenaViewProps) {
  const [subject, setSubject] = useState<ArenaSubject>('mixed');
  const [difficulty, setDifficulty] = useState<Difficulty>('all');
  const [chapter, setChapter] = useState<string>('all');
  const [timed, setTimed] = useState(true);

  const [phase, setPhase] = useState<'setup' | 'playing' | 'results'>('setup');
  const [questions, setQuestions] = useState<ArenaQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [remainingSec, setRemainingSec] = useState(120);
  const timerRef = useRef<number | null>(null);
  const savedRef = useRef(false);

  const availableChapters = useMemo(() => {
    const filtered = ARENA_QUESTIONS.filter((q) =>
      subject === 'mixed' ? true : q.subject === subject
    );
    return Array.from(new Set(filtered.map((q) => q.chapter)));
  }, [subject]);

  const matchingPool = useMemo(() => {
    return ARENA_QUESTIONS.filter((q) => {
      if (subject !== 'mixed' && q.subject !== subject) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      if (chapter !== 'all' && q.chapter !== chapter) return false;
      return true;
    });
  }, [subject, difficulty, chapter]);

  useEffect(() => {
    if (phase !== 'playing') return;
    timerRef.current = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      if (timed) {
        setRemainingSec((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [phase, timed]);

  useEffect(() => {
    if (phase === 'playing' && timed && remainingSec === 0) {
      finishQuiz(score, questions.length, elapsedSec);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec, timed, phase]);

  const finishQuiz = (finalScore: number, total: number, timeTaken: number) => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    setPhase('results');
    if (!savedRef.current && total > 0) {
      savedRef.current = true;
      onSaveResult({
        subject,
        difficulty: difficulty === 'all' ? 'medium' : difficulty,
        score: finalScore,
        total,
        percentage: Math.round((finalScore / total) * 100),
        timeSeconds: Math.max(1, timeTaken),
      });
    }
  };

  const startQuiz = () => {
    const pool = [...matchingPool];
    if (pool.length === 0) return;
    // Shuffle deterministically-safe via Fisher-Yates
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, Math.min(9, pool.length));
    setQuestions(chosen);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setElapsedSec(0);
    setRemainingSec(chosen.length * 25);
    savedRef.current = false;
    setPhase('playing');
  };

  const current = questions[index];

  const handleSelectOption = (optIdx: number) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      finishQuiz(score, questions.length, elapsedSec);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="animate-sv-fade-in mx-auto max-w-4xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0073E6] hover:text-[#004A99]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to More
      </button>

      {phase === 'setup' && (
        <div className="mt-4 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#0073E6]">Timed Quiz Battles</p>
            <h1 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#0F1E33]">
              Challenge Arena
            </h1>
            <p className="mt-1.5 text-sm text-[#4B627F]">
              Test your CBSE Class 10 knowledge across Biology, Chemistry, Physics, or mixed challenges and earn XP for your Progress Tracker.
            </p>
          </div>

          <div className="sv-bubble-card space-y-5 rounded-[28px] p-6">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#4B627F]">Subject Mode</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(['mixed', 'biology', 'chemistry', 'physics'] as ArenaSubject[]).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setSubject(sub);
                      setChapter('all');
                    }}
                    className={`cursor-pointer rounded-full py-2 text-xs font-semibold capitalize transition-colors ${
                      subject === sub
                        ? 'bg-[#0094FF] text-white shadow-[0_0_12px_rgba(0,148,255,0.34)]'
                        : 'bg-[#EEF6FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                    }`}
                  >
                    {sub === 'mixed' ? 'Mixed Science' : sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold text-[#4B627F]">Difficulty</p>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['all', 'easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficulty(d)}
                      className={`cursor-pointer rounded-xl py-2 text-xs font-semibold capitalize transition-colors ${
                        difficulty === d
                          ? 'bg-[#0F1E33] text-white'
                          : 'bg-[#F2F8FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="arena-chapter" className="mb-2 block text-xs font-semibold text-[#4B627F]">
                  Chapter Filter
                </label>
                <select
                  id="arena-chapter"
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  className="w-full rounded-xl border border-[#0084FF]/22 bg-[#F6FAFF] px-3 py-2 text-xs font-semibold text-[#0F1E33] focus:border-[#0094FF] focus:outline-none"
                >
                  <option value="all">All Chapters</option>
                  {availableChapters.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0084FF]/10 pt-4">
              <button
                type="button"
                onClick={() => setTimed((t) => !t)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  timed
                    ? 'bg-[#EEF6FF] text-[#0066E6] border border-[#0094FF]/40'
                    : 'bg-slate-100 text-[#4B627F]'
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                Timed Mode: {timed ? 'ON (25s / Q)' : 'OFF'}
              </button>

              <button
                type="button"
                disabled={matchingPool.length === 0}
                onClick={startQuiz}
                className="sv-neon-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold disabled:opacity-50"
              >
                Start Challenge ({Math.min(9, matchingPool.length)} Qs)
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {pastResults.length > 0 && (
            <div className="sv-glass-panel rounded-[26px] p-5">
              <h2 className="font-display text-base font-bold text-[#0F1E33]">
                Recent Challenge History
              </h2>
              <div className="mt-3 divide-y divide-[#0084FF]/10">
                {pastResults.slice(0, 5).map((r) => (
                  <div key={r.id} className="flex items-center justify-between py-2.5 text-xs">
                    <span className="font-semibold capitalize text-[#0F1E33]">
                      {r.subject === 'mixed' ? 'Mixed Science' : r.subject} · {r.difficulty}
                    </span>
                    <span className="font-mono text-[#0066E6] tabular-nums">
                      {r.score}/{r.total} ({r.percentage}%) · {r.timeSeconds}s
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'playing' && current && (
        <div className="mt-4 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="font-mono text-[#0073E6] tabular-nums">
              Question {index + 1} / {questions.length} · Score {score}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF6FF] px-3 py-1 font-mono text-[#0066E6] tabular-nums">
              <Clock className="h-3.5 w-3.5" />
              {timed ? `${remainingSec}s left` : `${elapsedSec}s`}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-[#E6F1FE]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0094FF] to-[#00C6FF] transition-all duration-300"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="sv-bubble-card rounded-[28px] p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B627F]">
              <span className="capitalize text-[#0073E6]">{current.subject}</span>
              <span>·</span>
              <span>{current.chapter}</span>
              <span>·</span>
              <span className="capitalize">{current.difficulty}</span>
            </div>

            <h2 className="font-display mt-3 text-xl font-bold leading-snug text-[#0F1E33]">
              {current.question}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {current.options.map((opt, optIdx) => {
                const isPicked = selected === optIdx;
                const isRight = optIdx === current.correctIndex;
                let cls = 'border-[#0084FF]/18 bg-[#F8FBFF] text-[#0F1E33] hover:border-[#0094FF]';
                if (selected !== null) {
                  if (isRight) cls = 'border-[#059669] bg-emerald-50 text-[#065F46] font-semibold';
                  else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-800';
                  else cls = 'border-slate-200 bg-slate-50 text-slate-500';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selected !== null}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm transition-all ${cls}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />}
                    {selected !== null && isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="animate-sv-fade-in mt-5 rounded-2xl bg-[#EEF6FF] p-4 text-sm">
                <p className={`font-bold ${selected === current.correctIndex ? 'text-[#059669]' : 'text-rose-700'}`}>
                  {selected === current.correctIndex ? 'Correct! +20 XP' : 'Not quite right'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#0F1E33]">{current.explanation}</p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="sv-neon-btn mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold"
                >
                  {index + 1 >= questions.length ? 'View Results' : 'Next Question'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'results' && (
        <div className="sv-bubble-card mt-6 rounded-[30px] p-7 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF6FF] text-[#0094FF]">
            {pct >= 80 ? <Trophy className="h-8 w-8" /> : <Award className="h-8 w-8" />}
          </div>
          <h2 className="font-display mt-4 text-3xl font-extrabold text-[#0F1E33]">
            Challenge Complete!
          </h2>
          <p className="mt-1 text-sm text-[#4B627F]">
            Saved automatically to your Progress Tracker & Achievements.
          </p>

          <div className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-[#F2F8FF] p-4">
              <p className="text-[11px] text-[#4B627F]">Score</p>
              <p className="font-mono mt-1 text-2xl font-bold text-[#0066E6] tabular-nums">{pct}%</p>
            </div>
            <div className="rounded-2xl bg-[#F2F8FF] p-4">
              <p className="text-[11px] text-[#4B627F]">Correct</p>
              <p className="font-mono mt-1 text-2xl font-bold text-[#059669] tabular-nums">{score}</p>
            </div>
            <div className="rounded-2xl bg-[#F2F8FF] p-4">
              <p className="text-[11px] text-[#4B627F]">Incorrect</p>
              <p className="font-mono mt-1 text-2xl font-bold text-rose-600 tabular-nums">
                {questions.length - score}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F2F8FF] p-4">
              <p className="text-[11px] text-[#4B627F]">Time Taken</p>
              <p className="font-mono mt-1 text-2xl font-bold text-[#0F1E33] tabular-nums">
                {elapsedSec}s
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startQuiz}
              className="sv-neon-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4" />
              Retry Challenge
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="sv-outline-glow-btn cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Change Settings
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
