'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 800) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            className="group flex items-center gap-3 bg-[#f94306] text-white pl-5 pr-6 py-4 rounded-full shadow-[0_10px_40px_rgba(249,67,6,0.5)] hover:bg-[#ff551e] transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ccff00]"></span>
              </span>
            </div>
            <div className="flex flex-col items-start text-left leading-none">
              <span className="text-[10px] font-medium text-white/80 uppercase tracking-wide">Limited Stock</span>
              <span className="text-base font-bold">Add to Cart - $14.99</span>
            </div>
            <Flame className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
