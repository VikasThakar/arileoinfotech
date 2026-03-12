"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What do I need to get started?",
    a: "Just share your project goals and requirements with us. We'll guide you through the entire process from initial consultation to project delivery.",
  },
  {
    q: "What kind of customization is available?",
    a: "We offer fully customized solutions tailored to your brand identity, business needs, and target audience. Every project is built from scratch with your unique vision in mind.",
  },
  {
    q: "How easy is it to edit for beginners?",
    a: "We build intuitive content management systems that make it easy for anyone to update content, images, and pages without any technical knowledge required.",
  },
  {
    q: "Do I need to have technical knowledge?",
    a: "Not at all. Our team handles all the technical aspects of your project. We provide training and documentation to help you manage your website independently.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Project timelines vary based on complexity. A typical website takes 4-8 weeks from concept to launch, while more complex applications may take 8-16 weeks.",
  },
  {
    q: "Will my website be mobile-friendly?",
    a: "Absolutely. All our websites and applications are built with a responsive-first approach, ensuring they look and function perfectly on all devices and screen sizes.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(-1);

  return (
    <section id="faq" className="relative py-20 lg:py-28 gradient-dark">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase mb-4 block">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-text text-sm lg:text-base max-w-xl mx-auto">
            Have questions? Our FAQ section has you covered with quick answers to
            the most common inquiries.
          </p>
        </motion.div>

        {/* FAQ items */}
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`rounded-xl border transition-all duration-400 overflow-hidden ${
                  isOpen
                    ? "border-accent/20 bg-accent/[0.03]"
                    : "border-white/5 glass-card hover:border-white/15"
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className={`text-sm lg:text-base font-medium transition-colors duration-300 ${
                    isOpen ? "text-white" : "text-gray-light"
                  }`}>
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border flex-shrink-0 transition-all duration-300 ${
                    isOpen ? "border-accent bg-accent/10 rotate-45" : "border-white/10"
                  }`}>
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5">
                        <p className="text-gray-text text-sm leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
