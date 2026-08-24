import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { contact } from '../../data/contact';
import ctaBg from '../../assets/generated/cta-workspace.webp';

export default function CTASection() {
  return (
    <section className="relative py-20 bg-navy-900 overflow-hidden">
      <img src={ctaBg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-55" />
      <div className="absolute inset-0 bg-navy-900/55" />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-heading text-3xl md:text-4xl font-bold text-white mb-4"
        >
          Let's Build, Manage & Grow Together.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-white/60 text-lg mb-10 max-w-xl mx-auto"
        >
          Whatever your home or business needs, Infinity Unified Services is ready to provide dependable professional solutions.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link
            to="/contact"
            className="bg-gold-500 text-navy-900 px-7 py-3.5 font-semibold rounded flex items-center gap-2 hover:bg-gold-400 transition-colors text-sm"
          >
            Get a Free Quote <ArrowRight size={16} />
          </Link>
          <a
            href={`tel:${contact.phones[0].replace(/\s/g, '')}`}
            className="border border-white/30 text-white px-7 py-3.5 font-semibold rounded flex items-center gap-2 hover:border-white/60 transition-colors text-sm"
          >
            <Phone size={15} /> Call Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
