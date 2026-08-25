import { motion } from 'framer-motion';
import { UserCheck, FileText, Building2, Sparkles, Shield, Warehouse, Wrench, HardHat, Clock, CheckCircle, ArrowRight, Users, BadgeCheck, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';
import { staffingCategories } from '../data/content';
import { contact } from '../data/contact';
import housekeepingWorkerImage from '../assets/generated/item-housekeeping-residential.webp';
import securityWorkerImage from '../assets/generated/item-security-apartment.webp';
import permanentStaffingImage from '../assets/generated/item-staffing-permanent.webp';
import temporaryStaffingImage from '../assets/generated/item-staffing-temporary.webp';
import contractStaffingImage from '../assets/generated/item-staffing-contract.webp';
import corporateSupportImage from '../assets/generated/item-staffing-office-support.webp';
import warehouseStaffingImage from '../assets/generated/item-staffing-warehouse.webp';
import skilledStaffingImage from '../assets/generated/item-staffing-skilled.webp';
import semiSkilledStaffingImage from '../assets/generated/item-staffing-semi-skilled.webp';

const iconMap: Record<string, React.ElementType> = { UserCheck, UserClock: Clock, FileText, Building2, Sparkles, Shield, Warehouse, Wrench, HardHat };

const staffingImages: Record<string, string> = {
  'Permanent Staffing': permanentStaffingImage,
  'Temporary Staffing': temporaryStaffingImage,
  'Contract Staffing': contractStaffingImage,
  'Corporate Support': corporateSupportImage,
  'Housekeeping Workforce': housekeepingWorkerImage,
  'Security Workforce': securityWorkerImage,
  'Warehouse Workforce': warehouseStaffingImage,
  'Skilled Workforce': skilledStaffingImage,
  'Semi-Skilled Workforce': semiSkilledStaffingImage,
};

const whyStaffing = [
  { icon: BadgeCheck, title: 'Verified Candidates', desc: 'Every candidate goes through a thorough background verification and skill assessment before placement.' },
  { icon: Users, title: 'Wide Talent Pool', desc: 'Access to a large database of skilled, semi-skilled, and unskilled professionals across various domains.' },
  { icon: Clock, title: 'Quick Deployment', desc: 'Fast turnaround from requirement submission to candidate deployment — minimising downtime.' },
  { icon: CheckCircle, title: 'Flexible Contracts', desc: 'Permanent, temporary, or contract staffing — tailored to suit your business model and budget.' },
];

const rolesList = [
  'Front Office Executives', 'Customer Support Staff', 'Data Entry Operators',
  'Security Guards', 'Housekeeping Staff', 'Office Boys',
  'Warehouse Helpers', 'Skilled Technicians', 'Semi-Skilled Workers',
  'Pantry & Cafeteria Staff', 'Admin Assistants', 'Facility Support Staff',
];

export default function StaffingPage() {
  return (
    <>
      <PageHero
        breadcrumb="Staffing Solutions"
        title="The Right People for the Right Roles."
        subtitle="We help businesses identify, verify, and deploy suitable manpower across multiple roles and industries — quickly and reliably."
      />

      {/* Intro Stats */}
      <section className="bg-navy-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: '9+', label: 'Staffing Categories' },
              { value: '100%', label: 'Background Verified' },
              { value: '12+', label: 'Roles Covered' },
              { value: 'Fast', label: 'Quick Deployment' },
            ].map((stat) => (
              <div key={stat.label} className="border border-white/10 rounded p-5">
                <p className="text-gold-500 text-3xl font-heading font-bold mb-1">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staffing Categories Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Our Staffing Solutions"
            title="Workforce Solutions for Every Business Need"
            subtitle="Whether you need permanent employees, temporary staff, or contract workers — we have the right solution for you."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {staffingCategories.map((cat, i) => {
              const Icon = iconMap[cat.icon];
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group overflow-hidden border border-gray-100 rounded-lg hover:border-gold-500/40 hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden bg-navy-900">
                    <img
                      src={staffingImages[cat.title]}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/30 to-transparent" />
                    <div className="absolute top-3 left-3 w-10 h-10 bg-gold-500 rounded flex items-center justify-center shadow-md">
                      {Icon && <Icon size={18} className="text-navy-900" />}
                    </div>
                    <div className="absolute bottom-3 left-0 right-0 px-4">
                      <h3 className="font-heading font-bold text-white text-base leading-tight">{cat.title}</h3>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">{cat.desc}</p>
                    <Link
                      to="/contact"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-600 transition-colors group/link"
                    >
                      Request This Workforce <ArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roles We Place */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Roles We Cover"
            title="A Wide Range of Positions Across Industries"
            subtitle="We place candidates across dozens of roles — from office support to skilled technical positions."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {rolesList.map((role, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="flex items-center gap-2.5 bg-white border border-gray-100 rounded-lg px-4 py-3 hover:border-gold-500/40 hover:shadow-sm transition-all"
              >
                <CheckCircle size={15} className="text-gold-500 shrink-0" />
                <span className="text-sm text-navy-900 font-medium">{role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Staffing */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Why Choose Us"
            title="Reliable Staffing. Dependable Results."
            subtitle="We go beyond just providing manpower — we deliver the right fit for your team and culture."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyStaffing.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-surface border border-gray-100 rounded-lg p-6 hover:border-gold-500/30 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon size={22} className="text-gold-600" />
                </div>
                <h3 className="font-heading font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Staffing Process */}
      <section className="py-16 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading label="How It Works" title="Our Staffing Process" center={true} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {[
              { step: '01', title: 'Share Requirements', desc: 'Tell us the role, skills needed, number of staff, and expected joining timeline.' },
              { step: '02', title: 'Candidate Sourcing', desc: 'We search our database and network to shortlist suitable candidates quickly.' },
              { step: '03', title: 'Screening & Verification', desc: 'Candidates are interviewed, skill-tested, and background-verified.' },
              { step: '04', title: 'Deployment', desc: 'Verified candidates are deployed as per your schedule and requirement.' },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="border border-white/10 rounded-lg p-6 relative"
              >
                <span className="text-5xl font-heading font-bold text-white/5 absolute top-4 right-4 select-none">{s.step}</span>
                <span className="text-gold-500 text-xs font-bold tracking-widest uppercase block mb-3">Step {s.step}</span>
                <h3 className="font-heading font-bold text-white mb-2">{s.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick CTA Banner */}
      <section className="py-12 bg-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-bold text-navy-900 text-xl mb-1">Looking for the Right Staff?</h2>
            <p className="text-navy-800 text-sm">Call us or send a WhatsApp message — our team will respond promptly.</p>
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
              Request Manpower <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
