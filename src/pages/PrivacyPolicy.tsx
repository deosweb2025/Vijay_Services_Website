import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { BUSINESS_INFO, SITE_URL } from '../data/siteData';

export default function PrivacyPolicy() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Privacy Policy',
        item: `${SITE_URL}/privacy-policy`,
      },
    ],
  };

  return (
    <div className="bg-white py-12">
      <SeoHead
        title="Privacy Policy | Vijay Services – Home Appliance Repair in Kolkata"
        description="Read the Privacy Policy of Vijay Services Kolkata explaining how customer contact details, phone numbers, and WhatsApp service booking requests are handled securely."
        canonicalPath="/privacy-policy"
        structuredData={[breadcrumbSchema]}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-xs text-gray-500">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          » Privacy Policy
        </div>

        <h1 className="mt-4 text-3xl font-extrabold text-[#14171C] sm:text-4xl">Privacy Policy</h1>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-gray-700">
          <p>
            {BUSINESS_INFO.name} is committed to protecting the privacy of our customers and users
            of our website and doorstep appliance repair services in Kolkata. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your personal information.
          </p>

          <h2 className="text-lg font-bold text-[#14171C]">Information We Collect</h2>
          <p>
            We collect contact details you voluntarily share when booking an appliance repair via
            phone call, email, or our WhatsApp booking forms—such as your name, mobile number,
            locality in Kolkata, optional email address, and appliance issue description.
          </p>

          <h2 className="text-lg font-bold text-[#14171C]">Use of Information</h2>
          <p>
            We use your information strictly to coordinate technician dispatch in Kolkata, provide
            repair estimates, communicate service updates over phone or WhatsApp, and improve
            customer support.
          </p>

          <h2 className="text-lg font-bold text-[#14171C]">Disclosure of Information</h2>
          <p>
            We do not sell or rent your personal contact details to third parties. Information may
            only be disclosed when required by law, to protect the safety and rights of our
            customers and staff, or to enforce our service terms.
          </p>

          <h2 className="text-lg font-bold text-[#14171C]">Security of Information</h2>
          <p>
            We take reasonable measures to protect customer records from unauthorized access or
            disclosure. Please avoid sharing sensitive financial credentials or passwords over
            unencrypted messages.
          </p>

          <h2 className="text-lg font-bold text-[#14171C]">Changes to Privacy Policy</h2>
          <p>
            We may update this Privacy Policy periodically. Any updates will be published directly
            on this page.
          </p>

          <h2 className="text-lg font-bold text-[#14171C]">Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, contact us at{' '}
            <a href={`mailto:${BUSINESS_INFO.email}`} className="text-[#2C5E8A] underline">
              {BUSINESS_INFO.email}
            </a>{' '}
            or call{' '}
            <a href={BUSINESS_INFO.phoneHref} className="font-bold text-[#2C5E8A] underline">
              {BUSINESS_INFO.phone}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
