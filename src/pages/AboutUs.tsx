import { Link } from 'react-router-dom';
import { CheckCircle2, Phone } from 'lucide-react';
import { HighlightedText, KeywordHighlight } from '../components/HighlightText';
import SeoHead from '../components/SeoHead';
import { BUSINESS_INFO, SITE_URL, TRUST_FEATURES } from '../data/siteData';

export default function AboutUs() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about-us` },
    ],
  };

  return (
    <div className="bg-white py-12">
      <SeoHead
        title="About Vijay Services | 15+ Years of Home Appliance Repair in Kolkata"
        description="Learn about Vijay Services, Kolkata's trusted home appliance repair & service centre in Bidhannagar (Salt Lake) with 15+ years of experience and 1,00,000+ doorstep repairs across Kolkata."
        keywords="About Vijay Services Kolkata, Appliance Repair Company in Kolkata, Home Appliance Technician Bidhannagar Salt Lake Kolkata"
        canonicalPath="/about-us"
        structuredData={[breadcrumbSchema]}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-xs text-gray-500">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          » About Us
        </div>

        <h1 className="mt-3 text-3xl font-extrabold text-[#14171C] sm:text-4xl">
          About {BUSINESS_INFO.name} —{' '}
          <KeywordHighlight>Home Appliance Repair in Kolkata</KeywordHighlight>
        </h1>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-700">
          <p>
            {BUSINESS_INFO.name} is a leading doorstep{' '}
            <KeywordHighlight>home appliance repair service in Kolkata</KeywordHighlight> based in
            Bidhannagar ({BUSINESS_INFO.address}). For over{' '}
            <strong>{BUSINESS_INFO.experienceYears} years</strong>, our certified technicians have
            helped families and businesses across Kolkata keep their essential appliances running
            smoothly—solving more than <strong>{BUSINESS_INFO.queriesSolved}</strong> service
            queries across South, Central, East, and North Kolkata.
          </p>
          <p>
            From urgent <KeywordHighlight>AC repair in Kolkata</KeywordHighlight> during peak summer
            to <KeywordHighlight>washing machine repair in Kolkata</KeywordHighlight>,{' '}
            <KeywordHighlight>fridge repair in Kolkata</KeywordHighlight>, microwave ovens,
            geysers, and LED/Smart TVs, our technicians deliver honest diagnostics, genuine
            replacement parts, and clean workmanship right at your doorstep.
          </p>
          <p>
            We believe in complete price transparency: before any repair begins, you receive a clear
            upfront quote with zero hidden fees.
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-gray-200 bg-[#F8FAFC] p-6">
          <h2 className="text-lg font-extrabold text-[#14171C]">
            Why Kolkata Households Trust Vijay Services
          </h2>
          <ul className="mt-4 grid gap-3 text-sm text-gray-700 sm:grid-cols-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>15+ Years of Multi-Brand Expertise in Kolkata</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>Same-Day Doorstep Technician Dispatch (All 7 Days)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>100% Genuine Spare Parts with Service Warranty</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>Upfront Estimates &amp; Instant WhatsApp Booking</span>
            </li>
          </ul>
        </div>

        <div className="mt-12 grid gap-10 text-center sm:grid-cols-3">
          {TRUST_FEATURES.map((feat) => (
            <div key={feat.title} className="flex flex-col items-center">
              <img
                src={feat.image}
                alt={`${feat.title} - Vijay Services Kolkata`}
                className="h-24 w-24 object-contain"
                loading="lazy"
              />
              <h2 className="mt-4 text-lg font-bold text-[#14171C]">
                <HighlightedText text={feat.title} />
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                <HighlightedText text={feat.description} />
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded bg-[#2C5E8A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1f476b]"
          >
            <Phone className="h-4 w-4" />
            Call {BUSINESS_INFO.phone}
          </a>
          <Link
            to="/contact-us"
            className="rounded border border-[#2C5E8A] px-6 py-3 text-sm font-bold text-[#2C5E8A] transition hover:bg-blue-50"
          >
            Book Service via WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}
