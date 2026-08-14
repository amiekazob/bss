import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Network, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { siteConfig } from "@/lib/site";
import type { Wing } from "@/content/schema";

const signalBars = [38, 54, 47, 72, 58, 86, 66, 92, 76, 100, 81, 94];

function EcosystemVisual({ wings, divisionCount }: { wings: Wing[]; divisionCount: number }) {
  return (
    <div className="relative mx-auto mt-14 w-full max-w-5xl">
      <div aria-hidden="true" className="bss-glow-violet absolute -inset-20 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#15051f]/90 shadow-[0_30px_100px_rgb(78_20_128_/_28%)] ring-1 ring-violet-300/5 backdrop-blur-xl">
        <div className="flex h-10 items-center justify-between border-b border-white/8 px-4 text-[10px] text-slate-500 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-violet-400/80" />
            <span className="size-2 rounded-full bg-blue-400/70" />
            <span className="size-2 rounded-full bg-slate-600" />
            <span className="ml-2 hidden tracking-[0.16em] uppercase sm:inline">bss / ecosystem map</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-2 py-1 text-emerald-300/80">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            live framework
          </span>
        </div>
        <div className="grid min-h-[17rem] grid-cols-[7rem_1fr] sm:grid-cols-[10rem_1fr]">
          <aside className="border-r border-white/8 p-3 sm:p-4">
            <p className="mb-3 text-[9px] font-semibold tracking-[0.16em] text-slate-600 uppercase">Navigate</p>
            <div className="space-y-1.5">
              {["Overview", "Research", "Education", "Industry", "Policy"].map((item, index) => (
                <div
                  key={item}
                  className={`rounded-md px-2 py-1.5 text-[10px] ${index === 0 ? "bg-violet-400/12 text-violet-200" : "text-slate-500"}`}
                >
                  {item}
                </div>
              ))}
            </div>
          </aside>
          <div className="min-w-0 p-4 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[9px] font-semibold tracking-[0.18em] text-violet-300/70 uppercase">National capability</p>
                <p className="mt-1 text-sm font-semibold text-slate-200 sm:text-base">From lab to market</p>
              </div>
              <Search className="size-3.5 text-slate-600" aria-hidden="true" />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {[
                [String(wings.length), "wings"],
                [String(divisionCount), "divisions"],
                ["10", "knowledge areas"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/8 bg-white/[0.025] p-2.5 sm:p-3">
                  <p className="font-mono text-base font-semibold text-slate-100 sm:text-lg">{value}</p>
                  <p className="mt-0.5 truncate text-[9px] text-slate-600 uppercase">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg border border-white/8 bg-[#0f0318]/80 p-3 sm:p-4">
              <div className="flex items-center justify-between text-[9px] text-slate-600">
                <span>ecosystem activity</span>
                <span className="text-violet-300/80">research → industry</span>
              </div>
              <div className="mt-4 flex h-16 items-end gap-1.5 sm:h-20 sm:gap-2">
                {signalBars.map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-600/70 to-blue-300/70"
                    style={{ height: `${height}%`, opacity: 0.38 + index * 0.035 }}
                  />
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {wings.slice(0, 4).map((wing) => (
                <span key={wing.id} className="rounded-md border border-white/8 px-2 py-1 text-[9px] text-slate-500">
                  {wing.title.replace(" Wing", "")}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero({ wings }: { wings: Wing[] }) {
  const divisionCount = wings.reduce((total, wing) => total + wing.divisions.length, 0);

  return (
    <section className="relative overflow-hidden bg-[#0d0315] pb-20 pt-16 text-white sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bss-grid-bg absolute inset-0 opacity-40" />
        <div className="bss-glow-violet absolute -top-48 left-1/2 size-[42rem] -translate-x-1/2 blur-3xl" />
        <div className="bss-glow-blue absolute right-[-18rem] top-1/3 size-[38rem] blur-3xl" />
      </div>
      <Container className="relative">
        <Reveal className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/8 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-violet-200 uppercase sm:text-xs">
            <Network className="size-3.5" aria-hidden="true" />
            Bangladesh Semiconductor Society
          </span>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl leading-[1.04] font-extrabold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl">
            Connecting every layer of Bangladesh&apos;s semiconductor future.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href={"/membership/apply" as Route} />}
              className="h-11 rounded-lg bg-violet-500 px-5 text-white shadow-[0_8px_30px_rgb(139_92_246_/_25%)] hover:bg-violet-400"
            >
              Join BSS
              <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              render={<Link href={"/wings" as Route} />}
              className="h-11 rounded-lg border-white/15 bg-white/[0.025] px-5 text-slate-200 hover:border-white/25 hover:bg-white/8 dark:bg-white/[0.025] dark:hover:bg-white/8"
            >
              Explore the ecosystem
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <EcosystemVisual wings={wings} divisionCount={divisionCount} />
        </Reveal>
        <Reveal delay={0.18} className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] tracking-[0.14em] text-slate-600 uppercase sm:text-xs">
          <span className="inline-flex items-center gap-1.5"><Sparkles className="size-3 text-violet-400" /> Research-led</span>
          <span>Education-first</span>
          <span>Industry-connected</span>
          <span>Bangladesh-focused</span>
        </Reveal>
      </Container>
    </section>
  );
}
