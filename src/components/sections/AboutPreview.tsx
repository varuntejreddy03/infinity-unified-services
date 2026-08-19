import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import aboutOffice from '../../assets/images/about-office.jpg';

export default function AboutPreview() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative rounded overflow-hidden aspect-[4/3]">
            <img
              src={aboutOffice}
              alt="Infinity Unified Services — Professional corporate building"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-navy-900/20" />
          </div>
          <div className="absolute -bottom-5 -right-5 bg-gold-500 text-navy-900 px-6 py-4 rounded shadow-lg">
            <p className="text-2xl font-bold font-heading">8+</p>
            <p className="text-xs font-semibold">Service Categories</p>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            label="About Us"
            title="Complete Solutions Under One Roof"
            center={false}
          />
          <p className="text-gray-600 leading-relaxed mb-4">
            Infinity Unified Services believes every home and business deserves quality, reliability, and professional service under one roof.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Established in <strong className="text-navy-900">July 2026</strong>, we are a Hyderabad-based company committed to delivering dependable professional solutions across interiors, furniture, false ceilings, facility management, security, housekeeping, staffing, pest control, and essential supply services.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Whether you are building a new office, renovating your home, or searching for reliable facility services — Infinity Unified Services is your single dependable point of contact.
          </p>
          <div className="border-l-4 border-gold-500 pl-4 mb-8">
            <p className="text-navy-900 font-semibold text-sm">Quality workmanship. Timely delivery. Transparent communication. Customer satisfaction.</p>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-navy-800 font-semibold text-sm hover:text-gold-600 transition-colors group"
          >
            Know More About Us <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
