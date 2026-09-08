import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { UserCheck, Clock, FileText, Building2, Sparkles, Shield, Warehouse, Wrench, HardHat, TrendingUp, Users, Briefcase } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTASection from '../components/sections/CTASection';

const coreSolutions = [
  {
    icon: TrendingUp,
    title: 'CXO & Senior Management Hiring',
    desc: 'Specialized team focused on key and senior-level positions. We identify, assess, and place C-suite and leadership talent that drives business growth.',
  },
  {
    icon: Users,
    title: 'Volume Hiring',
    desc: 'We mean business. Rapid large-scale deployment of verified candidates to meet high-volume workforce requirements on time.',
  },
  {
    icon: FileText,
    title: 'Contract & Contract to Hire',
    desc: 'Fixed cost or SOW model. Flexible engagement options that let you evaluate talent before making permanent commitments.',
  },
  {
    icon: Briefcase,
    title: 'RPO Services',
    desc: 'End-to-end Recruitment Process Outsourcing — we manage your entire hiring function so you can focus on your core business.',
  },
  {
    icon: Building2,
    title: 'IT Staff Augmentation',
    desc: 'Skilled technology professionals deployed on-demand to supplement your existing teams for projects, sprints, or long-term needs.',
  },
  {
    icon: UserCheck,
    title: 'Non-IT Staff Augmentation',
    desc: 'Reliable non-technology workforce across operations, support, facility, and administrative functions.',
  },
];

const staffingCategories = [
  { title: 'Permanent Staffing', desc: 'Long-term placements for core business roles.', icon: UserCheck },
  { title: 'Temporary Staffing', desc: 'Flexible workforce for short-term requirements.', icon: Clock },
  { title: 'Contract Staffing', desc: 'Project-based staffing with defined timelines.', icon: FileText },
  { title: 'Corporate Support', desc: 'Front office, admin, and customer support executives.', icon: Building2 },
  { title: 'Housekeeping Workforce', desc: 'Trained housekeeping and cleaning staff.', icon: Sparkles },
  { title: 'Security Workforce', desc: 'Verified and trained security personnel.', icon: Shield },
  { title: 'Warehouse Workforce', desc: 'Helpers and skilled staff for logistics operations.', icon: Warehouse },
  { title: 'Skilled Workforce', desc: 'Technically skilled professionals for specialized roles.', icon: Wrench },
  { title: 'Semi-Skilled Workforce', desc: 'Reliable semi-skilled staff for support operations.', icon: HardHat },
];

const industries = [
  'Information Technology', 'Banking & Finance', 'Healthcare', 'Manufacturing',
  'Retail & E-Commerce', 'Hospitality', 'Logistics & Warehousing', 'Education',
  'Real Estate', 'Facility Management', 'FMCG', 'Corporate Offices',
];

export default function StaffingPage() {
  return (
    <>
      <PageHero
        breadcrumb="Staffing Solutions"
        title="The Right People for the Right Roles."
        subtitle="Manpower, executive search, contingent staffing, IT & Non-IT staff augmentation, and RPO services — tailored to your business requirements."
      />

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3 block">Who We Are</span>
          <h2 className="font-heading text-3xl font-bold text-navy-900 mb-5">A Dynamic & Dependable Staffing Partner</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Infinity Unified Services provides manpower, executive search, contingent staffing, IT and Non-IT staff augmentation, and RPO services — helping businesses across Hyderabad build reliable, high-performing teams at every level.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {[
              { value: '18+', label: 'Staff Categories' },
              { value: '100%', label: 'Background Verified' },
              { value: 'All Levels', label: 'Junior to CXO' },
              { value: 'IT & Non-IT', label: 'Both Domains' },
            ].map((s) => (
              <div key={s.label} className="border-l-2 border-gold-500 pl-4 text-left">
                <p className="font-heading font-bold text-navy-900 text-2xl">{s.value}</p>
                <p className="text-gray-500 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Solutions */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading label="Core Solutions" title="What We Specialize In" subtitle="Comprehensive staffing solutions across every engagement model and seniority level." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreSolutions.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-white border border-gray-100 rounded p-6 hover:border-gold-500/40 hover:shadow-md transition-all"
              >
                <div className="w-11 h-11 bg-navy-900 rounded flex items-center justify-center mb-4">
                  <item.icon size={20} className="text-gold-500" />
                </div>
                <h3 className="font-heading font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Staffing Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading label="Workforce Categories" title="Roles We Staff" subtitle="From entry-level support staff to senior executives — we cover every workforce requirement." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {staffingCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="flex items-start gap-4 p-5 border border-gray-100 rounded hover:border-gold-500/30 hover:shadow-sm transition-all"
              >
                <div className="w-9 h-9 bg-navy-900/5 rounded flex items-center justify-center shrink-0">
                  <cat.icon size={16} className="text-navy-800" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-navy-900 text-sm mb-1">{cat.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{cat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gold-500 text-navy-900 px-8 py-4 font-semibold rounded hover:bg-gold-400 transition-colors"
            >
              Request Manpower
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading label="Industries" title="Industries We Serve" subtitle="Staffing expertise across diverse sectors." light />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {industries.map((ind, i) => (
              <motion.div
                key={ind}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="border border-white/10 rounded px-4 py-3 text-sm text-white/70 hover:border-gold-500/50 hover:text-white transition-colors text-center"
              >
                {ind}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading label="Why Us" title="Why Choose Infinity Unified Services for Staffing?" />
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              'Background-verified and reference-checked candidates',
              'CXO and senior management hiring expertise',
              'Volume hiring capability for large-scale deployments',
              'IT and Non-IT staff augmentation services',
              'RPO services for end-to-end recruitment outsourcing',
              'Contract and contract-to-hire engagement models',
              'Dedicated account management',
              'Replacement guarantee for unsuitable placements',
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="flex items-center gap-3 bg-white border border-gray-100 rounded px-4 py-3 text-sm text-gray-700"
              >
                <span className="w-2 h-2 rounded-full bg-gold-500 shrink-0" />
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
