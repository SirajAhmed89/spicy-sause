'use client';

import ThreeDImageRing from './lightswind/3d-image-ring';
import { motion } from 'framer-motion';

/**
 * ZestInAction Component
 * 
 * Features section with 3D rotating image ring showcasing the sauce in action
 */

const recipes = [
  '/recipe-pizza.jpg',
  '/recipe-tacos.jpg',
  '/recipe-burger.jpg',
  '/recipe-ramen.jpg',
  '/recipe-wings.jpg',
  '/recipe-pasta.jpg',
];

export default function ZestInAction() {
  return (
    <section className="bg-[#1a0f0b] py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        {/* <div className="mb-16 text-center">
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">
            What's Inside the Bottle?
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We don't hide behind extracts. Every drop is natural, potent, and packed with flavor.
          </p>
        </div> */}

        {/* Feature Cards */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24"> */}
          {/* Card 1 */}
          {/* <div className="group relative bg-[#2a1c17] rounded-3xl p-8 hover:bg-[#3a2620] transition-colors border border-white/5">
            <div className="w-12 h-12 rounded-full bg-[#f94306]/20 flex items-center justify-center mb-6 text-[#f94306] group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z"/>
              </svg>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Ghost Pepper Heat</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              A precise blend of Ghost Peppers and Red Habaneros delivers a sting that builds slowly and lingers long.
            </p>
          </div> */}

          {/* Card 2 */}
          {/* <div className="group relative bg-[#2a1c17] rounded-3xl p-8 hover:bg-[#3a2620] transition-colors border border-white/5">
            <div className="w-12 h-12 rounded-full bg-[#ccff00]/20 flex items-center justify-center mb-6 text-[#ccff00] group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Zesty Lime Kick</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Freshly squeezed organic lime juice cuts through the heat, providing a bright, citrusy finish.
            </p>
          </div> */}

          {/* Card 3 */}
          {/* <div className="group relative bg-[#2a1c17] rounded-3xl p-8 hover:bg-[#3a2620] transition-colors border border-white/5">
            <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mb-6 text-orange-500 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.5 3.5L18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM19 19c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z"/>
              </svg>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">No Artificial Preservatives</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Just vinegar, salt, and spices. Pure, unadulterated flavor that respects the ingredients.
            </p>
          </div> */}
        {/* </div> */}

        {/* Zest in Action - 3D Image Ring */}
        <div className="">
          <div className="text-center mb-8">
            <motion.h3 
              className="text-3xl md:text-5xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Zest in Action
            </motion.h3>
            <motion.p 
              className="text-gray-400 max-w-xl mx-auto text-base md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Drag to explore our sauce paired with your favorite dishes
            </motion.p>
          </div>

          {/* 3D Image Ring Container */}
          <motion.div 
            className="w-full h-[500px] md:h-[700px] relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <ThreeDImageRing
              images={recipes}
              width={350}
              perspective={1800}
              imageDistance={550}
              initialRotation={0}
              animationDuration={1.2}
              staggerDelay={0.12}
              hoverOpacity={0.3}
              backgroundColor="transparent"
              draggable={true}
              autoRotate={true}
              autoRotateSpeed={15}
              mobileBreakpoint={768}
              mobileScaleFactor={0.65}
              inertiaPower={0.8}
              inertiaTimeConstant={400}
              inertiaVelocityMultiplier={15}
              imageClassName="rounded-2xl shadow-2xl border-2 border-white/10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
