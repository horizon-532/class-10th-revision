import { Atom, Dna, FlaskConical, Home, LayoutGrid } from 'lucide-react';
import type { NavRoute } from '../types/lab';

interface TopNavbarProps {
  activeRoute: NavRoute;
  completedCount: number;
  totalCount: number;
  onNavigate: (route: NavRoute) => void;
  onOpenProgress: () => void;
}

const NAV_ITEMS: { id: NavRoute; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'biology', label: 'Biology', icon: Dna },
  { id: 'chemistry', label: 'Chemistry', icon: FlaskConical },
  { id: 'physics', label: 'Physics', icon: Atom },
  { id: 'more', label: 'More', icon: LayoutGrid },
];

export function TopNavbar({
  activeRoute,
  completedCount,
  totalCount,
  onNavigate,
  onOpenProgress,
}: TopNavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#0084FF]/12 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display cursor-pointer whitespace-nowrap shrink-0 text-lg font-extrabold tracking-tight text-[#0F1E33] transition-colors hover:text-[#0066E6]"
        >
          SCIENCE<span className="text-[#0094FF]">VERSE</span>
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#0066E6]'
                    : 'text-[#4B627F] hover:text-[#0F1E33]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#0094FF] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onOpenProgress}
          className="sv-outline-glow-btn cursor-pointer whitespace-nowrap shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold tabular-nums sm:text-sm"
        >
          Progress · {completedCount}/{totalCount}
        </button>
      </div>
    </header>
  );
}

interface BottomNavBarProps {
  activeRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
}

export function BottomNavBar({ activeRoute, onNavigate }: BottomNavBarProps) {
  return (
    <nav
      aria-label="Laboratory bottom navigation"
      className="pointer-events-none fixed right-0 bottom-0 left-0 z-40 px-2.5 pb-3"
    >
      <div className="pointer-events-auto mx-auto flex h-[58px] max-w-lg items-center justify-between gap-1 rounded-full border border-[#0094FF]/32 bg-white/94 px-1.5 shadow-[0_10px_34px_-8px_rgba(0,132,255,0.28),0_0_16px_rgba(0,168,255,0.14)] backdrop-blur-md">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-1 min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full px-1.5 py-1.5 transition-all duration-150 ${
                isActive
                  ? 'bg-[#0094FF] text-white shadow-[0_0_16px_rgba(0,148,255,0.46)]'
                  : 'text-[#4B627F] hover:bg-[#EEF6FF] hover:text-[#0066E6]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span className="truncate whitespace-nowrap text-[10.5px] font-semibold leading-none sm:text-[11px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
