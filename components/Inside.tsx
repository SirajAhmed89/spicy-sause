'use client';

import { motion } from 'framer-motion';

function Inside() {
  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-20 text-center">
        <motion.h2 
          className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          What's Inside the Bottle?
        </motion.h2>
        <motion.p 
          className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We don't hide behind extracts. Every drop is natural, potent, and
          packed with flavor.
        </motion.p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {/* Card 1 - Ghost Pepper */}
        <motion.div 
          className="group relative bg-gradient-to-br from-[#2a1c17] to-[#1f1410] rounded-3xl p-10 hover:from-[#3a2620] hover:to-[#2a1c17] transition-all duration-300 border border-white/10 hover:border-[#f94306]/30 hover:shadow-2xl hover:shadow-[#f94306]/10 hover:-translate-y-1"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="w-16 h-16 rounded-2xl bg-[#f94306]/20 flex items-center justify-center mb-8 text-[#f94306] group-hover:scale-110 group-hover:bg-[#f94306]/30 transition-all duration-300">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#f94306] transition-colors">
            Ghost Pepper Heat
          </h3>
          <p className="text-base text-gray-400 leading-relaxed">
            A precise blend of Ghost Peppers and Red Habaneros delivers a sting
            that builds slowly and lingers long.
          </p>
        </motion.div>

        {/* Card 2 - Lime */}
        <motion.div 
          className="group relative bg-gradient-to-br from-[#2a1c17] to-[#1f1410] rounded-3xl p-10 hover:from-[#3a2620] hover:to-[#2a1c17] transition-all duration-300 border border-white/10 hover:border-[#ccff00]/30 hover:shadow-2xl hover:shadow-[#ccff00]/10 hover:-translate-y-1"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="w-16 h-16 rounded-2xl bg-[#ccff00]/20 flex items-center justify-center mb-8 text-[#ccff00] group-hover:scale-110 group-hover:bg-[#ccff00]/30 transition-all duration-300">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#ccff00] transition-colors">
            Zesty Lime Kick
          </h3>
          <p className="text-base text-gray-400 leading-relaxed">
            Freshly squeezed organic lime juice cuts through the heat, providing
            a bright, citrusy finish.
          </p>
        </motion.div>

        {/* Card 3 - Natural */}
        <motion.div 
          className="group relative bg-gradient-to-br from-[#2a1c17] to-[#1f1410] rounded-3xl p-10 hover:from-[#3a2620] hover:to-[#2a1c17] transition-all duration-300 border border-white/10 hover:border-orange-500/30 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-8 text-orange-500 group-hover:scale-110 group-hover:bg-orange-500/30 transition-all duration-300">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.5 3.5L18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM19 19c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors">
            No Artificial Preservatives
          </h3>
          <p className="text-base text-gray-400 leading-relaxed">
            Just vinegar, salt, and spices. Pure, unadulterated flavor that
            respects the ingredients.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Inside;
