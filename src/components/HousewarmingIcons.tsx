import { INVITATION_CONFIG } from "../config/invitation";

export function HousewarmingCrestSvg({
  monogram = INVITATION_CONFIG.monogram,
  className = "couple-gold-logo",
}: {
  monogram?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Khmer Housewarming Golden Crest"
    >
      <defs>
        <linearGradient id="hwGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF4CC" />
          <stop offset="40%" stopColor="#F3D88E" />
          <stop offset="70%" stopColor="#C9A34A" />
          <stop offset="100%" stopColor="#9A7624" />
        </linearGradient>
        <radialGradient id="hwEmeraldCore" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#17634D" />
          <stop offset="100%" stopColor="#051A14" />
        </radialGradient>
      </defs>

      {/* Outer Ornamental Laurel Wreath & Rings */}
      <circle cx="110" cy="68" r="52" stroke="url(#hwGoldGrad)" strokeWidth="2.2" fill="url(#hwEmeraldCore)" />
      <circle cx="110" cy="68" r="46" stroke="url(#hwGoldGrad)" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />

      {/* Top Kbach Crown Accent */}
      <path
        d="M110 6 C113 13 118 16 125 18 C117 20 113 24 110 29 C107 24 103 20 95 18 C102 16 107 13 110 6 Z"
        fill="url(#hwGoldGrad)"
      />
      <path d="M74 26 C84 18 96 16 104 20" stroke="url(#hwGoldGrad)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M146 26 C136 18 124 16 116 20" stroke="url(#hwGoldGrad)" strokeWidth="1.8" strokeLinecap="round" />

      {/* Side Khmer Florals */}
      <path
        d="M50 68 C42 58 42 46 52 38 C50 50 53 60 58 68 C53 76 50 86 52 98 C42 90 42 78 50 68 Z"
        fill="url(#hwGoldGrad)"
        opacity="0.9"
      />
      <path
        d="M170 68 C178 58 178 46 168 38 C170 50 167 60 162 68 C167 76 170 86 168 98 C178 90 178 78 170 68 Z"
        fill="url(#hwGoldGrad)"
        opacity="0.9"
      />

      {/* Traditional Khmer Pitched Roof Silhouette Inside Crest */}
      <path
        d="M78 60 L110 34 L142 60"
        stroke="url(#hwGoldGrad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84 56 L110 37 L136 56"
        stroke="url(#hwGoldGrad)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Roof Spire */}
      <path d="M110 28 L110 35" stroke="url(#hwGoldGrad)" strokeWidth="2" strokeLinecap="round" />

      {/* Monogram Letters */}
      <text
        x="110"
        y="83"
        textAnchor="middle"
        fill="url(#hwGoldGrad)"
        fontFamily="Dancing Script, Georgia, serif"
        fontWeight="700"
        fontSize="28"
        letterSpacing="1"
      >
        {monogram}
      </text>

      {/* Bottom Lotus Base */}
      <path
        d="M88 100 Q110 112 132 100 Q118 103 110 101 Q102 103 88 100 Z"
        fill="url(#hwGoldGrad)"
      />
    </svg>
  );
}

export function KhmerCartouchePlaque({ guestName }: { guestName: string }) {
  return (
    <div className="guest-banner-box anim-plaque-in">
      <svg
        viewBox="0 0 420 78"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block drop-shadow-[0_8px_18px_rgba(11,56,43,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="plaqueGoldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3D88E" />
            <stop offset="40%" stopColor="#D6B159" />
            <stop offset="75%" stopColor="#C9A34A" />
            <stop offset="100%" stopColor="#9A7624" />
          </linearGradient>
          <linearGradient id="plaqueCreamFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FDFBF7" />
            <stop offset="100%" stopColor="#FAF6EE" />
          </linearGradient>
        </defs>

        {/* Outer Ornate Gold Cartouche */}
        <path
          d="M32 10 H388 C399 10 406 21 406 39 C406 57 399 68 388 68 H32 C21 68 14 57 14 39 C14 21 21 10 32 10 Z"
          fill="url(#plaqueCreamFill)"
          stroke="url(#plaqueGoldBorder)"
          strokeWidth="2.4"
        />

        {/* Inner Fine Solid Hairline */}
        <path
          d="M37 15 H383 C392 15 398 24 398 39 C398 54 392 63 383 63 H37 C28 63 22 54 22 39 C22 24 28 15 37 15 Z"
          stroke="url(#plaqueGoldBorder)"
          strokeWidth="0.9"
          opacity="0.65"
        />

        {/* Left & Right Refined Khmer Kbach Lotus End Ornaments */}
        <path
          d="M6 39 C10 31 16 28 23 35 C19 37 19 41 23 43 C16 50 10 47 6 39 Z"
          fill="url(#plaqueGoldBorder)"
        />
        <circle cx="15" cy="39" r="1.8" fill="#FFFDF7" />
        <path
          d="M414 39 C410 31 404 28 397 35 C401 37 401 41 397 43 C404 50 410 47 414 39 Z"
          fill="url(#plaqueGoldBorder)"
        />
        <circle cx="405" cy="39" r="1.8" fill="#FFFDF7" />

        {/* Top & Bottom Delicate Diamond Accents */}
        <polygon points="210,6 215,10 210,14 205,10" fill="url(#plaqueGoldBorder)" />
        <polygon points="210,64 215,68 210,72 205,68" fill="url(#plaqueGoldBorder)" />
      </svg>

      <div className="guest-banner-content">
        <span className="font-moul">{guestName}</span>
      </div>
    </div>
  );
}

export function HouseArchFrameSvg() {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[175px] sm:w-[192px] h-auto mx-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
      aria-label="Emerald & Gold Housewarming Arch Emblem"
    >
      <defs>
        <linearGradient id="archBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#17634D" />
          <stop offset="55%" stopColor="#0B382B" />
          <stop offset="100%" stopColor="#051A14" />
        </linearGradient>
        <linearGradient id="archGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF4CC" />
          <stop offset="45%" stopColor="#F3D88E" />
          <stop offset="100%" stopColor="#B88D30" />
        </linearGradient>
      </defs>

      {/* Arch Card Background */}
      <path
        d="M14 110 C14 46 56 12 110 12 C164 12 206 46 206 110 V236 C206 244 200 250 192 250 H28 C20 250 14 244 14 236 V110 Z"
        fill="url(#archBg)"
        stroke="url(#archGold)"
        strokeWidth="3.5"
      />
      <path
        d="M24 112 C24 54 62 22 110 22 C158 22 196 54 196 112 V228 C196 235 191 240 184 240 H36 C29 240 24 235 24 228 V112 Z"
        stroke="url(#archGold)"
        strokeWidth="1"
        opacity="0.7"
      />

      {/* Glowing Sun / Halo Behind House */}
      <circle cx="110" cy="112" r="54" fill="#F3D88E" opacity="0.12" />
      <circle cx="110" cy="112" r="38" fill="#F3D88E" opacity="0.16" />

      {/* Sparkles */}
      <path d="M54 70 L56 76 L62 78 L56 80 L54 86 L52 80 L46 78 L52 76 Z" fill="#FFF4CC" />
      <path d="M166 64 L168 70 L174 72 L168 74 L166 80 L164 74 L158 72 L164 70 Z" fill="#FFF4CC" />
      <circle cx="110" cy="46" r="2.2" fill="#F3D88E" />

      {/* Luxury Modern-Khmer Villa Illustration */}
      {/* Roof */}
      <path
        d="M46 122 L110 66 L174 122"
        stroke="url(#archGold)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 118 L110 75 L160 118"
        fill="#0F4636"
        stroke="url(#archGold)"
        strokeWidth="1.5"
      />
      {/* Roof Spire */}
      <path d="M110 53 L110 66" stroke="url(#archGold)" strokeWidth="2.5" strokeLinecap="round" />

      {/* House Body */}
      <rect
        x="62"
        y="118"
        width="96"
        height="72"
        rx="4"
        fill="#F7F1E5"
        stroke="url(#archGold)"
        strokeWidth="2.4"
      />

      {/* Arched Front Door */}
      <path
        d="M97 190 V152 C97 144 103 139 110 139 C117 139 123 144 123 152 V190 H97 Z"
        fill="#0B382B"
        stroke="#C9A34A"
        strokeWidth="2"
      />
      <circle cx="117" cy="167" r="1.8" fill="#F3D88E" />

      {/* Warm Glowing Windows */}
      <rect x="72" y="136" width="16" height="22" rx="2" fill="#17634D" stroke="#C9A34A" strokeWidth="1.5" />
      <rect x="132" y="136" width="16" height="22" rx="2" fill="#17634D" stroke="#C9A34A" strokeWidth="1.5" />

      {/* Garden Steps & Lotus Leaves */}
      <rect x="52" y="190" width="116" height="6" rx="3" fill="url(#archGold)" />
      <path d="M74 205 Q110 218 146 205" stroke="url(#archGold)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function HouseBlessingIcon({ className = "w-14 h-12 sm:w-16 sm:h-14 text-emerald-800" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Sparkles */}
      <path d="M18 14V22M14 18H22" stroke="#C9A34A" strokeWidth="2.2" />
      <path d="M62 14V20M59 17H65" stroke="#C9A34A" strokeWidth="2" />
      <circle cx="40" cy="10" r="2" fill="#C9A34A" stroke="none" />

      {/* House Roof */}
      <path d="M14 36 L40 16 L66 36" strokeWidth="2.6" />
      {/* Walls */}
      <path d="M22 33 V56 H58 V33" strokeWidth="2.4" />
      {/* Door with Heart/Blessing Accent */}
      <path d="M34 56 V43 C34 39.5 36.7 37 40 37 C43.3 37 46 39.5 46 43 V56" stroke="#C9A34A" strokeWidth="2.2" />
      {/* Base */}
      <path d="M16 56 H64" strokeWidth="2.4" />
    </svg>
  );
}

export function KhqrDemoGraphic({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`bg-white rounded-2xl border-2 border-gold shadow-xl overflow-hidden mx-auto ${
        compact ? "w-[228px]" : "w-[290px] sm:w-[320px]"
      }`}
    >
      {/* Official-Style KHQR Crimson Top Banner */}
      <div className="bg-[#E1232E] text-white py-2.5 px-4 flex items-center justify-between">
        <span className="font-sans font-extrabold tracking-widest text-sm">KHQR</span>
        <span className="text-[10px] font-dangrek bg-white/20 px-2 py-0.5 rounded-full">
          DEMO PREVIEW
        </span>
      </div>

      {/* Account Name & Divider */}
      <div className="px-4 pt-3 pb-2 text-left border-b border-dashed border-gray-200">
        <p className="text-[11px] text-gray-500 font-sans font-semibold uppercase tracking-wider">
          {INVITATION_CONFIG.khqr.bankName}
        </p>
        <p className="text-sm font-sans font-bold text-emerald-900 mt-0.5">
          {INVITATION_CONFIG.khqr.accountName}
        </p>
        <p className="text-xs font-sans text-emerald-700 font-semibold">
          {INVITATION_CONFIG.khqr.accountNumber}
        </p>
      </div>

      {/* Crisp Stylized Demo QR Matrix */}
      <div className="p-4 flex flex-col items-center justify-center bg-white relative">
        <svg
          viewBox="0 0 120 120"
          className={compact ? "w-36 h-36" : "w-48 h-48"}
          role="img"
          aria-label="Demo KHQR Code"
        >
          <rect width="120" height="120" fill="#FFFFFF" />
          {/* Top-left finder */}
          <rect x="8" y="8" width="28" height="28" rx="4" fill="#0B382B" />
          <rect x="13" y="13" width="18" height="18" rx="2" fill="#FFFFFF" />
          <rect x="17" y="17" width="10" height="10" rx="1" fill="#0B382B" />

          {/* Top-right finder */}
          <rect x="84" y="8" width="28" height="28" rx="4" fill="#0B382B" />
          <rect x="89" y="13" width="18" height="18" rx="2" fill="#FFFFFF" />
          <rect x="93" y="17" width="10" height="10" rx="1" fill="#0B382B" />

          {/* Bottom-left finder */}
          <rect x="8" y="84" width="28" height="28" rx="4" fill="#0B382B" />
          <rect x="13" y="89" width="18" height="18" rx="2" fill="#FFFFFF" />
          <rect x="17" y="93" width="10" height="10" rx="1" fill="#0B382B" />

          {/* Deterministic QR modules */}
          <g fill="#0B382B">
            <rect x="44" y="10" width="6" height="6" />
            <rect x="56" y="10" width="6" height="6" />
            <rect x="68" y="10" width="6" height="6" />
            <rect x="44" y="22" width="12" height="6" />
            <rect x="64" y="22" width="10" height="6" />
            <rect x="44" y="34" width="6" height="6" />
            <rect x="56" y="34" width="12" height="6" />

            <rect x="10" y="44" width="6" height="12" />
            <rect x="22" y="44" width="12" height="6" />
            <rect x="14" y="62" width="10" height="6" />
            <rect x="30" y="56" width="6" height="18" />

            <rect x="84" y="44" width="10" height="6" />
            <rect x="102" y="44" width="8" height="12" />
            <rect x="84" y="60" width="6" height="12" />
            <rect x="96" y="62" width="14" height="6" />

            <rect x="44" y="84" width="6" height="12" />
            <rect x="56" y="84" width="12" height="6" />
            <rect x="74" y="84" width="10" height="6" />
            <rect x="56" y="96" width="6" height="14" />
            <rect x="68" y="96" width="12" height="6" />
            <rect x="86" y="90" width="10" height="10" />
            <rect x="102" y="84" width="8" height="8" />
            <rect x="98" y="102" width="12" height="8" />
          </g>

          {/* Center Gold-Emerald Emblem Badge */}
          <circle cx="60" cy="60" r="14" fill="#FFFFFF" stroke="#C9A34A" strokeWidth="2" />
          <circle cx="60" cy="60" r="10.5" fill="#0B382B" />
          <text
            x="60"
            y="64"
            textAnchor="middle"
            fill="#F3D88E"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="10"
          >
            $
          </text>
        </svg>
      </div>
    </div>
  );
}
