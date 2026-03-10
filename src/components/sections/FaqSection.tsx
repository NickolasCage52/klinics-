"use client";

import * as React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { faqHome } from "@/data/faq";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqHome.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function FaqSection() {
  return (
    <section className="py-12 md:py-20 bg-surface" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-h2 font-bold text-foreground mb-8 text-center">
            Частые вопросы
          </h2>
          <Accordion.Root
            type="single"
            collapsible
            className="space-y-2"
          >
            {faqHome.map((item, i) => (
              <Accordion.Item
                key={i}
                value={`item-${i}`}
                className="rounded-lg bg-background border border-border overflow-hidden faq-item"
                data-testid="faq-item"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="flex w-full items-center justify-between min-h-[48px] py-4 px-4 text-left font-medium text-foreground hover:bg-surface-alt transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary [&[data-state=open]>svg]:rotate-180">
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
        </div>
      </div>
    </section>
  );
}
