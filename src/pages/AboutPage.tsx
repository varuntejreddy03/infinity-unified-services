import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Heart, Eye, Award, Clock, Shield, TrendingUp } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';
import { values } from '../data/content';
import teamImage from '../assets/generated/about-team.webp';

const iconMap: Record<string, React.ElementType> = { Star, Heart, Eye, Award, Clock, Shield, TrendingUp };

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        title="Built on Trust. Driven by Quality."
        subtitle="One company. Multiple professional services. A single dependable partner for homes and businesses across Hyderabad."
      />

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeading label="Our Story" title="Who We Are" center={false} />
            <p className="text-gray-600 leading-relaxed mb-4">
              Infinity Unified Services was founded with a simple vision — to provide complete business and home solutions through a single trusted company.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Established in <strong className="text-navy-900">July 2026</strong> and based in <strong className="text-navy-900">Hyderabad, Telangana</strong>, we combine skilled professionals, modern practices, and customer-first values to ensure every project and service is handled professionally.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our goal is to simplify our customers' lives by offering multiple professional services under one brand — eliminating the need to coordinate with multiple vendors.
            </p>
            <div className="border-l-4 border-gold-500 pl-4">
              <p className="text-navy-900 font-semibold text-sm italic">
                "At Infinity Unified Services, every project and service requirement is handled with care, precision, and attention to detail."
              </p>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded overflow-hidden aspect-[4/3]"
          >
            <img
              src={teamImage}
              alt="Professional team at Infinity Unified Services"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8">
          {[
            {
              label: 'Our Mission',
              text: 'To deliver high-quality, affordable, and reliable services that improve homes, workplaces, and businesses while maintaining excellent standards of professionalism and customer satisfaction.',
            },
            {
              label: 'Our Vision',
              text: 'To become one of India\'s most trusted integrated service providers by delivering innovative solutions, creating employment opportunities, and building lasting customer relationships.',
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border border-white/10 rounded p-8"
            >
              <span className="text-gold-500 text-xs font-semibold tracking-widest uppercase mb-3 block">{item.label}</span>
              <p className="text-white/80 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading label="What We Stand For" title="Our Core Values" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {values.map((v, i) => {
              const Icon = iconMap[v.icon];
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className="bg-white border border-gray-100 rounded p-4 text-center hover:border-gold-500/40 transition-colors"
                >
                  <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center mx-auto mb-3">
                    {Icon && <Icon size={16} className="text-gold-500" />}
                  </div>
                  <p className="text-xs font-semibold text-navy-900 leading-tight">{v.title}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-2xl font-heading font-bold text-navy-900 mb-4">Your Success Is Our Priority.</p>
          <p className="text-gray-500 leading-relaxed">
            We believe in building long-term relationships by consistently delivering value to our customers — through quality workmanship, transparent communication, and timely service.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-gold-500 text-navy-900 px-7 py-3.5 font-semibold rounded hover:bg-gold-400 transition-colors text-sm"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
