'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ParallaxScene Component
 * 
 * Creates a 3-layer scene with depth hierarchy:
 * - Background - base environment
 * - Spices/Middle layer - floating elements
 * - Sauce/Top layer - foreground dominance
 * 
 * Implements mouse-tracking effect for premium interactive feel.
 * Images remain fixed on scroll for consistent composition.
 */
export default function ParallaxScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const middleRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Cleanup function only - no scroll parallax
    const ctx = gsap.context(() => {}, containerRef);
    return () => ctx.revert();
  }, []);

  // Mouse tracking effect - subtle horizontal shift (disabled during intro and on mobile)
  useEffect(() => {
    // Disable mouse tracking on mobile devices or during intro
    const isMobile = window.innerWidth < 768;
    if (isMobile || !introComplete) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      // Calculate mouse position relative to center (-1 to 1)
      const centerX = window.innerWidth / 2;
      const mouseX = (e.clientX - centerX) / centerX;

      // Apply subtle movement - foreground moves more than middle
      // Max movement: foreground 30px, middle 15px
      gsap.to(foregroundRef.current, {
        x: mouseX * 30,
        duration: 0.8,
        ease: 'power2.out',
      });

      gsap.to(middleRef.current, {
        x: mouseX * 15,
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [introComplete]);

  // Listen for intro completion
  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroComplete(true);
    }, 5000); // Intro takes about 5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Background Layer - Fixed position */}
      <div
        ref={backgroundRef}
        data-layer="background"
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src="/backgroud.png"
          alt="Fiery background"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      </div>

      {/* Ambient glow behind bottle */}
      <div className="bottle-glow z-[1]" />

      {/* Middle Layer - Spices/Smoke - Fixed with mouse tracking only */}
      <div
        ref={middleRef}
        data-layer="middle"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60 z-[2]"
      >
        <Image
          src="/spices-middle-layer.png"
          alt="Floating spices and smoke"
          fill
          className="object-contain object-center scale-90"
          priority
          quality={90}
        />
      </div>

      {/* Marquee Background Text - "FEEL THE STING" - Between spices and bottle */}
      {introComplete && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[2.5] opacity-40 md:opacity-50 select-none overflow-hidden">
          <div className="marquee-container w-full">
            <div className="marquee-content">
              <span className="text-[12vw] sm:text-[15vw] md:text-[18vw] font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-white/25 to-transparent whitespace-nowrap font-display">
                FEEL THE STING FEEL THE STING FEEL THE STING 
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Foreground Layer - Sauce Bottle - Fixed with mouse tracking only */}
      <div
        ref={foregroundRef}
        data-layer="foreground"
        className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
      >
        
        <Image
          src="/sause-top-layer.png"
          alt="Premium sauce bottle"
          fill
          className="object-contain object-center"
          priority
          quality={95}
        />
      </div>

      {/* ===== ATMOSPHERIC EFFECTS ===== */}
      
      {/* Smoke particles rising - hidden on mobile for performance */}
      <div className="smoke-particle smoke-1 z-[4] hidden md:block" />
      <div className="smoke-particle smoke-2 z-[4] hidden md:block" />
      <div className="smoke-particle smoke-3 z-[4] hidden md:block" />

      {/* Ember/spark particles - reduced on mobile */}
      <div className="ember ember-1 z-[5]" />
      <div className="ember ember-2 z-[5] hidden sm:block" />
      <div className="ember ember-3 z-[5]" />
      <div className="ember ember-4 z-[5] hidden sm:block" />
      <div className="ember ember-5 z-[5] hidden md:block" />

      {/* Fire glow at bottom */}
      <div className="fire-glow z-[6]" />

      {/* Cinematic vignette */}
      <div className="vignette z-[7]" />

      {/* Top and bottom fades for depth */}
      <div className="top-fade z-[8]" />
      <div className="bottom-fade z-[8]" />

      {/* Subtle heat distortion (very subtle) */}
      <div className="heat-distortion z-[9]" />
    </div>
  );
}
