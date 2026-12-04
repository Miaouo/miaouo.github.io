import React from 'react';

interface StickerProps {
  className?: string;
}

/** 1. Extrafazant-style bold red/white/cobalt oval monogram badge ("MW") */
export function MiaOvalBadgeSvg({ className = 'w-24 h-16' }: StickerProps) {
  return (
    <svg viewBox="0 0 120 78" fill="none" className={className} aria-label="MW Studio Badge">
      <g transform="rotate(-7 60 39)">
        <ellipse cx="60" cy="39" rx="54" ry="32" fill="#FFFFFF" stroke="#E11D48" strokeWidth="7" />
        <ellipse cx="60" cy="39" rx="46" ry="25" fill="#FFFFFF" stroke="#0038FF" strokeWidth="2.5" />
        <text
          x="60"
          y="48"
          textAnchor="middle"
          fill="#0038FF"
          fontSize="30"
          fontWeight="900"
          fontFamily="Georgia, 'Instrument Serif', serif"
          letterSpacing="-1"
        >
          MW
        </text>
      </g>
    </svg>
  );
}

/** 2. Cute walking cartoon flame/spark mascot with big eyes & running legs */
export function WalkingSparkMascotSvg({ className = 'w-20 h-24' }: StickerProps) {
  return (
    <svg viewBox="0 0 100 120" fill="none" className={className} aria-label="Walking Spark Mascot">
      {/* White die-cut sticker outline */}
      <path
        d="M50 8 C62 22 76 34 74 56 C74 72 64 82 50 84 C36 82 26 72 26 56 C24 34 38 22 50 8 Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      {/* Running cartoon legs */}
      <path
        d="M39 78 L30 96 L20 96 M61 78 L72 95 L82 91"
        stroke="#141413"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M39 78 L30 96 L20 96 M61 78 L72 95 L82 91"
        stroke="#FF5A00"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Outer orange flame body */}
      <path
        d="M50 10 C60 22 72 34 72 54 C72 70 62 80 50 80 C38 80 28 70 28 54 C28 34 40 22 50 10 Z"
        fill="#FF5A00"
        stroke="#141413"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Inner golden flame highlight */}
      <path
        d="M50 24 C56 33 63 42 63 55 C63 66 57 73 50 73 C43 73 37 66 37 55 C37 42 44 33 50 24 Z"
        fill="#FFB400"
      />
      {/* Expressive cartoon eyes */}
      <ellipse cx="43" cy="50" rx="5.5" ry="7" fill="#FFFFFF" stroke="#141413" strokeWidth="2.2" />
      <ellipse cx="57" cy="50" rx="5.5" ry="7" fill="#FFFFFF" stroke="#141413" strokeWidth="2.2" />
      <circle cx="44.5" cy="51" r="2.3" fill="#141413" />
      <circle cx="58.5" cy="51" r="2.3" fill="#141413" />
      {/* Little surprised smile */}
      <ellipse cx="50" cy="63" rx="3.2" ry="4" fill="#141413" />
    </svg>
  );
}

/** 3. Crimson feathered wing badge ("FAST CRAFT") */
export function WingedFastCraftSvg({ className = 'w-28 h-16' }: StickerProps) {
  return (
    <svg viewBox="0 0 140 76" fill="none" className={className} aria-label="Fast Craft Wing Sticker">
      <g transform="rotate(6 70 38)">
        <path
          d="M10 12 C28 24 44 26 62 28 L128 32 C132 38 128 46 118 48 L124 54 C118 60 108 62 96 60 L50 58 C34 56 20 42 10 12 Z"
          fill="#E11D48"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M10 12 C28 24 44 26 62 28 L128 32 C132 38 128 46 118 48 L124 54 C118 60 108 62 96 60 L50 58 C34 56 20 42 10 12 Z"
          fill="#E11D48"
          stroke="#9F1239"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <text
          x="74"
          y="42"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="900"
          fontFamily="monospace"
          letterSpacing="0.8"
        >
          FAST CRAFT
        </text>
        <text
          x="78"
          y="54"
          textAnchor="middle"
          fill="#FFE4E6"
          fontSize="9"
          fontWeight="700"
          fontFamily="monospace"
        >
          PROTOTYPES
        </text>
      </g>
    </svg>
  );
}

/** 4. Emerald green OK-hand stacked die-cut sticker ("REAL CRAFT") */
export function GreenOkMakerSvg({ className = 'w-28 h-24' }: StickerProps) {
  return (
    <svg viewBox="0 0 130 110" fill="none" className={className} aria-label="Real Prototypes Sticker">
      <g transform="rotate(-4 65 55)">
        {/* Cartoon OK hand */}
        <circle cx="64" cy="24" r="14" fill="#16A34A" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="64" cy="24" r="6" fill="#FFFFFF" />
        <path d="M56 16 L50 6 M64 12 L64 2 M72 15 L79 5" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
        {/* Stacked green die-cut text pills */}
        <rect x="22" y="38" width="86" height="22" rx="6" fill="#16A34A" stroke="#FFFFFF" strokeWidth="3.5" />
        <rect x="14" y="56" width="102" height="22" rx="6" fill="#15803D" stroke="#FFFFFF" strokeWidth="3.5" />
        <rect x="24" y="74" width="82" height="22" rx="6" fill="#16A34A" stroke="#FFFFFF" strokeWidth="3.5" />
        <text x="65" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900" fontFamily="monospace">
          REAL
        </text>
        <text x="65" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900" fontFamily="monospace">
          PROTOTYPES
        </text>
        <text x="65" y="89" textAnchor="middle" fill="#DCFCE7" fontSize="10" fontWeight="800" fontFamily="monospace">
          NO FLUFF!
        </text>
      </g>
    </svg>
  );
}

/** 5. Electric cobalt outlined exclamation sticker ("CALM UX!") */
export function CobaltExclaimSvg({ className = 'w-28 h-20' }: StickerProps) {
  return (
    <svg viewBox="0 0 132 86" fill="none" className={className} aria-label="Calm UX Sticker">
      <g transform="rotate(-5 66 43)">
        <rect x="8" y="12" width="90" height="30" rx="8" fill="#0038FF" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="14" y="38" width="84" height="30" rx="8" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="4" />
        {/* Tall cartoon exclamation */}
        <path
          d="M106 8 L120 10 L114 48 L104 47 Z"
          fill="#0038FF"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="108" cy="60" r="6.5" fill="#0038FF" stroke="#FFFFFF" strokeWidth="3.5" />
        <text x="53" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="sans-serif">
          CALM
        </text>
        <text x="56" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900" fontFamily="sans-serif">
          INTERFACES
        </text>
      </g>
    </svg>
  );
}

/** 6. Warm amber starburst sticker ("USYD '26") */
export function YellowStarburstSvg({ className = 'w-24 h-24' }: StickerProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-label="USyd 2026 Badge">
      <path
        d="M50 4 L60 20 L78 10 L76 28 L96 32 L82 48 L96 64 L78 68 L82 88 L62 80 L50 96 L38 80 L18 88 L22 68 L4 64 L18 48 L4 32 L24 28 L22 10 L40 20 Z"
        fill="#FFB400"
        stroke="#141413"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text x="50" y="47" textAnchor="middle" fill="#141413" fontSize="12" fontWeight="900" fontFamily="monospace">
        USYD
      </text>
      <text x="50" y="62" textAnchor="middle" fill="#141413" fontSize="11" fontWeight="900" fontFamily="monospace">
        B.DES ’26
      </text>
    </svg>
  );
}

/** 7. Hot-pink cartoon bird + stacked "MIA STUDIO CLUB" sticker (modeled after EF RUN CLUB) */
export function PinkBirdClubSvg({ className = 'w-32 h-24' }: StickerProps) {
  return (
    <svg viewBox="0 0 156 112" fill="none" className={className} aria-label="Mia Studio Club Sticker">
      <g transform="rotate(-5 78 56)">
        {/* Cute pink cartoon bird perched on top */}
        <path
          d="M66 10 C74 6 82 11 82 19 C88 21 98 20 104 14 C103 24 94 31 84 33 L82 40 L73 40 L74 33 C64 31 58 24 60 16 L54 14 L61 12 Z"
          fill="#FF77CD"
          stroke="#141413"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="71" cy="17" r="1.8" fill="#141413" />
        {/* Stacked pink & black die-cut label */}
        <rect x="12" y="38" width="132" height="32" rx="6" fill="#FF77CD" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="20" y="68" width="116" height="30" rx="6" fill="#FF77CD" stroke="#FFFFFF" strokeWidth="4" />
        <text x="78" y="60" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.5">
          MIA STUDIO
        </text>
        <text x="78" y="88" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.5">
          FIELD CLUB
        </text>
      </g>
    </svg>
  );
}

/** 8. Bold Cobalt Die-Cut Sticker: GRAD SHOW '25! */
export function GradShowDieCutSvg({ className = 'w-48 h-20' }: StickerProps) {
  return (
    <svg viewBox="0 0 226 96" fill="none" className={className} aria-label="Grad Show 25 Sticker">
      <g transform="rotate(-5 113 48)">
        <rect x="16" y="18" width="188" height="52" rx="14" fill="#0038FF" stroke="#FFFFFF" strokeWidth="6" />
        <rect x="20" y="22" width="180" height="44" rx="10" fill="#0038FF" stroke="#141413" strokeWidth="2" />
        <path
          d="M180 6 L184 16 L194 14 L188 23 L196 30 L185 30 L182 40 L176 31 L166 34 L172 24 L165 16 L176 17 Z"
          fill="#FFB400"
          stroke="#141413"
          strokeWidth="2"
        />
        <text x="98" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.5">
          GRAD SHOW ’25!
        </text>
      </g>
    </svg>
  );
}

/** 9. Bold Emerald Die-Cut Sticker: DMAF LAB! */
export function DmafLabDieCutSvg({ className = 'w-44 h-20' }: StickerProps) {
  return (
    <svg viewBox="0 0 196 86" fill="none" className={className} aria-label="DMaF Lab Sticker">
      <g transform="rotate(4 98 43)">
        <rect x="10" y="14" width="174" height="52" rx="26" fill="#16A34A" stroke="#FFFFFF" strokeWidth="6" />
        <rect x="14" y="18" width="166" height="44" rx="22" fill="#16A34A" stroke="#141413" strokeWidth="2" />
        <circle cx="34" cy="40" r="8" fill="#C8F560" stroke="#141413" strokeWidth="2" />
        <text x="106" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.8">
          DMAF LAB!
        </text>
      </g>
    </svg>
  );
}

/** 10. Bold Tangerine Die-Cut Sticker: FIELD TEST! */
export function FieldTestDieCutSvg({ className = 'w-48 h-22' }: StickerProps) {
  return (
    <svg viewBox="0 0 224 102" fill="none" className={className} aria-label="Field Test Sticker">
      <g transform="rotate(-4 112 51)">
        <rect x="16" y="14" width="188" height="48" rx="12" fill="#FF5A00" stroke="#FFFFFF" strokeWidth="6" />
        <rect x="20" y="18" width="180" height="40" rx="8" fill="#FF5A00" stroke="#141413" strokeWidth="2" />
        <rect x="42" y="56" width="136" height="26" rx="8" fill="#141413" stroke="#FFFFFF" strokeWidth="4" />
        <text x="110" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.6">
          FIELD TEST!
        </text>
        <text x="110" y="73" textAnchor="middle" fill="#FFB400" fontSize="11.5" fontWeight="900" fontFamily="monospace">
          WEEK 10 · SUS 81.25
        </text>
      </g>
    </svg>
  );
}

/** 11. Bold Hot-Pink Die-Cut Sticker: POP-UP WALL! */
export function PopUpDieCutSvg({ className = 'w-46 h-20' }: StickerProps) {
  return (
    <svg viewBox="0 0 200 86" fill="none" className={className} aria-label="Pop Up Wall Sticker">
      <g transform="rotate(5 100 43)">
        <rect x="10" y="14" width="180" height="52" rx="14" fill="#FF77CD" stroke="#FFFFFF" strokeWidth="6" />
        <rect x="14" y="18" width="172" height="44" rx="10" fill="#FF77CD" stroke="#141413" strokeWidth="2" />
        <text x="100" y="46" textAnchor="middle" fill="#141413" fontSize="19" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.6">
          POP-UP WALL!
        </text>
      </g>
    </svg>
  );
}


