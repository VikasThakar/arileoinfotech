"use client";
import { motion } from "framer-motion";

const directLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Portfolio", href: "#services" },
  { name: "Contact", href: "#contact" },
  { name: "FAQ", href: "#faq" },
];

const socialLinks = [
  { name: "Twitter (X)", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Youtube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative py-16 lg:py-20 border-t border-white/5">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-8">
        {/* Large text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white/5 leading-tight">
            Great Design <br /> is Great.
          </h2>
        </motion.div>

        {/* Credits */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-text text-sm mb-12"
        >
          Made remotely with 💜 and passion — Dev Shah.
        </motion.p>

        {/* Link columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div>
            <h4 className="text-white text-sm font-semibold mb-5">Direct Link</h4>
            <ul className="space-y-3">
              {directLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-text text-sm hover:text-white hover:pl-1 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-5">Social</h4>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-text text-sm hover:text-white hover:pl-1 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-text text-xs">© 2026 AriLeo Infotech</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-text text-xs hover:text-white transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="text-gray-text text-xs hover:text-white transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
