import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";

export function BecomePartCta() {
  const { title, subtitle, description } = homeContent.becomePart;

  return (
    <section className="bg-white pb-20 sm:pb-24">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-violet-700 uppercase">{title}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            {subtitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href={"/fellowship" as Route} />}
              className="h-11 rounded-lg bg-violet-500 px-5 text-white hover:bg-violet-400"
            >
              Explore Fellowship
              <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              render={<Link href={"/contact" as Route} />}
              className="h-11 rounded-lg border-border bg-white px-5 text-foreground hover:border-violet-300/60 hover:bg-violet-50"
            >
              Get Involved
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
