import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Quote } from "lucide-react";
import { aboutContent } from "@/content/about";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = {
  title: "Our Founder",
  description:
    "Samiul Alam Shajal, Founder & President of the Bangladesh Semiconductor Society, and his vision for Bangladesh's semiconductor future.",
  alternates: { canonical: "/about/founder" },
};

export default function FounderPage() {
  const founder = aboutContent.founder;
  const message = aboutContent.founderMessage;

  return (
    <>
      <PageHeader
        eyebrow="About BSS"
        title="A Visionary Pragmatist: Our Founder"
        description={`${founder.name}, ${founder.role}.`}
      />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About BSS", href: "/about" },
              { label: "A Visionary Pragmatist: Our Founder" },
            ]}
          />
          <div className="mt-8 grid gap-8 lg:grid-cols-[18rem_1fr]">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-2xl border border-border shadow-[0_20px_60px_rgb(15_23_42_/_8%)]">
                  <Image
                    src={founder.photo}
                    alt={`Portrait of ${founder.name}`}
                    width={450}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-center text-sm font-bold text-foreground">{founder.name}</p>
                <p className="mt-0.5 text-center text-xs text-muted-foreground">{founder.role}</p>
              </div>
            </Reveal>
            <div className="min-w-0">
              <Reveal>
                <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
                  <h2 className="text-lg font-bold text-foreground">{founder.title}</h2>
                  <div className="mt-4 space-y-5">
                    {founder.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
              <Reveal delay={0.08} className="mt-6">
                <article className="bss-glass rounded-[1.5rem] border-orange-300/40 p-6 sm:p-8">
                  <Quote className="size-7 text-orange-400" aria-hidden="true" />
                  <blockquote className="mt-3">
                    <p className="text-lg leading-relaxed font-medium text-foreground">
                      &ldquo;{message.message}&rdquo;
                    </p>
                  </blockquote>
                  <footer className="mt-5">
                    <p className="text-sm font-bold text-foreground">{message.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {message.role}, {message.organization}
                    </p>
                  </footer>
                </article>
              </Reveal>
              <Reveal delay={0.12} className="mt-6">
                <Link
                  href={"/about/governing-body" as Route}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
                >
                  Meet the Governing Body
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
