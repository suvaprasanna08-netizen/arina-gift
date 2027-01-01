import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Volume2, VolumeX } from 'lucide-react';
import { ASSETS } from '../data/russianContent';

interface SectionEntranceProps {
  onOpenMiracle: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

const TWINKLE_STARS = [
  { top: '12%', left: '9%', size: 3, dur: '3.6s', delay: '0s' },
  { top: '18%', left: '22%', size: 2, dur: '4.4s', delay: '0.8s' },
  { top: '9%', left: '36%', size: 3.5, dur: '5.1s', delay: '1.3s' },
  { top: '26%', left: '15%', size: 2.2, dur: '3.9s', delay: '0.4s' },
  { top: '15%', left: '51%', size: 2.6, dur: '4.7s', delay: '1.8s' },
  { top: '29%', left: '42%', size: 2, dur: '3.5s', delay: '2.1s' },
  { top: '8%', left: '64%', size: 3, dur: '4.2s', delay: '0.6s' },
  { top: '22%', left: '58%', size: 2.4, dur: '5.4s', delay: '1.5s' },
  { top: '34%', left: '28%', size: 2.2, dur: '4.8s', delay: '0.9s' },
  { top: '11%', left: '78%', size: 2.8, dur: '4.0s', delay: '1.1s' },
  { top: '24%', left: '8%', size: 2.5, dur: '5.0s', delay: '2.4s' },
  { top: '37%', left: '18%', size: 1.9, dur: '3.8s', delay: '0.2s' },
];

export function SectionEntrance({
  onOpenMiracle,
  isMusicPlaying,
  onToggleMusic,
}: SectionEntranceProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="entrance"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080D1C]"
    >
      {/* Background fairytale painting */}
      {!imgFailed ? (
        <motion.img
          src={ASSETS.entrance}
          alt="Волшебная зимняя ночь с украшенной ёлкой и уютным домиком"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          initial={{ scale: 1.045 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#1F315E_0%,#0C142B_55%,#070B18_100%)]" />
      )}

      {/* Measured contrast scrim for crisp typography on left side */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#060A16]/88 via-[#070C1B]/54 to-[#080D1C]/12"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080D1C] via-[#080D1C]/65 to-transparent"
      />

      {/* Twinkling starlight overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {TWINKLE_STARS.map((star, idx) => (
          <span
            key={idx}
            className="animate-twinkle absolute rounded-full bg-[#FFF4D6] shadow-[0_0_10px_#E8C98A]"
            style={
              {
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                '--twinkle-dur': star.dur,
                '--twinkle-delay': star.delay,
              } as React.CSSProperties
            }
          />
        ))}
        {/* Soft golden candle aura over cottage windows region */}
        <div className="animate-candle absolute right-[24%] bottom-[34%] h-36 w-36 rounded-full bg-[#F2CA7E]/16 blur-3xl hidden md:block" />
        {/* Soft glow around the grand tree */}
        <div className="animate-candle absolute right-[6%] bottom-[26%] h-64 w-52 rounded-full bg-[#E8C98A]/12 blur-3xl hidden md:block" />
      </div>

      {/* Subtle corner sound toggle before header appears */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isMusicPlaying ? 'Выключить музыку' : 'Включить музыку'}
        className="glass-winter-soft absolute top-5 right-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F3DFAF] transition-colors hover:border-[#E8C98A]/60 cursor-pointer"
      >
        {isMusicPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>

      {/* Main editorial centerpiece */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 sm:px-10">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mb-5 text-xs tracking-[0.22em] text-[#E8C98A]/90 uppercase"
          >
            Рождество и Новый год · 2027
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3rem,7vw,5.4rem)] leading-[1.04] font-medium tracking-tight text-[#FCF8EF]"
          >
            Для тебя,{' '}
            <span className="font-script gold-text-shimmer inline-block font-normal">
              Арина...
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-md text-lg leading-relaxed text-[#E6EEF8]/92 sm:text-xl"
          >
            Иногда самые прекрасные моменты начинаются с маленького чуда.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65 }}
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onOpenMiracle}
              className="gold-glow-btn inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold tracking-wide cursor-pointer whitespace-nowrap sm:text-[15px]"
            >
              Открыть своё маленькое чудо ✨
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.95 }}
            className="mt-6 text-xs text-[#BFD8F2]/75"
          >
            Маленькое зимнее чудо · Создано с теплом специально для тебя
          </motion.p>
        </div>
      </div>

      {/* Delicate scroll hint */}
      <motion.button
        type="button"
        onClick={onOpenMiracle}
        aria-label="Перейти к зимней деревне"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1.1, duration: 0.8 },
          y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-[#E8C98A]/75 transition-colors hover:text-[#FFF4D6] cursor-pointer"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.button>
    </section>
  );
}
