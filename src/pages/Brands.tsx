import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { BRANDS, BUSINESS_INFO, SITE_ASSETS } from '../data/siteData';

export default function Brands() {
  const { brandSlug } = useParams<{ brandSlug?: string }>();
  const activeBrand =
    BRANDS.find((b) => b.name.toLowerCase().replace(/\s+/g, '-') === brandSlug) ||
    BRANDS.find((b) => b.name === 'Whirlpool') ||
    BRANDS[0];

  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = SITE_ASSETS.testimonials.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const brandName = activeBrand.name;

  return (
    <div className="bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-xs text-gray-500">
          <Link to="/" className="hover:underline">
            Home
          </Link>{' '}
          » {brandName} Service Center
        </div>

        <h1 className="mt-3 text-3xl font-bold text-[#14171C] sm:text-4xl">
          {brandName} Service Center
        </h1>

        {/* Terracotta Banner */}
        <div className="mt-6 bg-[#D47A6A] px-8 py-10 text-center">
          <h2 className="text-2xl font-bold text-[#14171C] sm:text-3xl">
            Looking for {brandName} Service Center in Kolkata?
          </h2>
          <p className="mt-2 text-2xl font-bold text-[#14171C]">
            Call Now:{' '}
            <a href={BUSINESS_INFO.phoneHref} className="italic text-[#4B63D6] underline">
              798-052-9967
            </a>
          </p>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-gray-700 sm:text-sm">
          {brandName} is one of the world&apos;s leading producers of home appliances, including
          refrigerators and freezers, washers and dryers, air conditioners, microwaves, and other
          kitchen appliances. If you&apos;re looking for a reliable{' '}
          <strong>{brandName} service center in Kolkata</strong> that offers quality work at
          reasonable prices, then {BUSINESS_INFO.name} should be right up your alley!
        </p>

        {/* 2-Column Single Brand Logo + Form */}
        <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
          <div className="flex justify-center">
            {activeBrand.logo ? (
              <img
                src={activeBrand.logo}
                alt={`${brandName} Service Center Kolkata`}
                className="max-h-52 w-auto object-contain"
              />
            ) : (
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-12 py-14 text-center shadow-xs">
                <span
                  className="text-4xl font-black tracking-tight sm:text-5xl"
                  style={{ color: activeBrand.color }}
                >
                  {brandName}
                </span>
              </div>
            )}
          </div>
          <div>
            <ContactForm variant="light" />
          </div>
        </div>

        {/* Customer Review Carousel */}
        <div className="mt-14">
          <h2 className="text-center text-2xl font-bold text-[#14171C]">Customer Review</h2>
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
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4B63D6] text-sm font-bold text-white">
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
                      <p className="mt-2 text-sm leading-relaxed text-gray-700">{review.text}</p>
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
          <h2 className="text-2xl font-bold text-[#14171C] sm:text-3xl">
            {brandName} Ac Service Centre in Kolkata
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            We service and repair all types of {brandName} Air Conditioners like Window AC, Split
            AC, and Central AC. At Vijay Services we only use 100% genuine &amp; authentic{' '}
            <strong>{brandName}</strong> Spare Parts. Here at Vijay Services, we provide the{' '}
            <strong>Same Day Service in Kolkata</strong>. Just call us{' '}
            <a href={BUSINESS_INFO.phoneHref} className="text-[#4B63D6] underline">
              798-052-9967
            </a>{' '}
            or you can contact us through the form.
          </p>
          <h3 className="text-xl font-bold text-[#14171C]">Services We Offered</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>AC Gas Charging/Re-Filling</li>
            <li>AC Jet Pump Cleaning</li>
            <li>AC Installation/Re-Installations</li>
            <li>AC PCB Replacement</li>
            <li>AC Compressor repair/servicing</li>
            <li>AC Other Services &amp; Parts Replacement.</li>
          </ul>
        </div>

        {/* Washing Machine Section */}
        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-bold text-[#14171C] sm:text-3xl">
            {brandName} Washing Machine Service Centre in Kolkata
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            We service and repair all types of {brandName} Washing Machines front-load &amp;
            top-load models, and Semi-Automatic &amp; Full Automatic models. At Vijay Services, we
            only use 100% genuine &amp; authentic <strong>{brandName}</strong> Spare Parts. Here
            at Vijay Services, we provide the <strong>Same Day Service in Kolkata</strong>. Just
            call us{' '}
            <a href={BUSINESS_INFO.phoneHref} className="text-[#4B63D6] underline">
              798-052-9967
            </a>
            .
          </p>
          <h3 className="text-xl font-bold text-[#14171C]">Services We Offered</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>Washing Machine Water Pump repair/replacement.</li>
            <li>Washing Machine Inlet Valve repair/replacement.</li>
            <li>Washing Machine Motor repair/servicing/replacement.</li>
            <li>Washing Machine Dryer repair/servicing/replacement.</li>
            <li>Washing Machine PCB repair/servicing/replacement.</li>
            <li>Washing Machine Timer repair/servicing/replacement.</li>
            <li>Washing Machine Installation/Re-Installations.</li>
            <li>Washing Machine Powder Cleaning &amp; Servicing.</li>
            <li>Washing Machine Other Services &amp; Parts Replacement.</li>
          </ul>
        </div>

        {/* Refrigerator Section */}
        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-bold text-[#14171C] sm:text-3xl">
            {brandName} Refrigerator Service Centre in Kolkata
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            We service and repair all types of {brandName} refrigerators Top Freezer, Side-by-Side,
            Bottom Freezer, French Door, Counter-Depth &amp; Mini fridges. At{' '}
            <strong>Vijay Services</strong>, we only use 100% genuine &amp; authentic{' '}
            <strong>{brandName}</strong> Spare Parts. Just call us{' '}
            <a href={BUSINESS_INFO.phoneHref} className="text-[#4B63D6] underline">
              798-052-9967
            </a>
            .
          </p>
          <h3 className="text-xl font-bold text-[#14171C]">Services We Offered</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>Fridge Compressor Repair/Service or Replacement.</li>
            <li>Fridge Condensor Repair/Service or Replacement.</li>
            <li>Fridge Evaporator Repair/Service or Replacement.</li>
            <li>Fridge Thermostat Repair/Service or Replacement.</li>
            <li>Fridge Defrost system Repair/Service or Replacement.</li>
            <li>Fridge diffuser Repair/Service or Replacement.</li>
            <li>Fridge freezer Repair/Service or Replacement.</li>
            <li>Fridge gasket Repair or Replacement.</li>
            <li>Fridge light Repair or Replacement.</li>
            <li>Fridge door Repair/Service or Replacement.</li>
            <li>Fridge Gas Charging.</li>
            <li>Fridge other services &amp; replacement.</li>
          </ul>
        </div>

        {/* Microwave Oven Section */}
        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-bold text-[#14171C] sm:text-3xl">
            {brandName} Microwave Oven Service Centre in Kolkata
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            We service and repair all types of {brandName} microwave ovens. At{' '}
            <strong>Vijay Services</strong>, we only use 100% genuine &amp; authentic{' '}
            <strong>{brandName}</strong> Spare Parts. Here at Vijay Services, we provide the{' '}
            <strong>Same Day Service in Kolkata</strong>. Just call us{' '}
            <a href={BUSINESS_INFO.phoneHref} className="text-[#4B63D6] underline">
              798-052-9967
            </a>
            .
          </p>
          <h3 className="text-xl font-bold text-[#14171C]">Services We Offered</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-700">
            <li>Microwave Oven Control Panel repair/replacement.</li>
            <li>Microwave Oven Coil repair/replacement.</li>
            <li>Microwave Oven Magnetron repair/replacement.</li>
            <li>Microwave Oven Plate replacement.</li>
            <li>Microwave Oven other repair/replacement.</li>
          </ul>
        </div>

        {/* 24/7 Customer Care */}
        <div className="mt-12 space-y-3">
          <h2 className="text-2xl font-bold text-[#14171C] sm:text-3xl">
            {brandName} Service Center 24/7 Customer Care Phone Number
          </h2>
          <p className="text-sm leading-relaxed text-gray-700">
            Here at Vijay Services, we provide the best service for all types of {brandName} home
            appliances (AC, Refrigerator, Washing machine, Microwave Oven &amp; Etc). You can
            directly call on our Customer Care number{' '}
            <a href={BUSINESS_INFO.phoneHref} className="text-[#4B63D6] underline">
              798-052-9967
            </a>{' '}
            and book a Service request, and the best part is that we provide the Same Day Service!
          </p>
        </div>

        {/* Our Service Areas */}
        <div className="mt-10 pb-6">
          <h2 className="text-2xl font-bold text-[#14171C] sm:text-3xl">Our Service Areas</h2>
          <p className="mt-2 text-sm text-gray-700">
            We are the Best {brandName} Service Center in Kolkata. We provide service all over
            Kolkata and nearby areas such as Garia, Jadavpur, Santoshpur, Tollygunge, Salt Lake,
            New Town, Behala, Ballygunge, and Kasba.
          </p>
        </div>
      </div>
    </div>
  );
}
