import { useState } from 'react';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, type FaqItem } from '../data/siteData';
import { KeywordHighlight, HighlightedText } from './HighlightText';

interface FaqSectionProps {
  faqs: FaqItem[];
  heading?: string;
  subheading?: string;
}

export default function FaqSection({
  faqs,
  heading = 'Frequently Asked Questions — Home Appliance Repair in Kolkata',
  subheading = 'Quick answers about our same-day doorstep appliance repair, pricing, genuine spare parts, and service coverage across Kolkata.',
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Vijay Services, I have a question regarding appliance repair in Kolkata.'
  )}`;

  return (
    <section className="bg-[#F8FAFC] py-14" aria-labelledby="faq-section-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#14171C]">
            Kolkata Appliance Repair FAQs
          </span>
          <h2
            id="faq-section-heading"
            className="mt-3 text-2xl font-extrabold text-[#14171C] sm:text-3xl"
          >
            <HighlightedText text={heading} />
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600">
            <HighlightedText text={subheading} />
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#14171C] transition hover:bg-gray-50 sm:text-base"
                >
                  <span>
                    <HighlightedText text={item.question} />
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#2C5E8A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-gray-700">
                    <HighlightedText text={item.answer} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-lg border border-blue-100 bg-white p-5 text-center shadow-xs sm:flex-row sm:text-left">
          <p className="text-sm text-gray-700">
            Still need help with <KeywordHighlight>appliance repair in Kolkata</KeywordHighlight>?
            Speak directly with our technician desk.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 rounded bg-[#2C5E8A] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1f476b]"
            >
              <Phone className="h-3.5 w-3.5" />
              {BUSINESS_INFO.phone}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded bg-[#25D366] px-4 py-2 text-xs font-bold text-[#111111] transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
