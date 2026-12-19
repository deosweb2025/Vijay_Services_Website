import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export default function FloatingCallWhatsApp() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Vijay Services, I would like to book a doorstep home appliance repair in Kolkata.'
  )}`;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6"
      aria-label="Quick Contact Actions"
    >
      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Vijay Services"
        title="Book Appliance Repair on WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-3 text-xs font-bold text-[#111111] shadow-xl ring-2 ring-white transition hover:scale-105 hover:bg-[#1ebe5d]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="h-5 w-5 shrink-0 fill-[#111111]"
          aria-hidden="true"
        >
          <path d="M16.01 3C8.83 3 3 8.83 3 16c0 2.3.6 4.54 1.74 6.51L3 29l6.68-1.75A12.94 12.94 0 0 0 16.01 29C23.18 29 29 23.17 29 16S23.18 3 16.01 3zm0 23.62c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.58 10.58 0 0 1 5.38 16c0-5.86 4.77-10.62 10.63-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.62-10.62 10.62zm5.82-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.42 4.79.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
        </svg>
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      {/* Global Floating Call Button with Proper Number */}
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label={`Call Vijay Services at ${BUSINESS_INFO.phone}`}
        title={`Call ${BUSINESS_INFO.phone}`}
        className="flex items-center gap-2 rounded-full bg-[#2C5E8A] px-4 py-3 text-xs font-bold text-white shadow-xl ring-2 ring-white transition hover:scale-105 hover:bg-[#1f476b]"
      >
        <Phone className="h-4 w-4 shrink-0 animate-pulse" />
        <span>Call {BUSINESS_INFO.phone}</span>
      </a>
    </div>
  );
}
