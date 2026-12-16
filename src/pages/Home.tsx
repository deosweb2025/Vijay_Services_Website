import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import {
  BRANDS,
  BUSINESS_INFO,
  SERVICES,
  SITE_ASSETS,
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
    }, 2000);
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

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative flex min-h-[520px] items-center justify-center bg-cover bg-center px-4 py-24 text-center"
        style={{ backgroundImage: `url(${SITE_ASSETS.heroBg})` }}
      >
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(88, 107, 232, 0.78)' }}
        />
        <div className="relative z-10 mx-auto max-w-5xl">
          <h1 className="text-3xl font-black leading-[1.15] text-[#111111] sm:text-5xl lg:text-[56px]">
            Kolkata’s Best Service Centre <br className="hidden sm:inline" />
            for Home Appliances Repair &amp; <br className="hidden sm:inline" />
            Service
          </h1>
          <p className="mx-auto mt-6 text-sm font-semibold text-black sm:whitespace-nowrap sm:text-base">
            We are a industry expert service centre for many different brands in Kolkata. We have
            solved more than 1,00,000+ queries still Now!
          </p>
          <div className="mt-7">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-block rounded bg-[#2F3238] px-7 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#1e2024]"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: 3-Column Trust/Feature Bar */}
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 text-center sm:grid-cols-3 sm:px-6">
          {TRUST_FEATURES.map((feat) => (
            <div key={feat.title} className="flex flex-col items-center">
              <img
                src={feat.image}
                alt={feat.title}
                className="h-24 w-24 object-contain"
              />
              <h3 className="mt-4 text-lg font-bold text-[#14171C]">{feat.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Services 2-Column List */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="grid items-center gap-8 border-b border-gray-100 pb-10 last:border-b-0 md:grid-cols-12"
            >
              <div className="flex justify-center md:col-span-6">
                {service.image && (
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-80 w-full max-w-md object-contain sm:h-96"
                  />
                )}
              </div>
              <div className="md:col-span-6">
                <h2 className="text-3xl font-bold text-[#14171C]">{service.title}</h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
                  {service.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    to="/contact-us"
                    className="inline-block bg-[#5B6FE6] px-7 py-3.5 text-xs font-bold uppercase tracking-wide text-[#111111] transition hover:bg-[#4b5fd6]"
                  >
                    BOOK NOW
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Testimonials Carousel (1:1 WordPress Slider) */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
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
        </div>
      </section>

      {/* Section 4: BRANDS WE WORK ON (Dark Banner + Auto-Scrolling Logo Carousel) */}
      <section className="bg-white py-6">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="bg-[#14171C] py-5 text-center">
            <h2 className="text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
              BRANDS WE WORK ON
            </h2>
          </div>

          {/* Smooth 1-by-1 Glide/Slide Brand Carousel (every 2s) */}
          <div className="overflow-hidden py-10">
            <div
              className={`flex ${
                brandAnimate ? 'transition-transform duration-700 ease-in-out' : ''
              }`}
              style={{ transform: `translateX(-${brandSlide * (100 / 3)}%)` }}
            >
              {[...BRANDS, ...BRANDS.slice(0, 3)].map((brand, idx) => (
                <div
                  key={`${brand.name}-${idx}`}
                  className="flex w-1/3 shrink-0 items-center justify-center px-2 sm:px-6"
                >
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-20 w-40 object-contain sm:h-32 sm:w-56"
                    />
                  ) : (
                    <span
                      className="select-none text-center text-base font-black tracking-tight sm:text-3xl md:text-4xl"
                      style={{ color: brand.color }}
                    >
                      {brand.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: No1. Service Centre in Kolkata + Contact Form(LIVE) */}
      <section className="bg-[#14171C] py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold sm:text-4xl">No1. Service Centre in Kolkata</h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-gray-200 sm:text-base">
            We are a industry expert service centre for many different brands in Kolkata. We have
            solved more than 1,00,000+ queries still Now!
          </p>
          <div className="mt-8">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-block bg-[#5B6FE6] px-7 py-3.5 text-xs font-bold uppercase tracking-wide text-[#111111] transition hover:bg-[#4b5fd6]"
            >
              BOOK NOW
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-2xl px-4 sm:px-6">
          <h3 className="mb-4 text-center text-lg font-bold text-white">Contact Form(LIVE)</h3>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
