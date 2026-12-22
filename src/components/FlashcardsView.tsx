import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import type { FlashcardItem, SubjectId } from '../types/lab';

interface FlashcardsViewProps {
  masteredIds: string[];
  onToggleMastered: (card: FlashcardItem) => void;
  onBack: () => void;
}

export function FlashcardsView({
  masteredIds,
  onToggleMastered,
  onBack,
}: FlashcardsViewProps) {
  const [filter, setFilter] = useState<'all' | SubjectId>('all');
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [orderSeed, setOrderSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    let items = FLASHCARDS.filter((c) => (filter === 'all' ? true : c.subject === filter));
    if (unmasteredOnly) {
      items = items.filter((c) => !masteredIds.includes(c.id));
    }
    if (orderSeed > 0) {
      const copy = [...items];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 7 + orderSeed * 13) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    return items;
  }, [filter, unmasteredOnly, masteredIds, orderSeed]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const activeCard = deck[safeIndex];
  const isMastered = activeCard ? masteredIds.includes(activeCard.id) : false;

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setFlipped(false);
    setIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        goNext();
      } else if (e.code === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const masteredTotal = FLASHCARDS.filter((c) => masteredIds.includes(c.id)).length;
  const pct = Math.round((masteredTotal / FLASHCARDS.length) * 100);

  return (
    <div className="animate-sv-fade-in mx-auto max-w-4xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8">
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
          {masteredTotal}/{FLASHCARDS.length} mastered ({pct}%)
        </span>
      </div>

      <section className="mt-4">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0F1E33]">
          Quick-Revision Flashcards
        </h1>
        <p className="mt-1.5 text-sm text-[#4B627F]">
          Click any card (or press Space) to flip between the scientific prompt and its verified CBSE Class 10 explanation & formula.
        </p>

        {/* Mastery bar */}
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#E6F1FE]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0094FF] to-[#00C6FF] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Filter & Shuffle Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'biology', 'chemistry', 'physics'] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setFilter(sub);
                  setIndex(0);
                  setFlipped(false);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  filter === sub
                    ? 'bg-[#0094FF] text-white shadow-[0_0_12px_rgba(0,148,255,0.34)]'
                    : 'bg-[#EEF6FF] text-[#0F1E33] hover:bg-[#DCEEFF]'
                }`}
              >
                {sub === 'all' ? 'All Subjects' : sub}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setUnmasteredOnly((prev) => !prev);
                setIndex(0);
                setFlipped(false);
              }}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                unmasteredOnly
                  ? 'bg-[#0F1E33] text-white'
                  : 'border border-[#0084FF]/22 bg-white text-[#4B627F] hover:text-[#0F1E33]'
              }`}
            >
              Unmastered Only
            </button>
            <button
              type="button"
              onClick={() => {
                setOrderSeed((s) => s + 1);
                setIndex(0);
                setFlipped(false);
              }}
              className="sv-outline-glow-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle
            </button>
          </div>
        </div>
      </section>

      {/* 3D Flip Flashcard Stage */}
      {activeCard ? (
        <section className="mt-8">
          <div className="sv-perspective mx-auto max-w-2xl">
            <div
              role="button"
              tabIndex={0}
              aria-label={flipped ? 'Show question front' : 'Flip card to reveal answer'}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              className={`sv-flip-card h-[300px] w-full cursor-pointer sm:h-[320px] ${
                flipped ? 'is-flipped' : ''
              }`}
            >
              {/* Front Face */}
              <div className="sv-flip-face sv-bubble-card flex flex-col justify-between rounded-[30px] p-7 sm:p-9">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="capitalize text-[#0073E6]">
                    {activeCard.subject} · {activeCard.category}
                  </span>
                  <span className="font-mono text-[#4B627F] tabular-nums">
                    Card {safeIndex + 1} / {deck.length}
                  </span>
                </div>

                <div className="text-center">
                  <h2 className="font-display text-2xl font-extrabold leading-snug text-[#0F1E33] sm:text-3xl [text-wrap:balance]">
                    {activeCard.front}
                  </h2>
                  <p className="mt-3 text-sm text-[#4B627F]">Hint: {activeCard.hint}</p>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0073E6]">
                  <RotateCw className="h-3.5 w-3.5" />
                  Tap card or press Space to reveal answer
                </div>
              </div>

              {/* Back Face */}
              <div className="sv-flip-face sv-flip-back flex flex-col justify-between rounded-[30px] border-2 border-[#0094FF]/65 bg-gradient-to-br from-[#F2F9FF] via-white to-[#E6F3FF] p-7 shadow-[0_18px_46px_-12px_rgba(0,132,255,0.28)] sm:p-9">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="capitalize text-[#0066E6]">Answer · {activeCard.subject}</span>
                  {isMastered && (
                    <span className="inline-flex items-center gap-1 text-[#059669]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mastered
                    </span>
                  )}
                </div>

                <div className="text-center">
                  {activeCard.formula && (
                    <div className="font-mono mb-4 rounded-2xl border border-[#0094FF]/28 bg-white px-4 py-3 text-sm font-bold text-[#005ECB] sm:text-base">
                      {activeCard.formula}
                    </div>
                  )}
                  <p className="text-sm leading-relaxed text-[#0F1E33] sm:text-base">
                    {activeCard.back}
                  </p>
                </div>

                <p className="text-center text-xs font-semibold text-[#4B627F]">
                  Tap again to return to prompt
                </p>
              </div>
            </div>
          </div>

          {/* Card Controls */}
          <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="sv-outline-glow-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous
            </button>

            <button
              type="button"
              onClick={() => onToggleMastered(activeCard)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                isMastered
                  ? 'bg-[#059669] text-white shadow-sm hover:bg-[#047857]'
                  : 'sv-neon-btn'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isMastered ? 'Mastered (Undo)' : 'Mark as Mastered'}
            </button>

            <button
              type="button"
              onClick={goNext}
              className="sv-outline-glow-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      ) : (
        <div className="sv-glass-panel mt-8 rounded-[28px] p-10 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#059669]" />
          <h2 className="font-display mt-3 text-xl font-bold text-[#0F1E33]">
            Every card in this filter is mastered!
          </h2>
          <p className="mt-1.5 text-sm text-[#4B627F]">
            Switch off "Unmastered Only" or choose another subject to keep reviewing.
          </p>
          <button
            type="button"
            onClick={() => setUnmasteredOnly(false)}
            className="sv-neon-btn mt-5 cursor-pointer rounded-full px-5 py-2 text-sm font-semibold"
          >
            Show All Cards
          </button>
        </div>
      )}
    </div>
  );
}
