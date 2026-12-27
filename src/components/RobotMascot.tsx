import React from "react";

/**
 * Compact robot icon mark used in the navbar and footer.
 */
export function RobotLogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#E0F2FE" />
      <line x1="24" y1="7" x2="24" y2="13" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="6" r="2.5" fill="#10B981" />
      <rect x="11" y="13" width="26" height="22" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
      <rect x="15" y="18" width="18" height="9" rx="4.5" fill="#0F172A" />
      <circle cx="20" cy="22.5" r="2" fill="#38BDF8" />
      <circle cx="28" cy="22.5" r="2" fill="#38BDF8" />
      <path
        d="M20 30.5C21.2 31.8 22.5 32.3 24 32.3C25.5 32.3 26.8 31.8 28 30.5"
        stroke="#0284C7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="7" y="20" width="4" height="8" rx="2" fill="#38BDF8" />
      <rect x="37" y="20" width="4" height="8" rx="2" fill="#38BDF8" />
    </svg>
  );
}

/**
 * Hero friendly robot mascot illustration with subtle floating & blinking animation.
 */
export function RobotMascotIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[360px] select-none">
      {/* Soft sky glow behind mascot */}
      <div
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-sky-200/70 via-cyan-100/60 to-emerald-100/70 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative rounded-3xl border border-sky-100 bg-white/90 p-6 shadow-[0_20px_50px_-15px_rgba(14,165,233,0.18)] backdrop-blur-sm">
        {/* Top mini status bar */}
        <div className="mb-4 flex items-center justify-between rounded-full bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-600 border border-slate-100">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Mode Fokus Akademik
          </span>
          <span className="font-mono text-[11px] text-sky-600">Bebas buntu</span>
        </div>

        {/* Friendly Robot SVG */}
        <svg
          viewBox="0 0 260 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mx-auto h-auto w-full max-w-[240px] animate-float-slow"
          role="img"
          aria-label="Maskot ramah Robot Ngelag"
        >
          {/* Shadow */}
          <ellipse cx="130" cy="222" rx="56" ry="8" fill="#E2E8F0" />

          {/* Antenna */}
          <line x1="130" y1="26" x2="130" y2="48" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="130" cy="21" r="7" fill="#10B981" />
          <circle cx="130" cy="21" r="12" stroke="#10B981" strokeOpacity="0.25" strokeWidth="3" />

          {/* Ears / Side Sensors */}
          <rect x="46" y="78" width="14" height="32" rx="7" fill="#38BDF8" />
          <rect x="200" y="78" width="14" height="32" rx="7" fill="#38BDF8" />

          {/* Head */}
          <rect
            x="58"
            y="48"
            width="144"
            height="92"
            rx="32"
            fill="#FFFFFF"
            stroke="#0EA5E9"
            strokeWidth="4"
          />

          {/* Visor */}
          <rect x="76" y="68" width="108" height="44" rx="20" fill="#0F172A" />

          {/* Happy Blinking Eyes */}
          <g className="animate-blink-eye">
            <circle cx="106" cy="90" r="8" fill="#38BDF8" />
            <circle cx="109" cy="87" r="2.5" fill="#FFFFFF" />
            <circle cx="154" cy="90" r="8" fill="#38BDF8" />
            <circle cx="157" cy="87" r="2.5" fill="#FFFFFF" />
          </g>

          {/* Friendly Smile */}
          <path
            d="M114 123C119 129 124 131 130 131C136 131 141 129 146 123"
            stroke="#0284C7"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Rosy LED Cheeks */}
          <circle cx="88" cy="122" r="5" fill="#BAE6FD" />
          <circle cx="172" cy="122" r="5" fill="#BAE6FD" />

          {/* Neck */}
          <rect x="114" y="140" width="32" height="10" rx="5" fill="#CBD5E1" />

          {/* Body */}
          <rect
            x="76"
            y="148"
            width="108"
            height="62"
            rx="24"
            fill="#F1F6FD"
            stroke="#0EA5E9"
            strokeWidth="4"
          />

          {/* Chest Heart / Power Core */}
          <rect x="108" y="164" width="44" height="28" rx="10" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <path
            d="M122 178L128 184L139 172"
            stroke="#10B981"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left Arm (resting) */}
          <path
            d="M76 168C62 168 54 178 54 190"
            stroke="#0EA5E9"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="54" cy="193" r="7" fill="#38BDF8" />

          {/* Right Arm (friendly wave) */}
          <path
            d="M184 168C200 165 212 152 214 136"
            stroke="#0EA5E9"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="215" cy="132" r="7" fill="#10B981" />
        </svg>

        {/* Bottom mini pill */}
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-sky-50/80 px-4 py-2.5 text-xs text-slate-700">
          <span className="font-medium">Tugas numpuk? Tenang, kita beresin!</span>
          <span className="font-semibold text-sky-700">Siap bantu!</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean WhatsApp icon SVG.
 */
export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM17.85 16.12C17.61 16.8 16.43 17.42 15.88 17.5C15.38 17.57 14.74 17.6 14.04 17.38C13.61 17.24 13.06 17.06 12.37 16.76C9.44 15.5 7.52 12.54 7.38 12.35C7.23 12.16 6.19 10.77 6.19 9.33C6.19 7.89 6.94 7.19 7.21 6.89C7.48 6.6 7.8 6.53 8 6.53C8.2 6.53 8.4 6.53 8.57 6.54C8.75 6.55 9 6.47 9.24 7.05C9.49 7.65 10.09 9.1 10.16 9.25C10.24 9.4 10.29 9.57 10.19 9.77C10.09 9.97 10.04 10.09 9.89 10.27C9.74 10.44 9.58 10.66 9.45 10.79C9.3 10.94 9.14 11.1 9.32 11.41C9.5 11.71 10.11 12.71 11.02 13.52C12.19 14.56 13.17 14.88 13.48 15.03C13.79 15.18 13.97 15.16 14.15 14.95C14.33 14.74 14.92 14.05 15.13 13.75C15.34 13.45 15.55 13.5 15.83 13.6C16.12 13.7 17.65 14.46 17.96 14.61C18.27 14.76 18.48 14.84 18.55 14.97C18.63 15.1 18.63 15.72 17.85 16.12Z" />
    </svg>
  );
}
