"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import ScrollFlipCard from "./ScrollFlipCard";

export default function WhoWeAre() {
  const containerRef = useRef(null);

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative h-[400vh]"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 w-full">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center md:text-left"
          >
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
              <span className="w-12 h-px bg-accent/50 group-hover:w-16 transition-all duration-300"></span>
              <span className="text-accent text-sm font-bold tracking-[0.2em] uppercase">
                Who We Are
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tight">
              Who We Are
            </h2>
          </motion.div>

          {/* Scroll Flip Card Effect Driven by Section Scroll */}
          <ScrollFlipCard sectionRef={containerRef} />
        </div>
      </div>
    </section>
  );
}
