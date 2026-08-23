"use client";

import Link from "next/link";
import type { Route } from "next";
import { Accordion } from "@base-ui/react/accordion";
import { ArrowRight, ChevronDown, HelpCircle, Mail, MessageCircleQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { faqs } from "@/content/home";
import { siteConfig } from "@/lib/site";

export function FaqSection() {
  return (
    <section className="border-t border-border bg-[#fafafa] py-16 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-600/25 bg-orange-50 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase sm:text-xs">
            <HelpCircle className="size-3.5" aria-hidden="true" />
            Support
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Get answers to the common questions about the Society and how to get involved.
          </p>
        </Reveal>
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion.Root multiple>
            {faqs.map((faq, index) => (
              <Accordion.Item
                key={faq.question}
                value={`faq-${index}`}
                className="mb-3 overflow-hidden rounded-2xl border border-border bg-white shadow-[0_2px_6px_rgb(15_23_42_/_4%)]"
              >
                <Accordion.Header className="flex">
                  <Accordion.Trigger className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-bold text-foreground outline-none transition-colors hover:bg-orange-50/50 focus-visible:ring-2 focus-visible:ring-orange-600/40">
                    {faq.question}
                    <ChevronDown
                      className="size-4 shrink-0 text-orange-700 transition-transform duration-200 data-panel-open:rotate-180"
                      aria-hidden="true"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel className="px-6 pb-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
          <div className="bss-glass flex flex-col items-center gap-6 rounded-[1.5rem] p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-orange-600/25 bg-orange-50 text-orange-700">
                <MessageCircleQuestion className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-foreground">Still have questions?</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Our team is here to help. Reach out at{" "}
                  <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-orange-700 hover:underline">
                    {siteConfig.contact.email}
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                render={<Link href={"/contact" as Route} />}
                className="h-10 rounded-lg bg-orange-600 px-4 text-sm text-white hover:bg-orange-500"
              >
                <Mail className="size-4" aria-hidden="true" />
                Contact Support
              </Button>
              <Button
                variant="outline"
                render={<Link href={"/fellowship" as Route} />}
                className="h-10 rounded-lg border-border bg-white px-4 text-sm text-foreground hover:border-orange-600/40 hover:bg-orange-50"
              >
                Fellowship
                <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
