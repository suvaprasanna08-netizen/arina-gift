import { Pause, Play } from 'lucide-react';
import { NAV_ITEMS, type SectionId } from '../data/russianContent';

interface NavigationHeaderProps {
  activeSection: SectionId;
  progress: number;
  isMusicPlaying: boolean;
  onNavigate: (id: SectionId) => void;
  onToggleMusic: () => void;
  visible: boolean;
}

export function NavigationHeader({
  activeSection,
  progress,
  isMusicPlaying,
  onNavigate,
  onToggleMusic,
  visible,
}: NavigationHeaderProps) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        visible
          ? 'translate-y-0 bg-[#080D1C]/82 backdrop-blur-md border-b border-[#E8C98A]/14'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('entrance')}
          className="font-display text-lg font-medium tracking-wide text-[#F7E5BF] transition-colors hover:text-[#FFF8E6] whitespace-nowrap shrink-0 cursor-pointer sm:text-xl"
        >
          Для Арины
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Разделы сказки"
          className="hidden md:flex items-center gap-7 text-sm text-[#D6E2F0]/80"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#F5DFA9]' : 'hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-px bg-[#E8C98A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Music toggle) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Поставить музыку на паузу' : 'Включить зимнюю музыку'}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              isMusicPlaying
                ? 'border-[#E8C98A]/60 bg-[#E8C98A]/18 text-[#FFF4D6]'
                : 'border-[#BFD8F2]/30 bg-[#121C36]/70 text-[#E6EFFA] hover:border-[#E8C98A]/50'
            }`}
          >
            {isMusicPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isMusicPlaying ? 'Пауза' : 'Музыка'}</span>
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#BFD8F2] via-[#E8C98A] to-[#F0C6D4] transition-all duration-300 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </header>
  );
}
