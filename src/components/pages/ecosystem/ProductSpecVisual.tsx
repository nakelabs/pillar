import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ProductId } from '../../../types';

interface ProductSpecVisualProps {
  productId: ProductId;
}

const PillarBuyRouteVisual: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set('.truck-mover', { x: 34, opacity: 1 });
      gsap.set('.truck-body', { rotation: 0, transformOrigin: '38px 140px' });
      gsap.set('.truck-wheel', { rotation: 0, transformOrigin: 'center center' });
      gsap.set('.route-progress', {
        scaleX: 0,
        opacity: 1,
        transformOrigin: 'left center'
      });
      gsap.set('.retail-window', { fill: 'rgba(255,255,255,0.04)' });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.45 });

      // Smooth departure, steady cruise, and natural braked arrival
      tl.to('.truck-mover', {
        x: 318,
        duration: 3.1,
        ease: 'power2.inOut'
      })
        .to(
          '.truck-wheel',
          {
            rotation: 760,
            duration: 3.1,
            ease: 'power2.inOut'
          },
          0
        )
        .to(
          '.route-progress',
          {
            scaleX: 1,
            duration: 3.1,
            ease: 'power2.inOut'
          },
          0
        )
        // Subtle suspension pitch: nose lifts on launch, levels out, dips on brake
        .to(
          '.truck-body',
          {
            rotation: -0.7,
            duration: 0.45,
            ease: 'power2.out'
          },
          0
        )
        .to(
          '.truck-body',
          {
            rotation: 0,
            duration: 0.5,
            ease: 'power1.inOut'
          },
          0.5
        )
        .to(
          '.truck-body',
          {
            rotation: 0.9,
            duration: 0.4,
            ease: 'power2.inOut'
          },
          2.6
        )
        .to(
          '.truck-body',
          {
            rotation: 0,
            duration: 0.25,
            ease: 'power2.out'
          },
          3.0
        )
        // Calm arrival beat: storefront window softly warms with emerald light
        .to(
          '.retail-window',
          {
            fill: 'rgba(36,179,107,0.34)',
            duration: 0.45,
            ease: 'power2.out'
          },
          3.05
        )
        .to({}, { duration: 0.9 })
        // Clean reset fade
        .to(['.truck-mover', '.route-progress'], {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.inOut'
        })
        .to(
          '.retail-window',
          {
            fill: 'rgba(255,255,255,0.04)',
            duration: 0.4,
            ease: 'power2.inOut'
          },
          '<'
        );
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative py-2 sm:py-3 w-full">
      <svg
        ref={svgRef}
        viewBox="0 0 540 182"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Clean animated delivery truck travelling directly from Manufacturer warehouse to Retailer storefront"
      >
        <defs>
          {/* Clip departure cleanly behind the Manufacturer loading edge */}
          <clipPath id="roadCorridor">
            <rect x="108" y="100" width="322" height="58" />
          </clipPath>
        </defs>

        {/* Quiet architectural route arch */}
        <path
          d="M 86 88 Q 270 16 454 88"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Ground road hairline & subtle lane dashes */}
        <line
          x1="16"
          y1="148"
          x2="524"
          y2="148"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <line
          x1="28"
          y1="155"
          x2="512"
          y2="155"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="8 10"
        />

        {/* Emerald route progress line drawing behind the truck */}
        <line
          className="route-progress"
          x1="108"
          y1="148"
          x2="394"
          y2="148"
          stroke="#24B36B"
          strokeWidth="2"
        />

        {/* LEFT: Manufacturer Warehouse */}
        <g>
          <rect
            x="22"
            y="126"
            width="10"
            height="10"
            fill="none"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1"
          />
          <rect
            x="22"
            y="136"
            width="10"
            height="12"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1"
          />

          <path
            d="M 36 106 L 72 84 L 108 106 V 148 H 36 Z"
            fill="#0D1418"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M 31 108 L 72 82 L 113 108"
            fill="none"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="52"
            y="116"
            width="40"
            height="32"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
          />
          {[124, 132, 140].map((y) => (
            <line
              key={y}
              x1="53"
              y1={y}
              x2="91"
              y2={y}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.9"
            />
          ))}

          <text
            x="72"
            y="172"
            textAnchor="middle"
            fill="rgba(255,255,255,0.48)"
            fontSize="9"
            letterSpacing="0.14em"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            MANUFACTURER
          </text>
        </g>

        {/* RIGHT: Retailer Storefront */}
        <g>
          <g stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" fill="none">
            <path
              d="M 424 130 H 429 L 432 140 H 442 L 444 133 H 430"
              strokeLinejoin="round"
            />
            <circle
              cx="433"
              cy="144"
              r="1.6"
              fill="rgba(255,255,255,0.45)"
              stroke="none"
            />
            <circle
              cx="441"
              cy="144"
              r="1.6"
              fill="rgba(255,255,255,0.45)"
              stroke="none"
            />
          </g>

          <rect
            x="450"
            y="108"
            width="58"
            height="40"
            fill="#0D1418"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.25"
          />
          <path
            d="M 446 108 L 452 94 H 506 L 512 108 Z"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {[461, 473, 485, 497].map((x) => (
            <line
              key={x}
              x1={x}
              y1="94"
              x2={x + (x - 479) * 0.14}
              y2="108"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.9"
            />
          ))}
          <rect
            x="459"
            y="122"
            width="15"
            height="26"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1"
          />
          <circle cx="470" cy="136" r="1" fill="rgba(255,255,255,0.5)" />
          <rect
            className="retail-window"
            x="481"
            y="120"
            width="18"
            height="17"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
          />

          <text
            x="479"
            y="172"
            textAnchor="middle"
            fill="rgba(255,255,255,0.48)"
            fontSize="9"
            letterSpacing="0.14em"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            RETAILER
          </text>
        </g>

        {/* ANIMATED DELIVERY TRUCK */}
        <g clipPath="url(#roadCorridor)">
          <g className="truck-mover">
            <g className="truck-body">
              <rect
                x="0"
                y="116"
                width="54"
                height="24"
                rx="2.5"
                fill="#24B36B"
              />
              <line
                x1="18"
                y1="119"
                x2="18"
                y2="137"
                stroke="rgba(9,13,15,0.22)"
                strokeWidth="1"
              />
              <line
                x1="36"
                y1="119"
                x2="36"
                y2="137"
                stroke="rgba(9,13,15,0.22)"
                strokeWidth="1"
              />
              <rect
                x="2"
                y="140"
                width="74"
                height="2.5"
                fill="rgba(255,255,255,0.24)"
              />
              <path
                d="M 55 123 H 68 L 76 132 V 140 H 55 Z"
                fill="rgba(255,255,255,0.92)"
              />
              <path d="M 59 126 H 66 L 72 132 H 59 Z" fill="#0D1418" />
            </g>

            {[14, 63].map((wx) => (
              <g key={wx} className="truck-wheel">
                <circle
                  cx={wx}
                  cy="143"
                  r="4.8"
                  fill="#090D0F"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.6"
                />
                <circle cx={wx} cy="143" r="1.4" fill="#24B36B" />
                <line
                  x1={wx - 2.4}
                  y1="143"
                  x2={wx + 2.4}
                  y2="143"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="0.9"
                />
              </g>
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
};

const KoboApiRouteVisual: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set('.req-packet', { x: 34, opacity: 1 });
      gsap.set('.res-packet', { x: 432, opacity: 0 });
      gsap.set('.kobo-return-trace', {
        scaleX: 0,
        opacity: 1,
        transformOrigin: 'right center'
      });
      gsap.set('.kobo-led', { fill: 'rgba(255,255,255,0.2)' });
      gsap.set('.bank-status', { fill: 'rgba(255,255,255,0.06)' });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

      // 1. Bank sends borrower vetting request into Kobo API
      tl.to('.req-packet', {
        x: 432,
        duration: 1.4,
        ease: 'power2.inOut'
      })
        // 2. Kobo server blades evaluate verified signals sequentially
        .to('.kobo-led', {
          fill: '#24B36B',
          duration: 0.2,
          stagger: 0.16,
          ease: 'power1.out'
        })
        // 3. Kobo API returns live credit score back to Bank
        .set('.res-packet', { opacity: 1 })
        .to(
          '.res-packet',
          {
            x: 124,
            duration: 1.45,
            ease: 'power2.inOut'
          },
          '<'
        )
        .to(
          '.kobo-return-trace',
          {
            scaleX: 1,
            duration: 1.45,
            ease: 'power2.inOut'
          },
          '<'
        )
        // 4. Bank receives score and holds cleanly
        .to(
          '.bank-status',
          {
            fill: '#24B36B',
            duration: 0.35,
            ease: 'power2.out'
          },
          '-=0.15'
        )
        .to({}, { duration: 0.95 })
        // 5. Clean fade reset
        .to(['.res-packet', '.kobo-return-trace'], {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut'
        })
        .to(
          '.kobo-led',
          {
            fill: 'rgba(255,255,255,0.2)',
            duration: 0.3,
            ease: 'power2.inOut'
          },
          '<'
        )
        .to(
          '.bank-status',
          {
            fill: 'rgba(255,255,255,0.06)',
            duration: 0.3,
            ease: 'power2.inOut'
          },
          '<'
        );
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative py-2 sm:py-3 w-full">
      <svg
        ref={svgRef}
        viewBox="0 0 540 182"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Clean animated API diagram showing a Bank calling Kobo API to vet a borrower and receiving credit score 814"
      >
        <defs>
          <clipPath id="apiCorridor">
            <rect x="112" y="88" width="316" height="62" />
          </clipPath>
        </defs>

        {/* Quiet architectural arch */}
        <path
          d="M 86 76 Q 270 14 454 76"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Baseline hairline */}
        <line
          x1="16"
          y1="148"
          x2="524"
          y2="148"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />

        {/* Two-way API tracks */}
        <text
          x="270"
          y="92"
          textAnchor="middle"
          fill="rgba(255,255,255,0.32)"
          fontSize="8"
          letterSpacing="0.14em"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          REQUEST
        </text>
        <line
          x1="112"
          y1="106"
          x2="428"
          y2="106"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <line
          x1="112"
          y1="134"
          x2="428"
          y2="134"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        {/* Emerald return trace drawing from Kobo back to Bank */}
        <line
          className="kobo-return-trace"
          x1="112"
          y1="134"
          x2="428"
          y2="134"
          stroke="#24B36B"
          strokeWidth="1.75"
        />

        {/* LEFT: Bank / Lender facade */}
        <g>
          {/* Triangular pediment */}
          <path
            d="M 28 96 L 70 76 L 112 96 Z"
            fill="#0D1418"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Main body */}
          <rect
            x="34"
            y="96"
            width="72"
            height="44"
            fill="#0D1418"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1.2"
          />
          {/* Subtle status bar illuminated on score return */}
          <rect
            className="bank-status"
            x="40"
            y="101"
            width="60"
            height="4"
            fill="rgba(255,255,255,0.06)"
          />
          {/* 3 classic columns */}
          {[46, 66, 86].map((cx) => (
            <rect
              key={cx}
              x={cx}
              y="110"
              width="8"
              height="26"
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="1"
            />
          ))}
          {/* Stepped base */}
          <rect
            x="28"
            y="140"
            width="84"
            height="8"
            fill="#0D1418"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1.2"
          />

          <text
            x="70"
            y="172"
            textAnchor="middle"
            fill="rgba(255,255,255,0.48)"
            fontSize="9"
            letterSpacing="0.14em"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            BANK / LENDER
          </text>
        </g>

        {/* RIGHT: Kobo API Server Stack */}
        <g>
          {[84, 106, 128].map((by, idx) => (
            <g key={by}>
              <rect
                x="428"
                y={by}
                width="84"
                height="18"
                rx="1.5"
                fill="#0D1418"
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="1.2"
              />
              {/* Minimal rack slot lines */}
              <line
                x1="436"
                y1={by + 9}
                x2="478"
                y2={by + 9}
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              {/* Sequential evaluation LED */}
              <rect
                className={`kobo-led kobo-led-${idx + 1}`}
                x="496"
                y={by + 6}
                width="8"
                height="6"
                rx="1"
                fill="rgba(255,255,255,0.2)"
              />
            </g>
          ))}

          <text
            x="470"
            y="172"
            textAnchor="middle"
            fill="rgba(255,255,255,0.48)"
            fontSize="9"
            letterSpacing="0.14em"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            KOBO API
          </text>
        </g>

        {/* Two-way clipped API packets */}
        <g clipPath="url(#apiCorridor)">
          {/* Outbound: VET REQUEST */}
          <g className="req-packet">
            <rect
              x="0"
              y="96"
              width="82"
              height="20"
              rx="2"
              fill="#0D1418"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.2"
            />
            <text
              x="41"
              y="109.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.08em"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              VET REQUEST
            </text>
          </g>

          {/* Inbound: SCORE 814 */}
          <g className="res-packet">
            <rect
              x="0"
              y="124"
              width="78"
              height="20"
              rx="2"
              fill="#24B36B"
            />
            <text
              x="39"
              y="137.5"
              textAnchor="middle"
              fill="#090D0F"
              fontSize="8.8"
              fontWeight="700"
              letterSpacing="0.08em"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              SCORE 814
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

const JobsMatchRouteVisual: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set('.jobs-apply-packet', { x: 24, opacity: 1 });
      gsap.set('.jobs-offer-packet', { x: 432, opacity: 0 });
      gsap.set('.jobs-return-trace', {
        scaleX: 0,
        opacity: 1,
        transformOrigin: 'right center'
      });
      gsap.set('.employer-slot', { fill: 'rgba(255,255,255,0.06)' });
      gsap.set('.talent-verified', { fill: 'rgba(255,255,255,0.08)' });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

      // 1. Talent submits vetted profile to Employer
      tl.to('.jobs-apply-packet', {
        x: 432,
        duration: 1.4,
        ease: 'power2.inOut'
      })
        // 2. Employer reviews credentials sequentially
        .to('.employer-slot', {
          fill: 'rgba(36,179,107,0.45)',
          duration: 0.2,
          stagger: 0.16,
          ease: 'power1.out'
        })
        // 3. Verified hire confirmation returns to Talent
        .set('.jobs-offer-packet', { opacity: 1 })
        .to(
          '.jobs-offer-packet',
          {
            x: 120,
            duration: 1.45,
            ease: 'power2.inOut'
          },
          '<'
        )
        .to(
          '.jobs-return-trace',
          {
            scaleX: 1,
            duration: 1.45,
            ease: 'power2.inOut'
          },
          '<'
        )
        // 4. Talent dossier marked verified and held cleanly
        .to(
          '.talent-verified',
          {
            fill: '#24B36B',
            duration: 0.35,
            ease: 'power2.out'
          },
          '-=0.15'
        )
        .to({}, { duration: 0.95 })
        // 5. Clean fade reset
        .to(['.jobs-offer-packet', '.jobs-return-trace'], {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut'
        })
        .to(
          '.employer-slot',
          {
            fill: 'rgba(255,255,255,0.06)',
            duration: 0.3,
            ease: 'power2.inOut'
          },
          '<'
        )
        .to(
          '.talent-verified',
          {
            fill: 'rgba(255,255,255,0.08)',
            duration: 0.3,
            ease: 'power2.inOut'
          },
          '<'
        );
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative py-2 sm:py-3 w-full">
      <svg
        ref={svgRef}
        viewBox="0 0 540 182"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Clean animated hiring flow showing a vetted talent profile travelling to an Employer and returning as a verified hire"
      >
        <defs>
          <clipPath id="jobsCorridor">
            <rect x="112" y="88" width="316" height="62" />
          </clipPath>
        </defs>

        {/* Quiet architectural arch */}
        <path
          d="M 86 76 Q 270 14 454 76"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Baseline hairline */}
        <line
          x1="16"
          y1="148"
          x2="524"
          y2="148"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />

        {/* Two-way hiring corridor tracks */}
        <text
          x="270"
          y="92"
          textAnchor="middle"
          fill="rgba(255,255,255,0.32)"
          fontSize="8"
          letterSpacing="0.14em"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          APPLICATION
        </text>
        <line
          x1="112"
          y1="106"
          x2="428"
          y2="106"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <line
          x1="112"
          y1="134"
          x2="428"
          y2="134"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        {/* Emerald return trace drawing from Employer back to Talent */}
        <line
          className="jobs-return-trace"
          x1="112"
          y1="134"
          x2="428"
          y2="134"
          stroke="#24B36B"
          strokeWidth="1.75"
        />

        {/* LEFT: Talent Dossier */}
        <g>
          <rect
            x="32"
            y="84"
            width="80"
            height="64"
            rx="2"
            fill="#0D1418"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.2"
          />
          {/* Top verified indicator bar */}
          <rect
            className="talent-verified"
            x="39"
            y="91"
            width="66"
            height="4"
            rx="1"
            fill="rgba(255,255,255,0.08)"
          />
          {/* Minimalist geometric avatar */}
          <circle
            cx="72"
            cy="108"
            r="7"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1.15"
          />
          <path
            d="M 59 124 C 59 117.5, 85 117.5, 85 124"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          {/* Credential lines */}
          <line
            x1="46"
            y1="133"
            x2="98"
            y2="133"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />
          <line
            x1="54"
            y1="140"
            x2="90"
            y2="140"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />

          <text
            x="72"
            y="172"
            textAnchor="middle"
            fill="rgba(255,255,255,0.48)"
            fontSize="9"
            letterSpacing="0.14em"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            TALENT
          </text>
        </g>

        {/* RIGHT: Employer Building */}
        <g>
          <rect
            x="428"
            y="78"
            width="80"
            height="70"
            rx="1.5"
            fill="#0D1418"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.2"
          />
          {/* Roof cap line */}
          <line
            x1="424"
            y1="78"
            x2="512"
            y2="78"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {/* 3 sequential review window slots */}
          {[88, 102, 116].map((wy, idx) => (
            <g key={wy}>
              <rect
                className={`employer-slot employer-slot-${idx + 1}`}
                x="440"
                y={wy}
                width="24"
                height="8"
                rx="1"
                fill="rgba(255,255,255,0.06)"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="0.9"
              />
              <rect
                className={`employer-slot employer-slot-${idx + 1}`}
                x="472"
                y={wy}
                width="24"
                height="8"
                rx="1"
                fill="rgba(255,255,255,0.06)"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="0.9"
              />
            </g>
          ))}
          {/* Entrance doorway */}
          <rect
            x="460"
            y="131"
            width="16"
            height="17"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="1"
          />

          <text
            x="468"
            y="172"
            textAnchor="middle"
            fill="rgba(255,255,255,0.48)"
            fontSize="9"
            letterSpacing="0.14em"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            EMPLOYER
          </text>
        </g>

        {/* Two-way clipped packets */}
        <g clipPath="url(#jobsCorridor)">
          {/* Outbound: VETTED PROFILE */}
          <g className="jobs-apply-packet">
            <rect
              x="0"
              y="96"
              width="92"
              height="20"
              rx="2"
              fill="#0D1418"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.2"
            />
            <text
              x="46"
              y="109.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.2"
              fontWeight="600"
              letterSpacing="0.06em"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              VETTED PROFILE
            </text>
          </g>

          {/* Inbound: VERIFIED HIRE */}
          <g className="jobs-offer-packet">
            <rect
              x="0"
              y="124"
              width="88"
              height="20"
              rx="2"
              fill="#24B36B"
            />
            <text
              x="44"
              y="137.5"
              textAnchor="middle"
              fill="#090D0F"
              fontSize="8.2"
              fontWeight="700"
              letterSpacing="0.06em"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              VERIFIED HIRE
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export const ProductSpecVisual: React.FC<ProductSpecVisualProps> = ({
  productId
}) => {
  if (productId === 'buy') {
    return <PillarBuyRouteVisual />;
  }

  if (productId === 'kobo') {
    return <KoboApiRouteVisual />;
  }

  return <JobsMatchRouteVisual />;
};
