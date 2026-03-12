"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";

const services = [
  {
    title: "Digital experiences your users love to use.",
    description:
      "Get access to embedded insurance and prevention products when your need for them is realized. A simple one-click purchase integrated into the journey of your trusted partner.",
  },
  {
    title: "Technology solutions built to scale with your business.",
    description:
      "We build scalable digital systems and robust platforms that help your business grow with speed, reliability, and long-term flexibility.",
  },
  {
    title: "Custom digital solutions for diverse industries.",
    description:
      "From enterprise tools to customer-facing products, we create tailored digital experiences that match your workflows, goals, and users.",
  },
  {
    title: "From idea to launch—and beyond.",
    description:
      "We support your product journey from strategy and design to development, launch, optimization, and continuous improvement.",
  },
];

export default function ServicesDetail() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Map progress (0-1) to discrete steps (0-3) for 4 services
  const progress = useTransform(scrollYProgress, [0, 1], [0, 3]);

  useMotionValueEvent(progress, "change", (latest) => {
    const next = Math.max(0, Math.min(3, Math.round(latest)));
    setActiveIndex(next);
  });

  return (
    <section 
      id="services"
      ref={sectionRef} 
      className="relative h-[400vh] bg-[#03030b] text-white"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1450px] px-6 md:px-10 xl:px-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <LeftStack progress={progress} />
            <RightContent activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
}

function LeftStack({ progress }) {
  // Strength mapping for each plate based on progress
  // Higher strength = active cyan state
  const level0 = useTransform(progress, [0, 0.8, 1], [1, 0.45, 0.16]);
  const level1 = useTransform(progress, [0, 1, 1.8, 2], [0.16, 1, 0.45, 0.16]);
  const level2 = useTransform(progress, [1, 2, 2.8, 3], [0.16, 1, 0.45, 0.16]);
  const level3 = useTransform(progress, [2, 3], [0.16, 1]);

  return (
    <div className="relative flex min-h-[540px] items-center justify-center lg:min-h-[640px]">
      <div className="relative h-[460px] w-full max-w-[760px] md:h-[520px] lg:h-[560px]">
        {/* Glow Background */}
        <div className="absolute inset-0 rounded-[40px] bg-[radial-gradient(circle_at_38%_32%,rgba(0,220,255,0.08),transparent_42%),radial-gradient(circle_at_55%_55%,rgba(0,180,255,0.06),transparent_50%)] blur-3xl" />

        <Plate
          strength={level0}
          top="0px"
          left="40px"
          width="100%"
          maxWidth="620px"
          height="220px"
          z="40"
          dot
        />

        <Plate
          strength={level1}
          top="118px"
          left="8px"
          width="100%"
          maxWidth="610px"
          height="215px"
          z="30"
        />

        <Plate
          strength={level2}
          top="208px"
          left="10px"
          width="100%"
          maxWidth="605px"
          height="212px"
          z="20"
        />

        <Plate
          strength={level3}
          top="296px"
          left="12px"
          width="100%"
          maxWidth="600px"
          height="208px"
          z="10"
        />
      </div>
    </div>
  );
}

function Plate({ strength, top, left, width, maxWidth, height, z, dot = false }) {
  // Use springs for smooth color transitions
  const smoothStrength = useSpring(strength, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const cyanOpacity = useTransform(smoothStrength, [0.16, 1], [0.04, 1]);
  const darkOpacity = useTransform(smoothStrength, [0.16, 1], [0.92, 0.12]);
  const borderOpacity = useTransform(smoothStrength, [0.16, 1], [0.08, 0.34]);
  const glowOpacity = useTransform(smoothStrength, [0.16, 1], [0.04, 0.28]);
  const topLightOpacity = useTransform(smoothStrength, [0.16, 1], [0.03, 0.16]);

  return (
    <motion.div
      style={{
        top,
        left,
        width,
        maxWidth,
        height,
        zIndex: Number(z),
        rotate: -24,
      }}
      className="absolute rounded-[34px]"
    >
      {/* Bloom Glow */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute inset-x-0 -inset-y-4 rounded-[34px] bg-cyan-300/40 blur-2xl"
      />

      {/* Active Cyan Fill */}
      <motion.div
        style={{ opacity: cyanOpacity }}
        className="absolute inset-0 rounded-[34px] bg-[linear-gradient(180deg,rgba(58,232,255,1)_0%,rgba(29,210,255,0.98)_55%,rgba(0,184,244,0.95)_100%)] shadow-[0_20px_40px_rgba(0,210,255,0.4)]"
      />

      {/* Inactive Dark Fill */}
      <motion.div
        style={{ opacity: darkOpacity }}
        className="absolute inset-0 rounded-[34px] bg-[linear-gradient(180deg,rgba(27,31,36,0.92)_0%,rgba(23,26,30,0.95)_50%,rgba(19,22,26,0.98)_100%)]"
      />

      {/* Surface Reflection Light */}
      <motion.div
        style={{ opacity: topLightOpacity }}
        className="absolute left-[7%] right-[7%] top-[8%] h-[26%] rounded-full bg-white blur-2xl"
      />

      {/* Border Highlight */}
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute inset-0 rounded-[34px] border border-cyan-200/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
      />

      {/* Depth Shadow */}
      <div className="absolute inset-0 rounded-[34px] shadow-[0_10px_40px_rgba(0,0,0,0.4)]" />

      {/* Bottom Soft Glow/Shadow */}
      <div className="absolute inset-x-[4%] bottom-[4%] h-[18%] rounded-full bg-black/40 blur-2xl" />

      {/* Active Indicator Dot */}
      {dot && (
        <motion.div 
           style={{ opacity: cyanOpacity }}
           className="absolute left-[47%] top-[72%] h-4 w-4 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.95)]" 
        />
      )}
    </motion.div>
  );
}

function RightContent({ activeIndex }) {
  const item = services[activeIndex];

  return (
    <div className="flex min-h-[540px] items-center lg:min-h-[640px]">
      <div className="w-full max-w-[520px]">
        {/* Instant switch (no Framer Motion transitions as requested) */}
        <h2 className="text-[52px] font-semibold leading-[1.08] tracking-[-0.05em] text-white md:text-[64px] xl:text-[68px]">
          {item.title}
        </h2>

        <div className="my-8 h-px w-full bg-white/10" />

        <p className="max-w-[500px] text-[18px] leading-[1.7] text-white/55 md:text-[19px]">
          {item.description}
        </p>
      </div>
    </div>
  );
}
