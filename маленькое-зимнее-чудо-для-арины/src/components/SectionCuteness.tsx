import { useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS, CUTENESS_CARDS } from '../data/russianContent';
import { CutenessIllustration } from './WinterIllustrations';

interface SectionCutenessProps {
  onCardClick: () => void;
}

export function SectionCuteness({ onCardClick }: SectionCutenessProps) {
  const [activeId, setActiveId] = useState<string>('kitten');
  const [imgFailed, setImgFailed] = useState(false);

  const handleTap = (id: string) => {
    setActiveId(id);
    onCardClick();
  };

  return (
    <section
      id="cuteness"
      className="relative overflow-hidden bg-gradient-to-b from-[#0B1226] via-[#131936] to-[#0C142B] py-24 sm:py-32"
    >
      {/* Pastel lavender & blush ambient mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-0 h-96 w-96 rounded-full bg-[#F0C6D4]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-0 h-96 w-96 rounded-full bg-[#C7B8EA]/9 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs tracking-[0.22em] text-[#F0C6D4]/90 uppercase">
            Глава III · Уголок тепла
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight font-medium text-[#FAF6EE]">
            Маленький мир нежности
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#D8E2F2]/82 sm:text-base">
            Собрание самых уютных зимних спутников. Нажми на любую карточку, чтобы увидеть её тёплое послание.
          </p>
        </div>

        {/* Fine-art watercolor centerpiece illustration */}
        <motion.figure
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 overflow-hidden rounded-2xl border border-[#F0C6D4]/22 shadow-[0_28px_72px_rgba(3,6,18,0.62)]"
        >
          <div className="relative aspect-[16/9] max-h-[460px] w-full bg-[#131B38]">
            {!imgFailed ? (
              <img
                src={ASSETS.cuteness}
                alt="Акварельная иллюстрация пушистого кролика, спящего лисёнка, пингвинёнка, котёнка и медвежонка среди зимних цветов"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(circle_at_50%_50%,#2A284C_0%,#111830_75%)]" />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D132B]/75 to-transparent"
            />
          </div>
          <figcaption className="border-t border-[#F0C6D4]/15 bg-[#0F1730]/85 px-6 py-3.5 text-center font-display text-base italic text-[#F5E6EB]/90">
            Ты заслуживаешь самого прекрасного — каждый день, в любую погоду.
          </figcaption>
        </motion.figure>

        {/* Interactive gallery of 10 adorable companions */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CUTENESS_CARDS.map((card, idx) => {
            const isActive = activeId === card.id;
            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => handleTap(card.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 5) * 0.06 }}
                whileHover={{ y: -5 }}
                className={`group flex h-full flex-col items-center justify-between rounded-2xl border p-5 text-center transition-all duration-250 cursor-pointer ${
                  isActive
                    ? 'border-[#F0C6D4]/55 bg-[#1B2344]/92 shadow-[0_18px_42px_rgba(240,198,212,0.14)]'
                    : 'border-white/10 bg-[#101830]/70 hover:border-[#C7B8EA]/40 hover:bg-[#151F3E]/82'
                }`}
              >
                <motion.div
                  animate={isActive ? { scale: [1, 1.07, 1], rotate: [0, -2, 2, 0] } : {}}
                  transition={{ duration: 0.7 }}
                  className="flex h-28 w-full items-center justify-center transition-transform duration-300 group-hover:scale-105"
                >
                  <CutenessIllustration kind={card.illustration} />
                </motion.div>

                <div className="mt-3 w-full">
                  <p className="text-[11px] tracking-[0.14em] uppercase" style={{ color: card.accent }}>
                    {card.title}
                  </p>
                  <p className="mt-2 font-display text-[17px] leading-snug text-[#F6F2EC]">
                    {card.message}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
