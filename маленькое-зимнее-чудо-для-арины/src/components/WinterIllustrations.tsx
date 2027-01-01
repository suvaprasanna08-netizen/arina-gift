import { motion } from 'framer-motion';

export function VillageIcon({ kind }: { kind: string }) {
  switch (kind) {
    case 'snowman':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <circle cx="32" cy="44" r="14" fill="#F2F6FC" stroke="#BFD8F2" strokeWidth="1.5" />
          <circle cx="32" cy="26" r="10" fill="#F8FAFC" stroke="#BFD8F2" strokeWidth="1.5" />
          <path d="M22 33c3 2.5 17 2.5 20 0" stroke="#D96B7F" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 33l4 10" stroke="#D96B7F" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="29" cy="24" r="1.4" fill="#1D2640" />
          <circle cx="35" cy="24" r="1.4" fill="#1D2640" />
          <path d="M32 26l6 2-6 1.6z" fill="#E89A5A" />
          <rect x="24" y="13" width="16" height="4" rx="2" fill="#1E2B4D" />
          <rect x="27" y="6" width="10" height="8" rx="1.5" fill="#2A3B66" />
          <circle cx="32" cy="41" r="1.5" fill="#E8C98A" />
          <circle cx="32" cy="47" r="1.5" fill="#E8C98A" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <circle cx="32" cy="32" r="22" fill="#E8C98A" opacity="0.18" />
          <path
            d="M32 8l5.8 17.2L55 32l-17.2 6.8L32 56l-5.8-17.2L9 32l17.2-6.8L32 8z"
            fill="#F3D99B"
            stroke="#FFF4DA"
            strokeWidth="1.4"
          />
          <circle cx="32" cy="32" r="4" fill="#FFF9EC" />
        </svg>
      );
    case 'present':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <rect x="14" y="26" width="36" height="26" rx="3" fill="#B55670" stroke="#E8C98A" strokeWidth="1.4" />
          <rect x="11" y="20" width="42" height="8" rx="2" fill="#C96580" stroke="#E8C98A" strokeWidth="1.2" />
          <rect x="29" y="20" width="6" height="32" fill="#E8C98A" />
          <path d="M32 20c-4-7-13-7-12-1 0.8 4 8 2 12 1z" stroke="#F4DBA3" strokeWidth="2.2" fill="#E8C98A" fillOpacity="0.4" />
          <path d="M32 20c4-7 13-7 12-1-0.8 4-8 2-12 1z" stroke="#F4DBA3" strokeWidth="2.2" fill="#E8C98A" fillOpacity="0.4" />
        </svg>
      );
    case 'penguin':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <ellipse cx="32" cy="36" rx="14" ry="18" fill="#1F2E4E" />
          <ellipse cx="32" cy="39" rx="9" ry="13" fill="#F5F8FD" />
          <circle cx="27.5" cy="26" r="1.6" fill="#FFFFFF" />
          <circle cx="36.5" cy="26" r="1.6" fill="#FFFFFF" />
          <circle cx="27.5" cy="26" r="0.8" fill="#111827" />
          <circle cx="36.5" cy="26" r="0.8" fill="#111827" />
          <path d="M29 29.5l3 4 3-4z" fill="#E8A964" />
          <path d="M21 33c5 3 17 3 22 0" stroke="#F0C6D4" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="26" cy="54" rx="4" ry="2.2" fill="#E8A964" />
          <ellipse cx="38" cy="54" rx="4" ry="2.2" fill="#E8A964" />
        </svg>
      );
    case 'polarBear':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <circle cx="20" cy="22" r="5" fill="#F2F6FC" stroke="#C8DAEF" strokeWidth="1.2" />
          <circle cx="44" cy="22" r="5" fill="#F2F6FC" stroke="#C8DAEF" strokeWidth="1.2" />
          <ellipse cx="32" cy="36" rx="16" ry="16" fill="#F7FAFE" stroke="#C8DAEF" strokeWidth="1.4" />
          <ellipse cx="32" cy="39" rx="7" ry="5" fill="#E6EEF9" />
          <circle cx="25.5" cy="31" r="1.8" fill="#1B2540" />
          <circle cx="38.5" cy="31" r="1.8" fill="#1B2540" />
          <ellipse cx="32" cy="37.5" rx="2.8" ry="2" fill="#1B2540" />
          <path d="M22 48c4 3 16 3 20 0" stroke="#BFD8F2" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'gingerbread':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <rect x="16" y="30" width="32" height="24" rx="2" fill="#9E6A47" stroke="#F8F3EB" strokeWidth="1.4" />
          <path d="M11 32L32 13l21 19" fill="#8C5A39" stroke="#F8FAFC" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="27" y="40" width="10" height="14" rx="5" fill="#F7D794" />
          <circle cx="23" cy="38" r="3" fill="#FFF0C4" />
          <circle cx="41" cy="38" r="3" fill="#FFF0C4" />
          <circle cx="32" cy="23" r="2.2" fill="#F0C6D4" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <circle cx="32" cy="34" r="18" fill="#E8C98A" opacity="0.22" />
          <rect x="22" y="21" width="20" height="26" rx="4" fill="#F8DFA0" stroke="#1E2942" strokeWidth="2" />
          <rect x="20" y="17" width="24" height="4" rx="2" fill="#C9A157" />
          <rect x="20" y="47" width="24" height="4" rx="2" fill="#C9A157" />
          <path d="M26 17c0-5 12-5 12 0" stroke="#E8C98A" strokeWidth="2" />
          <path d="M32 27c3 5 3 10 0 12-3-2-3-7 0-12z" fill="#FFF8E2" />
        </svg>
      );
    case 'reindeer':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <path d="M23 22l-5-11m2-2l-3-3m3 3l5-2" stroke="#E8C98A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M41 22l5-11m-2-2l3-3m-3 3l-5-2" stroke="#E8C98A" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="32" cy="36" rx="13" ry="15" fill="#A57756" stroke="#D9B79B" strokeWidth="1.2" />
          <ellipse cx="32" cy="42" rx="7" ry="6" fill="#E8D2BE" />
          <circle cx="27" cy="32" r="1.7" fill="#1E2433" />
          <circle cx="37" cy="32" r="1.7" fill="#1E2433" />
          <circle cx="32" cy="41" r="3" fill="#CF5B6D" />
        </svg>
      );
    case 'candyCane':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <path
            d="M36 52V22a8 8 0 0 0-16 0v3"
            stroke="#F8FAFC"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M36 52V22a8 8 0 0 0-16 0v3"
            stroke="#D67085"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="6 8"
          />
          <path d="M36 32c5-3 9 2 4 5-5-3-9 2-4 5" stroke="#E8C98A" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <path d="M32 10L16 32h9L13 50h38L39 32h9L32 10z" fill="#3B6B65" stroke="#BFD8F2" strokeWidth="1.2" />
          <circle cx="32" cy="9" r="3" fill="#E8C98A" />
        </svg>
      );
  }
}

export function CutenessIllustration({ kind }: { kind: string }) {
  switch (kind) {
    case 'kitten':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="64" r="44" fill="#F0C6D4" opacity="0.14" />
          <path d="M32 48l6-20 16 14" fill="#E8DCD0" stroke="#CBB7A4" strokeWidth="2" strokeLinejoin="round" />
          <path d="M88 48l-6-20-16 14" fill="#E8DCD0" stroke="#CBB7A4" strokeWidth="2" strokeLinejoin="round" />
          <path d="M37 44l4-10 8 8" fill="#F0C6D4" opacity="0.6" />
          <path d="M83 44l-4-10-8 8" fill="#F0C6D4" opacity="0.6" />
          <ellipse cx="60" cy="65" rx="30" ry="26" fill="#F3EAE0" stroke="#D5C4B2" strokeWidth="1.8" />
          <path d="M47 62c2-3 5-3 7 0" stroke="#2D2420" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M66 62c2-3 5-3 7 0" stroke="#2D2420" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="42" cy="69" r="4.5" fill="#F0B7C6" opacity="0.55" />
          <circle cx="78" cy="69" r="4.5" fill="#F0B7C6" opacity="0.55" />
          <path d="M57 68h6l-3 3.5z" fill="#D98CA1" />
          <path d="M54 74c3 3 9 3 12 0" stroke="#4D3D36" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M38 78c6 6 38 6 44 0" stroke="#E8C98A" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'rabbit':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="66" r="44" fill="#E8C98A" opacity="0.12" />
          <ellipse cx="47" cy="34" rx="8.5" ry="24" transform="rotate(-12 47 34)" fill="#F8FAFC" stroke="#D3DFEE" strokeWidth="1.6" />
          <ellipse cx="73" cy="34" rx="8.5" ry="24" transform="rotate(12 73 34)" fill="#F8FAFC" stroke="#D3DFEE" strokeWidth="1.6" />
          <ellipse cx="47" cy="36" rx="4.2" ry="15" transform="rotate(-12 47 36)" fill="#F0C6D4" opacity="0.55" />
          <ellipse cx="73" cy="36" rx="4.2" ry="15" transform="rotate(12 73 36)" fill="#F0C6D4" opacity="0.55" />
          <ellipse cx="60" cy="70" rx="28" ry="25" fill="#F8FAFC" stroke="#D3DFEE" strokeWidth="1.8" />
          <circle cx="50" cy="66" r="2.6" fill="#232B3D" />
          <circle cx="70" cy="66" r="2.6" fill="#232B3D" />
          <circle cx="43" cy="73" r="4.5" fill="#F0C6D4" opacity="0.6" />
          <circle cx="77" cy="73" r="4.5" fill="#F0C6D4" opacity="0.6" />
          <ellipse cx="60" cy="71" rx="3.2" ry="2.2" fill="#E5A2B4" />
          <path d="M55 76c2.5 2.5 7.5 2.5 10 0" stroke="#53494A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'penguin':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="62" r="44" fill="#BFD8F2" opacity="0.14" />
          <ellipse cx="60" cy="64" rx="26" ry="33" fill="#223354" />
          <ellipse cx="60" cy="70" rx="17" ry="23" fill="#F5F8FD" />
          <path d="M35 64c-8 4-9 14-3 18" stroke="#223354" strokeWidth="8" strokeLinecap="round" />
          <path d="M85 64c8 4 9 14 3 18" stroke="#223354" strokeWidth="8" strokeLinecap="round" />
          <circle cx="51" cy="50" r="3" fill="#FFFFFF" />
          <circle cx="69" cy="50" r="3" fill="#FFFFFF" />
          <circle cx="51" cy="50" r="1.5" fill="#0F172A" />
          <circle cx="69" cy="50" r="1.5" fill="#0F172A" />
          <path d="M55 56l5 6 5-6z" fill="#E9AE6B" />
          <path d="M39 63c10 6 32 6 42 0" stroke="#F0C6D4" strokeWidth="7" strokeLinecap="round" />
          <path d="M72 64l7 15" stroke="#F0C6D4" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="50" cy="96" rx="7" ry="3.5" fill="#E9AE6B" />
          <ellipse cx="70" cy="96" rx="7" ry="3.5" fill="#E9AE6B" />
        </svg>
      );
    case 'teddy':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="62" r="44" fill="#E8C98A" opacity="0.14" />
          <circle cx="38" cy="36" r="12" fill="#B98A63" />
          <circle cx="82" cy="36" r="12" fill="#B98A63" />
          <circle cx="38" cy="36" r="6" fill="#E3C4A4" />
          <circle cx="82" cy="36" r="6" fill="#E3C4A4" />
          <ellipse cx="60" cy="84" rx="22" ry="18" fill="#C4966F" />
          <ellipse cx="60" cy="85" rx="13" ry="11" fill="#EAD0B4" />
          <ellipse cx="60" cy="55" rx="25" ry="22" fill="#C89A72" />
          <ellipse cx="60" cy="62" rx="11" ry="8.5" fill="#EED7BE" />
          <circle cx="50" cy="51" r="2.7" fill="#2A1D16" />
          <circle cx="70" cy="51" r="2.7" fill="#2A1D16" />
          <ellipse cx="60" cy="59.5" rx="4" ry="2.8" fill="#3B271D" />
          <path d="M50 75c4-3 16-3 20 0l-4 6h-12l-4-6z" fill="#D57388" />
        </svg>
      );
    case 'fox':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="64" r="44" fill="#F0C6D4" opacity="0.13" />
          <path d="M36 52l4-20 16 14" fill="#D9824E" stroke="#F6E5D4" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M84 52l-4-20-16 14" fill="#D9824E" stroke="#F6E5D4" strokeWidth="1.5" strokeLinejoin="round" />
          <ellipse cx="60" cy="68" rx="34" ry="22" fill="#DC8754" />
          <path d="M36 66c6 12 42 12 48 0 0 12-10 20-24 20s-24-8-24-20z" fill="#FBF5EE" />
          <path d="M46 66c3 2.5 6 2.5 9 0" stroke="#2D1E18" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M65 66c3 2.5 6 2.5 9 0" stroke="#2D1E18" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="60" cy="73" r="3" fill="#2D1E18" />
          <path d="M88 74c8 0 12 10 2 14-8 3-16 0-20-4" stroke="#E08B58" strokeWidth="10" strokeLinecap="round" />
          <circle cx="91" cy="86" r="5" fill="#FBF5EE" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="60" r="44" fill="#C7B8EA" opacity="0.14" />
          <path d="M60 64v34" stroke="#8FB0A2" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="47" cy="82" rx="10" ry="5" transform="rotate(-24 47 82)" fill="#9DBCAE" />
          <ellipse cx="73" cy="80" rx="10" ry="5" transform="rotate(24 73 80)" fill="#9DBCAE" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="60"
              cy="38"
              rx="10"
              ry="16"
              transform={`rotate(${deg} 60 54)`}
              fill={deg % 120 === 0 ? '#F2CAD7' : '#D5C8F0'}
              opacity="0.9"
            />
          ))}
          <circle cx="60" cy="54" r="9" fill="#F3D99B" />
          <circle cx="60" cy="54" r="4" fill="#FFF7E2" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="60" r="44" fill="#E8C98A" opacity="0.15" />
          <path
            d="M60 18l9 28 28 9-28 9-9 28-9-28-28-9 28-9 9-28z"
            fill="#F0D495"
            stroke="#FFF6E0"
            strokeWidth="2"
          />
          <circle cx="60" cy="55" r="7" fill="#FFF9EC" />
          <circle cx="32" cy="30" r="2.5" fill="#BFD8F2" />
          <circle cx="89" cy="34" r="2" fill="#F0C6D4" />
          <circle cx="84" cy="86" r="2.5" fill="#C7B8EA" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="60" r="44" fill="#F0C6D4" opacity="0.14" />
          <path
            d="M60 90C34 72 24 55 24 41c0-11 9-19 19-19 7 0 13 4 17 10 4-6 10-10 17-10 10 0 19 8 19 19 0 14-10 31-36 49z"
            fill="#EBB6C8"
            stroke="#FFE9F0"
            strokeWidth="2"
          />
          <path d="M40 36c-5 2-7 8-5 12" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="60" r="44" fill="#C7B8EA" opacity="0.13" />
          <path
            d="M32 76h56c10 0 16-6 16-14 0-8-6-14-14-15-2-12-12-21-24-21-10 0-19 6-23 15-10-1-19 7-19 17 0 10 8 18 8 18z"
            fill="#DBD2F2"
            stroke="#F4F0FF"
            strokeWidth="1.6"
          />
          <circle cx="48" cy="56" r="2.2" fill="#3D3659" />
          <circle cx="72" cy="56" r="2.2" fill="#3D3659" />
          <path d="M55 62c3 3 7 3 10 0" stroke="#3D3659" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="38" cy="30" r="2" fill="#E8C98A" />
          <circle cx="88" cy="88" r="2.5" fill="#E8C98A" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
          <circle cx="60" cy="60" r="44" fill="#BFD8F2" opacity="0.13" />
          <rect x="30" y="50" width="60" height="42" rx="6" fill="#7C9EC8" stroke="#E8C98A" strokeWidth="2" />
          <rect x="24" y="38" width="72" height="14" rx="4" fill="#9BB9DC" stroke="#E8C98A" strokeWidth="2" />
          <rect x="55" y="38" width="10" height="54" fill="#E8C98A" />
          <path d="M60 38c-8-14-24-12-22 0 1 8 16 4 22 0z" fill="#F4DC9F" />
          <path d="M60 38c8-14 24-12 22 0-1 8-16 4-22 0z" fill="#F4DC9F" />
        </svg>
      );
  }
}

export function GiftBoxArtwork({
  style,
  isOpened,
}: {
  style: 'velvet-navy' | 'silk-blush' | 'frost-ice' | 'satin-lavender' | 'champagne-foil';
  isOpened: boolean;
}) {
  const palette = {
    'velvet-navy': { body: '#1A274B', lid: '#243666', ribbon: '#E8C98A', stroke: '#D6B16A' },
    'silk-blush': { body: '#B87287', lid: '#CE869C', ribbon: '#F7E7C4', stroke: '#F0D5A0' },
    'frost-ice': { body: '#6D92B8', lid: '#83A9CE', ribbon: '#F4F8FD', stroke: '#D9E8F7' },
    'satin-lavender': { body: '#73659E', lid: '#8A7AB5', ribbon: '#F0D59C', stroke: '#E8C98A' },
    'champagne-foil': { body: '#C49C53', lid: '#DFBA73', ribbon: '#FFF4DA', stroke: '#FFECC2' },
  }[style];

  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      {/* Subtle golden glow beneath */}
      <div
        className="pointer-events-none absolute bottom-3 h-8 w-24 rounded-full blur-xl transition-opacity duration-500"
        style={{ backgroundColor: palette.ribbon, opacity: isOpened ? 0.5 : 0.25 }}
      />
      <svg viewBox="0 0 140 140" className="h-36 w-36 overflow-visible" fill="none">
        {/* Box Base */}
        <rect
          x="26"
          y="60"
          width="88"
          height="58"
          rx="7"
          fill={palette.body}
          stroke={palette.stroke}
          strokeWidth="1.8"
        />
        <rect x="63" y="60" width="14" height="58" fill={palette.ribbon} opacity="0.95" />
        {/* Inner shadow when open */}
        {isOpened && (
          <ellipse cx="70" cy="60" rx="38" ry="8" fill="#FFF3CF" opacity="0.7" />
        )}
        {/* Lid */}
        <motion.g
          animate={
            isOpened
              ? { y: -26, x: 18, rotate: 18, opacity: 0.7 }
              : { y: 0, x: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '70px 55px' }}
        >
          <rect
            x="20"
            y="44"
            width="100"
            height="19"
            rx="5"
            fill={palette.lid}
            stroke={palette.stroke}
            strokeWidth="1.8"
          />
          <rect x="63" y="44" width="14" height="19" fill={palette.ribbon} />
          {/* Bow */}
          <path
            d="M70 44c-10-20-34-16-28-2 4 9 20 5 28 2z"
            fill={palette.ribbon}
            stroke={palette.stroke}
            strokeWidth="1.2"
          />
          <path
            d="M70 44c10-20 34-16 28-2-4 9-20 5-28 2z"
            fill={palette.ribbon}
            stroke={palette.stroke}
            strokeWidth="1.2"
          />
          <circle cx="70" cy="43" r="6.5" fill={palette.ribbon} stroke={palette.stroke} strokeWidth="1.5" />
        </motion.g>
      </svg>
    </div>
  );
}

export function GiftRevealIllustration({ type }: { type: 'teddy' | 'stars' | 'golden-heart' }) {
  if (type === 'teddy') {
    return (
      <motion.div
        initial={{ scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center"
      >
        <svg viewBox="0 0 280 280" className="h-64 w-64 sm:h-72 sm:w-72" fill="none">
          <defs>
            <radialGradient id="teddyGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E8C98A" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#080D1C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bearFur" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D7A981" />
              <stop offset="100%" stopColor="#9C6B46" />
            </linearGradient>
          </defs>
          <circle cx="140" cy="145" r="126" fill="url(#teddyGlow)" />
          {/* Ears */}
          <circle cx="88" cy="78" r="26" fill="url(#bearFur)" />
          <circle cx="192" cy="78" r="26" fill="url(#bearFur)" />
          <circle cx="88" cy="78" r="13" fill="#EDD4B7" />
          <circle cx="192" cy="78" r="13" fill="#EDD4B7" />
          {/* Arms */}
          <motion.ellipse
            cx="78"
            cy="178"
            rx="24"
            ry="38"
            transform="rotate(28 78 178)"
            fill="url(#bearFur)"
            animate={{ rotate: [25, 31, 25] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '92px 158px' }}
          />
          <motion.ellipse
            cx="202"
            cy="178"
            rx="24"
            ry="38"
            transform="rotate(-28 202 178)"
            fill="url(#bearFur)"
            animate={{ rotate: [-25, -31, -25] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '188px 158px' }}
          />
          {/* Body */}
          <ellipse cx="140" cy="196" rx="54" ry="48" fill="url(#bearFur)" />
          <ellipse cx="140" cy="200" rx="33" ry="29" fill="#F0D8BD" />
          {/* Feet */}
          <ellipse cx="102" cy="234" rx="22" ry="18" fill="url(#bearFur)" />
          <ellipse cx="178" cy="234" rx="22" ry="18" fill="url(#bearFur)" />
          <ellipse cx="102" cy="235" rx="12" ry="10" fill="#EDD4B7" />
          <ellipse cx="178" cy="235" rx="12" ry="10" fill="#EDD4B7" />
          {/* Head */}
          <ellipse cx="140" cy="116" rx="56" ry="50" fill="url(#bearFur)" />
          <ellipse cx="140" cy="130" rx="25" ry="19" fill="#F3DEC6" />
          {/* Eyes & blush */}
          <circle cx="116" cy="108" r="6" fill="#2A1B14" />
          <circle cx="164" cy="108" r="6" fill="#2A1B14" />
          <circle cx="118" cy="106" r="2" fill="#FFF9EE" />
          <circle cx="166" cy="106" r="2" fill="#FFF9EE" />
          <circle cx="103" cy="122" r="9" fill="#F0B5C6" opacity="0.45" />
          <circle cx="177" cy="122" r="9" fill="#F0B5C6" opacity="0.45" />
          {/* Nose & smile */}
          <ellipse cx="140" cy="125" rx="8.5" ry="6" fill="#3A251A" />
          <path d="M140 131v5m0 0c-5 4-10 2-12-1m12 1c5 4 10 2 12-1" stroke="#3A251A" strokeWidth="2.4" strokeLinecap="round" />
          {/* Satin bow */}
          <path d="M140 162c-16-14-36-4-32 10 4 10 22 4 32-10z" fill="#D56C82" />
          <path d="M140 162c16-14 36-4 32 10-4 10-22 4-32-10z" fill="#D56C82" />
          <circle cx="140" cy="162" r="7" fill="#E8C98A" />
          {/* Tiny floating heart */}
          <motion.path
            d="M140 198c-12-9-17-16-17-22 0-5 4-9 9-9 3 0 6 2 8 5 2-3 5-5 8-5 5 0 9 4 9 9 0 6-5 13-17 22z"
            fill="#E89AAE"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '140px 186px' }}
          />
        </svg>
      </motion.div>
    );
  }

  if (type === 'stars') {
    const floatingStars = [
      { x: 140, y: 58, s: 1.25, d: 0 },
      { x: 86, y: 92, s: 0.9, d: 0.5 },
      { x: 194, y: 88, s: 1.0, d: 0.9 },
      { x: 118, y: 112, s: 0.72, d: 1.2 },
      { x: 164, y: 114, s: 0.85, d: 0.3 },
      { x: 140, y: 86, s: 0.65, d: 1.5 },
      { x: 70, y: 132, s: 0.6, d: 0.7 },
      { x: 212, y: 130, s: 0.65, d: 1.1 },
    ];
    return (
      <div className="flex items-center justify-center">
        <svg viewBox="0 0 280 280" className="h-64 w-64 sm:h-72 sm:w-72" fill="none">
          <defs>
            <radialGradient id="starBoxGlow" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stopColor="#F5DEA6" stopOpacity="0.48" />
              <stop offset="60%" stopColor="#C7B8EA" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#080D1C" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="140" cy="138" r="126" fill="url(#starBoxGlow)" />
          {/* Open jewelry box */}
          <path d="M68 182l72-24 72 24-72 28-72-28z" fill="#322A57" stroke="#E8C98A" strokeWidth="2" />
          <path d="M68 182v42l72 28v-42l-72-28z" fill="#211C3D" stroke="#E8C98A" strokeWidth="2" />
          <path d="M212 182v42l-72 28v-42l72-28z" fill="#2A244A" stroke="#E8C98A" strokeWidth="2" />
          <path d="M84 182l56-18 56 18-56 20-56-20z" fill="#FFF3D2" opacity="0.65" />
          {/* Rising golden stars */}
          {floatingStars.map((st, idx) => (
            <motion.g
              key={idx}
              initial={{ opacity: 0, y: 40, scale: 0.4 }}
              animate={{
                opacity: [0.65, 1, 0.72],
                y: [0, -10, 0],
                scale: [st.s * 0.94, st.s * 1.08, st.s * 0.94],
              }}
              transition={{
                duration: 3.2 + (idx % 3) * 0.7,
                delay: st.d * 0.25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `${st.x}px ${st.y}px` }}
            >
              <path
                d={`M${st.x} ${st.y - 16}l4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12z`}
                fill={idx % 3 === 0 ? '#FFF6DE' : idx % 3 === 1 ? '#E8C98A' : '#BFD8F2'}
              />
            </motion.g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center">
      <svg viewBox="0 0 280 280" className="h-64 w-64 sm:h-72 sm:w-72" fill="none">
        <defs>
          <radialGradient id="heartHalo" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#FFE9B5" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#E8C98A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#080D1C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldHeartGrad" x1="60" y1="60" x2="220" y2="230">
            <stop offset="0%" stopColor="#FFF5D9" />
            <stop offset="35%" stopColor="#E8C98A" />
            <stop offset="72%" stopColor="#C99A49" />
            <stop offset="100%" stopColor="#F4DCA2" />
          </linearGradient>
        </defs>
        <circle cx="140" cy="140" r="126" fill="url(#heartHalo)" />
        {/* Rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="140"
            y1="30"
            x2="140"
            y2="52"
            stroke="#F4DC9F"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.45"
            transform={`rotate(${deg} 140 140)`}
          />
        ))}
        <motion.path
          d="M140 222C82 184 58 148 58 114c0-26 20-46 44-46 16 0 30 9 38 22 8-13 22-22 38-22 24 0 44 20 44 46 0 34-24 70-82 108z"
          fill="url(#goldHeartGrad)"
          stroke="#FFF6E0"
          strokeWidth="2.5"
          animate={{ scale: [1, 1.045, 1] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '140px 140px' }}
        />
        <path
          d="M95 104c-11 6-16 18-12 28"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
