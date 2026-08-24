import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { contact } from '../../data/contact';
import heroBg from '../../assets/generated/hero-team.webp';

export default function HeroSection() {
  return (
    <section className="relative min-h-[720px] sm:min-h-screen flex items-center bg-navy-900 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Infinity Unified Services team in a modern commercial interior"
          className="w-full h-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />
      </div>

      {/* Gold accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />

      {/* Subtle geometric shapes */}
      <div className="absolute right-0 top-1/4 w-72 h-72 rounded-full border border-gold-500/10 translate-x-1/2" />
      <div className="absolute right-16 top-1/3 w-40 h-40 rounded-full border border-blue-600/20" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 pt-32 sm:pt-36 pb-16 sm:pb-20 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-gold-500 text-sm font-semibold tracking-widest uppercase mb-6 border border-gold-500/30 px-3 py-1 rounded">
              Hyderabad's Integrated Service Partner
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-[clamp(2.7rem,8vw,4.5rem)] font-bold text-white leading-[1.02] tracking-tight"
          >
            One Partner.
            <br />
            <span className="text-gold-500">Multiple Solutions.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-6 text-base sm:text-lg text-white/70 max-w-xl leading-relaxed"
          >
            Professional solutions for interiors, furniture, false ceilings, facility services, security, housekeeping, staffing, pest control, and essential supplies.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-2 text-sm text-white/50"
          >
            Complete professional services for homes, businesses, organizations, and industries across Hyderabad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="bg-gold-500 text-navy-900 px-7 py-3.5 font-semibold rounded flex items-center gap-2 hover:bg-gold-400 transition-colors text-sm"
            >
              Get a Free Quote <ArrowRight size={16} />
            </Link>
            <Link
              to="/services"
              className="border border-white/30 text-white px-7 py-3.5 font-semibold rounded flex items-center gap-2 hover:border-white/60 transition-colors text-sm"
            >
              Explore Our Services
            </Link>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            href={`tel:${contact.phones[0].replace(/\s/g, '')}`}
            className="mt-6 inline-flex items-center gap-2 text-sm text-white/50 hover:text-gold-400 transition-colors"
          >
            <Phone size={14} /> Call Us Today: {contact.phones[0]}
          </motion.a>
        </div>
      </div>
    </section>
  );
}
