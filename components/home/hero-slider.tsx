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
      className="border-b border-border bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Container className="py-12 sm:py-16 lg:py-20">
        <div key={slide.id} className="grid items-center gap-10 lg:grid-cols-2">
          <div className="animate-in fade-in-0 slide-in-from-bottom-2 duration-500">
            <span className="inline-flex items-center rounded-full border border-violet-300/40 bg-violet-50 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-violet-700 uppercase sm:text-xs">
              {slide.eyebrow}
            </span>
            <h1 className="mt-6 max-w-xl text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {slide.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                render={<Link href={"/fellowship" as Route} />}
                className="h-11 rounded-lg bg-violet-500 px-5 text-white hover:bg-violet-400"
              >
                Become a Fellow
                <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                render={<Link href={"/about" as Route} />}
                className="h-11 rounded-lg border-border bg-white px-5 text-foreground hover:border-violet-300/60 hover:bg-violet-50"
              >
                About the Society
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative h-64 overflow-hidden rounded-2xl border border-border shadow-[0_20px_60px_rgb(15_23_42_/_8%)] sm:h-80 lg:h-[26rem]">
              <Image
                key={slide.image}
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="animate-in fade-in-0 duration-700 object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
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
                      "h-2 rounded-full transition-all",
                      dotIndex === index ? "w-7 bg-violet-500" : "w-2 bg-slate-300 hover:bg-slate-400",
                    )}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Previous slide"
                  onClick={() => goTo(index - 1)}
                  className="rounded-lg border-border bg-white text-foreground hover:border-violet-300/60 hover:bg-violet-50"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Next slide"
                  onClick={() => goTo(index + 1)}
                  className="rounded-lg border-border bg-white text-foreground hover:border-violet-300/60 hover:bg-violet-50"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
