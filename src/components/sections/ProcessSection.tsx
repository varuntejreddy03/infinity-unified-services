import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { process } from '../../data/content';

export default function ProcessSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading label="How We Work" title="Our Process" subtitle="A clear, structured approach to every project and service." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {process.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="relative"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <span className="text-3xl font-bold font-heading text-gold-500/30">{step.step}</span>
                </div>
                <div className="pt-1">
                  <h3 className="font-heading font-bold text-navy-900 text-sm mb-1">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
              {i < process.length - 1 && (
                <div className="hidden lg:block absolute top-4 left-full w-full h-px bg-gray-100 -translate-x-4" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
