import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, LayoutDashboard, Armchair, Layers, ShieldCheck, Sparkles, Bug, Leaf, UserCheck } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import CTASection from '../components/sections/CTASection';
import SectionHeading from '../components/ui/SectionHeading';
import { services } from '../data/services';

const iconMap: Record<string, React.ElementType> = { LayoutDashboard, Armchair, Layers, ShieldCheck, Sparkles, Bug, Leaf, UserCheck };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        title="Everything You Need. One Trusted Partner."
        subtitle="Integrated professional services tailored for homes, businesses, organizations, and industries across Hyderabad."
      />

      {/* Services grid */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Our Services"
            title="8 Professional Service Categories"
            subtitle="Click any service to explore detailed information, included services, and request a quote."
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
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex flex-col h-full border border-gray-100 bg-white rounded overflow-hidden hover:shadow-xl hover:border-gold-500/40 transition-all duration-300"
                  >
                    <div className="relative h-48 overflow-hidden bg-white flex items-center justify-center">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-navy-900/10 transition-colors" />
                      <div className="absolute top-3 left-3 w-9 h-9 bg-gold-500 rounded flex items-center justify-center shadow">
                        {Icon && <Icon size={17} className="text-navy-900" />}
                      </div>
                      <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 group-hover:bg-gold-500 group-hover:border-gold-500 transition-all">
                        <ArrowRight size={14} className="text-white" />
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-heading font-bold text-navy-900 text-base mb-2 group-hover:text-navy-800 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed flex-1">{service.shortDesc}</p>
                      <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                        <span className="text-xs text-gray-400">{service.items.length} services included</span>
                        <span className="text-xs font-semibold text-navy-800 group-hover:text-gold-600 transition-colors flex items-center gap-1">
                          Explore <ArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why one partner */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3 block">The Advantage</span>
          <h2 className="font-heading text-3xl font-bold text-navy-900 mb-4">Why Choose One Partner for Everything?</h2>
          <p className="text-gray-500 leading-relaxed mb-10 max-w-2xl mx-auto">
            Managing multiple vendors for different services is time-consuming and inefficient. With Infinity Unified Services, you get a single point of contact for all your professional service requirements — saving time, reducing coordination effort, and ensuring consistent quality.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 text-left">
            {[
              { title: 'Single Point of Contact', desc: 'One team handles all your service requirements — no juggling multiple vendors.' },
              { title: 'Consistent Quality', desc: 'Uniform service standards across all categories under one brand.' },
              { title: 'Simplified Billing', desc: 'One invoice, one relationship, one accountable partner.' },
            ].map((item) => (
              <div key={item.title} className="bg-surface border border-gray-100 rounded p-5">
                <div className="w-2 h-8 bg-gold-500 rounded mb-4" />
                <h3 className="font-heading font-bold text-navy-900 text-sm mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
