import React from 'react';

export function DreamlineLogo({ className = 'h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 68"
      className={className}
      role="img"
      aria-label="Dreamline Express"
      fill="none"
    >
      {/* Bold DREAM */}
      <text
        x="14"
        y="26"
        fill="#111111"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="0.5"
      >
        DREAM
      </text>
      {/* LINE */}
      <text
        x="96"
        y="37"
        fill="#111111"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="11"
        letterSpacing="1"
      >
        LINE
      </text>
      {/* Leaping Cheetah / Panther Silhouette */}
      <path
        d="M12 52 C26 42, 46 36, 72 34 C94 32, 112 31, 128 33 C136 34, 146 30, 152 28 C156 27, 159 29, 156 32 C151 36, 142 38, 134 40 C140 43, 146 47, 150 51 C147 53, 142 52, 137 48 C131 44, 124 41, 114 42 C102 43, 92 47, 84 53 C79 56, 74 56, 76 52 C79 47, 84 44, 88 42 C72 41, 56 44, 42 50 C31 55, 22 59, 14 60 C9 60, 8 55, 12 52 Z"
        fill="#111111"
      />
      {/* Cheetah Tail */}
      <path
        d="M18 52 C8 54, 4 47, 9 41 C12 38, 16 39, 14 43 C11 46, 14 50, 20 49"
        stroke="#111111"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Subtle speed accent spots */}
      <circle cx="62" cy="40" r="1.4" fill="#FFFFFF" />
      <circle cx="72" cy="39" r="1.4" fill="#FFFFFF" />
      <circle cx="82" cy="38" r="1.4" fill="#FFFFFF" />
      <circle cx="92" cy="38" r="1.3" fill="#FFFFFF" />
      <circle cx="102" cy="38" r="1.3" fill="#FFFFFF" />
    </svg>
  );
}

export function TravlerLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 156 44"
      className={className}
      role="img"
      aria-label="Travler"
      fill="none"
    >
      {/* Suitcase handle */}
      <path
        d="M15 8 V5 C15 3.5, 16.5 2.5, 18 2.5 H24 C25.5 2.5, 27 3.5, 27 5 V8"
        stroke="#D32F2F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Red Suitcase T */}
      <rect x="8" y="8" width="26" height="27" rx="4" fill="#D32F2F" />
      {/* Suitcase wheels */}
      <circle cx="14" cy="37" r="2.2" fill="#1E293B" />
      <circle cx="28" cy="37" r="2.2" fill="#1E293B" />
      {/* White T inside suitcase */}
      <path d="M13 14 H29 V18 H23 V30 H19 V18 H13 Z" fill="#FFFFFF" />
      {/* ravler blue text */}
      <text
        x="38"
        y="31"
        fill="#2B3990"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="26"
        letterSpacing="-0.6"
      >
        ravler
      </text>
    </svg>
  );
}

export function VolticLogo({ className = 'h-14' }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 140 62" className="h-full w-auto" role="img" aria-label="Voltic" fill="none">
        {/* Stylized speed emblem */}
        <path
          d="M52 10 H82 L75 18 H46 L52 10 Z"
          fill="#E11D48"
        />
        <path
          d="M64 20 H88 C94 20, 96 27, 90 29 H64"
          stroke="#1E3A8A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M44 26 H76 C80 26, 80 32, 74 32 H52"
          stroke="#E11D48"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <text
          x="70"
          y="56"
          textAnchor="middle"
          fill="#DC2626"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="1.5"
        >
          VOLTIC
        </text>
      </svg>
      <span className="text-[11px] text-slate-600 font-medium -mt-0.5">
        Powered by voltic
      </span>
    </div>
  );
}

export function UkFlagCircle({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <clipPath id="uk-circle">
          <circle cx="16" cy="16" r="15" />
        </clipPath>
      </defs>
      <g clipPath="url(#uk-circle)">
        <rect width="32" height="32" fill="#012169" />
        <path d="M0 0 L32 32 M32 0 L0 32" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M0 0 L32 32 M32 0 L0 32" stroke="#C8102E" strokeWidth="3" />
        <path d="M16 0 V32 M0 16 H32" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M16 0 V32 M0 16 H32" stroke="#C8102E" strokeWidth="4.5" />
      </g>
      <circle cx="16" cy="16" r="15" stroke="#E2E8F0" strokeWidth="1" fill="none" />
    </svg>
  );
}

export function KenyaFlagCircle({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <clipPath id="ke-circle">
          <circle cx="16" cy="16" r="15" />
        </clipPath>
      </defs>
      <g clipPath="url(#ke-circle)">
        <rect y="0" width="32" height="9.5" fill="#111111" />
        <rect y="9.5" width="32" height="2" fill="#FFFFFF" />
        <rect y="11.5" width="32" height="9" fill="#BB0000" />
        <rect y="20.5" width="32" height="2" fill="#FFFFFF" />
        <rect y="22.5" width="32" height="9.5" fill="#006600" />
        <ellipse cx="16" cy="16" rx="3.5" ry="6" fill="#BB0000" stroke="#FFFFFF" strokeWidth="1" />
      </g>
      <circle cx="16" cy="16" r="15" stroke="#E2E8F0" strokeWidth="1" fill="none" />
    </svg>
  );
}

export function GooglePlayBadge({
  onClick,
  compact = false,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 bg-black text-white rounded-lg border border-white/20 hover:bg-neutral-900 transition-colors cursor-pointer ${
        compact ? 'px-3 py-1.5' : 'px-4 py-2'
      }`}
    >
      <svg viewBox="0 0 24 24" className={compact ? 'w-5 h-5' : 'w-6 h-6'} aria-hidden="true">
        <path d="M3.6 2.3 L13.8 12 L3.6 21.7 C3.2 21.3 3 20.7 3 20 V4 C3 3.3 3.2 2.7 3.6 2.3 Z" fill="#00D2FF" />
        <path d="M17.2 8.7 L13.8 12 L3.6 2.3 C4 2 4.6 2 5.3 2.4 L17.2 8.7 Z" fill="#00F076" />
        <path d="M17.2 15.3 L5.3 21.6 C4.6 22 4 22 3.6 21.7 L13.8 12 L17.2 15.3 Z" fill="#FF3A44" />
        <path d="M20.6 10.6 C21.5 11.1 21.5 12.9 20.6 13.4 L17.2 15.3 L13.8 12 L17.2 8.7 L20.6 10.6 Z" fill="#FFC900" />
      </svg>
      <div className="text-left leading-tight">
        <div className="text-[9px] uppercase tracking-wider text-white/80">GET IT ON</div>
        <div className={`${compact ? 'text-xs' : 'text-sm'} font-semibold tracking-tight`}>
          Google Play
        </div>
      </div>
    </button>
  );
}

export function AppStoreBadge({
  onClick,
  compact = false,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 bg-black text-white rounded-lg border border-white/20 hover:bg-neutral-900 transition-colors cursor-pointer ${
        compact ? 'px-3 py-1.5' : 'px-4 py-2'
      }`}
    >
      <svg viewBox="0 0 24 24" className={compact ? 'w-5 h-5' : 'w-6 h-6'} fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.54 2.83-1.34z" />
      </svg>
      <div className="text-left leading-tight">
        <div className="text-[9px] text-white/80">Download on the</div>
        <div className={`${compact ? 'text-xs' : 'text-sm'} font-semibold tracking-tight`}>
          App Store
        </div>
      </div>
    </button>
  );
}
