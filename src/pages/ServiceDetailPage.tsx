import { useParams, Link, NavLink } from 'react-router-dom';
import { ArrowRight, CheckCircle, ChevronRight, Sofa, Armchair, Layers, Shield, Sparkles, Bug, Apple, Users, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '../data/services';
import CTASection from '../components/sections/CTASection';
import NotFoundPage from './NotFoundPage';
import { contact } from '../data/contact';

const iconMap: Record<string, React.ElementType> = { Sofa, Armchair, Layers, Shield, Sparkles, Bug, Apple, Users };

const includedServiceImages: Record<string, string> = {
  'Residential Interiors': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
  'Commercial Interiors': 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  'Office Interior Design': 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
  'Modular Kitchens': 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80',
  Wardrobes: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=80',
  'TV Units': 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=80',
  'Living Room Design': 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80',
  'Bedroom Design': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
  'Space Planning': 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
  'Interior Renovation': 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
  'Modular Furniture': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
  'Office Furniture': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  'Home Furniture': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  'Wooden Furniture': 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80',
  'Storage Cabinets': 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80',
  Workstations: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  'Reception Tables': 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
  'Conference Tables': 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
  'Curtains & Blinds': '/curtains/WhatsApp Image 2026-08-21 at 6.07.10 PM.jpeg',
  'Headboard Design': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
  Headboards: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
  'Customized Furniture': 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80',
  'Gypsum Ceiling': '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.21 PM.jpeg',
  'POP Ceiling': '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.22 PM.jpeg',
  'Grid Ceiling': 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
  'PVC Ceiling': '/Pvc celing/WhatsApp Image 2026-08-21 at 6.06.28 PM.jpeg',
  'Decorative Ceiling Designs': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
  'Lighting Integration': '/Lighting integration (profile light)/WhatsApp Image 2026-08-21 at 6.06.23 PM.jpeg',
  'Commercial Ceiling Solutions': 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
  'Residential Ceiling Solutions': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80',
  'Security Guards': '/images/security-guard.png',
  'Corporate Security': 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80',
  'Apartment Security': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80',
  'Factory Security': 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
  'Event Security': 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
  'Office Security': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  'Visitor Management': 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80',
  'Access Control Support': 'https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=900&q=80',
  'Housekeeping Staff': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
  'Office Cleaning': 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80',
  'Residential Maid Services': 'https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?auto=format&fit=crop&w=900&q=80',
  'Deep Cleaning Support': 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=900&q=80',
  'Pantry Staff': 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80',
  'Office Boy Services': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80',
  'Cleaning Staff': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=900&q=80',
  'Facility Support Staff': 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
  'General Pest Control': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  'Cockroach Control': 'https://images.unsplash.com/photo-1587574293340-e0011c4e8ecf?auto=format&fit=crop&w=900&q=80',
  'Ant Control': 'https://images.unsplash.com/photo-1535930749574-1399327ce78f?auto=format&fit=crop&w=900&q=80',
  'Spider Control': 'https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=900&q=80',
  'Termite Control': 'https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?auto=format&fit=crop&w=900&q=80',
  'Pre-Construction Treatment': 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80',
  'Post-Construction Treatment': 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
  'Rodent Control': 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=80',
  'Mosquito Control': 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=900&q=80',
  'Bed Bug Treatment': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  'Commercial Pest Management': 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  'Residential Pest Control': 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80',
  'Industrial Pest Control': 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
  'Sanitization & Disinfection': 'https://images.unsplash.com/photo-1581579186983-4b9a9b2d5b1f?auto=format&fit=crop&w=900&q=80',
  'Corporate Offices': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  Hotels: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
  Restaurants: 'https://images.unsplash.com/photo-1515003193007-e7603b7d7c55?auto=format&fit=crop&w=900&q=80',
  Cafeterias: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80',
  Hospitals: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80',
  'Educational Institutions': 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80',
  'Events & Functions': 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=80',
  'Permanent Staffing': 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80',
  'Temporary Staffing': 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80',
  'Contract Staffing': 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=900&q=80',
  'Office Support Staff': 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
  'Security Personnel': 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80',
  'Front Office Executives': 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
  'Customer Support Executives': 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  'Data Entry Operators': 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80',
  'Warehouse Staff': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  'Skilled Workforce': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  'Semi-skilled Workforce': 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',
};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <NotFoundPage />;

  const Icon = iconMap[service.icon];
  const currentIndex = services.findIndex((s) => s.slug === slug);
  const prevService = services[currentIndex - 1];
  const nextService = services[currentIndex + 1];

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end bg-navy-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/70 to-navy-900/30" />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-14 pt-32 w-full">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-5" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/services" className="hover:text-gold-400 transition-colors">Services</Link>
            <ChevronRight size={12} />
            <span className="text-gold-400">{service.title}</span>
          </nav>

          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-gold-500 rounded flex items-center justify-center shrink-0">
              {Icon && <Icon size={22} className="text-navy-900" />}
            </div>
            <div>
              <span className="text-gold-500 text-xs font-semibold tracking-widest uppercase block mb-1">Professional Service</span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight"
              >
                {service.title}
              </motion.h1>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/70 text-lg max-w-2xl"
          >
            {service.description}
          </motion.p>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-6 mt-8"
          >
            {service.stats.map((stat) => (
              <div key={stat.label} className="border-l-2 border-gold-500 pl-3">
                <p className="text-white font-bold font-heading text-xl">{stat.value}</p>
                <p className="text-white/50 text-xs">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-3 gap-10">

          {/* Left: main content */}
          <div className="lg:col-span-2 space-y-14">

            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">Overview</span>
              <h2 className="font-heading text-2xl font-bold text-navy-900 mb-4">About This Service</h2>
              <p className="text-gray-600 leading-relaxed">{service.longDesc}</p>
              {service.highlight && (
                <div className="mt-5 border-l-4 border-gold-500 pl-4 bg-surface py-3 pr-4 rounded-r">
                  <p className="text-sm font-semibold text-navy-900">{service.highlight}</p>
                </div>
              )}
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">Benefits</span>
              <h2 className="font-heading text-2xl font-bold text-navy-900 mb-6">What You Get</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {service.benefits.map((b, i) => (
                  <div key={i} className="flex gap-4 p-5 border border-gray-100 rounded hover:border-gold-500/30 hover:shadow-sm transition-all">
                    <div className="w-9 h-9 bg-navy-900 rounded flex items-center justify-center shrink-0">
                      <CheckCircle size={16} className="text-gold-500" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-navy-900 text-sm mb-1">{b.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Services Included */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">What's Included</span>
              <h2 className="font-heading text-2xl font-bold text-navy-900 mb-6">Services Included</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.items.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    className="group relative h-40 overflow-hidden rounded bg-navy-900"
                  >
                    <img
                      src={includedServiceImages[item] ?? service.image}
                      alt={item}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className="font-heading text-sm font-bold text-white">{item}</h3>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Our Work Gallery */}
            {service.gallery && service.gallery.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">Our Work</span>
                <h2 className="font-heading text-2xl font-bold text-navy-900 mb-6">Project Gallery</h2>
                <div className="columns-2 sm:columns-3 gap-3 space-y-3">
                  {service.gallery.map((img, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.97 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.04 }}
                      className="group relative overflow-hidden rounded break-inside-avoid"
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <p className="absolute bottom-0 inset-x-0 px-3 py-2 text-white text-xs font-semibold translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        {img.caption}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Process */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">How It Works</span>
              <h2 className="font-heading text-2xl font-bold text-navy-900 mb-8">Our Process</h2>
              <div className="relative">
                {/* vertical line */}
                <div className="absolute left-5 top-0 bottom-0 w-px bg-gray-100" />
                <div className="space-y-8">
                  {service.process.map((step, i) => (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      className="flex gap-6 relative"
                    >
                      <div className="w-10 h-10 rounded-full bg-navy-900 border-4 border-white shadow flex items-center justify-center shrink-0 z-10">
                        <span className="text-gold-500 text-xs font-bold">{step.step}</span>
                      </div>
                      <div className="pt-1.5">
                        <h3 className="font-heading font-bold text-navy-900 text-sm mb-1">{step.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Why Choose Us for this service */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-navy-900 rounded p-8"
            >
              <span className="text-gold-500 text-xs font-semibold tracking-widest uppercase mb-2 block">Why Us</span>
              <h2 className="font-heading text-xl font-bold text-white mb-6">Why Choose Infinity Unified Services?</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.whyChoose.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-white/70">
                    <CheckCircle size={14} className="text-gold-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: sticky sidebar */}
          <div className="space-y-5">
            {/* Quote CTA */}
            <div className="bg-surface border border-gray-100 rounded p-6 sticky top-24">
              <h3 className="font-heading font-bold text-navy-900 text-base mb-2">Request a Free Quote</h3>
              <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                Get a customized quotation for {service.title} services. Our team will respond promptly.
              </p>
              <Link
                to="/contact"
                className="w-full bg-gold-500 text-navy-900 py-3 font-semibold rounded flex items-center justify-center gap-2 hover:bg-gold-400 transition-colors text-sm"
              >
                Get a Free Quote <ArrowRight size={15} />
              </Link>
              <a
                href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hi, I am interested in your ${service.title} services. Please share more details.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full border border-gray-200 text-navy-900 py-3 font-semibold rounded flex items-center justify-center gap-2 hover:border-navy-800 transition-colors text-sm"
              >
                WhatsApp Us
              </a>
              <div className="mt-5 pt-5 border-t border-gray-100 space-y-2">
                {contact.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900 transition-colors">
                    <Phone size={13} className="text-gold-500" /> {p}
                  </a>
                ))}
              </div>
            </div>

            {/* Other services */}
            <div className="border border-gray-100 rounded p-5">
              <h3 className="font-heading font-bold text-navy-900 text-sm mb-4">Other Services</h3>
              <div className="space-y-1">
                {services.filter((s) => s.id !== service.id).map((s) => {
                  const OtherIcon = iconMap[s.icon];
                  return (
                    <NavLink
                      key={s.id}
                      to={`/services/${s.slug}`}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                          isActive ? 'bg-navy-900 text-white' : 'text-gray-600 hover:bg-surface hover:text-navy-900'
                        }`
                      }
                    >
                      <div className="w-6 h-6 bg-navy-900/10 rounded flex items-center justify-center shrink-0">
                        {OtherIcon && <OtherIcon size={12} className="text-navy-800" />}
                      </div>
                      {s.title}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next navigation */}
      <section className="bg-surface border-t border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {prevService ? (
            <Link
              to={`/services/${prevService.slug}`}
              className="flex items-center gap-3 group"
            >
              <div className="w-9 h-9 border border-gray-200 rounded flex items-center justify-center group-hover:border-navy-800 transition-colors">
                <ChevronRight size={16} className="rotate-180 text-gray-400 group-hover:text-navy-800 transition-colors" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Previous</p>
                <p className="text-sm font-semibold text-navy-900 group-hover:text-gold-600 transition-colors">{prevService.title}</p>
              </div>
            </Link>
          ) : <div />}

          <Link to="/services" className="text-xs font-semibold text-gray-400 hover:text-navy-900 transition-colors">
            All Services
          </Link>

          {nextService ? (
            <Link
              to={`/services/${nextService.slug}`}
              className="flex items-center gap-3 text-right group"
            >
              <div>
                <p className="text-xs text-gray-400">Next</p>
                <p className="text-sm font-semibold text-navy-900 group-hover:text-gold-600 transition-colors">{nextService.title}</p>
              </div>
              <div className="w-9 h-9 border border-gray-200 rounded flex items-center justify-center group-hover:border-navy-800 transition-colors">
                <ChevronRight size={16} className="text-gray-400 group-hover:text-navy-800 transition-colors" />
              </div>
            </Link>
          ) : <div />}
        </div>
      </section>

      <CTASection />
    </>
  );
}
