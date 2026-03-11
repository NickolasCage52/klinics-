"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { faqHome } from "@/data/faq";

const faqItems = faqHome.slice(0, 6);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function ServicePageFaq() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Accordion.Root type="single" collapsible className="space-y-2">
        {faqItems.map((item, i) => (
          <Accordion.Item
                key={i}
                value={`item-${i}`}
                className="rounded-[var(--radius-md)] bg-surface border border-border overflow-hidden faq-item"
                data-testid="faq-item"
              >
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-between py-4 px-4 text-left font-medium text-foreground hover:bg-surface-alt transition-colors [&[data-state=open]>svg]:rotate-180">
                {item.question}
                <svg
                  className="h-4 w-4 shrink-0 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content
                className="px-4 pb-4 text-muted text-sm overflow-hidden faq-answer"
                data-testid="faq-answer"
              >
              {item.answer}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </>
  );
}
