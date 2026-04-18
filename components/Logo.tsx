'use client'

import Link from 'next/link'

interface LogoProps {
  variant?: 'default' | 'white'
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export default function Logo({ variant = 'default', size = 'md', showText = true }: LogoProps) {
  const dims = { sm: 36, md: 44, lg: 60 }
  const h = dims[size]
  const isWhite = variant === 'white'

  return (
    <Link href="/" className="flex items-center gap-2.5 group select-none" aria-label="CERAK Ventures home">
      {/* Badge-style SVG Logo */}
      <svg
        width={h}
        height={h}
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Outer badge shape */}
        <rect width="60" height="60" rx="14" fill={isWhite ? 'rgba(255,255,255,0.15)' : '#15803d'} />
        <rect width="60" height="60" rx="14" fill="url(#badgeGrad)" />

        {/* House roof */}
        <path
          d="M30 13L12 28H17V46H25V36H35V46H43V28H48L30 13Z"
          fill="white"
          opacity="0.95"
        />
        {/* Door */}
        <rect x="26" y="37" width="8" height="9" rx="1" fill={isWhite ? '#15803d' : '#15803d'} opacity="0.3" />

        {/* Orange accent star / sparkle top-right */}
        <circle cx="47" cy="13" r="7" fill="#f97316" />
        <path d="M47 9.5V16.5M43.5 13H50.5M44.5 10.5L49.5 15.5M49.5 10.5L44.5 15.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />

        <defs>
          <linearGradient id="badgeGrad" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isWhite ? 'rgba(255,255,255,0.2)' : '#16a34a'} />
            <stop offset="100%" stopColor={isWhite ? 'rgba(255,255,255,0.05)' : '#14532d'} />
          </linearGradient>
        </defs>
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-extrabold tracking-widest ${
              size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-xl'
            } ${isWhite ? 'text-white' : 'text-brand-700'} group-hover:text-brand-600 transition-colors`}
          >
            CERAK
          </span>
          <span
            className={`font-semibold tracking-[0.2em] uppercase ${
              size === 'lg' ? 'text-sm' : 'text-xs'
            } ${isWhite ? 'text-green-200' : 'text-accent-500'}`}
          >
            Ventures
          </span>
        </div>
      )}
    </Link>
  )
}
