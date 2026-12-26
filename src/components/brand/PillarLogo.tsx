import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PillarLogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

const YOUR_LETTERS = [
  { char: 'Y', y: 56 },
  { char: 'O', y: 65.5 },
  { char: 'U', y: 75 },
  { char: 'R', y: 84.5 }
];

const SUPPORT_LETTERS = [
  { char: 'S', y: 108 },
  { char: 'U', y: 118 },
  { char: 'P', y: 128 },
  { char: 'P', y: 138 },
  { char: 'O', y: 148 },
  { char: 'R', y: 158 },
  { char: 'T', y: 168 }
];

export const PillarLogo: React.FC<PillarLogoProps> = ({
  className = 'text-[72px] sm:text-[108px] md:text-[136px]',
  variant = 'dark'
}) => {
  const rootRef = useRef<HTMLSpanElement>(null);
  const ink = variant === 'dark' ? '#FFFFFF' : '#101512';
  const flute = variant === 'dark' ? '#0D1316' : '#FFFFFF';

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from('.pillar-char', {
        yPercent: 120,
        rotateZ: 4,
        opacity: 0,
        duration: 0.9,
        stagger: 0.065,
        ease: 'expo.out'
      })
        .from(
          '.pillar-column',
          {
            scaleY: 0,
            opacity: 0,
            duration: 0.85,
            ease: 'power4.out',
            transformOrigin: 'bottom center'
          },
          0.14
        )
        .from(
          '.pillar-inscribe, .pillar-inscribe-line',
          {
            opacity: 0,
            y: -4,
            duration: 0.3,
            stagger: 0.03,
            ease: 'power2.out'
          },
          0.58
        );
    }, el);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const chars = el.querySelectorAll('.pillar-char');
    const column = el.querySelector('.pillar-column');

    gsap.to(chars, {
      y: -8,
      duration: 0.24,
      stagger: 0.04,
      ease: 'power2.out',
      yoyo: true,
      repeat: 1,
      overwrite: 'auto'
    });

    if (column) {
      gsap.to(column, {
        scaleY: 1.04,
        duration: 0.28,
        ease: 'power2.out',
        transformOrigin: 'bottom center',
        yoyo: true,
        repeat: 1,
        overwrite: 'auto'
      });
    }
  };

  return (
    <span
      ref={rootRef}
      onMouseEnter={handleMouseEnter}
      style={{ color: ink }}
      className={`inline-flex items-baseline font-sans font-bold tracking-[-0.04em] leading-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Letter P */}
      <span className="inline-block overflow-hidden py-[0.06em] -my-[0.06em]">
        <span className="pillar-char inline-block">P</span>
      </span>

      {/* Green architectural column replacing I */}
      <span className="pillar-column inline-flex items-end origin-bottom mx-[0.03em] self-baseline translate-y-[0.015em] shrink-0">
        <svg
          viewBox="0 0 97 212"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[0.77em] w-[0.355em]"
          aria-hidden="true"
        >
          <g fill="#24B36B">
            <path d="M5 0H92L97 5L92 12H5L0 7L5 0Z" />
            <path d="M10 18H87L78 34H19L10 18Z" />
            <path d="M20 40H77L70 169H27L20 40Z" />
            <path d="M19 175H78L88 193H9L19 175Z" />
            <path d="M5 199H92L97 206L92 212H5L0 207L5 199Z" />
            <path
              d="M29 48H36L33 160H27L29 48ZM61 48H68L70 160H64L61 48Z"
              fill={flute}
            />
            <path d="M43 42H54V167H43V42Z" fill="#1D955A" />
          </g>

          <g
            fill={ink}
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight="700"
            textAnchor="middle"
          >
            {YOUR_LETTERS.map((item) => (
              <text
                key={`your-${item.y}`}
                className="pillar-inscribe"
                x="48.5"
                y={item.y}
                fontSize="7"
              >
                {item.char}
              </text>
            ))}

            <path
              className="pillar-inscribe-line"
              d="M42 95.5H55"
              stroke={ink}
              strokeWidth="2.1"
            />

            {SUPPORT_LETTERS.map((item) => (
              <text
                key={`support-${item.y}`}
                className="pillar-inscribe"
                x="48.5"
                y={item.y}
                fontSize="9"
              >
                {item.char}
              </text>
            ))}
          </g>
        </svg>
      </span>

      {/* Letters L, L, A, R */}
      {['L', 'L', 'A', 'R'].map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="inline-block overflow-hidden py-[0.06em] -my-[0.06em]"
        >
          <span className="pillar-char inline-block">{char}</span>
        </span>
      ))}
    </span>
  );
};
