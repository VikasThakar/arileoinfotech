"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const othersItems = [
  "Generic, Overused Layouts",
  "Cluttered & Outdated UI",
  "Slow & Unoptimized",
  "Limited Customization",
  "Short-Term Relevance",
];

const arileoItems = [
  "AI-Driven Design",
  "Premium, Minimal Aesthetic",
  "Performance Optimized",
  "Future-Proof Technology",
  "Unmatched Flexibility",
];

function PaperPlane({ className = "" }) {
  return (
    <svg
      viewBox="0 0 700 420"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id="bodyMain" x1="120" y1="300" x2="540" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ddd2bf" />
          <stop offset="0.45" stopColor="#f3eadb" />
          <stop offset="1" stopColor="#ece1ce" />
        </linearGradient>

        <linearGradient id="topWing" x1="270" y1="50" x2="340" y2="210" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f9f1e4" />
          <stop offset="1" stopColor="#e0cfaf" />
        </linearGradient>

        <linearGradient id="centerFold" x1="180" y1="285" x2="360" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c8ad70" />
          <stop offset="1" stopColor="#ead092" />
        </linearGradient>

        <filter id="planeShadow" x="-20%" y="-20%" width="160%" height="180%">
          <feDropShadow dx="0" dy="22" stdDeviation="18" floodColor="#000000" floodOpacity="0.5" />
        </filter>
      </defs>

      <g filter="url(#planeShadow)">
        {/* upper folded wing */}
        <path
          d="M235 248 L346 18 L398 176 Z"
          fill="url(#topWing)"
        />

        {/* main body */}
        <path
          d="M80 340 L346 18 L635 160 L485 184 Z"
          fill="url(#bodyMain)"
        />

        {/* center fold strip */}
        <path
          d="M100 334 L398 176 L346 138 Z"
          fill="url(#centerFold)"
          opacity="0.98"
        />

        {/* lower edge line */}
        <path
          d="M80 340 L398 176"
          stroke="#b39156"
          strokeWidth="3"
          strokeOpacity="0.55"
        />

        {/* tip highlight */}
        <path
          d="M82 338 L110 314"
          stroke="#fff8ef"
          strokeWidth="2"
          strokeOpacity="0.7"
        />

        {/* subtle top highlight */}
        <path
          d="M252 55 L385 173"
          stroke="#fff8ef"
          strokeWidth="2"
          strokeOpacity="0.28"
        />

        {/* logo */}
        <g transform="translate(500 130) scale(1.18)">
          <path d="M0 50V0L11 4V50H0Z" fill="#1F5FAA" />
          <path d="M18 50V8L29 12V50H18Z" fill="#1F5FAA" />
          <path d="M39 50L14 0H28L64 32V50H39Z" fill="#1F5FAA" />
          <path d="M38 28H64L51 39L38 28Z" fill="#1F5FAA" />
        </g>
      </g>
    </svg>
  );
}

export default function Comparison() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Plane movement: Outside Right -> Outside Left/Bottom
  const x = useTransform(scrollYProgress, [0, 0.5, 1], ["60vw", "0vw", "-80vw"]);
  const y = useTransform(scrollYProgress, [0, 1], ["-60vh", "80vh"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 0.9, 0.3, 0.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={sectionRef} className="relative h-[300vh] gradient-dark">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* Animated Paper Plane - Positioned behind content */}
        <motion.div
          style={{ x, y, rotate, scale, opacity, zIndex: 0 }}
          className="absolute pointer-events-none"
        >
          <PaperPlane className="w-[150px] md:w-[250px] lg:w-[350px] drop-shadow-2xl" />
        </motion.div>

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 lg:px-8 py-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-medium tracking-wider uppercase mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Let&apos;s See the Difference
            </h2>
            <p className="text-gray-text text-sm lg:text-base max-w-xl mx-auto">
              Designed to set your agency and portfolio apart with a premium,
              clutter-free layout that enhances your work.
            </p>
          </motion.div>

          {/* Comparison columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {/* Others */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl border border-white/5 bg-[#080808] shadow-2xl relative z-10"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-red-soft/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-soft" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-light">Others</h3>
              </div>
              <ul className="space-y-4">
                {othersItems.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5"
                  >
                    <div className="w-6 h-6 rounded-full bg-red-soft/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-red-soft" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <span className="text-gray-text text-sm">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* AriLeo */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl border border-accent/20 bg-[#0a0c14] relative overflow-hidden shadow-2xl z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center">
                    <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-white">AriLeo</h3>
                </div>
                <ul className="space-y-4">
                  {arileoItems.map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: 15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3 p-4 rounded-xl bg-accent/10 border border-accent/10"
                    >
                      <div className="w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-white text-sm">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
