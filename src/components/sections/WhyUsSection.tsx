import { motion } from 'framer-motion';
import { LayoutGrid, Users, Settings2, BadgeCheck, MessageSquare, Clock, Headphones, Tag } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { whyUs } from '../../data/content';

const iconMap: Record<string, React.ElementType> = { LayoutGrid, Users, Settings2, BadgeCheck, MessageSquare, Clock, HeadphonesIcon: Headphones, Tag };

export default function WhyUsSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading label="Why Choose Us" title="Why Infinity Unified Services?" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUs.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="bg-white p-6 rounded border border-gray-100 hover:border-gold-500/40 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 bg-navy-900 rounded flex items-center justify-center mb-4">
                  {Icon && <Icon size={18} className="text-gold-500" />}
                </div>
                <h3 className="font-heading font-bold text-navy-900 text-sm mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
