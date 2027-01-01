import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { ASSETS, VILLAGE_WONDERS, type VillageWonder } from '../data/russianContent';
import { VillageIcon } from './WinterIllustrations';

interface SectionWonderlandProps {
  onWonderFound: () => void;
}

export function SectionWonderland({ onWonderFound }: SectionWonderlandProps) {
  const [selected, setSelected] = useState<VillageWonder | null>(null);
  const [discovered, setDiscovered] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  const handleSelect = (wonder: VillageWonder) => {
    setSelected(wonder);
    if (!discovered.includes(wonder.id)) {
      setDiscovered((prev) => [...prev, wonder.id]);
    }
    onWonderFound();
  };

  return (
    <section
      id="wonderland"
      className="relative overflow-hidden bg-gradient-to-b from-[#080D1C] via-[#0D162E] to-[#0B1328] py-24 sm:py-32"
    >
      {/* Ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-[#7DA7D9]/8 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        {/* Section Editorial Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs tracking-[0.22em] text-[#E8C98A]/85 uppercase">
            Глава I · Рождественская деревня
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.12] font-medium text-[#FAF6EE]">
            Пусть в твоей жизни всегда будет место для маленьких чудес!
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#CFE0F5]/80 sm:text-base">
            Нажимай на светящиеся огоньки в деревне или на фигурки ниже — каждая хранит тёплое пожелание, улыбку или маленький сюрприз.
          </p>
          <p className="mt-3 text-xs tracking-wide text-[#E8C98A]/85 tabular-nums">
            Открыто чудес: {discovered.length} из {VILLAGE_WONDERS.length}
          </p>
        </div>

        {/* Interactive Village Panorama */}
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#E8C98A]/22 shadow-[0_30px_80px_rgba(3,6,18,0.65)]">
          <div className="relative aspect-[16/9] w-full bg-[#0F1B38]">
            {!imgFailed ? (
              <img
                src={ASSETS.wonderland}
                alt="Интерактивная рождественская деревня со снежными домиками и фонарями"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(circle_at_50%_40%,#243B6E_0%,#0E1730_70%)]" />
            )}

            {/* Gentle vignette for depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1C]/65 via-transparent to-[#080D1C]/20"
            />

            {/* Interactive Hotspots positioned gently across the village */}
            {VILLAGE_WONDERS.map((wonder) => {
              const isFound = discovered.includes(wonder.id);
              const isCurrent = selected?.id === wonder.id;
              return (
                <button
                  key={wonder.id}
                  type="button"
                  onClick={() => handleSelect(wonder)}
                  style={{ left: `${wonder.xPercent}%`, top: `${wonder.yPercent}%` }}
                  aria-label={`Открыть чудо: ${wonder.title}`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 sm:h-11 sm:w-11 ${
                      isCurrent
                        ? 'scale-115 border-[#FFF6DC] bg-[#E8C98A] text-[#0F172A] shadow-[0_0_28px_rgba(232,201,138,0.85)]'
                        : isFound
                        ? 'border-[#E8C98A]/70 bg-[#131F3D]/80 text-[#F5DDA4] shadow-[0_0_16px_rgba(232,201,138,0.35)] hover:scale-110'
                        : 'border-[#FFF0C9]/85 bg-[#0F1830]/65 text-[#FFF2D1] shadow-[0_0_20px_rgba(232,201,138,0.55)] hover:scale-112 hover:bg-[#E8C98A]/90 hover:text-[#10182B]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                  <span className="pointer-events-none mt-1.5 hidden whitespace-nowrap rounded bg-[#0A1124]/85 px-2.5 py-0.5 text-[11px] text-[#F5E8C7] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 md:block">
                    {wonder.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Revealed message drawer seamlessly attached beneath the scene */}
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-[#E8C98A]/20 bg-[#0D162C]/95 px-6 py-6 sm:px-9"
              >
                <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-5">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#E8C98A]/20 bg-[#152242]">
                      <VillageIcon kind={selected.kind} />
                    </div>
                    <div>
                      <p className="text-xs tracking-[0.14em] text-[#E8C98A]/85 uppercase">
                        {selected.category} · {selected.title}
                      </p>
                      <p className="mt-2 max-w-2xl font-display text-xl leading-snug text-[#FAF6EE] sm:text-2xl">
                        {selected.message}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Закрыть записку"
                    className="self-end rounded-full p-2 text-[#BFD8F2]/75 transition-colors hover:bg-white/5 hover:text-[#FAF6EE] sm:self-center cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="border-t border-[#E8C98A]/14 bg-[#0B1326]/92 px-6 py-4 text-center text-sm text-[#BFD8F2]/80"
              >
                Выбери любой огонёк на картине выше или одну из фигурок внизу
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Clean companion strip of village figures for effortless touch & mobile exploration */}
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {VILLAGE_WONDERS.map((wonder) => {
            const isFound = discovered.includes(wonder.id);
            const isCurrent = selected?.id === wonder.id;
            return (
              <button
                key={wonder.id}
                type="button"
                onClick={() => handleSelect(wonder)}
                className={`group flex flex-col items-center gap-2 rounded-xl border px-2 py-3.5 text-center transition-all duration-200 cursor-pointer ${
                  isCurrent
                    ? 'border-[#E8C98A]/75 bg-[#1B2A50] shadow-[0_10px_28px_rgba(232,201,138,0.16)]'
                    : isFound
                    ? 'border-[#E8C98A]/30 bg-[#111C38]/80 hover:border-[#E8C98A]/55'
                    : 'border-white/10 bg-[#0F1932]/65 hover:-translate-y-0.5 hover:border-[#BFD8F2]/40'
                }`}
              >
                <div className="transition-transform duration-200 group-hover:scale-108">
                  <VillageIcon kind={wonder.kind} />
                </div>
                <span className="text-[11px] leading-tight text-[#DCE7F5]/88">
                  {wonder.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
