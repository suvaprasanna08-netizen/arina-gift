import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { GIFTS, type GiftItem } from '../data/russianContent';
import { GiftBoxArtwork, GiftRevealIllustration } from './WinterIllustrations';

interface SectionGiftShopProps {
  onOpenGift: () => void;
}

const GLOBE_FLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: 16 + ((i * 29) % 68),
  delay: (i * 0.27) % 3,
  duration: 2.6 + (i % 4) * 0.6,
  size: 2.5 + (i % 3) * 1.2,
}));

export function SectionGiftShop({ onOpenGift }: SectionGiftShopProps) {
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const [activeGiftId, setActiveGiftId] = useState<number | null>(null);
  const [shakeCount, setShakeCount] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const activeGift: GiftItem | undefined = GIFTS.find((g) => g.id === activeGiftId);

  const handleOpenGift = (id: number) => {
    setActiveGiftId(id);
    if (!openedIds.includes(id)) {
      setOpenedIds((prev) => [...prev, id]);
    }
    onOpenGift();
  };

  return (
    <section
      id="gifts"
      className="relative overflow-hidden bg-gradient-to-b from-[#0C142B] via-[#0B1226] to-[#080D1C] py-24 sm:py-32"
    >
      {/* Subtle golden glow behind gift room */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-[#E8C98A]/6 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs tracking-[0.22em] text-[#E8C98A]/85 uppercase">
            Глава IV · Комната подарков
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight font-medium text-[#FAF6EE]">
            Пять подарков для тебя
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CFE0F5]/82 sm:text-base">
            Выбери любую коробку и нажми на неё, чтобы развязать ленту и заглянуть внутрь.
          </p>
          <p className="mt-3 text-xs tracking-wide text-[#E8C98A]/85 tabular-nums">
            Открыто подарков: {openedIds.length} из {GIFTS.length}
          </p>
        </div>

        {/* Five distinct gift boxes */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {GIFTS.map((gift) => {
            const isOpened = openedIds.includes(gift.id);
            const isActive = activeGiftId === gift.id;
            return (
              <motion.button
                key={gift.id}
                type="button"
                onClick={() => handleOpenGift(gift.id)}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                className={`group flex flex-col items-center rounded-2xl border px-3 py-6 text-center transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'border-[#E8C98A]/80 bg-[#182548] shadow-[0_20px_50px_rgba(232,201,138,0.2)]'
                    : isOpened
                    ? 'border-[#E8C98A]/35 bg-[#121D3A]/85 hover:border-[#E8C98A]/65'
                    : 'border-white/12 bg-[#0F1832]/75 hover:border-[#E8C98A]/50'
                }`}
              >
                <GiftBoxArtwork style={gift.boxStyle} isOpened={isOpened} />
                <p className="mt-2 font-display text-xl text-[#FAF6EE]">{gift.label}</p>
                <p className="mt-1 text-xs text-[#BFD8F2]/75">
                  {isOpened ? gift.title : gift.ribbonLabel}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Grand reveal stage */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {activeGift ? (
              <motion.div
                key={activeGift.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="glass-winter overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12"
              >
                <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-12">
                  {/* Visual centerpiece */}
                  <div className="flex items-center justify-center md:col-span-6">
                    {activeGift.imageUrl && !failedImages[activeGift.id] ? (
                      <div
                        className={`relative aspect-square w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#E8C98A]/28 shadow-[0_24px_60px_rgba(3,6,18,0.65)] ${
                          activeGift.isSnowGlobe ? 'cursor-pointer' : ''
                        }`}
                        onClick={() => {
                          if (activeGift.isSnowGlobe) {
                            setShakeCount((c) => c + 1);
                            onOpenGift();
                          }
                        }}
                      >
                        <motion.img
                          key={`${activeGift.id}-${shakeCount}`}
                          src={activeGift.imageUrl}
                          alt={activeGift.imageAlt || activeGift.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [activeGift.id]: true }))
                          }
                          initial={activeGift.isSnowGlobe && shakeCount > 0 ? { rotate: -3 } : { scale: 1.05, opacity: 0 }}
                          animate={
                            activeGift.isSnowGlobe && shakeCount > 0
                              ? { rotate: [0, 3, -2, 1.5, 0], scale: 1, opacity: 1 }
                              : { scale: 1, opacity: 1 }
                          }
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full w-full object-cover"
                        />

                        {/* Swirling snow particles inside the snow globe */}
                        {activeGift.isSnowGlobe && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-[10%] overflow-hidden rounded-full"
                          >
                            {GLOBE_FLAKES.map((flake) => (
                              <motion.span
                                key={`${flake.id}-${shakeCount}`}
                                className="absolute rounded-full bg-white/85 shadow-[0_0_6px_rgba(255,255,255,0.8)]"
                                style={{
                                  left: `${flake.left}%`,
                                  top: '-4%',
                                  width: `${flake.size}px`,
                                  height: `${flake.size}px`,
                                }}
                                animate={{
                                  y: ['0%', '380%'],
                                  x: [0, flake.id % 2 === 0 ? 14 : -14, 0],
                                  opacity: [0, 0.95, 0],
                                }}
                                transition={{
                                  duration: shakeCount > 0 ? flake.duration * 0.7 : flake.duration,
                                  delay: flake.delay * 0.4,
                                  repeat: Infinity,
                                  ease: 'linear',
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex aspect-square w-full max-w-[360px] items-center justify-center rounded-2xl border border-[#E8C98A]/22 bg-[#0E1730]/80">
                        <GiftRevealIllustration type={activeGift.customType || 'teddy'} />
                      </div>
                    )}
                  </div>

                  {/* Gift editorial message */}
                  <div className="text-center md:col-span-6 md:text-left">
                    <p className="text-xs tracking-[0.2em] text-[#E8C98A] uppercase">
                      {activeGift.label} · {activeGift.ribbonLabel}
                    </p>
                    <h3 className="mt-3 font-display text-4xl font-medium text-[#FAF6EE] sm:text-5xl">
                      {activeGift.title}
                    </h3>
                    <div className="hairline-gold my-6 md:w-32 md:bg-gradient-to-r md:from-[#E8C98A]/60 md:to-transparent" />
                    <p className="font-display text-2xl leading-snug italic text-[#F5E8CE] sm:text-3xl">
                      «{activeGift.message}»
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                      {activeGift.isSnowGlobe && (
                        <button
                          type="button"
                          onClick={() => {
                            setShakeCount((c) => c + 1);
                            onOpenGift();
                          }}
                          className="gold-glow-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold cursor-pointer"
                        >
                          <Sparkles className="h-4 w-4" />
                          <span>Встряхнуть шар</span>
                        </button>
                      )}
                      {activeGift.id < GIFTS.length && (
                        <button
                          type="button"
                          onClick={() => handleOpenGift(activeGift.id + 1)}
                          className="inline-flex items-center gap-2 rounded-full border border-[#E8C98A]/40 px-6 py-2.5 text-sm text-[#F5E4BE] transition-colors hover:bg-[#E8C98A]/12 cursor-pointer"
                        >
                          <span>Следующий подарок</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveGiftId(null)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#BFD8F2]/75 transition-colors hover:text-[#FAF6EE] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Скрыть</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-[#E8C98A]/15 bg-[#0D162C]/50 px-6 py-8 text-center"
              >
                <p className="font-display text-xl italic text-[#D9E5F4]/80">
                  В каждой из пяти коробок спрятан особенный символ тепла — начни с любой.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
