import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WISHES_2027 } from '../data/russianContent';
import { FireworksCanvas } from './FireworksCanvas';

export function SectionNewYear2027() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="newyear"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#080D1C] via-[#0B1228] to-[#060A16] py-28 sm:py-36"
    >
      {/* Interactive fireworks layer */}
      <FireworksCanvas active={isVisible} />

      {/* Deep celebratory radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-[#E8C98A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#C7B8EA]/8 blur-3xl"
      />

      {/* Delicate background silhouette of decorated winter tree */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 320"
        className="pointer-events-none absolute right-2 bottom-0 hidden h-[340px] w-[260px] opacity-25 lg:block"
        fill="none"
      >
        <path d="M130 22L72 118h30L50 202h36L32 296h196l-54-94h36l-52-84h30L130 22z" fill="#182747" stroke="#E8C98A" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M130 8l3.8 11 11 3.8-11 3.8-3.8 11-3.8-11-11-3.8 11-3.8 3.8-11z" fill="#F2D89B" />
        <circle cx="118" cy="96" r="3" fill="#E8C98A" />
        <circle cx="148" cy="144" r="3.2" fill="#F0C6D4" />
        <circle cx="96" cy="176" r="3" fill="#BFD8F2" />
        <circle cx="152" cy="212" r="3.4" fill="#E8C98A" />
        <circle cx="112" cy="248" r="3" fill="#C7B8EA" />
        <circle cx="176" cy="264" r="3" fill="#F2D89B" />
      </svg>

      <div className="pointer-events-none relative z-20 mx-auto max-w-6xl px-6 sm:px-10">
        {/* Giant golden 2027 */}
        <div className="text-center">
          <p className="text-xs tracking-[0.26em] text-[#E8C98A]/90 uppercase">
            Глава V · Волшебная ночь
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 select-none"
          >
            <span className="gold-text-shimmer font-display text-[clamp(5.2rem,15vw,10.5rem)] leading-none font-semibold tracking-[0.06em] tabular-nums drop-shadow-[0_0_40px_rgba(232,201,138,0.28)]">
              2027
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] leading-tight font-semibold tracking-[0.04em] text-[#FFF9EC]"
          >
            С НОВЫМ 2027 ГОДОМ, АРИНА!
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.24 }}
            className="mx-auto mt-7 max-w-xl space-y-2 font-display text-2xl leading-relaxed italic text-[#E7EEF8]/92 sm:text-[26px]"
          >
            <p>365 новых возможностей.</p>
            <p>365 поводов улыбаться.</p>
            <p>365 дней, чтобы создавать прекрасные воспоминания.</p>
          </motion.div>

          <p className="mt-6 inline-flex items-center gap-2 text-xs text-[#E8C98A]/80">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Нажми в любом месте ночного неба, чтобы запустить свой салют</span>
          </p>
        </div>

        {/* Animated wish cards */}
        <div className="pointer-events-auto mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WISHES_2027.map((wish, idx) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl border border-[#E8C98A]/20 bg-[#0D162E]/72 p-6 backdrop-blur-md transition-colors duration-250 hover:border-[#E8C98A]/55 ${
                idx === 6 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-start gap-3.5">
                <span className="text-2xl leading-none" aria-hidden="true">
                  {wish.symbol}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#FAF4E8]">
                    {wish.text}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD9EC]/82">
                    {wish.note}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
