"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQItem[];
  title?: string;
}

export function FAQAccordion({ faqs, title = "Frequently Asked Questions" }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (faqs.length === 0) return null;

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-navy mb-8 text-center">{title}</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`card-static overflow-hidden transition-all ${openIndex === i ? "ring-2 ring-brand/20" : ""}`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-brand-muted/30 transition-colors gap-4"
              >
                <span className="font-display font-semibold text-navy pr-2">{faq.question}</span>
                <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  openIndex === i ? "bg-brand text-white rotate-180" : "bg-gray-100 text-muted"
                }`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 text-sm text-muted leading-relaxed border-t border-gray-100 pt-4 animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const homeFAQs = [
  {
    question: "What is the minimum distance for booking?",
    answer: "Our intercity taxi service starts from 130 km. For shorter trips within Coimbatore, please call 9790671409 for special booking support.",
  },
  {
    question: "Are toll charges included in the fare?",
    answer: "No. Toll charges are excluded from the estimated fare and billed as per actual during the trip. Parking charges are also excluded.",
  },
  {
    question: "What is driver bata?",
    answer: "Driver bata is a daily allowance for the driver, typically ₹300 per day for cars and ₹500 for tempo traveller. It is included in the fare estimate.",
  },
  {
    question: "Can I book a one way taxi from Coimbatore to Chennai?",
    answer: "Yes. One way drop taxi is our specialty. You pay only for the one-way distance — no return fare charges.",
  },
  {
    question: "How do I book Lakshmi Cab Service 24/7?",
    answer: "Book online through our website, call 9790671409, or send your trip details on WhatsApp. We are available 24/7.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "Free cancellation up to 4 hours before pickup. Cancellations within 4 hours may attract a nominal charge. See our cancellation policy page for details.",
  },
];
