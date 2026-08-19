import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email'),
  position: z.string().min(2, 'Please enter the position'),
  experience: z.string().min(1, 'Please select experience'),
  location: z.string().min(2, 'Please enter your location'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function CareersPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  const field = 'w-full border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-navy-800 transition-colors';
  const err = 'text-red-500 text-xs mt-1';
  const label = 'block text-xs font-semibold text-navy-900 mb-1.5';

  return (
    <>
      <PageHero
        breadcrumb="Careers"
        title="Build Your Career With Infinity."
        subtitle="Join a growing organization providing professional services across Hyderabad."
      />
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading label="Join Our Team" title="Apply Now" subtitle="We are always looking for dedicated professionals to join our growing team." />
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <CheckCircle size={52} className="text-green-500 mb-4" />
              <h3 className="font-heading font-bold text-navy-900 text-xl mb-2">Application Received!</h3>
              <p className="text-gray-500 text-sm max-w-sm">Thank you for your interest. Our HR team will review your application and get in touch with you.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 bg-surface border border-gray-100 rounded p-8">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={label}>Full Name *</label>
                  <input {...register('name')} placeholder="Your full name" className={field} />
                  {errors.name && <p className={err}>{errors.name.message}</p>}
                </div>
                <div>
                  <label className={label}>Phone Number *</label>
                  <input {...register('phone')} placeholder="+91 XXXXX XXXXX" className={field} />
                  {errors.phone && <p className={err}>{errors.phone.message}</p>}
                </div>
              </div>
              <div>
                <label className={label}>Email Address *</label>
                <input {...register('email')} type="email" placeholder="your@email.com" className={field} />
                {errors.email && <p className={err}>{errors.email.message}</p>}
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={label}>Position Interested In *</label>
                  <input {...register('position')} placeholder="e.g. Security Guard, Housekeeping" className={field} />
                  {errors.position && <p className={err}>{errors.position.message}</p>}
                </div>
                <div>
                  <label className={label}>Experience *</label>
                  <select {...register('experience')} className={field}>
                    <option value="">Select experience</option>
                    <option value="Fresher">Fresher</option>
                    <option value="0-1 years">0–1 years</option>
                    <option value="1-3 years">1–3 years</option>
                    <option value="3-5 years">3–5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                  {errors.experience && <p className={err}>{errors.experience.message}</p>}
                </div>
              </div>
              <div>
                <label className={label}>Location *</label>
                <input {...register('location')} placeholder="Your current location" className={field} />
                {errors.location && <p className={err}>{errors.location.message}</p>}
              </div>
              <div>
                <label className={label}>Message (Optional)</label>
                <textarea {...register('message')} rows={4} placeholder="Tell us about yourself..." className={`${field} resize-none`} />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold-500 text-navy-900 py-3.5 font-semibold rounded hover:bg-gold-400 transition-colors disabled:opacity-60 text-sm"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
