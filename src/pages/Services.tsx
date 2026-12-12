import { Link, useParams } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';

export default function Services() {
  const { serviceId } = useParams<{ serviceId?: string }>();
  const activeService = SERVICES.find((s) => s.id === serviceId) || SERVICES[2];

  return (
    <div className="bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-xs text-gray-500">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          » {activeService.title} – Kolkata
        </div>

        <h1 className="mt-3 text-3xl font-bold text-[#14171C] sm:text-4xl">
          {activeService.title} – Kolkata
        </h1>

        {/* Terracotta Banner */}
        <div className="mt-6 bg-[#D47A6A] px-8 py-10 text-center">
          <h2 className="text-2xl font-bold text-[#14171C] sm:text-3xl">
            Looking for {activeService.title} Repair in Kolkata?
          </h2>
          <p className="mt-2 text-2xl font-bold text-[#14171C]">
            Call Now :{' '}
            <a href={BUSINESS_INFO.phoneHref} className="italic text-[#4B63D6] underline">
              798-052-9967
            </a>
          </p>
        </div>

        {/* 2-Column Single Service Image + Form */}
        <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
          <div className="flex justify-center">
            {activeService.image && (
              <img
                src={activeService.image}
                alt={`${activeService.title} Repair in Kolkata`}
                className="max-h-80 w-auto object-contain"
              />
            )}
          </div>
          <div>
            <ContactForm variant="light" />
          </div>
        </div>

        {/* Service Description & Business Details */}
        <div className="mt-12 space-y-4 text-sm leading-relaxed text-gray-700">
          <h2 className="text-3xl font-bold text-[#14171C]">{BUSINESS_INFO.name}</h2>
          <p>
            <strong>Address :</strong> {BUSINESS_INFO.address}
            <br />
            <strong>Contact :</strong>{' '}
            <a href={BUSINESS_INFO.phoneHref} className="text-[#4B63D6] underline">
              {BUSINESS_INFO.phone}
            </a>
          </p>
          {activeService.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Brands we work on */}
        <div className="mt-10">
          <h2 className="text-3xl font-bold text-[#14171C]">Brands we work on</h2>
          <ul className="mt-4 space-y-1.5 text-sm text-gray-700">
            <li>Haier {activeService.title} Repair &amp; Service in Kolkata</li>
            <li>Daikin {activeService.title} Repair &amp; Service in Kolkata</li>
            <li>Blue Star {activeService.title} Repair &amp; Service in Kolkata</li>
            <li>Hitachi {activeService.title} Repair &amp; Service in Kolkata</li>
            <li>LG {activeService.title} Repair &amp; Service in Kolkata</li>
            <li>Voltas {activeService.title} Repair &amp; Service in Kolkata</li>
            <li>Samsung {activeService.title} Repair &amp; Service in Kolkata</li>
            <li>Carrier {activeService.title} Repair &amp; Service in Kolkata</li>
            <li>
              <Link to="/brands/whirlpool" className="text-[#4B63D6] underline">
                Whirlpool {activeService.title} Service Centre in Kolkata
              </Link>
            </li>
          </ul>
        </div>

        {/* Our Service Areas */}
        <div className="mt-10 pb-8">
          <h2 className="text-3xl font-bold text-[#14171C]">Our Service Areas</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            Garia, Jadavpur, Santoshpur, Tollygunge, Bansdroni, Naktala, Kasba, Ballygunge,
            Behala, Salt Lake, New Town, Rajarhat, Park Street, Dum Dum, and all across Kolkata.
          </p>
        </div>
      </div>

      {/* Dark No1. Service Centre in Kolkata CTA */}
      <section className="mt-8 bg-[#14171C] py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold sm:text-4xl">No1. Service Centre in Kolkata</h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-200 sm:text-base">
            We are a industry expert service centre for many different brands in Kolkata. We have
            solved more than 1,00,000+ queries still Now!
          </p>
          <div className="mt-8">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-block bg-[#5B6FE6] px-7 py-3.5 text-xs font-bold uppercase tracking-wide text-[#111111] transition hover:bg-[#4b5fd6]"
            >
              BOOK NOW
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
