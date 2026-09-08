import { useParams, Link, NavLink } from 'react-router-dom';
import { ArrowRight, CheckCircle, ChevronRight, LayoutDashboard, Armchair, Layers, ShieldCheck, Sparkles, Bug, Leaf, UserCheck, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '../data/services';
import CTASection from '../components/sections/CTASection';
import NotFoundPage from './NotFoundPage';
import { contact } from '../data/contact';
import officeInteriorImage from '../assets/generated/item-office-interior.webp';
import modularKitchenImage from '../assets/generated/item-modular-kitchen.webp';
import wardrobeImage from '../assets/generated/item-wardrobe.webp';
import interiorRenovationImage from '../assets/generated/item-interior-renovation.webp';
import interiorImage from '../assets/generated/service-interior.webp';
import securityImage from '../assets/generated/service-security.webp';
import housekeepingImage from '../assets/generated/service-housekeeping.webp';
import ceilingGridImage from '../assets/generated/item-ceiling-grid.webp';
import securityApartmentImage from '../assets/generated/item-security-apartment.webp';
import securityFactoryImage from '../assets/generated/item-security-factory.webp';
import securityEventImage from '../assets/generated/item-security-event.webp';
import housekeepingResidentialImage from '../assets/generated/item-housekeeping-residential.webp';
import housekeepingDeepImage from '../assets/generated/item-housekeeping-deep.webp';
import housekeepingPantryImage from '../assets/generated/item-housekeeping-pantry.webp';
import housekeepingOfficeSupportImage from '../assets/generated/item-housekeeping-office-support.webp';
import fruitsCorporateImage from '../assets/generated/item-fruits-corporate.webp';
import fruitsHotelImage from '../assets/generated/item-fruits-hotel.webp';
import fruitsRestaurantImage from '../assets/generated/item-fruits-restaurant.webp';
import fruitsCafeteriaImage from '../assets/generated/item-fruits-cafeteria.webp';
import fruitsHospitalImage from '../assets/generated/item-fruits-hospital.webp';
import fruitsEducationImage from '../assets/generated/item-fruits-education.webp';
import fruitsEventsImage from '../assets/generated/item-fruits-events.webp';
import staffingPermanentImage from '../assets/generated/item-staffing-permanent.webp';
import staffingTemporaryImage from '../assets/generated/item-staffing-temporary.webp';
import staffingContractImage from '../assets/generated/item-staffing-contract.webp';
import staffingOfficeSupportImage from '../assets/generated/item-staffing-office-support.webp';
import staffingFrontOfficeImage from '../assets/generated/item-staffing-front-office.webp';
import staffingCustomerSupportImage from '../assets/generated/item-staffing-customer-support.webp';
import staffingDataEntryImage from '../assets/generated/item-staffing-data-entry.webp';
import staffingWarehouseImage from '../assets/generated/item-staffing-warehouse.webp';
import staffingSkilledImage from '../assets/generated/item-staffing-skilled.webp';
import staffingSemiSkilledImage from '../assets/generated/item-staffing-semi-skilled.webp';
import pestGeneralImage from '../assets/generated/item-pest-general.webp';
import pestCockroachImage from '../assets/generated/item-pest-cockroach.webp';
import pestAntImage from '../assets/generated/item-pest-ant.webp';
import pestSpiderImage from '../assets/generated/item-pest-spider.webp';
import pestTermiteImage from '../assets/generated/item-pest-termite.webp';
import pestPreConstructionImage from '../assets/generated/item-pest-pre-construction.webp';
import pestPostConstructionImage from '../assets/generated/item-pest-post-construction.webp';
import pestRodentImage from '../assets/generated/item-pest-rodent.webp';
import pestMosquitoImage from '../assets/generated/item-pest-mosquito.webp';
import pestBedbugImage from '../assets/generated/item-pest-bedbug.webp';
import pestCommercialImage from '../assets/generated/item-pest-commercial.webp';
import pestResidentialImage from '../assets/generated/item-pest-residential.webp';
import pestIndustrialImage from '../assets/generated/item-pest-industrial.webp';
import pestSanitizationImage from '../assets/generated/item-pest-sanitization.webp';
import livingRoomImage from '../assets/generated/item-living-room.webp';
import tvUnitImage from '../assets/generated/item-tv-unit.webp';
import commercialInteriorImage from '../assets/generated/item-commercial-interior.webp';
import spacePlanningImage from '../assets/generated/item-space-planning.webp';
import ceilingGypsumImage from '../assets/generated/item-ceiling-gypsum.webp';
import ceilingPopImage from '../assets/generated/item-ceiling-pop.webp';
import ceilingDecorativeImage from '../assets/generated/item-ceiling-decorative.webp';
import ceilingPvcImage from '../assets/generated/item-ceiling-pvc.webp';
import ceilingLightingImage from '../assets/generated/item-ceiling-lighting.webp';

const iconMap: Record<string, React.ElementType> = { LayoutDashboard, Armchair, Layers, ShieldCheck, Sparkles, Bug, Leaf, UserCheck };

const includedServiceImages: Record<string, string> = {
  // Interior Design
  'Residential Interiors': interiorImage,
  'Commercial Interiors': commercialInteriorImage,
  'Office Interior Design': officeInteriorImage,
  'Modular Kitchens': modularKitchenImage,
  Wardrobes: wardrobeImage,
  'TV Units': tvUnitImage,
  'Living Room Design': livingRoomImage,
  'Bedroom Design': '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.21 PM (1).jpeg',
  'Curtains & Blinds': '/curtains/WhatsApp Image 2026-08-21 at 6.07.10 PM.jpeg',
  'Headboard Design': '/works/WhatsApp Image 2026-08-25 at 9.55.36 AM (1).jpeg',
  'Space Planning': spacePlanningImage,
  'Interior Renovation': interiorRenovationImage,

  // Furniture Solutions
  'Modular Furniture': '/works/WhatsApp Image 2026-08-25 at 9.55.35 AM (1).jpeg',
  'Office Furniture': '/furniture/office-furniture.jpeg',
  'Home Furniture': '/works/WhatsApp Image 2026-08-25 at 9.55.33 AM.jpeg',
  'Wooden Furniture': '/works/WhatsApp Image 2026-08-25 at 9.55.34 AM.jpeg',
  'Storage Cabinets': wardrobeImage,
  Workstations: officeInteriorImage,
  'Reception Tables': '/reception-table-500x500.webp',
  'Conference Tables': '/Conference Tables new.jpg',
  Headboards: '/works/WhatsApp Image 2026-08-25 at 9.55.37 AM (1).jpeg',
  'Customized Furniture': '/works/WhatsApp Image 2026-08-25 at 9.55.36 AM.jpeg',

  // False Ceiling Works
  'Gypsum Ceiling': ceilingGypsumImage,
  'POP Ceiling': ceilingPopImage,
  'Grid Ceiling': ceilingGridImage,
  'PVC Ceiling': '/Pvc celing/WhatsApp Image 2026-08-21 at 6.06.28 PM (1).jpeg',
  'Decorative Ceiling Designs': ceilingDecorativeImage,
  'Lighting Integration': ceilingLightingImage,
  'Commercial Ceiling Solutions': '/Lighting integration (profile light)/WhatsApp Image 2026-08-21 at 6.06.24 PM.jpeg',
  'Residential Ceiling Solutions': '/Lighting integration (profile light)/WhatsApp Image 2026-08-21 at 6.06.25 PM.jpeg',

  // Security Services
  'Security Guards': securityImage,
  'Corporate Security': '/images/security-guard.png',
  'Apartment Security': securityApartmentImage,
  'Factory Security': securityFactoryImage,
  'Event Security': securityEventImage,
  'Office Security': securityImage,
  'Visitor Management': staffingFrontOfficeImage,
  'Access Control Support': staffingOfficeSupportImage,

  // Housekeeping & Maid Services
  'Housekeeping Staff': housekeepingImage,
  'Office Cleaning': housekeepingOfficeSupportImage,
  'Residential Maid Services': housekeepingResidentialImage,
  'Deep Cleaning Support': housekeepingDeepImage,
  'Pantry Staff': housekeepingPantryImage,
  'Office Boy Services': staffingOfficeSupportImage,
  'Cleaning Staff': housekeepingDeepImage,
  'Facility Support Staff': housekeepingResidentialImage,

  // Pest Control Services
  'General Pest Control': pestGeneralImage,
  'Cockroach Control': pestCockroachImage,
  'Ant Control': pestAntImage,
  'Spider Control': pestSpiderImage,
  'Termite Control': pestTermiteImage,
  'Pre-Construction Treatment': pestPreConstructionImage,
  'Post-Construction Treatment': pestPostConstructionImage,
  'Rodent Control': pestRodentImage,
  'Mosquito Control': pestMosquitoImage,
  'Bed Bug Treatment': pestBedbugImage,
  'Commercial Pest Management': pestCommercialImage,
  'Residential Pest Control': pestResidentialImage,
  'Industrial Pest Control': pestIndustrialImage,
  'Sanitization & Disinfection': pestSanitizationImage,

  // Fresh Fruits Supply
  'Corporate Offices': fruitsCorporateImage,
  Hotels: fruitsHotelImage,
  Restaurants: fruitsRestaurantImage,
  Cafeterias: fruitsCafeteriaImage,
  Hospitals: fruitsHospitalImage,
  'Educational Institutions': fruitsEducationImage,
  'Events & Functions': fruitsEventsImage,

  // Staffing Solutions
  'Permanent Staffing': staffingPermanentImage,
  'Temporary Staffing': staffingTemporaryImage,
  'Contract Staffing': staffingContractImage,
  'Office Support Staff': staffingOfficeSupportImage,
  'Security Personnel': securityApartmentImage,
  'Front Office Executives': staffingFrontOfficeImage,
  'Customer Support Executives': staffingCustomerSupportImage,
  'Data Entry Operators': staffingDataEntryImage,
  'Warehouse Staff': staffingWarehouseImage,
  'Skilled Workforce': staffingSkilledImage,
  'Semi-skilled Workforce': staffingSemiSkilledImage,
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
                    className="group relative overflow-hidden rounded border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="bg-gray-50 flex items-center justify-center p-3">
                      <img
                        src={includedServiceImages[item] ?? service.image}
                        alt={item}
                        className="w-full h-auto max-h-64 object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="px-4 py-3 border-t border-gray-100">
                      <h3 className="font-heading text-sm font-bold text-navy-900">{item}</h3>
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
