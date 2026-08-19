import { motion } from 'framer-motion';
import { Users, ShieldCheck, Settings2, BadgeCheck, MessageSquare, Clock } from 'lucide-react';
import { trustItems } from '../../data/content';

const iconMap: Record<string, React.ElementType> = { Users, ShieldCheck, Settings2, BadgeCheck, MessageSquare, Clock };

export default function TrustStrip() {
  return (
    <section className="bg-white border-b border-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {trustItems.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex flex-col items-center gap-2 py-3 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-navy-900/5 flex items-center justify-center">
                  {Icon && <Icon size={18} className="text-navy-800" />}
                </div>
                <span className="text-xs font-semibold text-navy-900">{item.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
