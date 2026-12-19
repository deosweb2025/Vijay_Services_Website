import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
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
  SITE_ASSETS,
  SITE_URL,
  TRUST_FEATURES,
} from '../data/siteData';

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [brandSlide, setBrandSlide] = useState(0);
  const [brandAnimate, setBrandAnimate] = useState(true);
  const totalSlides = SITE_ASSETS.testimonials.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [totalSlides]);

  useEffect(() => {
    const brandTimer = setInterval(() => {
      setBrandAnimate(true);
      setBrandSlide((prev) => prev + 1);
    }, 2200);
    return () => clearInterval(brandTimer);
  }, []);

  useEffect(() => {
    if (brandSlide >= BRANDS.length) {
      const resetTimer = setTimeout(() => {
        setBrandAnimate(false);
        setBrandSlide(0);
      }, 700);
      return () => clearTimeout(resetTimer);
    }
  }, [brandSlide]);

  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % totalSlides);

  const whatsappHeroUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Vijay Services, I need same-day home appliance repair in Kolkata.'
  )}`;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BUSINESS_INFO.name,
    url: SITE_URL,
  };

  return (
    <div>
      <SeoHead
        title="Vijay Services - Home Appliance Repair & Service Centre in Kolkata"
        description="Looking for fast home appliance repair in Kolkata? Vijay Services offers same-day doorstep AC repair in Kolkata, Washing Machine, Fridge, Microwave, Geyser & LED TV repair. Call +91 79805 29967."
        keywords="Home Appliance Repair in Kolkata, AC Repair in Kolkata, Washing Machine Repair in Kolkata, Refrigerator Repair in Kolkata, Fridge Repair in Kolkata, Microwave Oven Repair in Kolkata, Geyser Repair in Kolkata, LED TV Repair in Kolkata, Vijay Services Bidhannagar Kolkata"
        canonicalPath="/"
        structuredData={[websiteSchema, faqSchema]}
      />

      {/* Hero Section */}
      <section
        className="relative flex min-h-[520px] items-center justify-center bg-cover bg-center px-4 py-20 text-center"
        style={{ backgroundImage: `url(${SITE_ASSETS.heroBg})` }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(20, 23, 28, 0.86) 0%, rgba(44, 94, 138, 0.84) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="inline-block rounded-full border border-amber-300/40 bg-amber-400/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-200">
            Same-Day Doorstep Appliance Repair in Kolkata · 15+ Years Experience
          </p>
          <h1 className="mt-5 text-3xl font-black leading-tight text-white sm:text-5xl lg:text-[54px]">
            Kolkata&apos;s Best Service Centre for{' '}
            <KeywordHighlight variant="dark">Home Appliance Repair in Kolkata</KeywordHighlight>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-sm font-medium leading-relaxed text-gray-100 sm:text-base">
            We are an industry-expert multi-brand service centre for{' '}
            <KeywordHighlight variant="dark">AC Repair in Kolkata</KeywordHighlight>,{' '}
            <KeywordHighlight variant="dark">Washing Machine Repair in Kolkata</KeywordHighlight>,{' '}
            <KeywordHighlight variant="dark">Fridge Repair in Kolkata</KeywordHighlight>, Microwave
            Ovens, Geysers &amp; LED TVs—having solved{' '}
            <strong>{BUSINESS_INFO.queriesSolved}</strong> service queries across Kolkata!
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded bg-[#4B63D6] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#3c52c0]"
            >
              <Phone className="h-4 w-4" />
              Call Now: {BUSINESS_INFO.phone}
            </a>
            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#111111] shadow-lg transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4" />
              Book via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: 3-Column Trust/Feature Bar */}
      <section className="bg-white py-14" aria-label="Why Choose Vijay Services in Kolkata">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 text-center sm:grid-cols-3 sm:px-6">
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
      </section>

      {/* Section 2: Services 2-Column List */}
      <section className="bg-white py-10" aria-labelledby="services-kolkata-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2
              id="services-kolkata-heading"
              className="text-2xl font-extrabold text-[#14171C] sm:text-3xl"
            >
              Our Doorstep <KeywordHighlight>Appliance Repair Services in Kolkata</KeywordHighlight>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600">
              Explore dedicated same-day repair &amp; maintenance solutions backed by genuine spare
              parts and transparent pricing across Kolkata.
            </p>
          </div>

          <div className="space-y-12">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="grid items-center gap-8 border-b border-gray-100 pb-10 last:border-b-0 md:grid-cols-12"
              >
                <div className="flex justify-center md:col-span-6">
                  {service.image && (
                    <Link to={`/services/${service.id}`} className="block w-full max-w-md">
                      <img
                        src={service.image}
                        alt={`${service.title} Repair in Kolkata`}
                        className="h-72 w-full object-contain transition hover:scale-[1.02] sm:h-88"
                        loading="lazy"
                      />
                    </Link>
                  )}
                </div>
                <div className="md:col-span-6">
                  <h3 className="text-2xl font-extrabold text-[#14171C] sm:text-3xl">
                    <Link to={`/services/${service.id}`} className="hover:text-[#2C5E8A]">
                      {service.navLabel}
                    </Link>
                  </h3>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
                    {service.paragraphs.map((p, idx) => (
                      <p key={idx}>
                        <HighlightedText text={p} />
                      </p>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#quick-whatsapp-booking"
                      className="inline-block rounded bg-[#2C5E8A] px-6 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#1f476b]"
                    >
                      BOOK NOW ON WHATSAPP
                    </a>
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex items-center gap-1.5 rounded border border-gray-300 px-5 py-3 text-xs font-bold uppercase tracking-wide text-[#14171C] transition hover:border-[#2C5E8A] hover:text-[#2C5E8A]"
                    >
                      Service Details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2B: Local SEO Service Areas in Kolkata */}
      <section className="bg-[#EEF1F8] py-12" aria-labelledby="kolkata-areas-heading">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 id="kolkata-areas-heading" className="text-2xl font-extrabold text-[#14171C]">
            Doorstep Home Appliance Repair Across <KeywordHighlight>All Areas in Kolkata</KeywordHighlight>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-700">
            Dispatched quickly from our Bidhannagar (Salt Lake) service hub to every South, Central,
            East &amp; North Kolkata neighbourhood:
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {KOLKATA_SERVICE_AREAS.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#14171C] shadow-2xs"
              >
                <MapPin className="h-3 w-3 text-[#B33939]" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Testimonials Carousel */}
      <section className="bg-white py-12" aria-label="Customer Reviews in Kolkata">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="mb-4 text-center text-2xl font-extrabold text-[#14171C]">
            Verified Customer Reviews for <KeywordHighlight>Appliance Repair in Kolkata</KeywordHighlight>
          </h2>
          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous review"
              className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:bg-gray-50"
            >
              <ChevronLeft className="h-5 w-5" />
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
              onClick={nextSlide}
              aria-label="Next review"
              className="absolute right-0 z-10 flex h-9 w-9 items-center justify-center rounded border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:bg-gray-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {SITE_ASSETS.testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to review ${idx + 1}`}
                className={`h-2 w-2 rounded-full transition ${
                  activeSlide === idx ? 'bg-gray-700' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={BUSINESS_INFO.gmbProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-[#14171C] shadow-2xs transition hover:border-[#2C5E8A] hover:text-[#2C5E8A]"
            >
              View Google Business Profile &amp; Reviews
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-bold text-[#2C5E8A] shadow-2xs transition hover:border-[#2C5E8A] hover:bg-blue-50"
            >
              <MapPin className="h-3.5 w-3.5 text-[#B33939]" />
              Find Us on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 4: BRANDS WE WORK ON */}
      <section className="bg-white py-6" aria-label="Brands We Service in Kolkata">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="bg-[#14171C] py-5 text-center">
            <h2 className="text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
              BRANDS WE WORK ON IN KOLKATA
            </h2>
          </div>

          <div className="overflow-hidden py-10">
            <div
              className={`flex ${
                brandAnimate ? 'transition-transform duration-700 ease-in-out' : ''
              }`}
              style={{ transform: `translateX(-${brandSlide * (100 / 3)}%)` }}
            >
              {[...BRANDS, ...BRANDS.slice(0, 3)].map((brand, idx) => (
                <Link
                  key={`${brand.name}-${idx}`}
                  to={`/brands/${brand.slug}`}
                  className="flex w-1/3 shrink-0 items-center justify-center px-2 transition hover:scale-105 sm:px-6"
                  title={`${brand.name} Service Centre in Kolkata`}
                >
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={`${brand.name} Appliance Repair in Kolkata`}
                      className="h-20 w-40 object-contain sm:h-28 sm:w-52"
                      loading="lazy"
                    />
                  ) : (
                    <span
                      className="select-none text-center text-base font-black tracking-tight sm:text-3xl"
                      style={{ color: brand.color }}
                    >
                      {brand.name}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          <div className="pb-6 text-center">
            <Link
              to="/brands-we-work-on"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#2C5E8A] hover:underline"
            >
              Explore All 17+ Appliance Brands in Kolkata <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4B: SEO FAQ Section */}
      <FaqSection faqs={HOME_FAQS} />

      {/* Section 5: No.1 Service Centre in Kolkata + WhatsApp Booking Form */}
      <section id="quick-whatsapp-booking" className="bg-[#14171C] py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            No. 1 Home Appliance <KeywordHighlight variant="dark">Service Centre in Kolkata</KeywordHighlight>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-200 sm:text-base">
            We are an industry-expert service centre for all major brands in Kolkata with{' '}
            <strong>{BUSINESS_INFO.queriesSolved}</strong> successful repairs completed till now.
            Book directly via WhatsApp or call us for same-day doorstep support!
          </p>
          <div className="mt-7">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded bg-[#4B63D6] px-7 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#3c52c0]"
            >
              <Phone className="h-4 w-4" />
              BOOK NOW · {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-2xl px-4 sm:px-6">
          <div className="rounded-xl border border-gray-800 bg-[#1B1F27] p-6 shadow-xl sm:p-8">
            <h3 className="mb-2 text-center text-xl font-bold text-white">
              Quick WhatsApp Service Booking Form
            </h3>
            <p className="mb-6 text-center text-xs text-gray-300">
              Fill out your appliance issue below—submits directly to our Kolkata WhatsApp dispatch
              desk ({BUSINESS_INFO.phone}).
            </p>
            <ContactForm variant="dark" contextLabel="Home Page Booking Form" />
          </div>
        </div>
      </section>
    </div>
  );
}
