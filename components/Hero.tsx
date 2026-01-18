'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import IntroAnimation from './IntroAnimation';
import ParallaxScene from './ParallaxScene';

/**
 * Hero Component
 * 
 * Main hero section combining:
 * - SVG intro animation (brand reveal)
 * - Parallax scene with layered images
 * - Hero content (headline, tagline, CTA)
 * - Scroll control during intro
 * - Hero entrance animations with zoom-out effect
 * 
 * The intro animation plays first with scroll locked, then reveals the full hero section.
 */
export default function Hero() {
  const [introComplete, setIntroComplete] = useState(false);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  // Lock scroll during intro animation
  useEffect(() => {
    if (!introComplete) {
      // Disable scrolling
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
      document.documentElement.style.overflow = 'hidden';
      
      // Prevent scroll events
      const preventScroll = (e: Event) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
      };
      
      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });
      window.addEventListener('scroll', preventScroll, { passive: false });
      
      return () => {
        window.removeEventListener('wheel', preventScroll);
        window.removeEventListener('touchmove', preventScroll);
        window.removeEventListener('scroll', preventScroll);
      };
    } else {
      // Re-enable scrolling after intro
      document.body.style.overflow = '';
      document.body.style.height = '';
      document.documentElement.style.overflow = '';
    }
  }, [introComplete]);

  // Hero entrance animation - camera follows sauce bottle adjustment
  useGSAP(() => {
    if (!introComplete || !heroContentRef.current || !sceneRef.current) return;

    const tl = gsap.timeline();

    // Get individual parallax layers
    const backgroundLayer = sceneRef.current.querySelector('[data-layer="background"]');
    const middleLayer = sceneRef.current.querySelector('[data-layer="middle"]');
    const foregroundLayer = sceneRef.current.querySelector('[data-layer="foreground"]');

    // Initial state - everything hidden and VERY zoomed (1.6x)
    gsap.set(sceneRef.current, {
      opacity: 0,
      scale: 1.6 // Start even more zoomed in
    });

    gsap.set(heroContentRef.current, {
      opacity: 0
    });

    // Set initial positions for parallax layers
    if (backgroundLayer) {
      gsap.set(backgroundLayer, { scale: 1.2, opacity: 0.7 });
    }
    if (middleLayer) {
      gsap.set(middleLayer, { x: -40, y: 25, scale: 1.25, opacity: 0 });
    }
    if (foregroundLayer) {
      // Sauce bottle starts MORE zoomed, rotated 90 degrees and offset
      gsap.set(foregroundLayer, { 
        x: 30, 
        y: -20, 
        scale: 1.4, // More zoomed initially
        rotation: 90, // Start at 90 degrees
        opacity: 0 
      });
    }

    // Animation sequence - camera follows sauce bottle
    tl
      // 1. Open from black - reveal scene (MORE zoomed at 1.4x)
      .to(sceneRef.current, {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
      })
      
      // 2. Background layer fades in first
      .to(backgroundLayer, {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out'
      }, '-=0.3')
      
      // 3. Sauce bottle (foreground) rotates and adjusts - CAMERA FOLLOWS
      .to(foregroundLayer, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0, // Rotate from 90° to 0°
        duration: 1.8,
        ease: 'power3.out'
      }, '-=0.4')
      
      // 4. Camera zooms out while sauce adjusts (simultaneous)
      .to(sceneRef.current, {
        scale: 1.15, // Zoom out from 1.6x to 1.15x while bottle rotates
        duration: 1.8,
        ease: 'power3.out'
      }, '-=1.8') // Start at same time as sauce rotation
      
      // 5. Spices (middle layer) adjusts into position
      .to(middleLayer, {
        opacity: 0.6,
        x: 0,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out'
      }, '-=1.0')
      
      // 6. Final zoom adjustment - settle to perfect framing
      .to(sceneRef.current, {
        scale: 1,
        duration: 1.0,
        ease: 'power2.inOut'
      }, '-=0.4')
      
      // 7. Show hero content container
      .to(heroContentRef.current, {
        opacity: 1,
        duration: 0.1
      }, '-=0.2');

    // Animate individual hero components with UNIQUE animations
    const headline = heroContentRef.current.querySelector('h1');
    const tagline = heroContentRef.current.querySelector('p');
    const socialProof = heroContentRef.current.querySelector('.flex.items-center.justify-center.gap-4');
    const buttons = heroContentRef.current.querySelectorAll('.flex.flex-col.sm\\:flex-row button');
    const scrollIndicator = heroContentRef.current.querySelector('.animate-bounce');

    // HEADLINE - 3D Rotation with scale (dramatic entrance)
    if (headline) {
      gsap.fromTo(headline,
        { 
          opacity: 0, 
          y: 60,
          rotationX: -25,
          rotationY: 10,
          scale: 0.85,
          transformPerspective: 1000
        },
        { 
          opacity: 1, 
          y: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          duration: 1.2,
          ease: 'back.out(1.4)',
          delay: 5.0 // Adjusted for new timing
        }
      );
    }

    // TAGLINE - Slide from left with fade
    if (tagline) {
      gsap.fromTo(tagline,
        { opacity: 0, x: -50, y: 0 },
        { 
          opacity: 1, 
          x: 0,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: 5.4
        }
      );
    }

    // SOCIAL PROOF - Pop in with bounce (scale + rotate)
    if (socialProof) {
      gsap.fromTo(socialProof,
        { opacity: 0, scale: 0.3, rotation: -10 },
        { 
          opacity: 1, 
          scale: 1,
          rotation: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.6)',
          delay: 5.7
        }
      );
    }

    // BUTTONS - Staggered from bottom with individual rotations
    if (buttons.length > 0) {
      buttons.forEach((button, index) => {
        gsap.fromTo(button,
          { 
            opacity: 0, 
            y: 40,
            rotation: index === 0 ? -5 : 5,
            scale: 0.9
          },
          { 
            opacity: 1, 
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.5)',
            delay: 6.0 + (index * 0.15)
          }
        );
      });
    }

    // SCROLL INDICATOR - Fade in from top (delayed, after everything loads)
    if (scrollIndicator) {
      gsap.fromTo(scrollIndicator,
        { opacity: 0, y: -30, scale: 0.8 },
        { 
          opacity: 0.5, 
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          delay: 6.7
        }
      );
    }

  }, { dependencies: [introComplete], scope: heroContentRef });

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Intro Animation - Plays on load, removed after completion */}
      {!introComplete && (
        <IntroAnimation onComplete={() => setIntroComplete(true)} />
      )}

      {/* Parallax Background Scene - with zoom animation wrapper */}
      <div ref={sceneRef} className="absolute inset-0 w-full h-full">
        <ParallaxScene />
      </div>

      {/* Smoke Video Effect - Looping overlay */}
      {introComplete && (
        <div className="absolute inset-0 z-[6] pointer-events-none mix-blend-screen opacity-20">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            style={{ 
              filter: 'contrast(1.2) brightness(0.8)'
            }}
            onLoadedMetadata={(e) => {
              const video = e.currentTarget;
              video.playbackRate = 0.9; // Slow down for smooth effect
            }}
          >
            <source src="/smoke.mp4" type="video/mp4" />
          </video>
        </div>
      )}

      

      {/* Hero Content Overlay - Hidden during intro */}
      {introComplete && (
        <div 
          ref={heroContentRef}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4 sm:px-8"
        >
          <div className="text-center max-w-7xl mx-auto">
            

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter text-white mb-6 font-display px-4">
              HEAT THAT <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f94306] to-orange-400">
                HURTS SO GOOD
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-gray-400 max-w-md mx-auto leading-relaxed mb-10 font-display px-4">
              Hand-crafted habanero blend for the brave. A vibrant dance of organic peppers and citrus zest that wakes up your soul.
            </p>

            {/* Social Proof */}
            <div className="flex items-center justify-center gap-4 text-white/60 text-xs sm:text-sm mb-10 px-4">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-700 border-2 border-[#23140f] overflow-hidden">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="User avatar 1" 
                    src="https://i.pravatar.cc/150?img=1"
                  />
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-700 border-2 border-[#23140f] overflow-hidden">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="User avatar 2" 
                    src="https://i.pravatar.cc/150?img=2"
                  />
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-700 border-2 border-[#23140f] overflow-hidden">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="User avatar 3" 
                    src="https://i.pravatar.cc/150?img=3"
                  />
                </div>
              </div>
              <span>Loved by 10k+ spicy fans</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
              <button className="px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-[#f94306] to-orange-600 text-white font-bold text-sm sm:text-base tracking-wide rounded-full shadow-[0_0_15px_rgba(249,67,6,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(249,67,6,0.6)] w-full sm:w-auto sm:min-w-[220px] uppercase font-display">
                Explore Collection
              </button>
              
              <button className="px-8 sm:px-10 py-3 sm:py-4 bg-[#3a2c27] hover:bg-[#4a3a34] text-white font-bold text-sm sm:text-base tracking-wide rounded-full transition-all duration-300 w-full sm:w-auto sm:min-w-[220px] uppercase font-display">
                Our Story
              </button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50 hidden sm:flex">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">Explore</span>
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      )}
    </section>
  );
}
