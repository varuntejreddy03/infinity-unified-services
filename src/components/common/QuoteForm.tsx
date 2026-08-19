import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { services } from '../../data/services';

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  service: z.string().min(1, 'Please select a service'),
  type: z.enum(['Residential', 'Commercial']).refine(v => v, { message: 'Please select a type' }),
  location: z.string().min(2, 'Please enter your location'),
  contact_method: z.string().min(1, 'Please select a preferred contact method'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle size={52} className="text-green-500 mb-4" />
        <h3 className="font-heading font-bold text-navy-900 text-xl mb-2">Thank You!</h3>
        <p className="text-gray-500 text-sm max-w-sm">Your request has been received. Our team will get in touch with you shortly.</p>
      </div>
    );
  }

  const field = 'w-full border border-gray-200 rounded px-4 py-3 text-sm text-dark focus:outline-none focus:border-navy-800 transition-colors';
  const err = 'text-red-500 text-xs mt-1';
  const label = 'block text-xs font-semibold text-navy-900 mb-1.5';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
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
          <label className={label}>Service Required *</label>
          <select {...register('service')} className={field}>
            <option value="">Select a service</option>
            {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
            <option value="Other">Other</option>
          </select>
          {errors.service && <p className={err}>{errors.service.message}</p>}
        </div>
        <div>
          <label className={label}>Type *</label>
          <select {...register('type')} className={field}>
            <option value="">Select type</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
          </select>
          {errors.type && <p className={err}>{errors.type.message}</p>}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={label}>Location *</label>
          <input {...register('location')} placeholder="Your area / city" className={field} />
          {errors.location && <p className={err}>{errors.location.message}</p>}
        </div>
        <div>
          <label className={label}>Preferred Contact Method *</label>
          <select {...register('contact_method')} className={field}>
            <option value="">Select method</option>
            <option value="Phone">Phone Call</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Email">Email</option>
          </select>
          {errors.contact_method && <p className={err}>{errors.contact_method.message}</p>}
        </div>
      </div>
      <div>
        <label className={label}>Message / Requirements</label>
        <textarea {...register('message')} rows={4} placeholder="Describe your requirements..." className={`${field} resize-none`} />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gold-500 text-navy-900 py-3.5 font-semibold rounded hover:bg-gold-400 transition-colors disabled:opacity-60 text-sm"
      >
        {isSubmitting ? 'Sending...' : 'Submit Request'}
      </button>
    </form>
  );
}
