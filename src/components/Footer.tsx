import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BRANDS, BUSINESS_INFO, KOLKATA_SERVICE_AREAS, SERVICES } from '../data/siteData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Map */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-gray-200 shadow-xs">
              <iframe
                title="Vijay Services Location in Bidhannagar, Kolkata"
                src="https://www.google.com/maps?q=Purbachal,+GA+Block,+Sector+1,+Bidhannagar,+Kolkata,+West+Bengal+700097&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-gray-300 px-3 py-1.5 text-xs font-bold text-[#2C5E8A] transition hover:border-[#2C5E8A] hover:bg-blue-50"
              >
                Open in Google Maps
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={BUSINESS_INFO.gmbProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-gray-300 px-3 py-1.5 text-xs font-bold text-[#14171C] transition hover:border-[#2C5E8A] hover:text-[#2C5E8A]"
              >
                Google Business Profile (GMB)
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-gray-600">
              <strong>Service Coverage in Kolkata:</strong>{' '}
              {KOLKATA_SERVICE_AREAS.slice(0, 12).join(', ')}, and surrounding South &amp; North
              Kolkata neighbourhoods.
            </p>
          </div>

          {/* Services in Kolkata Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#14171C]">
              Services in Kolkata
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-gray-700">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.id}`}
                    className="hover:text-[#2C5E8A] hover:underline"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/our-services" className="font-semibold text-[#2C5E8A] hover:underline">
                  All Appliance Repair Services
                </Link>
              </li>
            </ul>

            <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-[#14171C]">
              Popular Brands
            </h3>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-gray-700">
              {BRANDS.slice(0, 8).map((b) => (
                <li key={b.slug}>
                  <Link
                    to={`/brands/${b.slug}`}
                    className="hover:text-[#2C5E8A] hover:underline"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* NAP & Business Info */}
          <div className="space-y-3 text-xs text-gray-700 lg:col-span-4">
            <h3 className="text-base font-extrabold text-[#14171C]">{BUSINESS_INFO.name}</h3>
            <p className="text-gray-600">
              Trusted doorstep home appliance repair &amp; service centre in Kolkata for AC,
              Refrigerator, Washing Machine, Microwave Oven, Geyser &amp; LED TV.
            </p>
            <div className="flex items-start gap-2 pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2C5E8A]" />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#2C5E8A]" />
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-bold text-[#14171C] hover:text-[#2C5E8A] hover:underline"
              >
                {BUSINESS_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#2C5E8A]" />
              <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:underline">
                {BUSINESS_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-[#2C5E8A]" />
              <span>{BUSINESS_INFO.hours}</span>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-[#2C5E8A]">
              <Link to="/about-us" className="hover:underline">
                About Us
              </Link>
              <Link to="/brands-we-work-on" className="hover:underline">
                Brands We Service
              </Link>
              <Link to="/contact-us" className="hover:underline">
                Contact Us
              </Link>
              <Link to="/privacy-policy" className="hover:underline">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#14171C] px-4 py-4 pb-20 text-center text-xs text-gray-300 sm:pb-4">
        © {CURRENT_YEAR} {BUSINESS_INFO.name} — Home Appliance Repair in Kolkata |{' '}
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
  );
}
