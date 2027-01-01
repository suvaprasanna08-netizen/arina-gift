import { useState } from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '../data/russianContent';

interface SectionFinaleProps {
  onReplay: () => void;
}

export function SectionFinale({ onReplay }: SectionFinaleProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="finale"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#060A16] py-24"
    >
      {/* Final cinematic fairytale cottage background */}
      {!imgFailed ? (
        <img
          src={ASSETS.finale}
          alt="Тихий зимний домик в заснеженном лесу с тёплым светом в окнах и яркой золотой звездой над крышей"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#1C2D56_0%,#080D1C_70%)]" />
      )}

      {/* Cinematic contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#060A16]/82 via-[#070C1B]/52 to-[#060A16]/88"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center sm:px-10">
        {/* Luminous slowly appearing golden star */}
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 flex h-24 w-24 items-center justify-center"
        >
          <motion.svg
            viewBox="0 0 100 100"
            className="h-24 w-24 drop-shadow-[0_0_28px_rgba(232,201,138,0.85)]"
            fill="none"
            animate={{ scale: [1, 1.07, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="50" cy="50" r="34" fill="#E8C98A" opacity="0.18" />
            <path
              d="M50 8l8.5 33.5L92 50l-33.5 8.5L50 92l-8.5-33.5L8 50l33.5-8.5L50 8z"
              fill="#F5DEA7"
              stroke="#FFF8E6"
              strokeWidth="1.5"
            />
            <circle cx="50" cy="50" r="6" fill="#FFFDF7" />
          </motion.svg>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.0, delay: 0.35 }}
          className="font-display text-2xl leading-relaxed italic text-[#F0E9DC] sm:text-3xl"
        >
          И пусть это маленькое зимнее чудо напоминает тебе, что впереди ещё столько прекрасного...
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.0, delay: 0.7 }}
          className="mt-8 font-display text-[clamp(2.3rem,5.2vw,4.1rem)] leading-[1.1] font-medium text-[#FFF8EB]"
        >
          С Рождеством и Новым годом,{' '}
          <span className="font-script gold-text-shimmer font-normal">Арина!</span> ❤️
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.0, delay: 1.0 }}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-[#E0EAF7]/90 sm:text-lg"
        >
          Пусть твой мир всегда будет наполнен светом, теплом и счастьем.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, delay: 1.25 }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={onReplay}
            className="gold-glow-btn inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold tracking-wide cursor-pointer sm:text-[15px]"
          >
            Посмотреть ещё раз ✨
          </button>
        </motion.div>

        <footer className="mt-20 border-t border-white/10 pt-6 text-xs text-[#BFD8F2]/60">
          Маленькое зимнее чудо для Арины · Рождество и Новый год 2027
        </footer>
      </div>
    </section>
  );
}
