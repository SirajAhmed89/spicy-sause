'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface IntroAnimationProps {
  onComplete: () => void;
}

/**
 * SVG Mask Intro Animation
 * 
 * Black overlay with SVG text mask revealing hero content behind.
 * Text scales up massively until screen goes completely black.
 * Solid black overlay ensures complete darkness.
 * Waits 1.5 seconds in black before completing.
 * 
 * Timeline:
 * - Scale: 120x over 2.5s (expo.in for acceleration)
 * - Black overlay fades in near end to ensure complete black
 * - Wait 1.5s in complete darkness
 * - Trigger onComplete
 */
export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<SVGGElement>(null);
  const blackOverlayRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useGSAP(() => {
    if (!textGroupRef.current || !blackOverlayRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }
    });

    // Animation sequence - scale massively from center until black, then wait
    tl.to(textGroupRef.current, {
      scale: 120, // Massive scale to ensure complete black coverage
      duration: 2.5,
      ease: 'expo.in', // Accelerating zoom for dramatic effect
      svgOrigin: '50 50' // SVG coordinate origin (center of viewBox 0 0 100 100)
    })
    // Fade in solid black overlay to ensure complete darkness
    .to(blackOverlayRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.inOut'
    }, '-=0.5') // Start slightly before zoom completes
    // Wait in complete darkness for 1.5 seconds
    .to({}, { duration: 1.5 });

    return () => {
      tl.kill();
    };
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-screen overflow-hidden z-[100] pointer-events-none"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Mask: white = opaque overlay, black text = transparent cutout revealing hero */}
          <mask id="textMask">
            <rect width="100" height="100" fill="white" />
            {/* Group for text - will scale from SVG origin 50,50 */}
            <g ref={textGroupRef}>
              <text
                x="50"
                y="50"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="12"
                fontFamily="var(--font-bebas), Impact, sans-serif"
                fontWeight="bold"
                letterSpacing="0.2em"
                fill="black"
              >
                HEAT
              </text>
            </g>
          </mask>
        </defs>

        {/* Black overlay with text cutout - text reveals hero behind */}
        <rect
          width="100"
          height="100"
          fill="black"
          mask="url(#textMask)"
        />
      </svg>
      
      {/* Solid black overlay to ensure complete darkness at the end */}
      <div
        ref={blackOverlayRef}
        className="absolute inset-0 bg-black opacity-0"
        style={{ zIndex: 1 }}
      />
    </div>
  );
}
