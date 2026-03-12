"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="contact" className="relative py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl border border-accent/15 p-12 lg:p-20 text-center overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-accent/10 blur-[120px] rounded-full" />

          <div className="relative z-10">
            <span className="text-accent text-sm font-medium tracking-wider uppercase mb-6 block">
              Become a Part of Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Lead <br className="hidden sm:block" />
              <span className="text-accent">with Next-Gen Innovation?</span>
            </h2>
            <p className="text-gray-text text-sm lg:text-base max-w-xl mx-auto mb-10 leading-relaxed">
              Ready to take the next step? Join us now and start transforming
              your vision into reality with expert support.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-dark font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/25"
            >
              Book an Appointment
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
