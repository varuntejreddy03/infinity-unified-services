import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import QuoteForm from '../components/common/QuoteForm';
import { contact } from '../data/contact';

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        title="Let's Talk About Your Requirements."
        subtitle="Reach out to our team and we will get back to you promptly."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-14">
          {/* Contact Info */}
          <div>
            <SectionHeading label="Get in Touch" title="Contact Information" center={false} />
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">Phone</h3>
                <div className="space-y-2">
                  {contact.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-3 text-navy-900 font-medium hover:text-gold-600 transition-colors">
                      <Phone size={16} className="text-gold-500" /> {p}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">Email</h3>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-navy-900 font-medium hover:text-gold-600 transition-colors">
                  <Mail size={16} className="text-gold-500" /> {contact.email}
                </a>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">Office Address</h3>
                <div className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed">
                  <MapPin size={16} className="text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p>{contact.address.line1}</p>
                    <p>{contact.address.line2}</p>
                    <p>{contact.address.line3}</p>
                    <p>{contact.address.city}</p>
                    <p>{contact.address.country}</p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=6-3-1243/67+MS+Maqtha+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-gold-600 transition-colors"
                >
                  Get Directions →
                </a>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">Business Hours</h3>
                <div className="space-y-1.5">
                  {contact.hours.map((h) => (
                    <div key={h.days} className="flex items-center gap-3 text-sm text-gray-600">
                      <Clock size={14} className="text-gold-500 shrink-0" />
                      <span className="font-medium text-navy-900 w-36">{h.days}:</span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-3">Follow Us</h3>
                <div className="flex gap-3">
                {[{href: contact.social.facebook, label: 'Facebook', d: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z'},{href: contact.social.instagram, label: 'Instagram', d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z'},{href: contact.social.linkedin, label: 'LinkedIn', d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'}].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="w-10 h-10 rounded border border-gray-200 flex items-center justify-center hover:border-gold-500 hover:text-gold-500 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={s.d}/></svg>
                  </a>
                ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quote Form */}
          <div>
            <SectionHeading label="Request a Quote" title="Get a Free Quote" center={false} />
            <div className="bg-surface border border-gray-100 rounded p-8">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="h-72 bg-navy-900/5 border-t border-gray-100 flex items-center justify-center">
        <div className="text-center">
          <MapPin size={32} className="text-gold-500 mx-auto mb-3" />
          <p className="text-navy-900 font-semibold text-sm">102, 1st Floor, 6-3-1243/67, M.S. Maqtha</p>
          <p className="text-gray-500 text-sm">Beside Lake Police Station, Hyderabad, Telangana – 500082</p>
          <a
            href="https://maps.google.com/?q=6-3-1243/67+MS+Maqtha+Hyderabad"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 bg-navy-900 text-white px-5 py-2.5 text-sm font-semibold rounded hover:bg-navy-800 transition-colors"
          >
            Open in Google Maps
          </a>
        </div>
      </section>
    </>
  );
}
