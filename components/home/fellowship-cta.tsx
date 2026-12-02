import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/content/home";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";

export function FellowshipCta() {
  return (
    <section className="relative overflow-hidden bg-[#122a4d] py-16 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[-14rem] left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-orange-600/25 blur-3xl" />
      </div>
      <Container className="relative">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8 text-center sm:p-14">
            <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-orange-500/40 bg-orange-500/15 text-orange-400">
              <BadgeCheck className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-balance text-white sm:text-4xl">
              The national platform for Bangladesh&apos;s semiconductor future
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
              {homeContent.becomePart.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                render={<Link href={"/fellowship" as Route} />}
                className="h-11 rounded-lg bg-orange-600 px-6 text-white shadow-[0_8px_30px_rgb(234_88_12_/_30%)] hover:bg-orange-500"
              >
                Explore Fellowship
                <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                render={<Link href={"/get-involved/contact-us" as Route} />}
                className="h-11 rounded-lg border-white/15 bg-white/[0.03] px-6 text-white hover:border-white/30 hover:bg-white/10"
              >
                Get Involved
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
