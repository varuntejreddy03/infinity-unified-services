import { useParams, Link, NavLink } from 'react-router-dom';
import { ArrowRight, CheckCircle, ChevronRight, Sofa, Armchair, Layers, Shield, Sparkles, Bug, Apple, Users, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '../data/services';
import CTASection from '../components/sections/CTASection';
import NotFoundPage from './NotFoundPage';
import { contact } from '../data/contact';

const iconMap: Record<string, React.ElementType> = { Sofa, Armchair, Layers, Shield, Sparkles, Bug, Apple, Users };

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
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-0">
                {service.items.map((item) => (
                  <div key={item} className="flex items-center gap-3 py-2.5 border-b border-gray-50">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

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
