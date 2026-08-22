"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";
import { homeSlides } from "@/content/home";
import { cn } from "@/lib/utils";

const SLIDE_INTERVAL_MS = 6500;

const areaStrip = [
  "Research",
  "Education",
  "Industry",
  "Policy",
  "Publications",
  "Events",
  "Fellowship",
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % homeSlides.length),
      SLIDE_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [paused]);

  const goTo = (next: number) => {
    setIndex((next + homeSlides.length) % homeSlides.length);
  };

  const slide = homeSlides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Bangladesh Semiconductor Society highlights"
      className="relative overflow-hidden bg-[#0a0a0b] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255_/_3%)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255_/_3%)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-orange-600/20 blur-3xl" />
      </div>
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-[10px] font-bold tracking-[0.16em] text-orange-400 uppercase sm:text-xs">
            Bangladesh Semiconductor Society
          </span>
          <h1 className="mx-auto mt-7 max-w-3xl text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
            {slide.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {slide.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button
              render={<Link href={"/fellowship" as Route} />}
              className="h-11 rounded-lg bg-orange-600 px-6 text-white shadow-[0_8px_30px_rgb(234_88_12_/_25%)] hover:bg-orange-500"
            >
              Become a Fellow
              <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              render={<Link href={"/about" as Route} />}
              className="h-11 rounded-lg border-white/15 bg-white/[0.03] px-6 text-white hover:border-white/30 hover:bg-white/10"
            >
              Explore the Society
            </Button>
          </div>
        </div>

        <div className="relative mx-auto mt-14 w-full max-w-5xl">
          <div className="relative h-64 overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_rgb(0_0_0_/_50%)] sm:h-80 lg:h-[28rem]">
            <Image
              key={slide.image}
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 64rem, 100vw"
              className="animate-in fade-in-0 duration-700 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div
              key={`caption-${slide.id}`}
              className="animate-in fade-in-0 slide-in-from-bottom-2 duration-500 absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-6"
            >
              <div className="max-w-xl">
                <p className="text-[10px] font-bold tracking-[0.2em] text-orange-400 uppercase">
                  {slide.eyebrow}
                </p>
                <p className="mt-1 text-lg font-bold text-white sm:text-xl">{slide.title}</p>
              </div>
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
                {homeSlides.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={dotIndex === index}
                    aria-label={`Go to slide ${dotIndex + 1}: ${item.eyebrow}`}
                    onClick={() => goTo(dotIndex)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      dotIndex === index ? "w-8 bg-orange-500" : "w-2.5 bg-white/30 hover:bg-white/50",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 right-5 flex items-center gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Previous slide"
              onClick={() => goTo(index - 1)}
              className="rounded-lg border-white/15 bg-black/60 text-white backdrop-blur hover:border-white/30 hover:bg-black/80"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Next slide"
              onClick={() => goTo(index + 1)}
              className="rounded-lg border-white/15 bg-black/60 text-white backdrop-blur hover:border-white/30 hover:bg-black/80"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[10px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
          {areaStrip.map((area) => (
            <span key={area}>{area}</span>
          ))}
        </div>
      </Container>
    </section>
  );
}
