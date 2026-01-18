'use client';

import { motion } from 'framer-motion';
import { Flame, Droplet, Zap, ShoppingCart } from 'lucide-react';

const products = [
  {
    name: "Original Zest",
    tagline: "The Classic Heat",
    scoville: "50,000 SHU",
    price: "$14.99",
    description: "Our signature blend of habaneros and ghost peppers with a citrus kick.",
    icon: <Flame className="w-6 h-6" />,
    color: "#f94306",
    image: "/product-original.jpg",
  },
  {
    name: "Lime Inferno",
    tagline: "Citrus Meets Fire",
    scoville: "35,000 SHU",
    price: "$14.99",
    description: "Extra lime zest for those who love bright, tangy heat.",
    icon: <Droplet className="w-6 h-6" />,
    color: "#ccff00",
    image: "/product-lime.jpg",
  },
  {
    name: "Ghost Reaper",
    tagline: "For The Fearless",
    scoville: "850,000 SHU",
    price: "$16.99",
    description: "Carolina Reaper and Ghost Pepper fusion. Not for the faint of heart.",
    icon: <Zap className="w-6 h-6" />,
    color: "#ff2d2d",
    image: "/product-reaper.jpg",
  },
];

export default function ProductShowcase() {
  return (
    <section id="shop" className="relative bg-gradient-to-b from-[#0f0805] to-[#1a0f0b] py-24 px-4">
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
            Choose Your Heat Level
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From everyday heat to extreme fire, we've got a sauce for every palate
          </motion.p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="group relative bg-gradient-to-br from-[#23140f] to-[#1a0f0b] rounded-3xl overflow-hidden border-2 border-white/10 hover:border-[#f94306]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#f94306]/20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Product Image */}
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#23140f] via-[#23140f]/50 to-transparent" />
                
                {/* Scoville Badge */}
                <div 
                  className="absolute top-4 right-4 px-4 py-2 rounded-full font-black text-xs backdrop-blur-md border-2"
                  style={{
                    backgroundColor: `${product.color}20`,
                    borderColor: product.color,
                    color: product.color,
                    boxShadow: `0 0 20px ${product.color}40`,
                  }}
                >
                  {product.scoville}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-8">
                {/* Icon */}
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{
                    backgroundColor: `${product.color}20`,
                    color: product.color,
                    border: `2px solid ${product.color}40`,
                  }}
                >
                  {product.icon}
                </div>

                {/* Name & Tagline */}
                <h3 className="text-2xl font-black text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#f94306] group-hover:to-[#ffa500] group-hover:bg-clip-text transition-all">
                  {product.name}
                </h3>
                <p className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: product.color }}>
                  {product.tagline}
                </p>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                  {product.description}
                </p>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-white">{product.price}</span>
                  <button 
                    className="px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 transition-all hover:scale-105"
                    style={{
                      backgroundColor: product.color,
                      color: '#fff',
                      boxShadow: `0 0 20px ${product.color}60`,
                    }}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bundle CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="inline-block bg-gradient-to-br from-[#2a1c17] to-[#1f1410] rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-black text-white mb-3">Try All Three & Save 20%</h3>
            <p className="text-gray-400 mb-6">Get the complete heat experience with our variety pack</p>
            <button className="px-10 py-4 bg-gradient-to-r from-[#f94306] to-orange-600 text-white font-bold rounded-full shadow-[0_0_25px_rgba(249,67,6,0.5)] hover:scale-105 transition-all">
              Get Bundle - $39.99
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
