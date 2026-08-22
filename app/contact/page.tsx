import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { ContactForm } from "@/components/site/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Bangladesh Semiconductor Society for membership, partnerships, events, publications and general enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch with the society"
        description="Whether you want to join, partner, publish, speak or sponsor, the BSS team is ready to help."
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16">
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.7fr]">
            <Reveal>
              <aside className="bss-glass flex h-full flex-col rounded-[1.5rem] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-foreground">Contact details</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  For membership applications, event participation, partnerships or press enquiries,
                  email is the fastest way to reach us.
                </p>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3 text-sm">
                    <Mail className="mt-0.5 size-4 shrink-0 text-violet-600" aria-hidden="true" />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-foreground hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-violet-600" aria-hidden="true" />
                    <span className="text-muted-foreground">Dhaka, Bangladesh</span>
                  </li>
                </ul>
                <div className="mt-auto border-t border-border pt-6">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Prefer to apply directly? Use the membership application instead.
                  </p>
                </div>
              </aside>
            </Reveal>
            <Reveal delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
