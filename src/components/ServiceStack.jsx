"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    id: 1,
    title: "Digital Experiences",
    desc: "We create engaging and intuitive digital experiences tailored to your audience.",
    color: "#00E0FF", // Cyan
  },
  {
    id: 2,
    title: "Technology Solutions",
    desc: "Technology solutions built to scale with your business and future-ready.",
    color: "#00E0FF",
  },
  {
    id: 3,
    title: "Custom Digital Solutions",
    desc: "Custom digital solutions for diverse industries with precision.",
    color: "#00E0FF",
  },
  {
    id: 4,
    title: "Idea to Launch",
    desc: "From idea to launch and beyond, we handle the entire process.",
    color: "#00E0FF",
  },
];

export default function ServiceStack() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section 
      ref={containerRef} 
      className="relative h-[400vh] bg-[#020202]"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-6 lg:px-20">
        <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: 3D Isometric Stack */}
          <div className="relative flex justify-center items-center h-[500px]">
            <div className="relative w-full max-w-[500px] aspect-square flex flex-col justify-center items-center gap-12">
              {services.map((service, index) => (
                <StackPlate 
                  key={service.id} 
                  index={index} 
                  total={services.length} 
                  progress={scrollYProgress} 
                  color={service.color}
                />
              ))}
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="relative h-[300px]">
            {services.map((service, index) => (
              <ServiceText 
                key={service.id} 
                service={service} 
                index={index} 
                total={services.length} 
                progress={scrollYProgress} 
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

function StackPlate({ index, total, progress, color }) {
  // Each plate has a 0.25 range in the 0-1 progress
  const start = index / total;
  const end = (index + 1) / total;
  
  // Fill progress for this specific plate
  const fillProgress = useTransform(progress, [start, end], [0, 1]);
  
  // Use a spring for smooth liquid fill
  const liquidHeight = useSpring(useTransform(fillProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 100,
    damping: 30
  });

  return (
    <div 
      className="relative w-full h-8"
      style={{
        transform: `rotateX(60deg) rotateZ(-35deg)`, // Adjusted to match photos
        transformStyle: "preserve-3d",
      }}
    >
      {/* Base Plate Container */}
      <div 
        className="absolute inset-0 rounded-[20px] bg-[#111111] border border-white/5 overflow-hidden"
        style={{
          transform: "translateZ(0px)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        }}
      >
        {/* Liquid Fill Element */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 bg-cyan-400"
          style={{ 
            height: liquidHeight,
            opacity: useTransform(fillProgress, [0, 0.1], [0, 1])
          }}
        />
        
        {/* Inner shadow/glass look */}
        <div className="absolute inset-0 rounded-[20px] bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      
      {/* Top Glass Surface */}
      <div 
        className="absolute inset-0 rounded-[20px] border border-white/10"
        style={{
          transform: "translateZ(10px)",
          background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%)",
        }}
      />

      {/* Side thickness */}
      <div 
        className="absolute inset-0 rounded-[20px] bg-black/60"
        style={{
          transform: "translateY(4px) translateZ(-2px)",
        }}
      />
    </div>
  );
}

function ServiceText({ service, index, total, progress }) {
  const start = index / total;
  const end = (index + 1) / total;
  
  // Opacity and Y position based on scroll progress
  const opacity = useTransform(progress, 
    [start - 0.1, start, end, end + 0.1], 
    [0, 1, 1, 0]
  );
  const y = useTransform(progress, 
    [start - 0.1, start, end, end + 0.1], 
    [20, 0, 0, -20]
  );

  return (
    <motion.div 
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col justify-center"
    >
      <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
        {service.title}
      </h2>
      <div className="w-12 h-1 bg-cyan-400 mb-8" />
      <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
        {service.desc}
      </p>
    </motion.div>
  );
}
