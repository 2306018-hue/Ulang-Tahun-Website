import React, { useId } from 'react';

/**
 * Kumpulan Vector Bunga 3D Bervolume (bukan 2D datar):
 * - Setiap kelopak memakai bentuk melengkung organik (<path>), gradasi pencahayaan 3D,
 *   bayangan antar lapisan kelopak (ambient occlusion), urat kelopak halus, dan rim-highlight.
 */

export function Vector3DPeony({ size = 160, variant = 'coral' }) {
  const uid = useId();
  const palettes = {
    coral: {
      deep: '#9E3342',
      mid: '#DF6D70',
      light: '#F6ACA4',
      rim: '#FFE8E3',
      center: '#E8A838',
    },
    blush: {
      deep: '#B85D6D',
      mid: '#E699A2',
      light: '#FAD0D3',
      rim: '#FFF4F5',
      center: '#E9B450',
    },
    peach: {
      deep: '#B85842',
      mid: '#EA8D6E',
      light: '#FBC7A8',
      rim: '#FFF0E2',
      center: '#8A412D',
    },
    rose: {
      deep: '#7D2234',
      mid: '#B9475A',
      light: '#E68A97',
      rim: '#FCDCE0',
      center: '#F2C663',
    },
  };
  const p = palettes[variant] || palettes.coral;

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className="overflow-visible">
      <defs>
        <radialGradient id={`${uid}-outer`} cx="45%" cy="32%" r="65%">
          <stop offset="0%" stopColor={p.rim} />
          <stop offset="45%" stopColor={p.light} />
          <stop offset="82%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.deep} />
        </radialGradient>
        <radialGradient id={`${uid}-inner`} cx="42%" cy="28%" r="70%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="55%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.deep} />
        </radialGradient>
        <filter id={`${uid}-sh`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.4" floodColor="#3A101B" floodOpacity="0.32" />
        </filter>
      </defs>

      {/* Lapisan Kelopak 1 (Terluar, paling besar & mekar ke belakang) */}
      <g filter={`url(#${uid}-sh)`}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <g key={`t1-${deg}`} transform={`rotate(${deg} 70 70)`}>
            <path
              d="M70 70 C50 56, 36 30, 52 14 C61 7, 79 7, 88 14 C104 30, 90 56, 70 70 Z"
              fill={`url(#${uid}-outer)`}
            />
            <path
              d="M55 17 C63 11, 77 11, 85 17"
              fill="none"
              stroke={p.rim}
              strokeWidth="1.4"
              strokeOpacity="0.7"
              strokeLinecap="round"
            />
            <path
              d="M70 64 C66 46, 62 32, 58 20 M70 64 C74 46, 78 32, 82 20"
              fill="none"
              stroke={p.deep}
              strokeWidth="0.7"
              strokeOpacity="0.18"
            />
          </g>
        ))}
      </g>

      {/* Lapisan Kelopak 2 (Menengah, terangkat 3D dengan bayangan) */}
      <g filter={`url(#${uid}-sh)`}>
        {[22, 82, 142, 202, 262, 322].map((deg) => (
          <g key={`t2-${deg}`} transform={`rotate(${deg} 70 70)`}>
            <path
              d="M70 70 C54 58, 44 37, 56 24 C63 18, 77 18, 84 24 C96 37, 86 58, 70 70 Z"
              fill={`url(#${uid}-inner)`}
            />
            <path
              d="M58 26 C64 21, 76 21, 82 26"
              fill="none"
              stroke={p.rim}
              strokeWidth="1.3"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {/* Lapisan Kelopak 3 (Mangkok dalam yang melengkung) */}
      <g filter={`url(#${uid}-sh)`}>
        {[10, 70, 130, 190, 250, 310].map((deg) => (
          <path
            key={`t3-${deg}`}
            d="M70 70 C58 61, 52 46, 60 36 C65 31, 75 31, 80 36 C88 46, 82 61, 70 70 Z"
            fill={p.mid}
            stroke={p.rim}
            strokeWidth="0.8"
            strokeOpacity="0.45"
            transform={`rotate(${deg} 70 70)`}
          />
        ))}
      </g>

      {/* Inti Benang Sari 3D */}
      <circle cx="70" cy="70" r="13" fill={p.deep} />
      <circle cx="70" cy="70" r="9.5" fill={p.center} />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={`st-${i}`} transform={`rotate(${i * 30} 70 70)`}>
          <line x1="70" y1="70" x2="70" y2="55" stroke="#FFF1C2" strokeWidth="1.1" />
          <circle cx="70" cy="54" r="2.2" fill="#F9D56E" />
          <circle cx="69.4" cy="53.4" r="0.8" fill="#FFFDF5" />
        </g>
      ))}
    </svg>
  );
}

export function Vector3DRose({ size = 150, variant = 'pink' }) {
  const uid = useId();
  const palettes = {
    pink: { dark: '#782233', mid: '#C45368', light: '#EE9AA8', rim: '#FFE6EB' },
    cream: { dark: '#B48870', mid: '#E3C3AE', light: '#F8E4D7', rim: '#FFFDFB' },
    salmon: { dark: '#9B3838', mid: '#DC6F68', light: '#F6AA9E', rim: '#FFE9E4' },
  };
  const p = palettes[variant] || palettes.pink;

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className="overflow-visible">
      <defs>
        <radialGradient id={`${uid}-g1`} cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor={p.rim} />
          <stop offset="48%" stopColor={p.light} />
          <stop offset="100%" stopColor={p.dark} />
        </radialGradient>
        <filter id={`${uid}-sh`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="#2F0D16" floodOpacity="0.34" />
        </filter>
      </defs>

      {/* Ring luar 7 kelopak lebar */}
      <g filter={`url(#${uid}-sh)`}>
        {[0, 51, 102, 153, 204, 255, 306].map((deg) => (
          <path
            key={`r1-${deg}`}
            d="M70 70 C48 58, 38 30, 54 16 C64 9, 78 9, 88 18 C102 32, 90 58, 70 70 Z"
            fill={`url(#${uid}-g1)`}
            transform={`rotate(${deg} 70 70)`}
          />
        ))}
      </g>

      {/* Ring tengah 5 kelopak spiral */}
      <g filter={`url(#${uid}-sh)`}>
        {[24, 96, 168, 240, 312].map((deg) => (
          <path
            key={`r2-${deg}`}
            d="M70 70 C52 60, 46 38, 60 27 C68 22, 80 23, 86 32 C94 44, 84 62, 70 70 Z"
            fill={p.mid}
            stroke={p.rim}
            strokeWidth="0.9"
            strokeOpacity="0.55"
            transform={`rotate(${deg} 70 70)`}
          />
        ))}
      </g>

      {/* Ring dalam 4 kelopak */}
      <g filter={`url(#${uid}-sh)`}>
        {[15, 105, 195, 285].map((deg) => (
          <path
            key={`r3-${deg}`}
            d="M70 70 C58 63, 54 48, 64 40 C70 36, 78 38, 82 44 C86 52, 80 64, 70 70 Z"
            fill={p.light}
            stroke={p.dark}
            strokeWidth="0.7"
            strokeOpacity="0.35"
            transform={`rotate(${deg} 70 70)`}
          />
        ))}
      </g>

      {/* Pusaran pusat mawar */}
      <circle cx="70" cy="70" r="11" fill={p.dark} />
      <path
        d="M64 70 C64 64, 74 63, 75 69 C76 74, 67 77, 63 72"
        fill="none"
        stroke={p.rim}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
    </svg>
  );
}

export function Vector3DLily({ size = 165 }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className="overflow-visible">
      <defs>
        <radialGradient id={`${uid}-lily`} cx="50%" cy="72%" r="68%">
          <stop offset="0%" stopColor="#EFA8A8" />
          <stop offset="28%" stopColor="#FFF5EA" />
          <stop offset="78%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EAE0D6" />
        </radialGradient>
        <filter id={`${uid}-sh`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="3.5" stdDeviation="2.6" floodColor="#2F101A" floodOpacity="0.28" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-sh)`}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={`lp-${deg}`} transform={`rotate(${deg} 70 70)`}>
            <path
              d="M70 70 C54 52, 50 24, 70 6 C90 24, 86 52, 70 70 Z"
              fill={`url(#${uid}-lily)`}
            />
            {/* Tulang tengah kelopak 3D */}
            <path
              d="M70 66 L70 14"
              stroke="#DCE5C2"
              strokeWidth="1.4"
              strokeOpacity="0.7"
              strokeLinecap="round"
            />
            {/* Bintik lily */}
            <circle cx="67" cy="52" r="1.1" fill="#A64D58" opacity="0.55" />
            <circle cx="73" cy="49" r="1" fill="#A64D58" opacity="0.55" />
            <circle cx="69" cy="44" r="1" fill="#A64D58" opacity="0.45" />
          </g>
        ))}
      </g>

      {/* Benang sari melengkung keluar */}
      {[20, 80, 140, 200, 260, 320].map((deg) => (
        <g key={`lst-${deg}`} transform={`rotate(${deg} 70 70)`}>
          <path d="M70 70 Q75 52 71 39" fill="none" stroke="#B7C986" strokeWidth="1.5" />
          <ellipse cx="71" cy="37" rx="3" ry="4.8" fill="#B55B2D" transform="rotate(15 71 37)" />
          <ellipse cx="70" cy="36" rx="1.2" ry="2.2" fill="#F2BE72" transform="rotate(15 70 36)" />
        </g>
      ))}
    </svg>
  );
}

export function Vector3DHydrangea({ size = 160, variant = 'blue' }) {
  const uid = useId();
  const c =
    variant === 'lavender'
      ? { dark: '#6F58A8', mid: '#A88EE0', light: '#DDD0FA' }
      : { dark: '#5B76BA', mid: '#8EA9E8', light: '#D2E0FA' };

  const florets = [
    { x: 46, y: 42, s: 1.04, r: 12 },
    { x: 88, y: 40, s: 1.0, r: -18 },
    { x: 68, y: 66, s: 1.12, r: 6 },
    { x: 38, y: 76, s: 0.96, r: 28 },
    { x: 98, y: 74, s: 0.98, r: -24 },
    { x: 66, y: 98, s: 0.94, r: 15 },
    { x: 48, y: 94, s: 0.86, r: -10 },
    { x: 88, y: 94, s: 0.86, r: 22 },
  ];

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className="overflow-visible">
      <defs>
        <radialGradient id={`${uid}-fl`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor={c.light} />
          <stop offset="55%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.dark} />
        </radialGradient>
        <filter id={`${uid}-sh`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodColor="#23294E" floodOpacity="0.32" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-sh)`}>
        {florets.map((fl, idx) => (
          <g key={idx} transform={`translate(${fl.x}, ${fl.y}) scale(${fl.s}) rotate(${fl.r})`}>
            {[0, 90, 180, 270].map((deg) => (
              <path
                key={deg}
                d="M0 0 C-9 -6, -12 -18, 0 -20 C12 -18, 9 -6, 0 0 Z"
                fill={`url(#${uid}-fl)`}
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="3.4" fill="#FFF8DC" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Vector3DSunflower({ size = 155 }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className="overflow-visible">
      <defs>
        <linearGradient id={`${uid}-sp`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE177" />
          <stop offset="55%" stopColor="#F4B233" />
          <stop offset="100%" stopColor="#C96D1B" />
        </linearGradient>
        <radialGradient id={`${uid}-sc`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#7C4E35" />
          <stop offset="65%" stopColor="#4F2D1D" />
          <stop offset="100%" stopColor="#2D160D" />
        </radialGradient>
        <filter id={`${uid}-sh`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.2" floodColor="#2A120A" floodOpacity="0.34" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-sh)`}>
        {Array.from({ length: 18 }).map((_, i) => (
          <path
            key={`s1-${i}`}
            d="M70 70 C62 46, 62 22, 70 6 C78 22, 78 46, 70 70 Z"
            fill={`url(#${uid}-sp)`}
            transform={`rotate(${i * 20} 70 70)`}
          />
        ))}
      </g>

      <circle cx="70" cy="70" r="23" fill={`url(#${uid}-sc)`} />
      <circle cx="70" cy="70" r="18" fill="none" stroke="#9C6A47" strokeWidth="1.4" strokeDasharray="2 3" />
    </svg>
  );
}

export function Vector3DDaisy({ size = 128, variant = 'white' }) {
  const uid = useId();
  const c1 = variant === 'cream' ? '#FFF8E7' : '#FFFFFF';
  const c2 = variant === 'cream' ? '#EAD0A6' : '#E9DCE2';

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className="overflow-visible">
      <defs>
        <linearGradient id={`${uid}-dp`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="72%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <radialGradient id={`${uid}-dc`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFE173" />
          <stop offset="65%" stopColor="#E59C29" />
          <stop offset="100%" stopColor="#B66B12" />
        </radialGradient>
        <filter id={`${uid}-sh`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2" floodColor="#2F121D" floodOpacity="0.26" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-sh)`}>
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d="M70 70 C63 48, 61 20, 70 10 C79 20, 77 48, 70 70 Z"
            fill={`url(#${uid}-dp)`}
            transform={`rotate(${i * 22.5} 70 70)`}
          />
        ))}
      </g>

      <circle cx="70" cy="70" r="16" fill={`url(#${uid}-dc)`} />
    </svg>
  );
}

export function Vector3DLeafCluster({ size = 170 }) {
  const uid = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" className="overflow-visible">
      <defs>
        <linearGradient id={`${uid}-lf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A9C49B" />
          <stop offset="60%" stopColor="#77966B" />
          <stop offset="100%" stopColor="#4F6B46" />
        </linearGradient>
        <filter id={`${uid}-sh`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#22301E" floodOpacity="0.25" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-sh)`}>
        <path
          d="M70 110 C42 90, 26 56, 36 28 C58 34, 72 68, 70 110 Z"
          fill={`url(#${uid}-lf)`}
        />
        <path
          d="M70 110 C98 90, 114 56, 104 28 C82 34, 68 68, 70 110 Z"
          fill={`url(#${uid}-lf)`}
        />
        <path
          d="M70 100 C56 72, 54 36, 70 14 C86 36, 84 72, 70 100 Z"
          fill={`url(#${uid}-lf)`}
        />
      </g>
    </svg>
  );
}
