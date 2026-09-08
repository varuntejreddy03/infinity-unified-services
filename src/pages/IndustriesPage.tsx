import { motion } from 'framer-motion';
import { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, ArrowRight, ShieldCheck, Phone, Sparkles, Tv, Radio, HardHat, Leaf, Cpu, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';
import { contact } from '../data/contact';
import apartmentImage from '../assets/generated/item-security-apartment.webp';
import officeImage from '../assets/generated/item-office-interior.webp';
import commercialInteriorImage from '../assets/generated/item-commercial-interior.webp';
import itCompanyImage from '../assets/generated/item-staffing-customer-support.webp';
import hospitalImage from '../assets/generated/item-fruits-hospital.webp';
import educationImage from '../assets/generated/item-fruits-education.webp';
import hotelImage from '../assets/generated/item-fruits-hotel.webp';
import restaurantImage from '../assets/generated/item-fruits-restaurant.webp';
import warehouseImage from '../assets/generated/item-staffing-warehouse.webp';
import retailImage from '../assets/generated/industry-retail.webp';
import manufacturingImage from '../assets/generated/item-staffing-semi-skilled.webp';
import eventImage from '../assets/generated/item-security-event.webp';

const iconMap: Record<string, React.ElementType> = {
  Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, Tv, Radio, HardHat, Leaf, Cpu, Landmark
};

const industriesData = [
  {
    title: 'Residential Communities',
    icon: 'Home',
    image: apartmentImage,
    desc: 'Complete interior design, false ceiling, housekeeping, security, and pest control for apartments, villas, and gated communities.',
    services: ['Security Guards', 'Housekeeping Staff', 'Pest Control', 'Interior Design'],
  },
  {
    title: 'Corporate Offices',
    icon: 'Building2',
    image: commercialInteriorImage,
    desc: 'End-to-end facility management, office interior design, furniture solutions, security, and staffing for modern office spaces.',
    services: ['Office Interiors', 'Facility Staff', 'Fresh Fruit Supply', 'Corporate Security'],
  },
  {
    title: 'IT Services',
    icon: 'Monitor',
    image: itCompanyImage,
    desc: 'Round-the-clock housekeeping, security, pantry staff, IT staffing, and office setup support for tech campuses.',
    services: ['24/7 Security', 'Housekeeping', 'IT Staffing', 'Custom Furniture'],
  },
  {
    title: 'Banking & Financial Services',
    icon: 'Landmark',
    image: officeImage,
    desc: 'Staffing, security, housekeeping, and facility management solutions for banks, NBFCs, and BFSI sector organizations.',
    services: ['Corporate Security', 'Housekeeping', 'Staffing', 'Facility Management'],
  },
  {
    title: 'Healthcare & Pharma',
    icon: 'Cross',
    image: hospitalImage,
    desc: 'Specialized medical facility sanitization, trained housekeeping staff, security personnel, and fresh fruit supply for health institutions.',
    services: ['Sanitization', 'Hygiene Housekeeping', 'Security', 'Fresh Fruit Supply'],
  },
  {
    title: 'Educational Institutions',
    icon: 'GraduationCap',
    image: educationImage,
    desc: 'Comprehensive campus security, daily housekeeping, pest control, and fresh fruits supply for schools, colleges, and universities.',
    services: ['Campus Security', 'Cleaning Staff', 'Pest Control', 'Fruit Supply'],
  },
  {
    title: 'Hotels & Hospitality',
    icon: 'Hotel',
    image: hotelImage,
    desc: 'Trained hospitality housekeeping staff, pest management, customized luxury furniture, and high-grade fresh fruit supply.',
    services: ['Housekeeping Workforce', 'Luxury Furniture', 'Fruit Supply', 'Pest Management'],
  },
  {
    title: 'Retail & E-Commerce',
    icon: 'ShoppingBag',
    image: retailImage,
    desc: 'Immaculate retail housekeeping, store security personnel, modular display furniture, and interior fit-outs for retail and e-commerce.',
    services: ['Store Security', 'Daily Housekeeping', 'Display Furniture', 'Pest Control'],
  },
  {
    title: 'Telecom',
    icon: 'Radio',
    image: itCompanyImage,
    desc: 'Staffing, facility management, housekeeping, and support services for telecom companies and infrastructure operations.',
    services: ['Facility Management', 'Housekeeping', 'Security', 'Support Staffing'],
  },
  {
    title: 'Manufacturing & Operations',
    icon: 'Factory',
    image: manufacturingImage,
    desc: 'Industrial pest management, factory security guards, and reliable skilled and semi-skilled manpower for production units.',
    services: ['Factory Security', 'Industrial Pest Control', 'Skilled Manpower', 'Safety Maintenance'],
  },
  {
    title: 'Transport & Logistics',
    icon: 'Warehouse',
    image: warehouseImage,
    desc: 'Dedicated warehouse security, skilled workforce, pest management, and routine facility housekeeping for logistics hubs.',
    services: ['Warehouse Workforce', '24/7 Security', 'Rodent & Pest Control', 'Facility Cleaning'],
  },
  {
    title: 'Media & Entertainment',
    icon: 'Tv',
    image: eventImage,
    desc: 'Event security, venue housekeeping, temporary support staff, and facility services for media and entertainment organizations.',
    services: ['Event Security', 'Temporary Staff', 'Venue Cleaning', 'Facility Support'],
  },
  {
    title: 'Construction',
    icon: 'HardHat',
    image: manufacturingImage,
    desc: 'Skilled and semi-skilled workforce, pre and post-construction pest control, and facility services for construction projects.',
    services: ['Skilled Workforce', 'Pre-Construction Pest Control', 'Post-Construction Treatment', 'Security'],
  },
  {
    title: 'Agro & Agriculture',
    icon: 'Leaf',
    image: restaurantImage,
    desc: 'Fresh produce supply, pest control, and workforce solutions for agro-based businesses and food processing units.',
    services: ['Fresh Fruits Supply', 'Pest Control', 'Workforce Solutions', 'Facility Support'],
  },
  {
    title: 'Semi-Conductor & Technology',
    icon: 'Cpu',
    image: itCompanyImage,
    desc: 'Specialized staffing, facility management, and housekeeping for semiconductor and advanced technology companies.',
    services: ['IT Staffing', 'Facility Management', 'Housekeeping', 'Security'],
  },
  {
    title: 'Government & Public Sector',
    icon: 'Building',
    image: officeImage,
    desc: 'Security, housekeeping, and facility management for government offices, public institutions, and civic organizations.',
    services: ['Security Guards', 'Housekeeping', 'Pest Control', 'Facility Management'],
  },
  {
    title: 'Restaurants & F&B',
    icon: 'UtensilsCrossed',
    image: restaurantImage,
    desc: 'Daily fresh fruit supply, commercial kitchen pest control, dining furniture, and deep cleaning services for F&B businesses.',
    services: ['Fresh Fruits Supply', 'Kitchen Pest Control', 'Deep Cleaning', 'Dining Furniture'],
  },
  {
    title: 'Commercial Buildings',
    icon: 'Building2',
    image: commercialInteriorImage,
    desc: 'Complete building maintenance, multi-tenant security operations, false ceiling, and interior refurbishment for commercial complexes.',
    services: ['Facility Operations', 'Security Deployment', 'Ceiling & Interiors', 'Common Area Maintenance'],
  },
];

const sectorPillars = [
  { title: 'Single Point of Contact', desc: 'No need to manage 10 different vendors. We handle all your facilities under one unified umbrella.' },
  { title: 'Tailored SLAs & Pricing', desc: 'Customized service level agreements designed around your operational schedules and budget constraints.' },
  { title: 'Background Verified Staff', desc: 'Complete peace of mind with 100% verified security guards, housekeeping, and corporate support staff.' },
  { title: 'Rapid Response Team', desc: 'Dedicated client success managers available to resolve emergency requests promptly.' },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Industries"
        title="Industries We Serve."
        subtitle="Delivering tailored interiors, facility management, security, staffing, and supply solutions across diverse business sectors in Hyderabad."
      />

      {/* Overview Stats */}
      <section className="bg-navy-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: '18+', label: 'Sectors Served' },
              { value: '100%', label: 'Customized Plans' },
              { value: 'Single', label: 'Trusted Vendor' },
              { value: 'Hyderabad', label: 'Wide Coverage' },
            ].map((stat) => (
              <div key={stat.label} className="border border-white/10 rounded p-5">
                <p className="text-gold-500 text-3xl font-heading font-bold mb-1">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Sectors & Industry Solutions"
            title="Tailored Services for Every Sector"
            subtitle="Explore how Infinity Unified Services supports your specific industry with dedicated, high-quality solutions."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {industriesData.map((ind, i) => {
              const Icon = iconMap[ind.icon];
              return (
                <motion.div
                  key={ind.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group border border-gray-100 rounded-xl overflow-hidden hover:border-gold-500/40 hover:shadow-xl transition-all duration-300 flex flex-col bg-white"
                >
                  <div className="relative h-48 overflow-hidden bg-navy-950">
                    <img
                      src={ind.image}
                      alt={ind.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/30 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center shadow-md">
                      {Icon && <Icon size={20} className="text-navy-900" />}
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="font-heading font-bold text-white text-lg leading-snug">{ind.title}</h3>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{ind.desc}</p>
                    
                    <div className="border-t border-gray-100 pt-4 mb-4">
                      <p className="text-xs font-semibold text-navy-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <Sparkles size={13} className="text-gold-500" /> Key Services Delivered
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {ind.services.map((s) => (
                          <span key={s} className="text-[11px] font-medium bg-surface text-navy-800 px-2.5 py-1 rounded border border-gray-200">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-600 transition-colors group/link mt-auto"
                    >
                      Request Sector Proposal <ArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Businesses Partner With Us */}
      <section className="py-20 bg-surface border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Industry Partnership"
            title="Why Companies Choose Infinity Unified Services"
            subtitle="We simplify facility operations, staffing, and infrastructure for businesses of all sizes."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectorPillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white border border-gray-100 rounded-xl p-6 hover:border-gold-500/40 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center mb-4">
                  <ShieldCheck size={22} className="text-gold-600" />
                </div>
                <h3 className="font-heading font-bold text-navy-900 mb-2 text-base">{pillar.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Action Bar */}
      <section className="py-12 bg-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-bold text-navy-900 text-xl mb-1">Need a Custom Package for Your Industry?</h2>
            <p className="text-navy-800 text-sm">Get a tailored proposal and site inspection for your business or property.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${contact.phones[0].replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 bg-navy-900 text-white px-6 py-3 font-semibold rounded hover:bg-navy-800 transition-colors text-sm"
            >
              <Phone size={15} /> {contact.phones[0]}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-navy-900 px-6 py-3 font-semibold rounded hover:bg-gray-50 transition-colors text-sm"
            >
              Get Custom Quote <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
