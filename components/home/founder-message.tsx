import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { aboutContent } from "@/content/about";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { siteConfig } from "@/lib/site";

export function FounderMessage() {
  const { title, message, name, role, organization } = aboutContent.founderMessage;

  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <figure className="group relative h-full min-h-[22rem] overflow-hidden rounded-[1.5rem] border border-border shadow-[0_24px_60px_rgb(15_23_42_/_10%)]">
              <Image
                src={aboutContent.founder.photo}
                alt={`Portrait of ${aboutContent.founder.name}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-16 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:hidden">
                <p className="text-sm leading-relaxed text-white sm:text-base">
                  &ldquo;{message}&rdquo;
                </p>
              </div>
            </figure>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="bss-glass flex h-full flex-col rounded-[1.5rem] p-6 sm:p-8">
              <h3 className="text-xl font-bold text-foreground">{name}</h3>
              <p className="mt-1 text-sm font-semibold text-orange-700">{role}, {organization}</p>
              <dl className="mt-6 space-y-3 border-t border-border pt-6">
                <div className="flex items-center gap-3 text-sm">
                  <dt className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-orange-600/25 bg-orange-50 text-orange-700">
                    <Mail className="size-4" aria-hidden="true" />
                  </dt>
                  <dd className="font-medium text-muted-foreground">{siteConfig.contact.email}</dd>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <dt className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-orange-600/25 bg-orange-50 text-orange-700">
                    <MapPin className="size-4" aria-hidden="true" />
                  </dt>
                  <dd className="font-medium text-muted-foreground">Dhaka, Bangladesh</dd>
                </div>
              </dl>
              <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                The semiconductor industry will shape the future of technology and global
                innovation. Through BSS, we seek to nurture talent, advance research, foster
                innovation, and connect Bangladesh with the global semiconductor community.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  render={<Link href={"/about/founder" as Route} />}
                  className="h-10 rounded-lg bg-orange-600 px-4 text-white hover:bg-orange-500"
                >
                  Read Full Message
                  <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  render={<Link href={"/about/governing-body" as Route} />}
                  className="h-10 rounded-lg border-border bg-white px-4 text-foreground hover:border-orange-600/40 hover:bg-orange-50"
                >
                  Governing Body
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
