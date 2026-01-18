'use client';

import { useState } from 'react';
import { Flame, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-6 inset-x-0 z-50 flex justify-center px-4">
      <div className="flex items-center justify-between p-2 pl-6 pr-2 bg-[#23140f]/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl max-w-4xl w-full">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-8">
          <Flame className="text-[#f94306] w-8 h-8" />
          <span className="font-bold text-xl tracking-tight text-white uppercase">Zest & Sting</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
          <button onClick={() => scrollToSection('shop')} className="hover:text-[#f94306] transition-colors cursor-pointer">Shop</button>
          <button onClick={() => scrollToSection('story')} className="hover:text-[#f94306] transition-colors cursor-pointer">Our Story</button>
          <button onClick={() => scrollToSection('recipes')} className="hover:text-[#f94306] transition-colors cursor-pointer">Recipes</button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Mobile Menu Toggle */}
          <button 
            className="bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition-colors md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Login Button */}
          <button className="bg-[#3a2c27] hover:bg-[#4a3a34] text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hidden sm:block">
            Login
          </button>

          {/* Shop Now Button */}
          <button className="bg-[#f94306] hover:bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(249,67,6,0.4)] transition-all hover:scale-105">
            <span>Shop Now</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="absolute top-20 left-4 right-4 bg-[#23140f]/95 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl p-6 md:hidden"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-4 text-white">
              <button onClick={() => scrollToSection('shop')} className="hover:text-[#f94306] transition-colors py-2 text-lg font-medium text-left">Shop</button>
              <button onClick={() => scrollToSection('story')} className="hover:text-[#f94306] transition-colors py-2 text-lg font-medium text-left">Our Story</button>
              <button onClick={() => scrollToSection('recipes')} className="hover:text-[#f94306] transition-colors py-2 text-lg font-medium text-left">Recipes</button>
              <div className="border-t border-white/10 pt-4 mt-2">
                <button className="w-full bg-[#3a2c27] hover:bg-[#4a3a34] text-white px-5 py-3 rounded-full text-sm font-bold transition-all">
                  Login
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
