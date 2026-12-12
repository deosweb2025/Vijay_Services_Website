import { BUSINESS_INFO } from '../data/siteData';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Vijay Services, I need appliance repair service.'
  )}`;

  return (
    <>
      <footer className="border-t border-gray-200 bg-white pb-12">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid items-start gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded border border-gray-200 shadow-xs">
              <iframe
                title="Vijay Services Location"
                src="https://www.google.com/maps?q=Kusum+Kanan,+Garia,+Kolkata,+West+Bengal+700047&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="space-y-4 text-sm text-[#14171C] md:text-right">
              <h3 className="text-lg font-bold">{BUSINESS_INFO.name}</h3>
              <p>Address : {BUSINESS_INFO.address}</p>
              <p>
                Contact No :{' '}
                <a href={BUSINESS_INFO.phoneHref} className="hover:underline">
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p>
                Email :{' '}
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:underline">
                  {BUSINESS_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#14171C] py-4 text-center text-xs text-gray-300">
          © {new Date().getFullYear()} {BUSINESS_INFO.name} |{' '}
          <a
            href="https://digitalexposure.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            Digital Exposure Online Services
          </a>
        </div>
      </footer>

      {/* Sticky Bottom CALL NOW Bar */}
      <a
        href={BUSINESS_INFO.phoneHref}
        className="fixed bottom-0 left-0 right-0 z-40 block rounded-t-xl bg-[#4E73B8] py-3 text-center text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#3f61a1]"
      >
        CALL NOW
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#67C15E] text-white shadow-xl transition hover:scale-105"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-white"
          aria-hidden="true"
        >
          <path d="M16.01 3C8.83 3 3 8.83 3 16c0 2.3.6 4.54 1.74 6.51L3 29l6.68-1.75A12.94 12.94 0 0 0 16.01 29C23.18 29 29 23.17 29 16S23.18 3 16.01 3zm0 23.62c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.58 10.58 0 0 1 5.38 16c0-5.86 4.77-10.62 10.63-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.62-10.62 10.62zm5.82-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.42 4.79.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </>
  );
}
