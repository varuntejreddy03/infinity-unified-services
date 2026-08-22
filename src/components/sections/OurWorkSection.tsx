import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const photos = [
  { src: '/curtains/WhatsApp Image 2026-08-21 at 6.07.10 PM.jpeg', label: 'Curtains & Blinds', link: '/services/interior-design' },
  { src: '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.21 PM (1).jpeg', label: 'POP Ceiling', link: '/services/false-ceiling' },
  { src: '/curtains/WhatsApp Image 2026-08-21 at 6.07.12 PM.jpeg', label: 'Living Room Curtains', link: '/services/interior-design' },
  { src: '/Lighting integration (profile light)/WhatsApp Image 2026-08-21 at 6.06.24 PM (1).jpeg', label: 'Profile Light Integration', link: '/services/false-ceiling' },
  { src: '/Binding design and wall frame decor/WhatsApp Image 2026-08-21 at 6.06.26 PM.jpeg', label: 'Wall Frame Decor', link: '/services/interior-design' },
  { src: '/Pvc celing/WhatsApp Image 2026-08-21 at 6.06.28 PM.jpeg', label: 'PVC Ceiling', link: '/services/false-ceiling' },
  { src: '/curtains/WhatsApp Image 2026-08-21 at 6.07.14 PM.jpeg', label: 'Bedroom Curtains', link: '/services/furniture' },
  { src: '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.22 PM (1).jpeg', label: 'Gypsum Ceiling Design', link: '/services/false-ceiling' },
  { src: '/curtains/WhatsApp Image 2026-08-21 at 6.07.16 PM.jpeg', label: 'Sheer Curtains', link: '/services/interior-design' },
  { src: '/Lighting integration (profile light)/WhatsApp Image 2026-08-21 at 6.06.25 PM.jpeg', label: 'Cove Lighting', link: '/services/false-ceiling' },
  { src: '/Binding design and wall frame decor/WhatsApp Image 2026-08-21 at 6.06.27 PM.jpeg', label: 'Interior Wall Styling', link: '/services/interior-design' },
  { src: '/pest-control/general-real.jpeg', label: 'General Pest Control', link: '/services/pest-control' },
  { src: '/pest-control/commercial-real.jpeg', label: 'Commercial Pest Control', link: '/services/pest-control' },
  { src: '/pest-control/cockroach-real.jpeg', label: 'Cockroach Control', link: '/services/pest-control' },
  { src: '/pest-control/rodent-real.jpeg', label: 'Rodent Control', link: '/services/pest-control' },
  { src: '/pest-control/termite-real.jpeg', label: 'Termite Control', link: '/services/pest-control' },
  { src: '/pest-control/mosquito-real.jpeg', label: 'Mosquito Control', link: '/services/pest-control' },
  { src: '/Pvc celing/WhatsApp Image 2026-08-21 at 6.06.29 PM.jpeg', label: 'Modern PVC Ceiling', link: '/services/false-ceiling' },
  { src: '/furniture/beds-headboards.jpeg', label: 'Beds & Headboards', link: '/services/furniture' },
  { src: '/furniture/custom-furniture.jpeg', label: 'Custom Furniture', link: '/services/furniture' },
  { src: '/furniture/dining-sets.jpeg', label: 'Dining Sets', link: '/services/furniture' },
  { src: '/furniture/office-furniture.jpeg', label: 'Office Furniture', link: '/services/furniture' },
  { src: '/furniture/sofas-lounges.jpeg', label: 'Sofas & Lounges', link: '/services/furniture' },
];

export default function OurWorkSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="Our Work"
          title="Real Projects. Real Results."
          subtitle="A glimpse of our completed work across interiors, curtains, ceilings, and lighting."
        />

        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative overflow-hidden rounded break-inside-avoid cursor-pointer"
            >
              <Link to={photo.link}>
                <img
                  src={photo.src}
                  alt={photo.label}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
