import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export default function FloatingCallWhatsApp() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Vijay Services, I would like to book an appliance repair.'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:scale-105 hover:bg-emerald-600"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label="Call Vijay Services"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 text-white shadow-lg transition hover:scale-105 hover:bg-blue-800"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
