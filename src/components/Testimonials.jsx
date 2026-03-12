"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "They not only delivered a top-notch website but also provided strategic insights that helped us improve our overall digital presence.",
    name: "John Smith",
    role: "CEO",
    company: "Innovate Solutions",
  },
  {
    quote: "The team understood our complex requirements and provided a user-friendly, high-performing website that stands out in the market.",
    name: "Emily Davis",
    role: "Product Manager",
    company: "Nexus Digital",
  },
  {
    quote: "Their innovative solutions helped streamline our operations, and the website design and development is both functional and visually stunning.",
    name: "David Lee",
    role: "Founder",
    company: "GreenLeaf Enterprises",
  },
  {
    quote: "We were blown away by the creative approach and attention to detail. The team took our ideas and turned them into stunning websites.",
    name: "Mark Thompson",
    role: "Creative Director",
    company: "PixelWorks Studio",
  },
  {
    quote: "They delivered a customized solution that addressed all of our business needs. The website is sleek, functional, and improved our customer experience.",
    name: "Brian Clark",
    role: "Team Lead",
    company: "Mandro Designs",
  },
  {
    quote: "The team's dedication and attention to detail are unmatched. They delivered a beautifully designed website that perfectly reflects our brand.",
    name: "Daniel Carter",
    role: "Founder",
    company: "Fusion Studios",
  },
];

export default function Testimonials() {
  const firstRow = testimonials.slice(0, 3);
  const secondRow = testimonials.slice(3, 6);

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-accent text-sm font-medium tracking-wider uppercase mb-4 block">
              Testimonial
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              About AriLeo Excellence
            </h2>
            <p className="mt-4 text-gray-text text-sm lg:text-base max-w-lg">
              Hear from our happy clients! See how we&apos;ve helped them achieve
              their goals and create lasting impact.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark font-semibold text-sm rounded-full hover:bg-accent-hover transition-all duration-300 hover:scale-105 flex-shrink-0"
          >
            Book An Appointment
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Testimonial marquee row 1 */}
        <div className="overflow-hidden mb-5">
          <div className="flex animate-marquee-slow">
            {[...firstRow, ...firstRow, ...firstRow].map((t, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[380px] mx-2.5 p-6 rounded-2xl glass-card hover:border-accent/20 transition-all duration-500"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-light text-sm leading-relaxed mb-5 line-clamp-3">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{t.name}</p>
                    <p className="text-gray-text text-xs">{t.role} • {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial marquee row 2 (reverse direction) */}
        <div className="overflow-hidden">
          <div className="flex animate-marquee-reverse" style={{ animationDuration: "35s" }}>
            {[...secondRow, ...secondRow, ...secondRow].map((t, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[380px] mx-2.5 p-6 rounded-2xl glass-card hover:border-accent/20 transition-all duration-500"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-light text-sm leading-relaxed mb-5 line-clamp-3">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{t.name}</p>
                    <p className="text-gray-text text-xs">{t.role} • {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
