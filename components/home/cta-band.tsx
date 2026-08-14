import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { siteConfig } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-[#0d0315] py-14 text-white sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_50%,black,transparent)]" />
        <div className="bss-glow-violet absolute top-1/2 left-1/2 size-[38rem] -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      </div>
      <Container className="relative">
        <Reveal className="bss-glass relative flex flex-col items-center overflow-hidden rounded-[1.75rem] px-6 py-14 text-center sm:px-10">
          <span className="mb-6 flex size-12 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-400/10 text-violet-200">
            <Sparkles className="size-5" aria-hidden="true" />
          </span>
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Shape the semiconductor future of Bangladesh
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
            Whether you are a student, researcher, engineer, entrepreneur or policy maker —
            there is a place for you in the society.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href={"/membership/apply" as Route} />}
                className="h-11 rounded-lg bg-violet-500 px-5 text-white shadow-[0_8px_30px_rgb(139_92_246_/_22%)] hover:bg-violet-400"
            >
              Join BSS
              <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
            </Button>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.025] px-5 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/8"
            >
              <Mail className="size-4" aria-hidden="true" />
              Contact us
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
