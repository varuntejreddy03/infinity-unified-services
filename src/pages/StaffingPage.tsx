import { motion } from 'framer-motion';
import { UserCheck, FileText, Building2, Sparkles, Shield, Warehouse, Wrench, HardHat, Clock } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';
import { staffingCategories } from '../data/content';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ElementType> = { UserCheck, UserClock: Clock, FileText, Building2, Sparkles, Shield, Warehouse, Wrench, HardHat };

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
                  className="border border-gray-100 rounded p-6 hover:border-gold-500/40 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 bg-navy-900 rounded flex items-center justify-center mb-4">
                    {Icon && <Icon size={18} className="text-gold-500" />}
                  </div>
                  <h3 className="font-heading font-bold text-navy-900 text-sm mb-2">{cat.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{cat.desc}</p>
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
