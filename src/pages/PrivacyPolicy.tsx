import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/siteData';

export default function PrivacyPolicy() {
  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-xs text-gray-500">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          » Privacy Policy
        </div>

        <h1 className="mt-4 text-4xl font-bold text-[#14171C]">Privacy Policy</h1>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-gray-700">
          <p>
            Our company is committed to protecting the privacy of our customers and users of our
            website and services. This Privacy Policy explains how we collect, use, disclose, and
            protect your personal information. By using our website or services, you consent to the
            collection, use, and disclosure of your personal information as described in this
            Privacy Policy.
          </p>

          <h2 className="text-base font-bold text-[#14171C]">Information We Collect</h2>
          <p>
            We collect personal information that you provide to us, such as your name, email
            address, and phone number, when you contact us through our website. We also collect
            information about your use of our website and services, such as your browsing history
            and the pages you visit.
          </p>

          <h2 className="text-base font-bold text-[#14171C]">Use of Information</h2>
          <p>
            We use the personal information we collect to provide you with our services, to
            communicate with you, and to improve our website and services. We may also use your
            personal information to send you promotional materials or to contact you for market
            research purposes.
          </p>

          <h2 className="text-base font-bold text-[#14171C]">Disclosure of Information</h2>
          <p>
            We will not disclose your personal information to any third party without your consent,
            except in the following circumstances:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>To comply with legal requirements, such as a court order or subpoena</li>
            <li>To protect the rights, property, or safety of our company, our customers, or the public</li>
            <li>To enforce our terms of service or other agreements</li>
          </ul>

          <h2 className="text-base font-bold text-[#14171C]">Security of Information</h2>
          <p>
            We take reasonable steps to protect your personal information from unauthorized access,
            use, or disclosure. However, no internet transmission is ever completely secure or
            error-free. In particular, email sent to or from our website may not be secure.
            Therefore, you should take special care in deciding what information you send to us via
            email.
          </p>

          <h2 className="text-base font-bold text-[#14171C]">Changes to Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. If we make changes to this Privacy
            Policy, we will notify you by posting the updated policy on our website. Your continued
            use of our website or services after such changes are posted will constitute your
            acceptance of the new policy.
          </p>

          <h2 className="text-base font-bold text-[#14171C]">Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy, please contact us at
            email : {BUSINESS_INFO.email} &amp; Phone : {BUSINESS_INFO.phone}
          </p>
        </div>
      </div>
    </div>
  );
}
