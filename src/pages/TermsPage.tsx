import PageHero from '../components/ui/PageHero';

export default function TermsPage() {
  return (
    <>
      <PageHero breadcrumb="Legal" title="Terms & Conditions" />
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-gray-600 text-sm leading-relaxed space-y-6">
          <p className="text-gray-500">Last updated: July 2026</p>
          <p>By accessing and using the Infinity Unified Services website, you agree to be bound by these Terms and Conditions.</p>
          <div>
            <h2 className="font-heading font-bold text-navy-900 text-lg mb-2">Use of Website</h2>
            <p>This website is provided for informational purposes. You may not use this website for any unlawful purpose or in a way that could damage, disable, or impair the website.</p>
          </div>
          <div>
            <h2 className="font-heading font-bold text-navy-900 text-lg mb-2">Services</h2>
            <p>All services described on this website are subject to availability and formal agreement. Pricing and scope are confirmed through individual quotations.</p>
          </div>
          <div>
            <h2 className="font-heading font-bold text-navy-900 text-lg mb-2">Contact</h2>
            <p>For any queries regarding these terms, contact us at <a href="mailto:Info@infinityworksservices.com" className="text-navy-800 hover:text-gold-600">Info@infinityworksservices.com</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
