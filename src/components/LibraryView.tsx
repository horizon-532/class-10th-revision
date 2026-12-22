import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Atom,
  BookOpen,
  Check,
  Copy,
  Search,
  X,
} from 'lucide-react';
import {
  LIBRARY_ENTRIES,
  PERIODIC_ELEMENTS,
  type LibraryEntry,
  type PeriodicElement,
} from '../data/libraryData';
import type { SubjectId } from '../types/lab';

interface LibraryViewProps {
  onBack: () => void;
  onFormulaCopied: (title: string) => void;
}

type LibraryTab = 'notes' | 'periodic';
type SubjectFilter = 'all' | SubjectId;
type ElementCategoryFilter = 'All' | PeriodicElement['category'];

const SUBJECT_LABELS: Record<SubjectFilter, string> = {
  all: 'All Subjects',
  biology: 'Biology',
  chemistry: 'Chemistry',
  physics: 'Physics',
};

const SUBJECT_ACCENT: Record<SubjectId, string> = {
  biology: 'text-[#047857]',
  chemistry: 'text-[#0073E6]',
  physics: 'text-[#4F46E5]',
};

const CATEGORY_STYLE: Record<PeriodicElement['category'], string> = {
  Metal: 'border-[#0094FF]/25 bg-[#EEF6FF] text-[#0055B3]',
  'Non-metal': 'border-emerald-200 bg-emerald-50 text-emerald-800',
  Metalloid: 'border-indigo-200 bg-indigo-50 text-indigo-800',
  'Noble gas': 'border-amber-200 bg-amber-50 text-amber-800',
};

export function LibraryView({ onBack, onFormulaCopied }: LibraryViewProps) {
  const [tab, setTab] = useState<LibraryTab>('notes');
  const [subject, setSubject] = useState<SubjectFilter>('all');
  const [chapter, setChapter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedElement, setSelectedElement] = useState<PeriodicElement>(PERIODIC_ELEMENTS[5]); // Carbon
  const [categoryFilter, setCategoryFilter] = useState<ElementCategoryFilter>('All');

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const availableChapters = useMemo(() => {
    const source =
      subject === 'all'
        ? LIBRARY_ENTRIES
        : LIBRARY_ENTRIES.filter((entry) => entry.subject === subject);
    return Array.from(new Set(source.map((e) => e.chapter)));
  }, [subject]);

  const handleSubjectChange = (next: SubjectFilter) => {
    setSubject(next);
    setChapter('all');
  };

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LIBRARY_ENTRIES.filter((entry) => {
      if (subject !== 'all' && entry.subject !== subject) return false;
      if (chapter !== 'all' && entry.chapter !== chapter) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.chapter.toLowerCase().includes(q) ||
        entry.kind.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.details.toLowerCase().includes(q) ||
        (entry.expression?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [subject, chapter, search]);

  const filteredElements = useMemo(() => {
    if (categoryFilter === 'All') return PERIODIC_ELEMENTS;
    return PERIODIC_ELEMENTS.filter((el) => el.category === categoryFilter);
  }, [categoryFilter]);

  const handleCopy = async (entry: LibraryEntry) => {
    if (!entry.expression) return;
    try {
      await navigator.clipboard.writeText(entry.expression);
      setCopiedId(entry.id);
      onFormulaCopied(entry.title);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = entry.expression;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedId(entry.id);
        onFormulaCopied(entry.title);
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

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

        <div className="inline-flex rounded-full border border-[#0084FF]/15 bg-white p-1">
          <button
            type="button"
            onClick={() => setTab('notes')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
              tab === 'notes'
                ? 'bg-[#0094FF] text-white shadow-[0_6px_16px_-6px_rgba(0,148,255,0.65)]'
                : 'text-[#4B627F] hover:text-[#0F1E33]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Reference Notes
          </button>
          <button
            type="button"
            onClick={() => setTab('periodic')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
              tab === 'periodic'
                ? 'bg-[#0094FF] text-white shadow-[0_6px_16px_-6px_rgba(0,148,255,0.65)]'
                : 'text-[#4B627F] hover:text-[#0F1E33]'
            }`}
          >
            <Atom className="h-3.5 w-3.5" />
            Periodic Table
          </button>
        </div>
      </div>

      <section className="mt-5 max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-[#0073E6]">
          CBSE Class 10 Reference · Searchable Formulas & Equations
        </p>
        <h1 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-[#0F1E33] sm:text-4xl">
          Science Library
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4B627F]">
          Quickly look up Biology definitions, balanced Chemistry equations, Physics laws and formulas, or inspect essential elements from the Periodic Table.
        </p>
      </section>

      {tab === 'notes' ? (
        <>
          {/* Search & Filters */}
          <section className="sv-glass-panel mt-6 rounded-[26px] p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="relative md:col-span-5">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B82A0]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search formula, equation, law, or topic..."
                  aria-label="Search Science Library"
                  className="w-full rounded-full border border-[#0084FF]/18 bg-white py-2.5 pr-9 pl-10 text-sm text-[#0F1E33] placeholder:text-[#7D93AE] focus:border-[#0094FF] focus:outline-none focus:ring-2 focus:ring-[#0094FF]/20"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#6B82A0] hover:text-[#0F1E33]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 md:col-span-4">
                {(['all', 'biology', 'chemistry', 'physics'] as SubjectFilter[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleSubjectChange(item)}
                    className={`cursor-pointer rounded-full px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                      subject === item
                        ? 'bg-[#0094FF] text-white shadow-[0_6px_16px_-6px_rgba(0,148,255,0.6)]'
                        : 'border border-[#0084FF]/15 bg-white text-[#4B627F] hover:border-[#0094FF]/40 hover:text-[#0066E6]'
                    }`}
                  >
                    {SUBJECT_LABELS[item].replace(' Subjects', '')}
                  </button>
                ))}
              </div>

              <div className="md:col-span-3">
                <select
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  aria-label="Filter by chapter"
                  className="w-full cursor-pointer rounded-full border border-[#0084FF]/18 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F1E33] focus:border-[#0094FF] focus:outline-none focus:ring-2 focus:ring-[#0094FF]/20"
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

            <div className="mt-3 flex items-center justify-between text-xs text-[#4B627F]">
              <span className="font-mono tabular-nums">
                Showing {filteredEntries.length} of {LIBRARY_ENTRIES.length} entries
              </span>
              {(subject !== 'all' || chapter !== 'all' || search) && (
                <button
                  type="button"
                  onClick={() => {
                    setSubject('all');
                    setChapter('all');
                    setSearch('');
                  }}
                  className="cursor-pointer font-semibold text-[#0073E6] hover:text-[#004A99]"
                >
                  Clear filters
                </button>
              )}
            </div>
          </section>

          {/* Reference Cards Grid */}
          {filteredEntries.length === 0 ? (
            <div className="sv-glass-panel mt-6 rounded-[26px] p-10 text-center">
              <p className="font-display text-lg font-bold text-[#0F1E33]">
                No matching reference cards
              </p>
              <p className="mt-1 text-sm text-[#4B627F]">
                Try clearing the search query or switching to All Subjects.
              </p>
            </div>
          ) : (
            <section className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredEntries.map((entry) => {
                const isCopied = copiedId === entry.id;
                return (
                  <article
                    key={entry.id}
                    className="sv-bubble-card flex flex-col justify-between rounded-[26px] p-5 sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                        <span className={`uppercase tracking-wider ${SUBJECT_ACCENT[entry.subject]}`}>
                          {entry.subject} · {entry.kind}
                        </span>
                        <span className="truncate text-[#6B82A0]">{entry.chapter}</span>
                      </div>

                      <h2 className="font-display mt-2.5 text-lg font-bold text-[#0F1E33]">
                        {entry.title}
                      </h2>

                      {entry.expression && (
                        <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[#0094FF]/20 bg-[#F2F8FF] px-4 py-3">
                          <code className="font-mono text-xs font-semibold leading-relaxed text-[#004A99] sm:text-sm">
                            {entry.expression}
                          </code>
                          <button
                            type="button"
                            onClick={() => handleCopy(entry)}
                            className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                              isCopied
                                ? 'bg-emerald-600 text-white'
                                : 'border border-[#0094FF]/30 bg-white text-[#0066E6] hover:bg-[#0094FF] hover:text-white'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      <p className="mt-3 text-sm font-medium leading-relaxed text-[#1F3552]">
                        {entry.summary}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4B627F]">
                        {entry.details}
                      </p>
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </>
      ) : (
        /* Interactive Periodic Table */
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="sv-glass-panel rounded-[26px] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F1E33]">
                    Key Class 10 Elements
                  </h2>
                  <p className="text-xs text-[#4B627F]">
                    Click any element tile to inspect atomic mass, category, and valency.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Metal', 'Non-metal', 'Metalloid', 'Noble gas'] as ElementCategoryFilter[]).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-all ${
                          categoryFilter === cat
                            ? 'bg-[#0094FF] text-white'
                            : 'border border-[#0084FF]/15 bg-white text-[#4B627F] hover:border-[#0094FF]/40'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-6">
                {filteredElements.map((el) => {
                  const active = selectedElement.number === el.number;
                  return (
                    <button
                      key={el.number}
                      type="button"
                      onClick={() => setSelectedElement(el)}
                      className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                        CATEGORY_STYLE[el.category]
                      } ${
                        active
                          ? 'ring-2 ring-[#0094FF] ring-offset-2 shadow-[0_10px_22px_-10px_rgba(0,148,255,0.5)]'
                          : 'hover:-translate-y-0.5 hover:shadow-md'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-semibold opacity-75 tabular-nums">
                        {el.number}
                      </div>
                      <div className="font-display mt-0.5 text-xl font-extrabold leading-none">
                        {el.symbol}
                      </div>
                      <div className="mt-1 truncate text-[10px] font-medium">{el.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sv-bubble-card sticky top-24 rounded-[28px] p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#0073E6] tabular-nums">
                    Atomic No. {selectedElement.number}
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-extrabold text-[#0F1E33]">
                    {selectedElement.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#4B627F]">
                    {selectedElement.category}
                  </p>
                </div>
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border font-display text-3xl font-extrabold ${CATEGORY_STYLE[selectedElement.category]}`}
                >
                  {selectedElement.symbol}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#F2F8FF] p-3.5">
                  <p className="text-[11px] font-medium text-[#4B627F]">Atomic Mass</p>
                  <p className="font-mono mt-1 text-lg font-bold text-[#0F1E33] tabular-nums">
                    {selectedElement.mass} u
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F2F8FF] p-3.5">
                  <p className="text-[11px] font-medium text-[#4B627F]">Common Valency</p>
                  <p className="font-mono mt-1 text-lg font-bold text-[#0066E6] tabular-nums">
                    {selectedElement.valency}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#4B627F]">
                Includes elements 1–20 plus key Class 10 reactivity-series and laboratory elements (Fe, Cu, Zn, Br, Ag, I, Au, Hg, Pb).
              </p>
            </div>
          </aside>
        </section>
      )}
    </div>
  );
}
