import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Quote } from "lucide-react";
import { aboutContent } from "@/content/about";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";

export function FounderMessage() {
  const { title, message, name, role, organization } = aboutContent.founderMessage;

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1fr_18rem]">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">{title}</p>
              <blockquote className="mt-5">
                <Quote className="size-7 text-orange-400" aria-hidden="true" />
                <p className="mt-3 text-xl leading-relaxed font-medium text-balance text-foreground sm:text-2xl">
                  &ldquo;{message}&rdquo;
                </p>
              </blockquote>
              <footer className="mt-6">
                <p className="font-bold text-foreground">{name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {role}, {organization}
                </p>
              </footer>
              <Link
                href={"/about/founder" as Route}
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-600"
              >
                Read the Full Message
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative mx-auto w-56 lg:w-full">
              <div className="overflow-hidden rounded-2xl border border-border shadow-[0_20px_60px_rgb(15_23_42_/_8%)]">
                <Image
                  src={aboutContent.founder.photo}
                  alt={`Portrait of ${aboutContent.founder.name}`}
                  width={450}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
