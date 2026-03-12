"use client";
import { motion } from "framer-motion";

const features = [
  {
    title: "Smart System Integrations",
    desc: "Everything works together, seamlessly.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.686-5.781a4.5 4.5 0 00-6.364-6.364L4.5 8.25a4.5 4.5 0 001.242 7.244" /></svg>
    ),
  },
  {
    title: "Trusted Authentication",
    desc: "Reliable access management for modern applications.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
    ),
  },
];

const smallCards = [
  { title: "Real-Time Data", desc: "Instant insights for faster decision-making.", icon: "📊" },
  { title: "Website Solutions", desc: "Smart handling of visual design.", icon: "🌐" },
  { title: "Optimized UX/UI", desc: "Smart design that enhances user experience.", icon: "🎨" },
  { title: "Performance Monitor", desc: "Track application performance.", icon: "⚡" },
];

const tags = ["Data Analysis", "Chatbots", "Capabilities", "Infrastructure", "Intelligent", "Cognitive"];

export default function Integrations() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase mb-4 block">
            Integrations
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-lg">
              Maximum Efficiency
            </h2>
            <div className="flex flex-col gap-4 max-w-lg">
              <p className="text-gray-text text-sm lg:text-base leading-relaxed">
                We connect your website and applications with the tools you
                already use—creating smooth workflows, better data flow.
              </p>
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-accent text-sm font-medium hover:gap-3 transition-all duration-300"
              >
                View More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group p-8 rounded-2xl glass-card hover:border-accent/20 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-5">
                {feat.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent transition-colors duration-300">
                {feat.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed mb-5">
                {feat.desc}
              </p>

              {/* Tags */}
              <div className="overflow-hidden">
                <div className="flex animate-marquee whitespace-nowrap">
                  {[...tags, ...tags].map((tag, i) => (
                    <span key={i} className="mx-1.5 px-3 py-1 text-xs rounded-full border border-white/10 text-gray-light bg-white/5 flex-shrink-0">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small feature cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {smallCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group p-5 rounded-xl glass-card hover:border-accent/20 transition-all duration-400 text-center"
            >
              <div className="text-2xl mb-3">{card.icon}</div>
              <h4 className="text-sm font-semibold text-white mb-1 group-hover:text-accent transition-colors duration-300">
                {card.title}
              </h4>
              <p className="text-gray-text text-xs leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
