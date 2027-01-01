import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ALL_SECTIONS, type SectionId } from './data/russianContent';
import { winterMusicBox } from './utils/musicBox';
import { SnowCanvas } from './components/SnowCanvas';
import { NavigationHeader } from './components/NavigationHeader';
import { SectionEntrance } from './components/SectionEntrance';
import { SectionWonderland } from './components/SectionWonderland';
import { SectionLetter } from './components/SectionLetter';
import { SectionCuteness } from './components/SectionCuteness';
import { SectionGiftShop } from './components/SectionGiftShop';
import { SectionNewYear2027 } from './components/SectionNewYear2027';
import { SectionFinale } from './components/SectionFinale';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('entrance');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleNavigate = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleMusic = useCallback(async () => {
    if (winterMusicBox.isPlaying()) {
      winterMusicBox.pause();
      setIsMusicPlaying(false);
    } else {
      const ok = await winterMusicBox.start();
      setIsMusicPlaying(ok);
    }
  }, []);

  const handleOpenMiracle = useCallback(async () => {
    // Gently begin winter music box on first user gesture
    if (!winterMusicBox.isPlaying()) {
      const ok = await winterMusicBox.start();
      setIsMusicPlaying(ok);
    }
    handleNavigate('wonderland');
  }, [handleNavigate]);

  const handleSoftBell = useCallback(() => {
    winterMusicBox.playSoftBell();
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Track scroll progress & current chapter
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { threshold: [0.25, 0.45, 0.65] }
    );

    ALL_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Subtle side chapter index (desktop only, unobtrusive)
  const activeIdx = ALL_SECTIONS.findIndex((s) => s.id === activeSection);
  const showHeader = activeSection !== 'entrance' || scrollProgress > 4;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080D1C] text-[#EFF4FA]">
        {/* Persistent gentle snowfall across the entire winter journey */}
        <SnowCanvas intensity={0.95} />

        {/* Clean 3-zone top navigation bar with progress bar */}
        <NavigationHeader
          activeSection={activeSection}
          progress={scrollProgress}
          isMusicPlaying={isMusicPlaying}
          onNavigate={handleNavigate}
          onToggleMusic={handleToggleMusic}
          visible={showHeader}
        />

        {/* Quiet vertical chapter progress dots on wide desktop screens */}
        <nav
          aria-label="Навигация по главам"
          className={`fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 transition-opacity duration-500 xl:flex ${
            showHeader ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {ALL_SECTIONS.map((sec, idx) => {
            const isActive = sec.id === activeSection;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleNavigate(sec.id)}
                title={sec.label}
                aria-label={sec.label}
                className="group flex h-4 w-4 items-center justify-center cursor-pointer"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-2.5 w-2.5 bg-[#E8C98A] shadow-[0_0_12px_rgba(232,201,138,0.85)]'
                      : idx < activeIdx
                      ? 'h-1.5 w-1.5 bg-[#E8C98A]/55 group-hover:scale-125'
                      : 'h-1.5 w-1.5 bg-[#BFD8F2]/35 group-hover:bg-[#E8C98A]/70'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <main>
          <SectionEntrance
            onOpenMiracle={handleOpenMiracle}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
          />
          <SectionWonderland onWonderFound={handleSoftBell} />
          <SectionLetter onOpenLetter={handleSoftBell} />
          <SectionCuteness onCardClick={handleSoftBell} />
          <SectionGiftShop onOpenGift={handleSoftBell} />
          <SectionNewYear2027 />
          <SectionFinale onReplay={handleReplay} />
        </main>
      </div>
    </MotionConfig>
  );
}
