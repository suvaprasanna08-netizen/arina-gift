import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, RotateCcw } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../data/russianContent';

interface SectionLetterProps {
  onOpenLetter: () => void;
}

export function SectionLetter({ onOpenLetter }: SectionLetterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setVisibleCount(0);
      return;
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisibleCount(LETTER_PARAGRAPHS.length + 2);
      return;
    }

    let current = 0;
    const total = LETTER_PARAGRAPHS.length + 2; // + greeting + closing
    const timer = window.setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= total) {
        window.clearInterval(timer);
      }
    }, 520);

    return () => window.clearInterval(timer);
  }, [isOpen]);

  const handleOpen = () => {
    setIsOpen(true);
    onOpenLetter();
  };

  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-gradient-to-b from-[#0B1328] via-[#101B36] to-[#0B1226] py-24 sm:py-32"
    >
      {/* Warm candlelit ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8C98A]/7 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10">
        <div className="text-center">
          <p className="text-xs tracking-[0.22em] text-[#E8C98A]/85 uppercase">
            Глава II · Личное письмо
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-tight font-medium text-[#FAF6EE]">
            Письмо для Арины
          </h2>
          <p className="mt-3 text-sm text-[#BFD8F2]/80 sm:text-base">
            {isOpen
              ? 'Пусть каждое слово согреет тебя этой зимой.'
              : 'Нажми на сургучную печать, чтобы открыть конверт.'}
          </p>
        </div>

        <div className="mt-14 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="envelope-closed"
                type="button"
                onClick={handleOpen}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -16 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Открыть конверт с письмом для Арины"
                className="group relative w-full max-w-[460px] cursor-pointer focus-visible:outline-none"
              >
                {/* Soft shadow under envelope */}
                <div className="mx-auto aspect-[1.5/1] w-full overflow-hidden rounded-2xl border border-[#E8C98A]/35 bg-gradient-to-br from-[#1B2A50] via-[#131F3E] to-[#0E1730] shadow-[0_32px_70px_rgba(3,6,18,0.72)]">
                  {/* Subtle gold foil frame */}
                  <div className="absolute inset-3 rounded-xl border border-[#E8C98A]/20 pointer-events-none" />

                  {/* Envelope triangular flap */}
                  <svg
                    viewBox="0 0 460 306"
                    className="h-full w-full"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    {/* Bottom side folds */}
                    <path d="M0 306L230 148L460 306" stroke="#E8C98A" strokeOpacity="0.22" strokeWidth="1.2" />
                    <path d="M0 0L230 174L460 0" fill="#20315C" fillOpacity="0.72" />
                    <path d="M0 0L230 174L460 0" stroke="#E8C98A" strokeOpacity="0.38" strokeWidth="1.5" />
                  </svg>

                  {/* Recipient calligraphy */}
                  <div className="pointer-events-none absolute right-0 bottom-8 left-0 text-center">
                    <p className="font-script text-3xl text-[#F5E2B8] sm:text-4xl">
                      Для Арины
                    </p>
                    <p className="mt-1 text-[11px] tracking-[0.2em] text-[#BFD8F2]/70 uppercase">
                      С тёплыми пожеланиями
                    </p>
                  </div>

                  {/* Gold Wax Seal */}
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="absolute top-[52%] left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFF1CD]/80 bg-gradient-to-br from-[#DFB768] via-[#B8893D] to-[#9E702E] shadow-[0_8px_28px_rgba(232,201,138,0.48)] transition-transform duration-300 group-hover:shadow-[0_10px_38px_rgba(232,201,138,0.68)]"
                  >
                    <span className="font-script text-2xl text-[#1A1308]">А</span>
                  </motion.div>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-sm text-[#E8C98A] transition-opacity group-hover:opacity-100">
                  <MailOpen className="h-4 w-4" />
                  <span>Открыть письмо</span>
                </span>
              </motion.button>
            ) : (
              <motion.article
                key="letter-opened"
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="parchment-letter relative w-full max-w-2xl rounded-2xl px-7 py-10 sm:px-14 sm:py-14"
              >
                {/* Delicate ornamental top divider */}
                <div className="mb-8 flex items-center justify-center gap-4 text-[#B48A45]">
                  <span className="h-px w-12 bg-[#C8A35E]/50" />
                  <span className="text-xs tracking-[0.25em] uppercase">Зимняя открытка</span>
                  <span className="h-px w-12 bg-[#C8A35E]/50" />
                </div>

                {/* Salutation */}
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="font-script text-4xl text-[#2F241C] sm:text-5xl"
                >
                  Дорогая Арина!
                </motion.h3>

                {/* Body prose revealed gradually */}
                <div className="mt-7 space-y-5 font-book text-[16px] leading-[1.85] text-[#2F2721] sm:text-[17px]">
                  {LETTER_PARAGRAPHS.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={
                        visibleCount >= idx + 1
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 10 }
                      }
                      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                {/* Signature */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={
                    visibleCount >= LETTER_PARAGRAPHS.length + 1
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 12 }
                  }
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-10 border-t border-[#C9A35E]/30 pt-7 text-right"
                >
                  <p className="font-display text-lg italic text-[#4D3D2F]">
                    С теплом и самыми искренними пожеланиями,
                  </p>
                  <p className="mt-2 font-script text-3xl text-[#2E2218] sm:text-4xl">
                    твой друг ❤️
                  </p>
                </motion.div>

                {/* Gentle action to fold letter back */}
                <div className="mt-8 flex items-center justify-between border-t border-[#C9A35E]/20 pt-5 text-xs text-[#6B5A49]">
                  <span>Январь · 2027</span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#7D5E29] transition-colors hover:text-[#4D3815] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Сложить обратно в конверт</span>
                  </button>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
