import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import interiorImage from '../../assets/generated/service-interior.webp';
import furnitureImage from '../../assets/generated/service-furniture.webp';
import ceilingImage from '../../assets/generated/service-ceiling.webp';
import securityImage from '../../assets/generated/service-security.webp';
import housekeepingImage from '../../assets/generated/service-housekeeping.webp';
import pestControlImage from '../../assets/generated/service-pest-control.webp';
import fruitsImage from '../../assets/generated/service-fruits.webp';
import staffingImage from '../../assets/generated/service-staffing.webp';

const photos = [
  { src: interiorImage, label: 'Interior Design', link: '/services/interior-design' },
  { src: furnitureImage, label: 'Furniture Solutions', link: '/services/furniture' },
  { src: ceilingImage, label: 'False Ceiling Works', link: '/services/false-ceiling' },
  { src: securityImage, label: 'Security Services', link: '/services/security' },
  { src: housekeepingImage, label: 'Housekeeping Services', link: '/services/housekeeping' },
  { src: pestControlImage, label: 'Pest Control', link: '/services/pest-control' },
  { src: fruitsImage, label: 'Fresh Fruits Supply', link: '/services/fresh-fruits' },
  { src: staffingImage, label: 'Staffing Solutions', link: '/services/staffing' },
];

export default function OurWorkSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="Our Expertise"
          title="One Standard. Every Service."
          subtitle="A coordinated team and a consistent commitment to quality across every service we provide."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative overflow-hidden rounded aspect-[4/3] cursor-pointer"
            >
              <Link to={photo.link}>
                <img
                  src={photo.src}
                  alt={photo.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 inset-x-0 px-3 py-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-semibold">{photo.label}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-navy-900 text-white px-7 py-3.5 font-semibold rounded hover:bg-navy-800 transition-colors text-sm"
          >
            View All Services <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
