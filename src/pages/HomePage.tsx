import HeroSection from '../components/sections/HeroSection';
import TrustStrip from '../components/sections/TrustStrip';
import AboutPreview from '../components/sections/AboutPreview';
import ServicesSection from '../components/sections/ServicesSection';
import WhyUsSection from '../components/sections/WhyUsSection';
import IndustriesSection from '../components/sections/IndustriesSection';
import ProcessSection from '../components/sections/ProcessSection';
import CTASection from '../components/sections/CTASection';
import FAQSection from '../components/sections/FAQSection';
import QuoteForm from '../components/common/QuoteForm';
import SectionHeading from '../components/ui/SectionHeading';
import OurWorkSection from '../components/sections/OurWorkSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <AboutPreview />
      <ServicesSection />
      <OurWorkSection />
      <WhyUsSection />
      <IndustriesSection />
      <ProcessSection />
      <CTASection />
      <section className="py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading label="Get in Touch" title="Request a Free Quote" subtitle="Fill in your details and our team will get back to you promptly." />
          <div className="bg-white rounded border border-gray-100 p-8 shadow-sm">
            <QuoteForm />
          </div>
        </div>
      </section>
      <FAQSection />
    </>
  );
}
