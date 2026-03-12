"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

const slides = [
  {
    id: 1,
    label: "Driven by Creativity",
    title: "Driven by Creativity, Defined by Excellence",
    number: "04",
  },
  {
    id: 2,
    label: "Digital Experiences",
    title: "Crafting Digital Experiences Tailored to Your Audience",
    number: "03",
  },
  {
    id: 3,
    label: "Your Vision",
    title: "Your Vision, Our Expertise, Partner with Us",
    number: "02",
  },
  {
    id: 4,
    label: "Innovative Solutions",
    title: "Innovative Solutions and Timeless Design",
    number: "01",
  },
];

export default function ScrollFlipCard({ sectionRef }) {
  const containerHeight = 480;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Map progress (0-1) to rotation (0 to -270 for 4 faces)
  // We map 0 to 0.8 -> 0 to -270, and 0.8 to 1.0 -> stays at -270
  // This ensures the 4th slide is fully shown for the last 20% of the scroll height before unpinning.
  const rotateXRaw = useTransform(scrollYProgress, [0, 0.8], [0, -270]);
  
  // Add some spring physics for smoothness
  const rotateX = useSpring(rotateXRaw, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="w-full max-w-[1400px] mx-auto py-10">
      <div className="mb-6 text-[10px] uppercase tracking-[0.4em] text-white/30 flex items-center gap-3">
        <span className="w-8 h-px bg-white/20"></span>
        Scroll Down to Explore
      </div>

      <div
        className="relative w-full overflow-visible"
        style={{ 
          height: `${containerHeight}px`,
          perspective: "2000px" 
        }}
      >
        <motion.div
          style={{ 
            rotateX,
            transformStyle: "preserve-3d" 
          }}
          className="relative w-full h-full"
        >
          {/* Face 1: Front (0deg) */}
          <div
            className="absolute inset-0 border border-white/5 bg-[#05060f]"
            style={{
              transform: `rotateX(0deg) translateZ(${containerHeight / 2}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <CardContent slide={slides[0]} />
          </div>

          {/* Face 2: Bottom (+90deg) */}
          <div
            className="absolute inset-0 border border-white/5 bg-[#05060f]"
            style={{
              transform: `rotateX(90deg) translateZ(${containerHeight / 2}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <CardContent slide={slides[1]} />
          </div>

          {/* Face 3: Back (180deg) */}
          <div
            className="absolute inset-0 border border-white/5 bg-[#05060f]"
            style={{
              transform: `rotateX(180deg) translateZ(${containerHeight / 2}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <CardContent slide={slides[2]} />
          </div>

          {/* Face 4: Top (270deg) */}
          <div
            className="absolute inset-0 border border-white/5 bg-[#05060f]"
            style={{
              transform: `rotateX(270deg) translateZ(${containerHeight / 2}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <CardContent slide={slides[3]} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function CardContent({ slide }) {
  return (
    <div className="relative h-full w-full overflow-hidden px-10 py-12 md:px-20 md:py-20 flex flex-col justify-center">
      {/* Premium UI Grid Lines */}
      {/* Horizontal lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/4 left-0 w-full h-px bg-white/3" />
      <div className="absolute top-3/4 left-0 w-full h-px bg-white/3" />

      {/* Vertical lines */}
      <div className="absolute top-0 left-0 w-px h-full bg-linear-to-b from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 right-0 w-px h-full bg-linear-to-b from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 left-[15%] w-px h-full bg-white/3" />
      <div className="absolute top-0 right-[15%] w-px h-full bg-white/3" />

      {/* Crosshair accents at corners */}
      <div className="absolute top-4 left-4 w-4 h-4 text-white/20 select-none pointer-events-none">+</div>
      <div className="absolute top-4 right-4 w-4 h-4 text-white/20 select-none pointer-events-none">+</div>
      <div className="absolute bottom-4 left-4 w-4 h-4 text-white/20 select-none pointer-events-none">+</div>
      <div className="absolute bottom-4 right-4 w-4 h-4 text-white/20 select-none pointer-events-none">+</div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.4fr_0.6fr] items-center gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.6)]" />
            <p className="text-lime-400 font-medium tracking-wide uppercase text-sm md:text-base">
              {slide.label}
            </p>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight text-white max-w-[800px]">
            {slide.title}
          </h2>
        </div>

        <div className="hidden md:flex justify-end pr-8">
          <div
            className="text-[240px] font-black leading-none select-none pointer-events-none text-white outline-text opacity-10"
            style={{
              WebkitTextStroke: "1px rgba(255,255,255,0.2)",
              color: "transparent"
            }}
          >
            {slide.number}
          </div>
        </div>
      </div>
      
      {/* Visual background details */}
      <div className="absolute inset-0 bg-linear-to-br from-lime-500/3 to-transparent pointer-events-none" />
    </div>
  );
}
