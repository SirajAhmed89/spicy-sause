"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { cn } from "../../lib/utils";
import { Card, CardContent } from "./card";
import { Flame, Leaf, Award, Rocket } from "lucide-react";
import Image from "next/image";

export interface TimelineEvent {
  id?: string;
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
  color?: string;
}

export interface ScrollTimelineProps {
  events?: TimelineEvent[];
  title?: string;
  subtitle?: string;
  className?: string;
}

const DEFAULT_EVENTS: TimelineEvent[] = [
  {
    year: "2019",
    title: "The First Batch",
    subtitle: "Where Fire Meets Flavor",
    description: "Born in a small kitchen with a passion for heat. We experimented with dozens of pepper varieties until we found the perfect blend of habaneros, ghost peppers, and citrus that would become our signature Zest.",
    icon: <Flame className="h-7 w-7" />,
    color: "#ff2d2d",
    image: "/timeline-first-batch.jpg",
  },
  {
    year: "2021",
    title: "Organic Certification",
    subtitle: "Pure Heat, No Compromise",
    description: "Achieved USDA Organic certification. Every pepper, every ingredient sourced from sustainable farms. We believe the best heat comes from the purest ingredients, grown with respect for the earth.",
    icon: <Leaf className="h-7 w-7" />,
    color: "#ccff00",
    image: "/timeline-organic.jpg",
  },
  {
    year: "2023",
    title: "Award Winning Recipe",
    subtitle: "Recognized Excellence",
    description: "Won Gold at the National Fiery Foods Show. Our unique fermentation process and balanced heat profile caught the attention of spice enthusiasts worldwide. The secret? Time, patience, and a lot of love.",
    icon: <Award className="h-7 w-7" />,
    color: "#ffa500",
    image: "/timeline-award.jpg",
  },
  {
    year: "2024",
    title: "Global Expansion",
    subtitle: "Spreading The Heat",
    description: "Now available in over 500 stores across North America. From farmers markets to gourmet shops, Zest Hot Sauce is bringing authentic, craft heat to tables everywhere. The journey continues.",
    icon: <Rocket className="h-7 w-7" />,
    color: "#ff6b35",
    image: "/timeline-expansion.jpg",
  },
];

export const ScrollTimeline = ({
  events = DEFAULT_EVENTS,
  title = "Our Fiery Journey",
  subtitle = "From kitchen experiments to award-winning heat",
  className = "",
}: ScrollTimelineProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const progressHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const newIndex = Math.floor(v * events.length);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < events.length) {
        setActiveIndex(newIndex);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, events.length, activeIndex]);

  return (
    <div
      ref={scrollRef}
      className={cn(
        "relative min-h-screen w-full overflow-hidden py-20",
        className
      )}
    >
      {/* Header */}
      <div className="text-center py-16 px-4">
        <motion.h2 
          className="text-5xl md:text-7xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#ff2d2d] via-[#ff6b35] to-[#ffa500] font-display"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h2>
        <motion.p 
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-display"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 pb-24">
        <div className="relative mx-auto">
          {/* Background line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#3a2c27] via-[#4a3a34] to-[#3a2c27] z-10" />

          {/* Animated progress line with fire gradient */}
          <motion.div
            className="absolute top-0 z-20 left-1/2 -translate-x-1/2"
            style={{
              height: progressHeight,
              width: "3px",
              background: "linear-gradient(to bottom, #ff2d2d, #ff6b35, #ffa500, #ccff00)",
              boxShadow: "0 0 20px rgba(255, 107, 53, 0.8), 0 0 40px rgba(255, 45, 45, 0.5)",
              borderRadius: "9999px",
            }}
          />

          {/* Traveling flame comet */}
          <motion.div
            className="absolute z-30"
            style={{
              top: progressHeight,
              left: "50%",
              translateX: "-50%",
              translateY: "-50%",
            }}
          >
            <motion.div
              className="w-8 h-8 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,45,45,1) 0%, rgba(255,107,53,0.8) 40%, rgba(255,165,0,0) 70%)",
                boxShadow: "0 0 25px 8px rgba(255, 45, 45, 0.9), 0 0 40px 15px rgba(255, 107, 53, 0.6), 0 0 60px 25px rgba(255, 165, 0, 0.3)",
              }}
              animate={{
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          {/* Timeline events */}
          <div className="relative z-20">
            {events.map((event, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={event.id || index}
                  className="relative flex items-center mb-32 last:mb-0"
                >
                  {/* Center dot with icon */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-40">
                    <motion.div
                      className="w-20 h-20 rounded-full border-4 flex items-center justify-center"
                      style={{
                        backgroundColor: index <= activeIndex ? event.color : "#23140f",
                        borderColor: "#23140f",
                        boxShadow: index <= activeIndex ? `0 0 30px ${event.color}` : "none",
                        color: index <= activeIndex ? "#000" : "#666",
                      }}
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: false, margin: "-100px" }}
                      transition={{ 
                        duration: 0.6, 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 200
                      }}
                    >
                      <div className="filter drop-shadow-lg">
                        {event.icon}
                      </div>
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div
                    className={cn(
                      "w-full lg:w-[calc(50%-60px)]",
                      isLeft ? "lg:mr-auto lg:pr-12" : "lg:ml-auto lg:pl-12"
                    )}
                    initial={{ 
                      opacity: 0, 
                      x: isLeft ? -100 : 100,
                      scale: 0.9
                    }}
                    whileInView={{ 
                      opacity: 1, 
                      x: 0,
                      scale: 1
                    }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ 
                      duration: 0.7, 
                      delay: index * 0.15,
                      ease: [0.25, 0.1, 0.25, 1.0]
                    }}
                  >
                    <Card className="bg-gradient-to-br from-[#23140f] to-[#1a0f0b] border-2 border-[#3a2c27] backdrop-blur-sm hover:border-[#ff6b35]/50 transition-all duration-500 overflow-hidden group shadow-2xl">
                      <CardContent className="p-0">
                        {/* Image section with overlay */}
                        {event.image && (
                          <div className="relative h-56 w-full overflow-hidden">
                            <Image
                              src={event.image}
                              alt={event.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-700"
                              unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#23140f] via-[#23140f]/50 to-transparent" />
                            
                            {/* Year badge on image */}
                            <div 
                              className="absolute top-4 right-4 px-4 py-2 rounded-full font-black text-sm backdrop-blur-md border-2"
                              style={{
                                backgroundColor: `${event.color}20`,
                                borderColor: event.color,
                                color: event.color,
                                boxShadow: `0 0 20px ${event.color}40`,
                              }}
                            >
                              {event.year}
                            </div>
                          </div>
                        )}
                        
                        <div className="p-8">
                          {/* Icon and subtitle */}
                          <div className="flex items-center gap-3 mb-4">
                            <motion.div
                              className="p-3 rounded-xl backdrop-blur-sm"
                              style={{
                                backgroundColor: `${event.color}20`,
                                color: event.color,
                                border: `2px solid ${event.color}40`,
                              }}
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              transition={{ type: "spring", stiffness: 400 }}
                            >
                              {event.icon}
                            </motion.div>
                            {event.subtitle && (
                              <span
                                className="text-sm font-bold tracking-wider uppercase"
                                style={{ color: event.color }}
                              >
                                {event.subtitle}
                              </span>
                            )}
                          </div>

                          {/* Title */}
                          <h3 className="text-3xl font-black mb-4 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#ff2d2d] group-hover:to-[#ffa500] group-hover:bg-clip-text transition-all duration-300 font-display">
                            {event.title}
                          </h3>

                          {/* Description */}
                          <p className="text-gray-300 leading-relaxed text-base font-display">
                            {event.description}
                          </p>

                          {/* Decorative flame accent */}
                          <div className="mt-6 flex items-center gap-2 opacity-50">
                            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#ff6b35] to-transparent" />
                            <Flame className="h-4 w-4 text-[#ff6b35]" />
                            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#ff6b35] to-transparent" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
};
