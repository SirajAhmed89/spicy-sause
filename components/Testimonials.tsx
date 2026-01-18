'use client';

import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Marcus Chen",
    role: "Food Blogger",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    text: "This isn't just hot sauce—it's an experience. The perfect balance of heat and flavor that doesn't overpower your food. I put it on everything now!",
  },
  {
    name: "Sarah Martinez",
    role: "Chef",
    image: "https://i.pravatar.cc/150?img=45",
    rating: 5,
    text: "As a professional chef, I'm picky about my ingredients. Zest & Sting uses only the finest organic peppers. The fermentation process creates incredible depth.",
  },
  {
    name: "James Wilson",
    role: "Spice Enthusiast",
    image: "https://i.pravatar.cc/150?img=33",
    rating: 5,
    text: "I've tried hundreds of hot sauces, and this is in my top 3. The ghost pepper heat builds slowly, and the lime finish is genius. Absolutely addictive!",
  },
];

export default function Testimonials() {
  return (
    <section className="relative bg-gradient-to-b from-black to-[#0f0805] py-24 px-4 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f94306]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-6xl font-black mb-4 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What Heat Seekers Say
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Join thousands of spice lovers who've found their perfect heat
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-[#2a1c17] to-[#1f1410] rounded-3xl p-8 border border-white/10 hover:border-[#f94306]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#f94306]/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#f94306] text-[#f94306]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 leading-relaxed mb-8 text-base">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-[#f94306]/30"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div 
          className="mt-16 flex flex-wrap justify-center items-center gap-8 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-[#f94306] text-[#f94306]" />
            <span>4.9/5 Average Rating</span>
          </div>
          <div className="w-px h-6 bg-gray-700" />
          <span>10,000+ Happy Customers</span>
          <div className="w-px h-6 bg-gray-700" />
          <span>USDA Organic Certified</span>
        </motion.div>
      </div>
    </section>
  );
}
