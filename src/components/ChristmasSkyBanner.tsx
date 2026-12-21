import React from 'react';

interface ChristmasSkyBannerProps {
  children: React.ReactNode;
  className?: string;
}

const STARS = [
  { left: '7%', top: '18%', size: 3, delay: '0s', duration: '2.4s' },
  { left: '16%', top: '34%', size: 2, delay: '0.8s', duration: '3.1s' },
  { left: '28%', top: '15%', size: 3.5, delay: '0.3s', duration: '2.7s' },
  { left: '41%', top: '28%', size: 2.5, delay: '1.1s', duration: '3.4s' },
  { left: '53%', top: '14%', size: 3, delay: '0.5s', duration: '2.6s' },
  { left: '66%', top: '26%', size: 2, delay: '1.4s', duration: '3.0s' },
  { left: '77%', top: '16%', size: 3.5, delay: '0.2s', duration: '2.9s' },
  { left: '91%', top: '22%', size: 2.5, delay: '0.9s', duration: '2.5s' },
];

const SNOW_DOTS = [
  { left: '12%', delay: '0s', duration: '7s', size: 'w-1.5 h-1.5' },
  { left: '33%', delay: '1.5s', duration: '8.5s', size: 'w-1 h-1' },
  { left: '58%', delay: '0.7s', duration: '7.5s', size: 'w-1.5 h-1.5' },
  { left: '82%', delay: '2.1s', duration: '9s', size: 'w-1 h-1' },
];

export const ChristmasSkyBanner: React.FC<ChristmasSkyBannerProps> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden bg-linear-to-r from-[#1e3a8a] via-[#2563eb] to-[#0ea5e9] rounded-2xl text-white shadow-md shadow-sky-900/15 ${className}`}
    >
      {/* Clear Winter Sky Glow & Golden Moon */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft Moon Glow */}
        <div className="absolute right-8 -top-6 w-28 h-28 rounded-full bg-amber-200/25 blur-xl" />
        <div className="absolute right-14 top-3 w-11 h-11 rounded-full bg-linear-to-br from-amber-100 via-amber-200 to-yellow-300 shadow-[0_0_24px_rgba(253,224,71,0.75)] opacity-90" />

        {/* Twinkling Stars */}
        {STARS.map((star, i) => (
          <span
            key={i}
            className="star-twinkle absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              ['--twinkle-delay' as string]: star.delay,
              ['--twinkle-duration' as string]: star.duration,
            }}
          />
        ))}

        {/* Gentle Falling Snowflakes */}
        {SNOW_DOTS.map((dot, i) => (
          <span
            key={i}
            className={`snow-flake absolute top-0 rounded-full bg-white/80 ${dot.size}`}
            style={{
              left: dot.left,
              ['--snow-delay' as string]: dot.delay,
              ['--snow-duration' as string]: dot.duration,
            }}
          />
        ))}

        {/* Flying Santa Sleigh & Rudolph */}
        <div className="santa-sleigh-flight absolute top-2 inset-x-0 opacity-95">
          <svg
            viewBox="0 0 240 68"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-44 sm:w-52 h-auto drop-shadow-[0_3px_8px_rgba(15,23,42,0.35)]"
          >
            {/* Magic Golden Sparkle Trail */}
            <circle cx="14" cy="40" r="2.2" fill="#FDE047" opacity="0.9" />
            <circle cx="24" cy="34" r="1.5" fill="#FEF08A" opacity="0.75" />
            <circle cx="6" cy="44" r="1.4" fill="#FFFFFF" opacity="0.7" />
            <circle cx="31" cy="45" r="1.8" fill="#FDE047" opacity="0.8" />

            {/* Sleigh Runner (Gold) */}
            <path
              d="M36 53 H96 C104 53 108 49 110 43"
              stroke="#FCD34D"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path d="M52 53 V46 M82 53 V46" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" />

            {/* Gift Bag & Presents inside Sleigh */}
            <rect x="44" y="29" width="13" height="12" rx="2" fill="#22C55E" />
            <path d="M50.5 29 V41 M44 35 H57" stroke="#FEF08A" strokeWidth="1.6" />
            <rect x="54" y="25" width="11" height="11" rx="2" fill="#F59E0B" />
            <path d="M59.5 25 V36 M54 30.5 H65" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Santa Body & Face */}
            <circle cx="76" cy="31" r="8" fill="#DC2626" />
            {/* Santa Head */}
            <circle cx="77" cy="21" r="5.5" fill="#FED7AA" />
            {/* Santa White Beard */}
            <path d="M72 22 C72 27 82 27 83 22 C81 24 74 24 72 22 Z" fill="#FFFFFF" />
            {/* Santa Hat */}
            <path d="M71 18 C72 11 81 11 83 18 Z" fill="#DC2626" />
            <rect x="70.5" y="16.5" width="13" height="3" rx="1.5" fill="#FFFFFF" />
            <circle cx="71" cy="12" r="2.2" fill="#FFFFFF" />
            {/* Santa Waving Arm */}
            <path d="M81 29 L89 23" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="90" cy="22" r="2.2" fill="#FFFFFF" />

            {/* Red Sleigh Body */}
            <path
              d="M38 35 C41 44 48 47 62 47 H88 C95 47 99 42 100 35 L94 35 C91 40 85 40 81 36 H54 C48 36 44 32 42 30 C40 29 37 32 38 35 Z"
              fill="#DC2626"
              stroke="#FCA5A5"
              strokeWidth="1"
            />
            <path d="M44 40 H94" stroke="#FCD34D" strokeWidth="1.8" strokeLinecap="round" />

            {/* Golden Reins connecting Sleigh to Reindeer */}
            <path
              d="M96 36 C115 38 134 34 156 32 C172 30 188 30 202 27"
              stroke="#FDE047"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="3 2"
            />

            {/* Back Reindeer */}
            <g transform="translate(132, 16)">
              {/* Legs */}
              <path d="M12 24 L6 33 M16 24 L14 33 M26 23 L32 32 M29 22 L37 29" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
              {/* Body */}
              <ellipse cx="20" cy="21" rx="11" ry="6" fill="#B45309" />
              {/* Tail */}
              <circle cx="9" cy="19" r="2" fill="#FEF3C7" />
              {/* Neck & Head */}
              <path d="M27 18 L32 10" stroke="#B45309" strokeWidth="4.5" strokeLinecap="round" />
              <ellipse cx="35" cy="10" rx="5.5" ry="3.8" fill="#B45309" />
              {/* Antlers */}
              <path d="M32 7 L29 1 M34 6 L34 1 M30 4 L33 3" stroke="#FDE68A" strokeWidth="1.6" strokeLinecap="round" />
              {/* Scarf */}
              <path d="M27 15 L32 14" stroke="#22C55E" strokeWidth="2.8" strokeLinecap="round" />
              {/* Eye */}
              <circle cx="36" cy="9.5" r="0.9" fill="#1E293B" />
            </g>

            {/* Lead Reindeer: RUDOLPH with Glowing Red Nose */}
            <g transform="translate(178, 12)">
              {/* Legs */}
              <path d="M12 25 L5 34 M16 25 L13 35 M27 24 L34 33 M30 22 L39 29" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
              {/* Body */}
              <ellipse cx="21" cy="21" rx="12" ry="6.5" fill="#92400E" />
              {/* Tail */}
              <circle cx="9" cy="19" r="2.2" fill="#FEF3C7" />
              {/* Neck & Head */}
              <path d="M29 18 L34 10" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
              <ellipse cx="37" cy="10" rx="6" ry="4" fill="#92400E" />
              {/* Antlers */}
              <path d="M34 7 L31 0.5 M36 6 L37 0.5 M32 4 L35 3" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" />
              {/* Festive Red Collar with Gold Bell */}
              <path d="M29 15 L34 14" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
              <circle cx="34.5" cy="15.5" r="1.6" fill="#FDE047" />
              {/* Eye */}
              <circle cx="38" cy="9.2" r="1" fill="#1E293B" />
              {/* Rudolph's Bright Glowing Red Nose */}
              <circle cx="43.5" cy="10.5" r="5" fill="#EF4444" opacity="0.35" />
              <circle cx="43.5" cy="10.5" r="2.6" fill="#FF2E2E" />
              <circle cx="42.8" cy="9.8" r="0.8" fill="#FFFFFF" opacity="0.9" />
            </g>
          </svg>
        </div>

        {/* Crisp Snowy Hills Silhouette Along Bottom */}
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-6 opacity-20"
        >
          <path
            d="M0 40 L0 26 Q180 6 380 24 T780 20 T1200 26 L1200 40 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
