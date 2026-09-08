import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutDashboard, Armchair, Layers, ShieldCheck, Sparkles, Bug, Leaf, UserCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { services } from '../../data/services';

const iconMap: Record<string, React.ElementType> = { LayoutDashboard, Armchair, Layers, ShieldCheck, Sparkles, Bug, Leaf, UserCheck };

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="Our Services"
          title="Everything You Need. One Trusted Partner."
          subtitle="Integrated professional services tailored for homes, businesses, organizations, and industries."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group border border-gray-100 rounded overflow-hidden hover:shadow-lg hover:border-gold-500/30 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent group-hover:from-navy-950/40 transition-colors" />
                  <div className="absolute top-3 left-3 w-10 h-10 bg-gold-500 rounded flex items-center justify-center shadow-md">
                    {Icon && <Icon size={18} className="text-navy-900" />}
                  </div>
                  <div className="absolute bottom-2.5 right-3 text-[11px] font-semibold text-white/90 bg-navy-900/70 backdrop-blur-sm px-2.5 py-1 rounded">
                    {service.items.length} Services
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-navy-900 text-base mb-2 group-hover:text-navy-800 transition-colors">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{service.shortDesc}</p>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-600 transition-colors group/link"
                  >
                    Explore Service <ArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
