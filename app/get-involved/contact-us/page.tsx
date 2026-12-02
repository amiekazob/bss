import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { ContactForm } from "@/components/site/contact-form";
import { siteConfig } from "@/lib/site";
import { withSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = withSeoMetadata({
  title: "Contact Us",
  description:
    "Contact the Bangladesh Semiconductor Society for partnerships, events, publications and general enquiries.",
  alternates: { canonical: "/get-involved/contact-us" },
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="Start a conversation with BSS"
        description="Whether you want to collaborate, publish, speak or sponsor, the BSS team is ready to help."
        showDecorativeCurve={false}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Contact Us" },
        ]}
      />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16">
        <Container className="relative">
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.7fr]">
            <Reveal>
              <aside className="bss-glass flex h-full flex-col rounded-[1.5rem] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-foreground">Contact details</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  For event participation, partnerships or press enquiries, email is the fastest way
                  to reach us.
                </p>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3 text-sm">
                    <Mail className="mt-0.5 size-4 shrink-0 text-orange-600" aria-hidden="true" />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-foreground hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-orange-600" aria-hidden="true" />
                    <address className="not-italic leading-relaxed text-muted-foreground">
                      3/D, Kabbokosh Building
                      <br />
                      Kawran Bazar, Opposite the Directorate General of Family Planning (DGFP)
                      <br />
                      Ministry of Health and Family Welfare
                      <br />
                      Dhaka–1215, Bangladesh
                    </address>
                  </li>
                </ul>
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
