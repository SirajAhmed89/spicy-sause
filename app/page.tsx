'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Inside from '@/components/Inside';
import ZestInAction from '@/components/ZestInAction';
import ProductShowcase from '@/components/ProductShowcase';
import HowToUse from '@/components/HowToUse';
import { ScrollTimeline } from '@/components/lightswind/scroll-timeline';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

export default function Home() {
  // Force scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-black min-h-screen">
      {/* Floating Navigation Header */}
      <Header />

      {/* Floating CTA Button */}
      <FloatingCTA />

      {/* Hero Section with Intro Animation & Parallax */}
      <div className="relative">
        <Hero />
        
      </div>

      {/* Inside Section - What's in the bottle */}
      <section id="story" className="relative bg-gradient-to-b from-[#0f0805] to-[#1a0f0b] py-20">
        <Inside />
      </section>
      
      {/* Zest in Action Section */}
      <section id="recipes" className="relative bg-[#1a0f0b]">
        <ZestInAction />
      </section>

      {/* Product Showcase Section */}
      <ProductShowcase />

      {/* How to Use Section */}
      <HowToUse />

      {/* Timeline Section - Our Journey */}
      <section className="relative bg-gradient-to-b from-[#1a0f0b] to-black">
        <ScrollTimeline 
          title="Our Fiery Journey"
          subtitle="From kitchen experiments to award-winning heat"
        />
      </section>

      {/* Testimonials Section */}
      <Testimonials />
      
      {/* Footer with curved separator */}
      <div className="relative">
        
        <Footer />
      </div>
    </main>
  );
}
