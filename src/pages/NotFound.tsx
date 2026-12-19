import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { BUSINESS_INFO } from '../data/siteData';

export default function NotFound() {
  return (
    <div className="bg-white py-20">
      <SeoHead
        title="Page Not Found | Vijay Services Kolkata"
        description="The page you are looking for could not be found. Explore Vijay Services home appliance repair in Kolkata."
        canonicalPath="/"
        noindex
      />
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="text-sm font-bold uppercase tracking-widest text-[#B33939]">404 Error</p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#14171C] sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-gray-600">
          Sorry, the page you requested does not exist. Explore our doorstep home appliance repair
          services in Kolkata or call us for immediate help.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded bg-[#2C5E8A] px-6 py-3 text-xs font-bold uppercase text-white transition hover:bg-[#1f476b]"
          >
            Back to Home
          </Link>
          <Link
            to="/our-services"
            className="rounded border border-gray-300 px-6 py-3 text-xs font-bold uppercase text-[#14171C] transition hover:border-[#2C5E8A] hover:text-[#2C5E8A]"
          >
            Services in Kolkata
          </Link>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded bg-[#4B63D6] px-6 py-3 text-xs font-bold uppercase text-white transition hover:bg-[#3c52c0]"
          >
            <Phone className="h-3.5 w-3.5" />
            Call {BUSINESS_INFO.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
