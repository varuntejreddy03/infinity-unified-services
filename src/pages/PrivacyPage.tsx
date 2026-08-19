import PageHero from '../components/ui/PageHero';

export default function PrivacyPage() {
  return (
    <>
      <PageHero breadcrumb="Legal" title="Privacy Policy" />
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 prose prose-sm text-gray-600">
          <p className="text-sm text-gray-500 mb-6">Last updated: July 2026</p>
          <p>Infinity Unified Services ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.</p>
          <h2 className="font-heading font-bold text-navy-900 text-lg mt-8 mb-3">Information We Collect</h2>
          <p>We may collect personal information such as your name, phone number, email address, and service requirements when you submit a contact or quote form on our website.</p>
          <h2 className="font-heading font-bold text-navy-900 text-lg mt-8 mb-3">How We Use Your Information</h2>
          <p>We use the information you provide to respond to your inquiries, provide quotations, and communicate about our services. We do not sell or share your personal information with third parties.</p>
          <h2 className="font-heading font-bold text-navy-900 text-lg mt-8 mb-3">Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:Info@infinityworksservices.com" className="text-navy-800 hover:text-gold-600">Info@infinityworksservices.com</a>.</p>
        </div>
      </section>
    </>
  );
}
