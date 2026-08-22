import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex flex-1 items-center overflow-hidden bg-background py-24 text-foreground">
      <div className="relative mx-auto w-full max-w-2xl px-4 text-center sm:px-6">
        <p className="font-mono text-sm font-semibold tracking-[0.3em] text-orange-600 uppercase">
          404
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-balance sm:text-5xl">
          This page is not on the wafer map
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          The page you are looking for does not exist or may have moved. Explore the society
          from the homepage instead.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            render={<Link href="/" />}
            className="h-11 rounded-lg bg-orange-500 px-5 text-white hover:bg-orange-400"
          >
            <Home className="size-4" aria-hidden="true" />
            Back to home
          </Button>
          <Button
            variant="outline"
            render={<Link href="/wings" />}
            className="h-11 rounded-lg border-border bg-muted/40 px-5 text-foreground hover:bg-muted"
          >
            Explore wings
            <ArrowRight data-icon="inline-end" className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
