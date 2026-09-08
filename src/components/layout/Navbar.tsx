import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown, LayoutDashboard, Armchair, Layers, ShieldCheck, Sparkles, Bug, Leaf, UserCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/logo.png';
import { navLinks, contact } from '../../data/contact';
import { services } from '../../data/services';

const iconMap: Record<string, React.ElementType> = { LayoutDashboard, Armchair, Layers, ShieldCheck, Sparkles, Bug, Leaf, UserCheck };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { pathname } = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const isHome = pathname === '/';
  const solid = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solid ? 'bg-navy-900 shadow-lg shadow-navy-950/30' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex items-center justify-between py-2.5 sm:py-3">
          <Link to="/" className="flex items-center shrink-0">
            <div className="bg-white rounded-lg px-3 py-1.5">
              <img src={logo} alt="Infinity Unified Services" className="h-10 sm:h-12 w-auto" />
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              if (link.label === 'Services') {
                return (
                  <div key={link.href} className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      onMouseEnter={() => setServicesOpen(true)}
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded transition-colors ${
                        pathname.startsWith('/services') ? 'text-gold-500' : 'text-white/80 hover:text-white'
                      }`}
                    >
                      Services
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          onMouseLeave={() => setServicesOpen(false)}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[640px] bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden"
                        >
                          {/* Dropdown header */}
                          <div className="bg-navy-900 px-6 py-4 flex items-center justify-between">
                            <div>
                              <p className="text-white font-heading font-bold text-sm">Our Services</p>
                              <p className="text-white/50 text-xs mt-0.5">8 professional service categories</p>
                            </div>
                            <Link
                              to="/services"
                              className="flex items-center gap-1.5 text-gold-500 text-xs font-semibold hover:text-gold-400 transition-colors"
                            >
                              View All <ArrowRight size={12} />
                            </Link>
                          </div>

                          {/* Services grid */}
                          <div className="grid grid-cols-2 gap-px bg-gray-100">
                            {services.map((service) => {
                              const Icon = iconMap[service.icon];
                              return (
                                <Link
                                  key={service.id}
                                  to={`/services/${service.slug}`}
                                  className="flex items-start gap-3 px-5 py-4 bg-white hover:bg-surface transition-colors group"
                                >
                                  <div className="w-8 h-8 bg-navy-900 rounded flex items-center justify-center shrink-0 group-hover:bg-gold-500 transition-colors">
                                    {Icon && <Icon size={14} className="text-gold-500 group-hover:text-navy-900 transition-colors" />}
                                  </div>
                                  <div>
                                    <p className="text-sm font-semibold text-navy-900 group-hover:text-navy-800 leading-tight">{service.title}</p>
                                    <p className="text-xs text-gray-400 mt-0.5 leading-snug line-clamp-1">{service.shortDesc}</p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>

                          {/* Dropdown footer */}
                          <div className="px-6 py-3 bg-surface border-t border-gray-100 flex items-center justify-between">
                            <p className="text-xs text-gray-400">One Partner. Multiple Solutions.</p>
                            <Link
                              to="/contact"
                              className="text-xs font-semibold bg-gold-500 text-navy-900 px-3 py-1.5 rounded hover:bg-gold-400 transition-colors"
                            >
                              Get a Free Quote
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded transition-colors ${
                    pathname === link.href ? 'text-gold-500' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${contact.phones[0].replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-sm text-white/70 hover:text-gold-400 transition-colors"
            >
              <Phone size={14} />
              {contact.phones[0]}
            </a>
            <Link
              to="/contact"
              className="bg-gold-500 text-navy-900 px-5 py-2.5 text-sm font-semibold rounded hover:bg-gold-400 transition-colors"
            >
              Get a Quote
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white p-2 rounded"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.28 }}
            className="fixed inset-0 z-40 bg-navy-950/98 backdrop-blur-sm flex flex-col pt-20 px-5 sm:px-6 pb-8 overflow-y-auto"
          >
            <nav className="flex flex-col gap-1 mt-4">
              {navLinks.map((link) => {
                if (link.label === 'Services') {
                  return (
                    <div key={link.href}>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="w-full flex items-center justify-between py-3 text-lg font-medium border-b border-white/10 text-white"
                      >
                        Services
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="py-2 pl-4 space-y-1">
                              <Link
                                to="/services"
                                className="flex items-center gap-2 py-2 text-sm text-gold-400 font-semibold"
                              >
                                <ArrowRight size={13} /> View All Services
                              </Link>
                              {services.map((service) => {
                                const Icon = iconMap[service.icon];
                                return (
                                  <Link
                                    key={service.id}
                                    to={`/services/${service.slug}`}
                                    className="flex items-center gap-3 py-2 text-sm text-white/70 hover:text-white transition-colors"
                                  >
                                    <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center shrink-0">
                                      {Icon && <Icon size={12} className="text-gold-500" />}
                                    </div>
                                    {service.title}
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`py-3 text-lg font-medium border-b border-white/10 ${
                      pathname === link.href ? 'text-gold-500' : 'text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <Link to="/contact" className="bg-gold-500 text-navy-900 text-center py-3 font-semibold rounded">
                Get a Free Quote
              </Link>
              {contact.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-2 text-white/70 text-sm">
                  <Phone size={14} className="text-gold-500" /> {p}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
