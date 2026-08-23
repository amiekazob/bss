"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeSlides } from "@/content/home";
import { cn } from "@/lib/utils";

const SLIDE_INTERVAL_MS = 4000;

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
      className="relative h-[520px] w-full overflow-hidden bg-[#0a0a0b] sm:h-[580px] lg:h-[660px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {homeSlides.map((item, slideIndex) => (
        <div
          key={item.id}
          aria-hidden={slideIndex !== index}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            slideIndex === index ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            priority={slideIndex === 0}
            sizes="100vw"
            className={cn(
              "object-cover transition-transform duration-7000 ease-linear",
              slideIndex === index ? "motion-safe:scale-100" : "motion-safe:scale-105",
            )}
          />
        </div>
      ))}
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1400px] items-center px-4 sm:px-6 lg:px-8">
        <div
          key={`content-${slide.id}`}
          className="animate-in fade-in-0 slide-in-from-left-4 duration-700 w-full max-w-2xl rounded-3xl border border-white/10 bg-black/40 p-7 backdrop-blur-md sm:p-10"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[10px] font-bold tracking-[0.16em] text-white uppercase sm:text-xs">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inset-0 animate-ping rounded-full bg-orange-500 opacity-60" />
              <span className="relative size-2 rounded-full bg-orange-500" />
            </span>
            {slide.eyebrow}
          </span>
          <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-white sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {slide.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              render={<Link href={"/fellowship" as Route} />}
              className="h-11 rounded-lg bg-orange-600 px-6 text-white shadow-[0_8px_30px_rgb(234_88_12_/_35%)] hover:bg-orange-500"
            >
              Become a Fellow
              <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              render={<Link href={"/about" as Route} />}
              className="h-11 rounded-lg border-transparent bg-white px-6 text-foreground hover:bg-zinc-200"
            >
              Explore the Society
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute top-1/2 left-3 z-20 -translate-y-1/2 sm:left-5">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous slide"
          onClick={() => goTo(index - 1)}
          className="rounded-full border-white/25 bg-black/30 text-white backdrop-blur hover:border-white/40 hover:bg-black/55"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </Button>
      </div>
      <div className="absolute top-1/2 right-3 z-20 -translate-y-1/2 sm:right-5">
        <Button
          variant="outline"
          size="icon"
          aria-label="Next slide"
          onClick={() => goTo(index + 1)}
          className="rounded-full border-white/25 bg-black/30 text-white backdrop-blur hover:border-white/40 hover:bg-black/55"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </Button>
      </div>

      <div
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5"
        role="tablist"
        aria-label="Choose slide"
      >
        {homeSlides.map((item, dotIndex) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={dotIndex === index}
            aria-label={`Go to slide ${dotIndex + 1}: ${item.eyebrow}`}
            onClick={() => goTo(dotIndex)}
            className={cn(
              "rounded-full transition-all",
              dotIndex === index
                ? "h-2 w-8 bg-orange-500"
                : "h-2 w-2.5 bg-white/40 hover:bg-white/70",
            )}
          />
        ))}
      </div>
    </section>
  );
}
