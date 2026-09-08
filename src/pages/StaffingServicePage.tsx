import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ChevronRight, UserCheck, TrendingUp, Users, FileText, Briefcase, Building2, ArrowRight, Phone, Zap, Target, Award, RefreshCw } from 'lucide-react';
import CTASection from '../components/sections/CTASection';
import { contact } from '../data/contact';

const engagementModels = [
  {
    icon: UserCheck,
    title: 'Permanent Staffing',
    tag: 'Full-Time',
    desc: 'Long-term placements for core business roles. We identify, assess, and place candidates who align with your culture and growth goals.',
  },
  {
    icon: RefreshCw,
    title: 'Temporary Staffing',
    tag: 'Short-Term',
    desc: 'Flexible workforce solutions for seasonal demand, project peaks, or short-term operational requirements.',
  },
  {
    icon: FileText,
    title: 'Contract Staffing',
    tag: 'Project-Based',
    desc: 'Fixed-cost or SOW model engagements. Deploy skilled professionals for defined project timelines without long-term commitments.',
  },
  {
    icon: ArrowRight,
    title: 'Contract to Hire',
    tag: 'Evaluate First',
    desc: 'Assess candidates on the job before making a permanent offer. Reduce hiring risk while building a strong team.',
  },
  {
    icon: TrendingUp,
    title: 'CXO & Senior Management',
    tag: 'Leadership',
    desc: 'Specialized executive search for C-suite, VP, and senior leadership positions. We focus on key roles that drive business outcomes.',
  },
  {
    icon: Users,
    title: 'Volume Hiring',
    tag: 'Large Scale',
    desc: 'Rapid deployment of large verified workforces. We mean business — high-volume hiring executed with speed and precision.',
  },
  {
    icon: Building2,
    title: 'IT Staff Augmentation',
    tag: 'Technology',
    desc: 'On-demand technology professionals to supplement your existing teams for sprints, projects, or long-term engagements.',
  },
  {
    icon: Briefcase,
    title: 'RPO Services',
    tag: 'Outsourced',
    desc: 'End-to-end Recruitment Process Outsourcing. We manage your entire hiring function so you focus on your core business.',
  },
];

const roleCategories = [
  { category: 'Corporate & Office', roles: ['Front Office Executives', 'Customer Support Executives', 'Data Entry Operators', 'Office Support Staff', 'Admin Assistants'] },
  { category: 'Facility & Support', roles: ['Housekeeping Staff', 'Pantry Staff', 'Office Boy Services', 'Cleaning Staff', 'Facility Support Staff'] },
  { category: 'Security', roles: ['Security Guards', 'Corporate Security', 'Apartment Security', 'Factory Security', 'Event Security'] },
  { category: 'Warehouse & Logistics', roles: ['Warehouse Staff', 'Helpers', 'Loading & Unloading Staff', 'Inventory Staff'] },
  { category: 'Skilled & Technical', roles: ['Skilled Workforce', 'Semi-skilled Workforce', 'Technicians', 'Supervisors'] },
  { category: 'IT & Technology', roles: ['Software Developers', 'QA Engineers', 'IT Support', 'Project Managers', 'Business Analysts'] },
];

const industries = [
  'Information Technology', 'Banking & Finance', 'Healthcare & Pharma',
  'Manufacturing', 'Retail & E-Commerce', 'Hospitality',
  'Logistics & Warehousing', 'Education', 'Telecom',
  'Media & Entertainment', 'Construction', 'Government',
];

const differentiators = [
  { icon: CheckCircle, title: 'Background Verified', desc: 'Every candidate undergoes thorough background and reference verification before deployment.' },
  { icon: Zap, title: 'Fast Turnaround', desc: 'Urgent requirements fulfilled quickly — from brief to deployment in the shortest possible time.' },
  { icon: Target, title: 'Role-Specific Matching', desc: 'We match candidates not just on skills but on cultural fit, experience, and long-term potential.' },
  { icon: Award, title: 'Replacement Guarantee', desc: 'If a placed candidate does not meet expectations, we provide a replacement at no additional cost.' },
];

export default function StaffingServicePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end bg-navy-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=80"
            alt="Staffing Solutions"
            className="w-full h-full object-cover opacity-25"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/75 to-navy-900/30" />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-14 pt-32 w-full">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-5" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/services" className="hover:text-gold-400 transition-colors">Services</Link>
            <ChevronRight size={12} />
            <span className="text-gold-400">Staffing Solutions</span>
          </nav>

          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-gold-500 rounded flex items-center justify-center shrink-0">
              <UserCheck size={22} className="text-navy-900" />
            </div>
            <div>
              <span className="text-gold-500 text-xs font-semibold tracking-widest uppercase block mb-1">Workforce Solutions</span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight"
              >
                Staffing Solutions
              </motion.h1>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/70 text-lg max-w-2xl"
          >
            Manpower, executive search, IT & Non-IT staff augmentation, and RPO services — connecting businesses with the right talent at every level.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-6 mt-8"
          >
            {[
              { value: '18+', label: 'Staff Categories' },
              { value: '100%', label: 'Verified Candidates' },
              { value: 'Junior–CXO', label: 'All Seniority Levels' },
              { value: 'IT & Non-IT', label: 'Both Domains' },
            ].map((stat) => (
              <div key={stat.label} className="border-l-2 border-gold-500 pl-3">
                <p className="text-white font-bold font-heading text-xl">{stat.value}</p>
                <p className="text-white/50 text-xs">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">How We Engage</span>
            <h2 className="font-heading text-2xl font-bold text-navy-900">8 Engagement Models</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-xl">Choose the model that fits your business — from a single hire to full RPO outsourcing.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {engagementModels.map((model, i) => (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="border border-gray-100 rounded p-5 hover:border-gold-500/40 hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 bg-navy-900 rounded flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                    <model.icon size={16} className="text-gold-500 group-hover:text-navy-900 transition-colors" />
                  </div>
                  <span className="text-[10px] font-semibold bg-surface text-navy-800 px-2 py-0.5 rounded border border-gray-200">{model.tag}</span>
                </div>
                <h3 className="font-heading font-bold text-navy-900 text-sm mb-2">{model.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{model.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles We Staff */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">Talent Categories</span>
            <h2 className="font-heading text-2xl font-bold text-navy-900">Roles We Staff</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-xl">From entry-level support to senior leadership — we cover every workforce requirement.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {roleCategories.map((cat, i) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-white border border-gray-100 rounded p-5 hover:border-gold-500/30 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-5 bg-gold-500 rounded" />
                  <h3 className="font-heading font-bold text-navy-900 text-sm">{cat.category}</h3>
                </div>
                <div className="space-y-1.5">
                  {cat.roles.map((role) => (
                    <div key={role} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle size={11} className="text-gold-500 shrink-0" />
                      {role}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries + Why Us side by side */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12">
          {/* Industries */}
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">Sectors</span>
            <h2 className="font-heading text-2xl font-bold text-navy-900 mb-6">Industries We Recruit For</h2>
            <div className="grid grid-cols-2 gap-2">
              {industries.map((ind, i) => (
                <motion.div
                  key={ind}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="flex items-center gap-2 text-sm text-gray-700 py-2 border-b border-gray-50"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                  {ind}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Why Us */}
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-2 block">Our Edge</span>
            <h2 className="font-heading text-2xl font-bold text-navy-900 mb-6">Why Choose Us for Staffing?</h2>
            <div className="space-y-4">
              {differentiators.map((d, i) => (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="flex gap-4 p-4 border border-gray-100 rounded hover:border-gold-500/30 hover:shadow-sm transition-all"
                >
                  <div className="w-9 h-9 bg-navy-900 rounded flex items-center justify-center shrink-0">
                    <d.icon size={15} className="text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-navy-900 text-sm mb-1">{d.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{d.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-500 mb-2 block">How It Works</span>
            <h2 className="font-heading text-2xl font-bold text-white">Our Hiring Process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { step: '01', title: 'Requirement Brief', desc: 'Share your role requirements, team size, skills needed, and deployment timeline.' },
              { step: '02', title: 'Candidate Sourcing', desc: 'We source from our talent network, job portals, and referral database.' },
              { step: '03', title: 'Screening & Shortlisting', desc: 'Candidates are screened on skills, experience, and background verification.' },
              { step: '04', title: 'Client Interview', desc: 'We coordinate interviews between your team and shortlisted candidates.' },
              { step: '05', title: 'Deployment', desc: 'Selected candidates are deployed with proper onboarding support.' },
              { step: '06', title: 'Follow-Up', desc: 'Regular check-ins to ensure performance, satisfaction, and retention.' },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="border border-white/10 rounded p-5 hover:border-gold-500/40 transition-colors"
              >
                <span className="text-3xl font-bold font-heading text-gold-500/30 block mb-3">{step.step}</span>
                <h3 className="font-heading font-bold text-white text-sm mb-2">{step.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + Contact */}
      <section className="py-14 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3 block">Get Started</span>
          <h2 className="font-heading text-3xl font-bold text-navy-900 mb-4">Ready to Build Your Team?</h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto text-sm leading-relaxed">
            Share your manpower requirements and our staffing specialists will get back to you with a tailored proposal.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="bg-gold-500 text-navy-900 px-8 py-3.5 font-semibold rounded flex items-center gap-2 hover:bg-gold-400 transition-colors text-sm"
            >
              Request Manpower <ArrowRight size={15} />
            </Link>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hi, I would like to discuss staffing requirements for my business.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-200 text-navy-900 px-8 py-3.5 font-semibold rounded flex items-center gap-2 hover:border-navy-800 transition-colors text-sm"
            >
              WhatsApp Us
            </a>
            <a
              href={`tel:${contact.phones[0].replace(/\s/g, '')}`}
              className="border border-gray-200 text-navy-900 px-8 py-3.5 font-semibold rounded flex items-center gap-2 hover:border-navy-800 transition-colors text-sm"
            >
              <Phone size={14} /> {contact.phones[0]}
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
