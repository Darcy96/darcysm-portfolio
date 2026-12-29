import type { ReactNode } from 'react';
import type { ThemeName } from '@darcysm/bastet-ui';

/**
 * One flat scene per theme, painted with that theme's own palette.
 * Scenes run past the 600-wide viewBox because the open panel slides them left.
 */
export const THEME_ART: Record<ThemeName, { sky: string; scene: ReactNode }> = {
  light: {
    sky: '#DCEBFF',
    scene: (
      <>
        <circle cx="270" cy="210" r="90" fill="#FFFFFF" />
        <circle cx="270" cy="210" r="62" fill="#FFD666" />
        <path d="M0 370 Q120 290 260 350 T600 320 L760 320 V500 H0Z" fill="#8FBEFF" />
        <path d="M0 430 Q180 350 340 410 T600 390 L760 390 V500 H0Z" fill="#1677FF" />
      </>
    ),
  },
  dark: {
    sky: '#141414',
    scene: (
      <>
        <circle cx="330" cy="200" r="80" fill="#E8EEF8" />
        <circle cx="364" cy="180" r="72" fill="#141414" />
        {[[60, 80], [150, 150], [90, 250], [200, 60], [390, 90], [430, 270], [520, 160], [30, 180]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#8DB8F2" />
        ))}
        <path d="M0 400 L110 310 L210 380 L330 290 L450 390 L600 310 L760 310 V500 H0Z" fill="#12305C" />
        <path d="M0 450 L150 380 L290 440 L420 370 L600 440 L760 440 V500 H0Z" fill="#1668DC" />
      </>
    ),
  },
  oriental: {
    sky: '#FFF0DF',
    scene: (
      <>
        <circle cx="290" cy="230" r="105" fill="#FA541C" />
        <path d="M0 390 Q90 260 170 330 Q250 230 340 340 Q440 270 600 380 L760 380 V500 H0Z" fill="#D4B896" />
        {[0, 1, 2].map((row) =>
          Array.from({ length: 11 }, (_, i) => (
            <g key={`${row}-${i}`} fill="none" stroke="#FFF5EB" strokeWidth="5">
              <circle cx={i * 80 + (row % 2) * 40} cy={430 + row * 32} r="40" fill="#A8071A" />
              <circle cx={i * 80 + (row % 2) * 40} cy={430 + row * 32} r="24" />
            </g>
          )),
        )}
      </>
    ),
  },
  'black-metal': {
    sky: '#0A0A0A',
    scene: (
      <>
        <circle cx="290" cy="190" r="70" fill="#F0EAD6" />
        <path d="M0 400 L60 250 L100 350 L160 180 L210 340 L290 230 L340 360 L410 200 L470 350 L540 240 L600 380 L760 380 V500 H0Z" fill="#3A1212" />
        <g fill="#000000" stroke="#F0EAD6" strokeWidth="2">
          {[20, 90, 150, 235, 300, 365, 450, 520, 580, 650, 720].map((x, i) => (
            <path
              key={x}
              d={`M${x} 510 V${300 + (i % 3) * 45} l-26 60 h16 l-24 60 h18 l-26 80 h84 l-26 -80 h18 l-24 -60 h16 Z`}
            />
          ))}
        </g>
      </>
    ),
  },
  pink: {
    sky: '#FFD3E3',
    scene: (
      <>
        <path d="M290 330 C120 220 180 90 290 180 C400 90 460 220 290 330Z" fill="#FF69B4" />
        <path d="M215 170 q-20 22 -8 52" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
        {[[30, 460, 80], [140, 480, 90], [270, 470, 80], [390, 490, 100], [530, 460, 90], [670, 480, 90]].map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} fill="#FFF5F8" />
        ))}
        <circle cx="70" cy="190" r="16" fill="#FFFFFF" />
        <circle cx="500" cy="230" r="22" fill="#FFFFFF" />
        <circle cx="120" cy="300" r="10" fill="#EB2F96" />
      </>
    ),
  },
  'white-city': {
    sky: '#F0DCC8',
    scene: (
      <>
        <path d="M0 340 Q150 230 300 310 T600 260 L760 260 V500 H0Z" fill="#8FA58A" />
        {/* Clock tower */}
        <path d="M236 170 L300 105 L364 170Z" fill="#C25E3E" />
        <rect x="246" y="170" width="108" height="330" fill="#FFFFFF" />
        <rect x="318" y="170" width="36" height="330" fill="#E8E5E1" />
        <circle cx="300" cy="216" r="27" fill="#FFFFFF" stroke="#1F2326" strokeWidth="5" />
        <path d="M300 216 V199 M300 216 L312 222" stroke="#1F2326" strokeWidth="4" strokeLinecap="round" />
        <path d="M282 310 v-28 a18 18 0 0 1 36 0 v28Z" fill="#1F2326" />
        {/* Colonial street */}
        {[-20, 364, 630].map((x) => (
          <g key={x}>
            <path d={`M${x} 372 L${x + 24} 338 H${x + 242} L${x + 266} 372Z`} fill="#C25E3E" />
            <rect x={x + 8} y="372" width="250" height="128" fill="#FFFFFF" />
            {[34, 106, 178].map((dx) => (
              <path key={dx} d={`M${x + dx} 500 v-62 a24 24 0 0 1 48 0 v62Z`} fill="#A1322E" />
            ))}
          </g>
        ))}
      </>
    ),
  },
};
