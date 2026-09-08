import { motion } from 'framer-motion';
import { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, Tv, Radio, HardHat, Leaf, Cpu, Landmark } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { industries } from '../../data/content';

const iconMap: Record<string, React.ElementType> = { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, Tv, Radio, HardHat, Leaf, Cpu, Landmark };

export default function IndustriesSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading label="Industries" title="Industries We Serve" subtitle="Delivering professional services across diverse sectors." />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => {
            const Icon = iconMap[ind.icon];
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="bg-white border border-gray-100 rounded p-5 hover:border-gold-500/40 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 bg-navy-900/5 rounded flex items-center justify-center mb-3 group-hover:bg-navy-900 transition-colors">
                  {Icon && <Icon size={18} className="text-navy-800 group-hover:text-gold-500 transition-colors" />}
                </div>
                <h3 className="font-heading font-bold text-navy-900 text-sm mb-1">{ind.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{ind.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
