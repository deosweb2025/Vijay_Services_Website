import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { BUSINESS_INFO } from '../data/siteData';

export default function ContactUs() {
  return (
    <div>
      {/* Top White Heading */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="text-4xl font-bold text-[#14171C]">Get in touch</h1>
        </div>
      </section>

      {/* 3-Card Contact Info Bar */}
      <section className="bg-[#EEF1F8] py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
          <div className="bg-white p-8 text-center shadow-xs">
            <Phone className="mx-auto h-9 w-9 text-[#14171C]" />
            <h2 className="mt-4 text-lg font-bold text-[#14171C]">Call us</h2>
            <p className="mt-2 text-xs text-gray-600">+91 798-052-9967 | All Days Open</p>
          </div>

          <div className="bg-white p-8 text-center shadow-xs">
            <Mail className="mx-auto h-9 w-9 text-[#14171C]" />
            <h2 className="mt-4 text-lg font-bold text-[#14171C]">Email</h2>
            <p className="mt-2 text-xs text-gray-600">{BUSINESS_INFO.email}</p>
          </div>

          <div className="bg-white p-8 text-center shadow-xs">
            <MapPin className="mx-auto h-9 w-9 text-[#14171C]" />
            <h2 className="mt-4 text-lg font-bold text-[#14171C]">Offices</h2>
            <p className="mt-2 text-xs text-gray-600">{BUSINESS_INFO.address}</p>
          </div>
        </div>
      </section>

      {/* Dark Message + Form Section */}
      <section className="bg-[#14171C] py-16 text-white">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 md:grid-cols-2 sm:px-6">
          <div>
            <h2 className="text-3xl font-bold leading-tight">
              Send us a message or Come visit us
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-300">
              We are a industry expert service centre for many different brands in Kolkata. We have
              solved more than 1,00,000+ queries still Now!
            </p>
          </div>

          <div>
            <ContactForm variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}
