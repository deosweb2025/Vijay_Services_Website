import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import FaqSection from '../components/FaqSection';
import { HighlightedText, KeywordHighlight } from '../components/HighlightText';
import SeoHead from '../components/SeoHead';
import {
  BRANDS,
  BUSINESS_INFO,
  HOME_FAQS,
  KOLKATA_SERVICE_AREAS,
  SITE_ASSETS,
  SITE_URL,
} from '../data/siteData';

export default function Brands() {
  const { brandSlug } = useParams<{ brandSlug?: string }>();
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = SITE_ASSETS.testimonials.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [totalSlides]);

  // Directory hub view: /brands-we-work-on
  if (!brandSlug) {
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Brands We Work On in Kolkata',
          item: `${SITE_URL}/brands-we-work-on`,
        },
      ],
    };

    return (
      <div className="bg-white">
        <SeoHead
          title="Brands We Repair in Kolkata | LG, Samsung, Whirlpool, IFB, Daikin & More"
          description="Multi-brand home appliance service centre in Kolkata. Vijay Services repairs LG, Samsung, Whirlpool, IFB, Godrej, Voltas, Daikin, Hitachi, Blue Star, Sony & 17+ brands in Kolkata."
          keywords="LG Service Centre in Kolkata, Samsung Service Centre in Kolkata, Whirlpool Service Center in Kolkata, IFB Service Centre in Kolkata, Multi-Brand Appliance Repair in Kolkata"
          canonicalPath="/brands-we-work-on"
          structuredData={[breadcrumbSchema]}
        />

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="text-xs text-gray-500">
            <Link to="/" className="hover:underline">
              Home
            </Link>{' '}
            » Brands We Work On in Kolkata
          </div>

          <h1 className="mt-3 text-3xl font-extrabold text-[#14171C] sm:text-4xl">
            Home Appliance <KeywordHighlight>Brands We Repair in Kolkata</KeywordHighlight>
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-700">
            Vijay Services is an independent, multi-brand doorstep appliance repair specialist in
            Kolkata. Select any brand below to see supported appliances, spare parts, and same-day
            service booking via WhatsApp.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {BRANDS.map((brand) => (
              <Link
                key={brand.slug}
                to={`/brands/${brand.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-xs transition hover:border-[#2C5E8A] hover:shadow-md"
              >
                <div>
                  <div className="flex h-24 items-center justify-center rounded-lg bg-gray-50 p-3">
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt={`${brand.name} Service Centre in Kolkata`}
                        className="max-h-16 w-auto object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-2xl font-black" style={{ color: brand.color }}>
                        {brand.name}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 text-base font-extrabold text-[#14171C] group-hover:text-[#2C5E8A]">
                    {brand.name} Service Centre in Kolkata
                  </h2>
                  <p className="mt-1.5 text-xs text-gray-600">{brand.appliances.join(' · ')}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2C5E8A]">
                  View Services <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <FaqSection faqs={HOME_FAQS} />
      </div>
    );
  }

  const activeBrand = BRANDS.find((b) => b.slug === brandSlug);

  if (!activeBrand) {
    return (
      <div className="bg-white py-16">
        <SeoHead
          title="Brand Not Found | Vijay Services Kolkata"
          description="Browse all appliance brands serviced by Vijay Services in Kolkata."
          canonicalPath="/brands-we-work-on"
          noindex
        />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold text-[#14171C]">Brand Page Not Found</h1>
          <p className="mt-3 text-sm text-gray-600">
            Select one of the supported home appliance brands we repair in Kolkata:
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {BRANDS.map((b) => (
              <Link
                key={b.slug}
                to={`/brands/${b.slug}`}
                className="rounded border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs font-bold text-[#14171C] hover:border-[#2C5E8A] hover:text-[#2C5E8A]"
              >
                {b.name} Service in Kolkata
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const brandName = activeBrand.name;

  const brandFaqs = [
    {
      question: `Does Vijay Services provide doorstep ${brandName} appliance repair in Kolkata?`,
      answer: `Yes! We offer same-day doorstep ${brandName} appliance repair in Kolkata for ${activeBrand.appliances.join(', ')} across Garia, Jadavpur, Tollygunge, Salt Lake, New Town, Behala, and surrounding areas.`,
    },
    {
      question: `Do you use genuine spare parts for ${brandName} repairs in Kolkata?`,
      answer: `We use 100% genuine, brand-compatible ${brandName} spare parts backed by our repair warranty and upfront inspection quotes.`,
    },
    ...HOME_FAQS.slice(0, 3),
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Brands in Kolkata',
        item: `${SITE_URL}/brands-we-work-on`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${brandName} Service Centre in Kolkata`,
        item: `${SITE_URL}/brands/${activeBrand.slug}`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: brandFaqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <div className="bg-white pt-10">
      <SeoHead
        title={`${brandName} Service Centre in Kolkata | ${brandName} Appliance Repair – Vijay Services`}
        description={`Trusted ${brandName} service centre in Kolkata for out-of-warranty & multi-brand doorstep repair of ${activeBrand.appliances.join(', ')}. Same-day technicians across Kolkata. Call +91 79805 29967.`}
        keywords={`${brandName} service centre in Kolkata, ${brandName} repair in Kolkata, ${brandName} customer care Kolkata, ${brandName} AC fridge washing machine repair Kolkata`}
        canonicalPath={`/brands/${activeBrand.slug}`}
        ogImage={activeBrand.logo || SITE_ASSETS.ogImage}
        structuredData={[breadcrumbSchema, faqSchema]}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-xs text-gray-500">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          »{' '}
          <Link to="/brands-we-work-on" className="hover:underline">
            Brands We Work On
          </Link>{' '}
          » {brandName} Service Centre in Kolkata
        </div>

        <h1 className="mt-3 text-3xl font-extrabold text-[#14171C] sm:text-4xl">
          <KeywordHighlight>{brandName} Service Centre in Kolkata</KeywordHighlight>
        </h1>

        {/* Terracotta Banner */}
        <div className="mt-6 rounded-lg bg-[#D47A6A] px-6 py-8 text-center shadow-xs sm:px-8">
          <h2 className="text-xl font-extrabold text-[#14171C] sm:text-2xl">
            Looking for {brandName} Appliance Repair in Kolkata?
          </h2>
          <p className="mt-2 text-xl font-bold text-[#14171C] sm:text-2xl">
            Call Now:{' '}
            <a href={BUSINESS_INFO.phoneHref} className="underline hover:text-white">
              {BUSINESS_INFO.phone}
            </a>
          </p>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-gray-700">
          {brandName} is one of India&apos;s most popular home appliance brands, trusted for{' '}
          {activeBrand.appliances.join(', ')}. If you need a fast, independent{' '}
          <KeywordHighlight>{brandName} service centre in Kolkata</KeywordHighlight> offering same-day
          doorstep diagnostics, genuine spares, and fair pricing, {BUSINESS_INFO.name} is here to
          help.
        </p>

        {/* 2-Column Single Brand Logo + WhatsApp Form */}
        <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-8">
            {activeBrand.logo ? (
              <img
                src={activeBrand.logo}
                alt={`${brandName} Service Centre in Kolkata`}
                className="max-h-44 w-auto object-contain"
              />
            ) : (
              <span
                className="text-4xl font-black tracking-tight sm:text-5xl"
                style={{ color: activeBrand.color }}
              >
                {brandName}
              </span>
            )}
            <p className="mt-4 text-center text-xs font-semibold text-gray-600">
              Supported {brandName} Appliances: {activeBrand.appliances.join(' · ')}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="mb-1 text-lg font-extrabold text-[#14171C]">
              Book {brandName} Repair in Kolkata via WhatsApp
            </h2>
            <p className="mb-4 text-xs text-gray-600">
              Submit your appliance details directly to our Kolkata WhatsApp helpline.
            </p>
            <ContactForm
              variant="light"
              contextLabel={`${brandName} Service Centre in Kolkata`}
            />
          </div>
        </div>

        {/* Customer Review Carousel */}
        <div className="mt-14">
          <h2 className="text-center text-2xl font-extrabold text-[#14171C]">
            Customer Reviews in Kolkata
          </h2>
          <div className="relative mx-auto mt-6 flex max-w-3xl items-center justify-center">
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides)}
              aria-label="Previous review"
              className="absolute left-0 z-10 flex h-9 w-9 items-center justify-center rounded border border-gray-200 bg-white text-gray-600 shadow-sm hover:bg-gray-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="mx-2 w-full max-w-4xl overflow-hidden py-4 sm:mx-12">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
              >
                {SITE_ASSETS.testimonials.map((review, idx) => (
                  <div key={idx} className="w-full shrink-0 px-2">
                    <div className="mx-auto max-w-xl rounded-lg border border-gray-200 bg-white p-6 shadow-xs">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2C5E8A] text-sm font-bold text-white">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{review.name}</p>
                          <p className="text-xs text-gray-500">{review.meta}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="text-sm tracking-tight text-amber-400">★★★★★</span>
                        <span className="text-xs text-gray-500">{review.time}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-gray-700">
                        <HighlightedText text={review.text} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % totalSlides)}
              aria-label="Next review"
              className="absolute right-0 z-10 flex h-9 w-9 items-center justify-center rounded border border-gray-200 bg-white text-gray-600 shadow-sm hover:bg-gray-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 flex justify-center gap-2">
            {SITE_ASSETS.testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Review ${idx + 1}`}
                className={`h-2 w-2 rounded-full ${
                  activeSlide === idx ? 'bg-gray-700' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* AC Section */}
        <div className="mt-14 space-y-4">
          <h2 className="text-2xl font-extrabold text-[#14171C]">
            <KeywordHighlight>{brandName} AC Service Centre in Kolkata</KeywordHighlight>
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            We service and repair all types of {brandName} Air Conditioners including Split AC,
            Window AC, and Inverter AC. At Vijay Services we use 100% genuine {brandName}
            -compatible spare parts with <KeywordHighlight>Same-Day Service in Kolkata</KeywordHighlight>.
            Call{' '}
            <a href={BUSINESS_INFO.phoneHref} className="font-bold text-[#2C5E8A] underline">
              {BUSINESS_INFO.phone}
            </a>{' '}
            to schedule a technician visit.
          </p>
          <h3 className="text-base font-bold text-[#14171C]">AC Services We Offer in Kolkata</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>AC Gas Charging &amp; Leak Testing (R32 / R410A / R22)</li>
            <li>AC Jet Pump Foam Cleaning &amp; Servicing</li>
            <li>AC Installation, Uninstallation &amp; Re-Installation</li>
            <li>Inverter AC PCB Repair &amp; Replacement</li>
            <li>AC Compressor, Capacitor &amp; Fan Motor Repair</li>
          </ul>
        </div>

        {/* Washing Machine Section */}
        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-extrabold text-[#14171C]">
            <KeywordHighlight>{brandName} Washing Machine Service Centre in Kolkata</KeywordHighlight>
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            We repair {brandName} Front-Load, Top-Load, Fully Automatic, and Semi-Automatic washing
            machines across Kolkata with genuine parts and doorstep convenience.
          </p>
          <h3 className="text-base font-bold text-[#14171C]">
            Washing Machine Services We Offer in Kolkata
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>Water Drain Pump &amp; Inlet Valve Replacement</li>
            <li>Drum Bearing, Motor &amp; Spin Dryer Repair</li>
            <li>Washing Machine PCB &amp; Timer Board Repair</li>
            <li>Descaling, Deep Drum Cleaning &amp; Installation</li>
          </ul>
        </div>

        {/* Refrigerator Section */}
        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-extrabold text-[#14171C]">
            <KeywordHighlight>{brandName} Refrigerator Service Centre in Kolkata</KeywordHighlight>
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            We repair {brandName} Single-Door, Double-Door, Frost-Free, Side-by-Side, and French
            Door refrigerators across Kolkata—fixing compressor, defrost, thermostat, and gas
            refilling faults on the same day.
          </p>
          <h3 className="text-base font-bold text-[#14171C]">
            Refrigerator Services We Offer in Kolkata
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>Compressor, Condenser &amp; Evaporator Repair / Replacement</li>
            <li>Thermostat, Defrost Heater, Timer &amp; Damper Repair</li>
            <li>Fridge Gas Charging &amp; Choke Clearing</li>
            <li>Door Gasket Seal &amp; Fan Motor Replacement</li>
          </ul>
        </div>

        {/* Microwave Oven Section */}
        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-extrabold text-[#14171C]">
            <KeywordHighlight>{brandName} Microwave Oven Service Centre in Kolkata</KeywordHighlight>
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            We repair Solo, Grill, and Convection {brandName} microwave ovens in Kolkata—fixing
            magnetron heating issues, sparking cavities, touchpads, and turntables safely at your
            doorstep.
          </p>
        </div>

        {/* Service Areas */}
        <div className="mt-12 pb-12">
          <h2 className="text-2xl font-extrabold text-[#14171C]">
            Our <KeywordHighlight>{brandName} Service Areas in Kolkata</KeywordHighlight>
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {KOLKATA_SERVICE_AREAS.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
              >
                <MapPin className="h-3 w-3 text-[#B33939]" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>

      <FaqSection
        faqs={brandFaqs}
        heading={`${brandName} Service Centre in Kolkata — FAQs`}
      />
    </div>
  );
}
