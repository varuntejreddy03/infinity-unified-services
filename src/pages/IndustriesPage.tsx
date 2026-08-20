import { motion } from 'framer-motion';
import { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, CalendarDays } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';
import { industries } from '../data/content';

const iconMap: Record<string, React.ElementType> = { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, CalendarDays };

const industryImages: Record<string, string> = {
  'Residential Communities': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80',
  'Corporate Offices': 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  'IT Companies': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  Hospitals: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80',
  'Educational Institutions': 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80',
  Hotels: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
  Restaurants: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  Warehouses: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  'Retail Stores': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
  'Commercial Buildings': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  'Manufacturing Units': 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
  'Event Management': 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
};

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
                  className="group overflow-hidden border border-gray-100 rounded hover:border-gold-500/40 hover:shadow-lg transition-all"
                >
                  <div className="relative h-44 overflow-hidden bg-navy-900">
                    <img
                      src={industryImages[ind.title]}
                      alt={ind.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/20 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 bg-gold-500 rounded flex items-center justify-center">
                      {Icon && <Icon size={20} className="text-navy-900" />}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-navy-900 mb-2">{ind.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{ind.desc}</p>
                  </div>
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
