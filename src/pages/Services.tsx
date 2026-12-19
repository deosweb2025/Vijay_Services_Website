import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import FaqSection from '../components/FaqSection';
import { HighlightedText, KeywordHighlight } from '../components/HighlightText';
import SeoHead from '../components/SeoHead';
import {
  BRANDS,
  BUSINESS_INFO,
  HOME_FAQS,
  KOLKATA_SERVICE_AREAS,
  SERVICES,
  SITE_URL,
} from '../data/siteData';

const SERVICE_TO_DEVICE_OPTION: Record<string, string> = {
  'air-conditioner': 'Air Conditioner',
  refrigerator: 'Refrigerator / Fridge',
  'washing-machine': 'Washing Machine',
  'microwave-oven': 'Microwave Oven',
  geyser: 'Geyser / Water Heater',
  'tv-repair': 'LED / LCD / Smart TV',
};

export default function Services() {
  const { serviceId } = useParams<{ serviceId?: string }>();

  // Hub view: /our-services (when no :serviceId is provided)
  if (!serviceId) {
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services in Kolkata',
          item: `${SITE_URL}/our-services`,
        },
      ],
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    };

    return (
      <div className="bg-white">
        <SeoHead
          title="Home Appliance Repair Services in Kolkata | AC, Fridge, Washing Machine, TV & Geyser"
          description="Complete doorstep home appliance repair in Kolkata by Vijay Services. Same-day AC repair, Fridge repair, Washing Machine, Microwave, Geyser & LED TV service across Kolkata."
          keywords="Home Appliance Repair Services in Kolkata, AC Repair in Kolkata, Fridge Repair in Kolkata, Washing Machine Repair in Kolkata, Microwave Repair in Kolkata, Geyser Repair in Kolkata, LED TV Repair in Kolkata"
          canonicalPath="/our-services"
          structuredData={[breadcrumbSchema, faqSchema]}
        />

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="text-xs text-gray-500">
            <Link to="/" className="hover:underline">
              Home
            </Link>{' '}
            » Our Services in Kolkata
          </div>

          <h1 className="mt-3 text-3xl font-extrabold text-[#14171C] sm:text-4xl">
            Home Appliance Repair <KeywordHighlight>Services in Kolkata</KeywordHighlight>
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-700">
            Vijay Services provides fast, same-day doorstep repair and preventive maintenance for
            all essential home appliances across Kolkata. Choose an appliance below to inspect
            common issues, brand coverage, and book directly on WhatsApp.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs transition hover:shadow-md"
              >
                {service.image && (
                  <Link to={`/services/${service.id}`} className="bg-gray-50 p-4">
                    <img
                      src={service.image}
                      alt={`${service.title} Repair in Kolkata`}
                      className="h-48 w-full object-contain"
                      loading="lazy"
                    />
                  </Link>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-xl font-extrabold text-[#14171C]">
                    <Link to={`/services/${service.id}`} className="hover:text-[#2C5E8A]">
                      {service.navLabel}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-gray-600">
                    <HighlightedText text={service.paragraphs[0]} />
                  </p>
                  <Link
                    to={`/services/${service.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#2C5E8A] hover:underline"
                  >
                    Explore {service.title} Service <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <FaqSection faqs={HOME_FAQS} />
      </div>
    );
  }

  const activeService = SERVICES.find((s) => s.id === serviceId);

  if (!activeService) {
    return (
      <div className="bg-white py-16">
        <SeoHead
          title="Service Not Found | Vijay Services Kolkata"
          description="Explore our home appliance repair services in Kolkata including AC, Fridge, Washing Machine, Microwave, Geyser, and LED TV repair."
          canonicalPath="/our-services"
          noindex
        />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold text-[#14171C]">Service Page Not Found</h1>
          <p className="mt-3 text-sm text-gray-600">
            We couldn&apos;t find that specific service. Browse all of our doorstep appliance repair
            services in Kolkata below:
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className="rounded border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-bold text-[#14171C] hover:border-[#2C5E8A] hover:text-[#2C5E8A]"
              >
                {s.navLabel}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services in Kolkata',
        item: `${SITE_URL}/our-services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: activeService.navLabel,
        item: `${SITE_URL}/services/${activeService.id}`,
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: `${activeService.title} Repair in Kolkata`,
    provider: {
      '@type': 'LocalBusiness',
      name: BUSINESS_INFO.name,
      telephone: BUSINESS_INFO.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS_INFO.streetAddress,
        addressLocality: BUSINESS_INFO.locality,
        addressRegion: 'WB',
        postalCode: BUSINESS_INFO.postalCode,
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'Kolkata',
    },
    description: activeService.metaDescription,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: activeService.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <div className="bg-white pt-10">
      <SeoHead
        title={activeService.seoTitle}
        description={activeService.metaDescription}
        keywords={activeService.keywords}
        canonicalPath={`/services/${activeService.id}`}
        ogImage={activeService.image}
        structuredData={[breadcrumbSchema, serviceSchema, faqSchema]}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-xs text-gray-500">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          »{' '}
          <Link to="/our-services" className="hover:underline">
            Services in Kolkata
          </Link>{' '}
          » {activeService.navLabel}
        </div>

        <h1 className="mt-3 text-3xl font-extrabold text-[#14171C] sm:text-4xl">
          <HighlightedText text={activeService.h1} />
        </h1>

        {/* Terracotta Banner */}
        <div className="mt-6 rounded-lg bg-[#D47A6A] px-6 py-8 text-center shadow-xs sm:px-8">
          <h2 className="text-xl font-extrabold text-[#14171C] sm:text-2xl">
            {activeService.bannerHeadline}
          </h2>
          <p className="mt-2 text-xl font-bold text-[#14171C] sm:text-2xl">
            Call Now:{' '}
            <a href={BUSINESS_INFO.phoneHref} className="underline hover:text-white">
              {BUSINESS_INFO.phone}
            </a>
          </p>
        </div>

        {/* 2-Column Single Service Image + WhatsApp Form */}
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
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="mb-1 text-lg font-extrabold text-[#14171C]">
              Book {activeService.title} Repair on WhatsApp
            </h2>
            <p className="mb-4 text-xs text-gray-600">
              Instant same-day dispatch across Kolkata from our Bidhannagar service centre.
            </p>
            <ContactForm
              variant="light"
              defaultDevice={SERVICE_TO_DEVICE_OPTION[activeService.id] || ''}
              contextLabel={`${activeService.title} Repair in Kolkata`}
            />
          </div>
        </div>

        {/* Service Description & Common Problems */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-sm leading-relaxed text-gray-700 lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-[#14171C]">
              Why Choose {BUSINESS_INFO.name} for{' '}
              <KeywordHighlight>{activeService.title} Repair in Kolkata</KeywordHighlight>?
            </h2>
            <p>
              <strong>Address:</strong> {BUSINESS_INFO.address}
              <br />
              <strong>Helpline:</strong>{' '}
              <a href={BUSINESS_INFO.phoneHref} className="font-bold text-[#2C5E8A] underline">
                {BUSINESS_INFO.phone}
              </a>{' '}
              | <strong>Timings:</strong> {BUSINESS_INFO.hours}
            </p>
            {activeService.paragraphs.map((p, idx) => (
              <p key={idx}>
                <HighlightedText text={p} />
              </p>
            ))}
          </div>

          <div className="rounded-xl border border-gray-200 bg-[#F8FAFC] p-6 lg:col-span-5">
            <h2 className="text-lg font-extrabold text-[#14171C]">
              Common {activeService.title} Issues Fixed in Kolkata
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-gray-700 sm:text-sm">
              {activeService.commonIssues.map((issue) => (
                <li key={issue} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    <HighlightedText text={issue} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Brands we work on */}
        <div className="mt-12">
          <h2 className="text-2xl font-extrabold text-[#14171C]">
            Brands We Service for <KeywordHighlight>{activeService.title} in Kolkata</KeywordHighlight>
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {BRANDS.map((b) => (
              <Link
                key={b.slug}
                to={`/brands/${b.slug}`}
                className="rounded-md border border-gray-200 bg-white px-3.5 py-2 text-xs font-bold text-[#14171C] transition hover:border-[#2C5E8A] hover:text-[#2C5E8A]"
              >
                {b.name} {activeService.title} Repair in Kolkata
              </Link>
            ))}
          </div>
        </div>

        {/* Our Service Areas */}
        <div className="mt-10 pb-10">
          <h2 className="text-2xl font-extrabold text-[#14171C]">
            Our <KeywordHighlight>{activeService.title} Service Areas in Kolkata</KeywordHighlight>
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

      {/* Service-Specific + General FAQs */}
      <FaqSection
        faqs={[...activeService.faqs, ...HOME_FAQS.slice(0, 3)]}
        heading={`${activeService.title} Repair in Kolkata — Frequently Asked Questions`}
      />

      {/* Dark No1. Service Centre in Kolkata CTA */}
      <section className="bg-[#14171C] py-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold">
            No. 1 <KeywordHighlight variant="dark">{activeService.title} Service Centre in Kolkata</KeywordHighlight>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-200 sm:text-base">
            We are an industry-expert multi-brand service centre in Kolkata with{' '}
            <strong>{BUSINESS_INFO.queriesSolved}</strong> queries solved till now. Call for
            same-day technician dispatch!
          </p>
          <div className="mt-8">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded bg-[#4B63D6] px-7 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#3c52c0]"
            >
              <Phone className="h-4 w-4" />
              BOOK NOW · {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
