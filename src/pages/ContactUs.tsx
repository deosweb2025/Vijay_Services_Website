import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { KeywordHighlight } from '../components/HighlightText';
import SeoHead from '../components/SeoHead';
import { BUSINESS_INFO, SITE_URL } from '../data/siteData';

export default function ContactUs() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Vijay Services, I would like to book an appliance repair in Kolkata.'
  )}`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${SITE_URL}/contact-us` },
    ],
  };

  return (
    <div>
      <SeoHead
        title="Contact Vijay Services Kolkata | Book Doorstep Appliance Repair on WhatsApp"
        description="Contact Vijay Services in Bidhannagar, Kolkata for same-day AC, Fridge, Washing Machine, Microwave, Geyser & LED TV repair. Call +91 79805 29967 or submit your request directly via WhatsApp."
        keywords="Contact Vijay Services Kolkata, Appliance Repair Phone Number Kolkata, Bidhannagar Salt Lake Home Appliance Service Centre, Book AC Fridge Repair Kolkata"
        canonicalPath="/contact-us"
        structuredData={[breadcrumbSchema]}
      />

      {/* Top White Heading */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-xs text-gray-500">
            <Link to="/" className="hover:underline">
              Home
            </Link>{' '}
            » Contact Us
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-[#14171C] sm:text-4xl">
            Contact Us for <KeywordHighlight>Home Appliance Repair in Kolkata</KeywordHighlight>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-gray-600">
            Need urgent doorstep technician support in Kolkata? Call our helpline, tap WhatsApp, or
            fill out the booking form below—your request goes straight to our WhatsApp dispatch
            team.
          </p>
        </div>
      </section>

      {/* 3-Card Contact Info Bar */}
      <section className="bg-[#EEF1F8] py-12">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="rounded-lg bg-white p-7 text-center shadow-xs transition hover:shadow-md"
          >
            <Phone className="mx-auto h-8 w-8 text-[#2C5E8A]" />
            <h2 className="mt-4 text-lg font-bold text-[#14171C]">Call Us</h2>
            <p className="mt-1.5 text-sm font-bold text-[#2C5E8A]">{BUSINESS_INFO.phone}</p>
            <p className="mt-1 text-xs text-gray-600">{BUSINESS_INFO.hours}</p>
          </a>

          <a
            href={`mailto:${BUSINESS_INFO.email}`}
            className="rounded-lg bg-white p-7 text-center shadow-xs transition hover:shadow-md"
          >
            <Mail className="mx-auto h-8 w-8 text-[#2C5E8A]" />
            <h2 className="mt-4 text-lg font-bold text-[#14171C]">Email Us</h2>
            <p className="mt-1.5 text-sm font-semibold text-gray-800">{BUSINESS_INFO.email}</p>
            <p className="mt-1 text-xs text-gray-600">Support &amp; Service Queries</p>
          </a>

          <div className="rounded-lg bg-white p-7 text-center shadow-xs">
            <MapPin className="mx-auto h-8 w-8 text-[#B33939]" />
            <h2 className="mt-4 text-lg font-bold text-[#14171C]">Service Centre</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-700">{BUSINESS_INFO.address}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#2C5E8A] hover:underline"
              >
                Google Maps <ExternalLink className="h-3 w-3" />
              </a>
              <span className="text-gray-300">|</span>
              <a
                href={BUSINESS_INFO.gmbProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#14171C] hover:text-[#2C5E8A] hover:underline"
              >
                GMB Profile <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Message + WhatsApp Form Section */}
      <section className="bg-[#14171C] py-16 text-white">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 md:grid-cols-2 sm:px-6">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight">
              Send Your Appliance Issue Directly to{' '}
              <KeywordHighlight variant="dark">WhatsApp in Kolkata</KeywordHighlight>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300">
              We are an industry-expert service centre for all major home appliance brands in
              Kolkata, with <strong>{BUSINESS_INFO.queriesSolved}</strong> queries resolved till
              now. Submitting this form opens WhatsApp with your complete request ready to send.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#111111] transition hover:bg-[#1ebe5d]"
              >
                <MessageCircle className="h-4 w-4" />
                Direct WhatsApp Chat
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded bg-[#4B63D6] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#3c52c0]"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-gray-800 bg-[#1B1F27] p-6 sm:p-8">
            <ContactForm variant="dark" contextLabel="Contact Us Page" />
          </div>
        </div>
      </section>
    </div>
  );
}
