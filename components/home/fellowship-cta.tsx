import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";

export function FellowshipCta() {
  return (
    <section className="border-t border-border bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="bss-glass relative overflow-hidden rounded-[1.75rem] p-8 text-center sm:p-12">
            <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-violet-300/40 bg-violet-50 text-violet-700">
              <BadgeCheck className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-balance text-foreground sm:text-3xl">
              {homeContent.fellowshipCta.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {homeContent.fellowshipCta.description}
            </p>
            <Button
              render={<Link href={"/fellowship" as Route} />}
              className="mt-7 h-11 rounded-lg bg-violet-500 px-6 text-white hover:bg-violet-400"
            >
              Become a Fellow
              <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
