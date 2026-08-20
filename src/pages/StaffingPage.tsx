import { motion } from 'framer-motion';
import { UserCheck, FileText, Building2, Sparkles, Shield, Warehouse, Wrench, HardHat, Clock } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';
import { staffingCategories } from '../data/content';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ElementType> = { UserCheck, UserClock: Clock, FileText, Building2, Sparkles, Shield, Warehouse, Wrench, HardHat };

const staffingImages: Record<string, string> = {
  'Permanent Staffing': 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80',
  'Temporary Staffing': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80',
  'Contract Staffing': 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=900&q=80',
  'Corporate Support': 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
  'Housekeeping Workforce': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
  'Security Workforce': '/images/security-guard.png',
  'Warehouse Workforce': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  'Skilled Workforce': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  'Semi-Skilled Workforce': 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',
};

export default function StaffingPage() {
  return (
    <>
      <PageHero
        breadcrumb="Staffing Solutions"
        title="The Right People for the Right Roles."
        subtitle="We help businesses identify and deploy suitable manpower across multiple roles and industries."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Staffing Solutions"
            title="Professional Workforce Solutions"
            subtitle="From permanent placements to contract staffing — we provide reliable workforce solutions tailored to your business requirements."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {staffingCategories.map((cat, i) => {
              const Icon = iconMap[cat.icon];
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group overflow-hidden border border-gray-100 rounded hover:border-gold-500/40 hover:shadow-lg transition-all"
                >
                  <div className="relative h-44 overflow-hidden bg-navy-900">
                    <img
                      src={staffingImages[cat.title]}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/20 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 bg-gold-500 rounded flex items-center justify-center">
                      {Icon && <Icon size={18} className="text-navy-900" />}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-navy-900 text-sm mb-2">{cat.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{cat.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gold-500 text-navy-900 px-8 py-4 font-semibold rounded hover:bg-gold-400 transition-colors"
            >
              Request Manpower
            </Link>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
