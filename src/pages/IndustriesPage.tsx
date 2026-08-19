import { motion } from 'framer-motion';
import { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, CalendarDays } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';
import { industries } from '../data/content';

const iconMap: Record<string, React.ElementType> = { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, CalendarDays };

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Industries"
        title="Industries We Serve"
        subtitle="Delivering professional services across diverse sectors in Hyderabad."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading label="Sectors" title="Serving Diverse Industries" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => {
              const Icon = iconMap[ind.icon];
              return (
                <motion.div
                  key={ind.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="border border-gray-100 rounded p-6 hover:border-gold-500/40 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 bg-navy-900/5 rounded flex items-center justify-center mb-4 group-hover:bg-navy-900 transition-colors">
                    {Icon && <Icon size={20} className="text-navy-800 group-hover:text-gold-500 transition-colors" />}
                  </div>
                  <h3 className="font-heading font-bold text-navy-900 mb-2">{ind.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{ind.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
