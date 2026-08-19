import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import logo from '../../assets/logo.png';
import { contact, navLinks } from '../../data/contact';
import { services } from '../../data/services';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1 */}
        <div>
          <div className="bg-white rounded-lg px-3 py-2 inline-block mb-4">
            <img src={logo} alt="Infinity Unified Services" className="h-12 w-auto" />
          </div>
          <p className="text-gold-500 font-semibold text-sm mb-3">One Partner. Multiple Solutions.</p>
          <p className="text-white/60 text-sm leading-relaxed">
            Professional services for homes, businesses, organizations, and industries across Hyderabad.
          </p>
          <div className="flex gap-3 mt-5">
            {[{href: contact.social.facebook, label: 'Facebook', d: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z'},{href: contact.social.instagram, label: 'Instagram', d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z'},{href: contact.social.linkedin, label: 'LinkedIn', d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'}].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="w-9 h-9 rounded border border-white/20 flex items-center justify-center hover:border-gold-500 hover:text-gold-500 transition-colors">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={s.d}/></svg>
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-500 mb-5">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-white/60 text-sm hover:text-gold-400 transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-500 mb-5">Services</h3>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/services/${s.slug}`} className="text-white/60 text-sm hover:text-gold-400 transition-colors">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gold-500 mb-5">Contact</h3>
          <ul className="space-y-3 text-sm text-white/60">
            {contact.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-gold-400 transition-colors">
                  <Phone size={13} className="text-gold-500 shrink-0" /> {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-gold-400 transition-colors">
                <Mail size={13} className="text-gold-500 shrink-0" /> {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={13} className="text-gold-500 shrink-0 mt-0.5" />
              <span>{contact.address.line1}, {contact.address.line2}, {contact.address.city}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={13} className="text-gold-500 shrink-0 mt-0.5" />
              <span>Mon–Sun: 9:00 AM – 10:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} Infinity Unified Services. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold-400 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
