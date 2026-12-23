import React, { useId } from 'react';
import { motion } from 'framer-motion';
import {
  Vector3DDaisy,
  Vector3DHydrangea,
  Vector3DLily,
  Vector3DPeony,
  Vector3DRose,
  Vector3DSunflower,
} from './Vector3DFlowers';

/**
 * Love 3D timbul warna-warni dengan gradasi volumetrik, kilau specular, dan drop-shadow
 */
function Heart3D({ size = 26, palette }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" className="overflow-visible">
      <defs>
        <radialGradient id={`${uid}-hg`} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor={palette.rim} />
          <stop offset="42%" stopColor={palette.light} />
          <stop offset="78%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.deep} />
        </radialGradient>
        <filter id={`${uid}-hs`} x="-35%" y="-35%" width="170%" height="170%">
          <feDropShadow dx="1.5" dy="3.5" stdDeviation="2.2" floodColor="#2B111A" floodOpacity="0.32" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-hs)`}>
        <path
          d="M18 31.2C18 31.2 4.5 22.4 4.5 12.8C4.5 8.1 8.1 4.8 12.4 4.8C15.1 4.8 17 6.3 18 8.3C19 6.3 20.9 4.8 23.6 4.8C27.9 4.8 31.5 8.1 31.5 12.8C31.5 22.4 18 31.2 18 31.2Z"
          fill={`url(#${uid}-hg)`}
        />
        {/* Kilau 3D timbul di lengkungan kiri atas */}
        <ellipse
          cx="11.5"
          cy="11"
          rx="3.2"
          ry="1.7"
          fill="#FFFFFF"
          fillOpacity="0.58"
          transform="rotate(-32 11.5 11)"
        />
        {/* Pantulan tipis di tepi kanan */}
        <path
          d="M25.5 8.8 C27.8 9.8, 28.6 12.2, 27.6 14.5"
          fill="none"
          stroke={palette.rim}
          strokeWidth="1.1"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

const HEART_PALETTES = {
  coral: { rim: '#FFDCD8', light: '#F48A88', mid: '#DB4E58', deep: '#8E202E' },
  rose: { rim: '#FFE3EC', light: '#F293B2', mid: '#CE4F7A', deep: '#802143' },
  peach: { rim: '#FFF0DF', light: '#F9B98A', mid: '#E27D4C', deep: '#96401D' },
  lavender: { rim: '#F2E7FF', light: '#C6A6F2', mid: '#8F68C9', deep: '#553588' },
  gold: { rim: '#FFF7D6', light: '#F9D673', mid: '#DF9F2B', deep: '#945F0C' },
  sky: { rim: '#E4EEFF', light: '#9EBDF7', mid: '#6288D4', deep: '#345294' },
};

const BG_3D_HEARTS = [
  { x: '7%', y: '18%', size: 26, palette: 'coral', rot: -14, dur: 6.2, delay: 0 },
  { x: '92%', y: '19%', size: 24, palette: 'lavender', rot: 16, dur: 6.8, delay: 0.6 },
  { x: '9%', y: '47%', size: 22, palette: 'gold', rot: 12, dur: 5.9, delay: 1.1 },
  { x: '91%', y: '51%', size: 24, palette: 'peach', rot: -16, dur: 6.5, delay: 0.4 },
  { x: '10%', y: '80%', size: 27, palette: 'rose', rot: -10, dur: 7.1, delay: 0.9 },
  { x: '89%', y: '81%', size: 23, palette: 'sky', rot: 14, dur: 6.4, delay: 1.5 },
];

const BG_3D_FLOWERS = [
  { type: 'peony', variant: 'coral', x: '-3%', y: '29%', size: 80, rot: -18, dur: 7.0, delay: 0.2 },
  { type: 'hydrangea', variant: 'blue', x: '97%', y: '32%', size: 82, rot: 15, dur: 7.4, delay: 0.7 },
  { type: 'sunflower', x: '97%', y: '66%', size: 74, rot: -12, dur: 6.8, delay: 0.4 },
  { type: 'daisy', variant: 'white', x: '-2%', y: '64%', size: 74, rot: 20, dur: 6.6, delay: 1.0 },
  { type: 'rose', variant: 'cream', x: '92%', y: '95%', size: 78, rot: -14, dur: 7.2, delay: 0.5 },
  { type: 'lily', x: '4%', y: '95%', size: 80, rot: 16, dur: 7.5, delay: 1.2 },
  { type: 'peony', variant: 'peach', x: '-4%', y: '14%', size: 62, rot: 10, dur: 6.9, delay: 0.9 },
];

function renderBgFlower(item) {
  switch (item.type) {
    case 'peony':
      return <Vector3DPeony size={item.size} variant={item.variant} />;
    case 'rose':
      return <Vector3DRose size={item.size} variant={item.variant} />;
    case 'lily':
      return <Vector3DLily size={item.size} />;
    case 'hydrangea':
      return <Vector3DHydrangea size={item.size} variant={item.variant} />;
    case 'sunflower':
      return <Vector3DSunflower size={item.size} />;
    case 'daisy':
      return <Vector3DDaisy size={item.size} variant={item.variant} />;
    default:
      return null;
  }
}

/**
 * Background Bunga 3D & Love 3D timbul warna-warni untuk seluruh slide cerita
 */
export function Floating3DBackground({ darkTheme = false }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 ${
        darkTheme ? 'opacity-50' : 'opacity-90'
      }`}
      style={{ perspective: '850px', transformStyle: 'preserve-3d' }}
      aria-hidden="true"
    >
      {/* Bunga-bunga 3D timbul warna-warni di tepi & sudut */}
      {BG_3D_FLOWERS.map((fl, idx) => (
        <motion.div
          key={`fl-${idx}`}
          animate={{
            y: [0, -10, 4, 0],
            x: [0, idx % 2 === 0 ? 5 : -5, 0],
            rotateX: [0, 8, -6, 0],
            rotateY: [0, idx % 2 === 0 ? -10 : 10, 0],
            rotateZ: [fl.rot, fl.rot + 5, fl.rot - 4, fl.rot],
            scale: [1, 1.05, 0.98, 1],
          }}
          transition={{
            duration: fl.dur,
            delay: fl.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: fl.x,
            top: fl.y,
            transformStyle: 'preserve-3d',
            filter: 'drop-shadow(0 8px 14px rgba(45, 16, 26, 0.22))',
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          {renderBgFlower(fl)}
        </motion.div>
      ))}

      {/* Love-love 3D timbul warna-warni yang bergerak lembut */}
      {BG_3D_HEARTS.map((h, idx) => (
        <motion.div
          key={`hr-${idx}`}
          animate={{
            y: [0, -16, 5, 0],
            x: [0, idx % 2 === 0 ? 7 : -7, idx % 2 === 0 ? -4 : 4, 0],
            rotateX: [0, 14, -10, 0],
            rotateY: [0, idx % 2 === 0 ? -18 : 18, 0],
            rotateZ: [h.rot, h.rot + 10, h.rot - 8, h.rot],
            scale: [1, 1.1, 0.96, 1],
          }}
          transition={{
            duration: h.dur,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: h.x,
            top: h.y,
            transformStyle: 'preserve-3d',
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <Heart3D size={h.size} palette={HEART_PALETTES[h.palette]} />
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Love-love lembut bergerak (dipakai di CoverPage agar tetap ringan & fokus)
 */
const FLOATING_HEARTS = [
  { x: '10%', y: '16%', size: 22, palette: 'rose', dur: 6.2, delay: 0, rot: -12 },
  { x: '84%', y: '18%', size: 24, palette: 'peach', dur: 7.0, delay: 0.7, rot: 14 },
  { x: '18%', y: '44%', size: 18, palette: 'lavender', dur: 5.8, delay: 1.4, rot: 10 },
  { x: '88%', y: '52%', size: 20, palette: 'gold', dur: 6.8, delay: 0.4, rot: -15 },
  { x: '12%', y: '76%', size: 24, palette: 'coral', dur: 7.4, delay: 1.1, rot: -8 },
  { x: '78%', y: '82%', size: 20, palette: 'sky', dur: 6.4, delay: 1.8, rot: 16 },
  { x: '52%', y: '11%', size: 19, palette: 'rose', dur: 7.8, delay: 0.9, rot: -6 },
];

export function FloatingHearts() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
      aria-hidden="true"
    >
      {FLOATING_HEARTS.map((h, idx) => (
        <motion.div
          key={idx}
          animate={{
            y: [0, -15, 4, 0],
            x: [0, idx % 2 === 0 ? 7 : -7, idx % 2 === 0 ? -4 : 4, 0],
            rotateX: [0, 12, -10, 0],
            rotateY: [0, idx % 2 === 0 ? -15 : 15, 0],
            rotateZ: [h.rot, h.rot + 10, h.rot - 8, h.rot],
            scale: [1, 1.08, 0.96, 1],
            opacity: [0.45, 0.75, 0.45],
          }}
          transition={{
            duration: h.dur,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: h.x, top: h.y, transformStyle: 'preserve-3d' }}
          className="absolute"
        >
          <Heart3D size={h.size} palette={HEART_PALETTES[h.palette]} />
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Cahaya debu lembut melayang pelan di latar belakang
 */
const MOTES = [
  { x: '12%', y: '18%', size: 4, dur: 6.5, delay: 0 },
  { x: '84%', y: '24%', size: 3, dur: 7.2, delay: 1.1 },
  { x: '22%', y: '68%', size: 3.5, dur: 6.8, delay: 0.6 },
  { x: '76%', y: '75%', size: 4.5, dur: 7.5, delay: 1.7 },
  { x: '48%', y: '12%', size: 3, dur: 8.0, delay: 0.9 },
];

export function WarmLightMotes({ gold = true }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {MOTES.map((m, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0.15, y: 0 }}
          animate={{
            opacity: [0.15, 0.55, 0.15],
            y: [-8, 8, -8],
            x: [-4, 4, -4],
          }}
          transition={{
            duration: m.dur,
            delay: m.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: m.x,
            top: m.y,
            width: m.size,
            height: m.size,
          }}
          className={`absolute rounded-full blur-[0.5px] ${
            gold ? 'bg-[#D4AD70]/55' : 'bg-[#D89C9E]/45'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Ilustrasi ranting bunga mawar/botani halus bergaya sketsa arsip
 */
export function BotanicalSprig({ className = 'w-24 h-24' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 105 C38 84, 58 62, 92 24"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M42 80 C28 74, 24 62, 34 56 C44 58, 48 68, 42 80 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M60 60 C72 62, 82 54, 80 44 C70 42, 62 50, 60 60 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M92 24 C86 15, 96 8, 102 15 C109 18, 104 30, 92 24 Z"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M74 42 C66 36, 70 25, 78 29 C84 33, 81 42, 74 42 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="52" cy="44" r="1.6" fill="currentColor" fillOpacity="0.45" />
      <circle cx="88" cy="39" r="1.4" fill="currentColor" fillOpacity="0.4" />
    </svg>
  );
}

/**
 * Stempel pos tanggal ulang tahun (23 DES) bergaya arsip surat cinta
 */
export function PostmarkStamp({ text = '23 DES', subtext = 'AISYAH', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inline-flex h-14 w-14 -rotate-12 flex-col items-center justify-center rounded-full border border-dashed border-accent-maroon/40 text-accent-maroon/70 ${className}`}
    >
      <span className="font-sans text-[8px] font-semibold tracking-[0.14em]">
        {text}
      </span>
      <span className="my-0.5 h-[1px] w-7 bg-accent-maroon/30" />
      <span className="font-serif text-[8px] italic tracking-wider">
        {subtext}
      </span>
    </div>
  );
}

/**
 * Sudut bingkai filigree tipis
 */
export function CornerFiligree({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 36 V10 C4 6.5 6.5 4 10 4 H36"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M9 24 V12 C9 10.3 10.3 9 12 9 H24"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.4"
      />
      <circle cx="9" cy="9" r="1.5" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}
