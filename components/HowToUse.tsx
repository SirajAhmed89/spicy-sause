'use client';

import { motion } from 'framer-motion';
import { Utensils, Droplets, ThermometerSun, Heart } from 'lucide-react';

const steps = [
  {
    icon: <Droplets className="w-8 h-8" />,
    title: "Start Small",
    description: "Add a few drops to your dish. Our sauce is potent—a little goes a long way.",
    color: "#ccff00",
  },
  {
    icon: <Utensils className="w-8 h-8" />,
    title: "Mix It In",
    description: "Stir well to distribute the heat evenly. Perfect for marinades, dressings, and sauces.",
    color: "#ffa500",
  },
  {
    icon: <ThermometerSun className="w-8 h-8" />,
    title: "Feel The Heat",
    description: "The burn builds gradually. Wait 30 seconds to feel the full effect before adding more.",
    color: "#f94306",
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Enjoy Responsibly",
    description: "Keep dairy nearby. Milk, yogurt, or ice cream are your best friends if it gets too hot.",
    color: "#ff2d2d",
  },
];

export default function HowToUse() {
  return (
    <section className="relative bg-gradient-to-b from-[#1a0f0b] to-[#0f0805] py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-6xl font-black mb-4 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            How to Use Zest & Sting
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Master the art of heat with these simple guidelines
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-[#f94306] to-orange-600 flex items-center justify-center text-white font-black text-xl shadow-lg z-10">
                {index + 1}
              </div>

              {/* Card */}
              <div className="bg-gradient-to-br from-[#2a1c17] to-[#1f1410] rounded-3xl p-8 pt-12 border border-white/10 hover:border-[#f94306]/30 transition-all duration-300 h-full hover:shadow-2xl hover:shadow-[#f94306]/10">
                {/* Icon */}
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{
                    backgroundColor: `${step.color}20`,
                    color: step.color,
                    border: `2px solid ${step.color}40`,
                  }}
                >
                  {step.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-black text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#f94306] group-hover:to-[#ffa500] group-hover:bg-clip-text transition-all">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Warning Banner */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-[#f94306]/10 to-orange-600/10 border-2 border-[#f94306]/30 rounded-3xl p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <ThermometerSun className="w-8 h-8 text-[#f94306]" />
            <h3 className="text-2xl font-black text-white">Heat Warning</h3>
          </div>
          <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Our sauces contain extremely hot peppers. Avoid contact with eyes and sensitive skin. 
            Wash hands thoroughly after handling. Keep out of reach of children. 
            Not recommended for those with heart conditions or sensitivity to spicy foods.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
