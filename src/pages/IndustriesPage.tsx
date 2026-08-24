import { motion } from 'framer-motion';
import { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, CalendarDays } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';
import { industries } from '../data/content';
import apartmentImage from '../assets/generated/item-security-apartment.webp';
import officeImage from '../assets/generated/item-office-interior.webp';
import itCompanyImage from '../assets/generated/item-staffing-customer-support.webp';
import hospitalImage from '../assets/generated/item-fruits-hospital.webp';
import educationImage from '../assets/generated/item-fruits-education.webp';
import hotelImage from '../assets/generated/item-fruits-hotel.webp';
import restaurantImage from '../assets/generated/item-fruits-restaurant.webp';
import warehouseImage from '../assets/generated/item-staffing-warehouse.webp';
import retailImage from '../assets/generated/industry-retail.webp';
import securityImage from '../assets/generated/service-security.webp';
import manufacturingImage from '../assets/generated/item-staffing-semi-skilled.webp';
import eventImage from '../assets/generated/item-security-event.webp';

const iconMap: Record<string, React.ElementType> = { Home, Building2, Monitor, Cross, GraduationCap, Hotel, UtensilsCrossed, Warehouse, ShoppingBag, Building, Factory, CalendarDays };

const industryImages: Record<string, string> = {
  'Residential Communities': apartmentImage,
  'Corporate Offices': officeImage,
  'IT Companies': itCompanyImage,
  Hospitals: hospitalImage,
  'Educational Institutions': educationImage,
  Hotels: hotelImage,
  Restaurants: restaurantImage,
  Warehouses: warehouseImage,
  'Retail Stores': retailImage,
  'Commercial Buildings': securityImage,
  'Manufacturing Units': manufacturingImage,
  'Event Management': eventImage,
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Industries"
        title="Industries We Serve"
        subtitle="Delivering professional services across diverse sectors in Hyderabad."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading label="Sectors" title="Serving Diverse Industries" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => {
              const Icon = iconMap[ind.icon];
              return (
                <motion.div
                  key={ind.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group overflow-hidden border border-gray-100 rounded hover:border-gold-500/40 hover:shadow-lg transition-all"
                >
                  <div className="relative h-44 overflow-hidden bg-navy-900">
                    <img
                      src={industryImages[ind.title]}
                      alt={ind.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/20 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 bg-gold-500 rounded flex items-center justify-center">
                      {Icon && <Icon size={20} className="text-navy-900" />}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-navy-900 mb-2">{ind.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{ind.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
