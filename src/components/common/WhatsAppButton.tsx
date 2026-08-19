import { MessageCircle } from 'lucide-react';
import { contact } from '../../data/contact';

export default function WhatsAppButton() {
  const msg = encodeURIComponent('Hi Infinity Unified Services, I found your website and would like to know more about your services.');
  const url = `https://wa.me/${contact.whatsapp}?text=${msg}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-[#25D366] text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    >
      <MessageCircle size={26} fill="white" />
    </a>
  );
}
