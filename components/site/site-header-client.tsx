"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import type { Route } from "next";
import { Button } from "@/components/ui/button";
import { DesktopNav } from "@/components/site/desktop-nav";
import { Logo } from "@/components/site/logo";
import { MobileNav } from "@/components/site/mobile-nav";
import { SearchDialog } from "@/components/site/search-dialog";
import type { Section } from "@/content/schema";

export function SiteHeaderClient({ sections }: { sections: Section[] }) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const isSearchShortcut =
        event.key === "/" ||
        (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey));
      if (!isSearchShortcut) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
      setSearchOpen(true);
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/75 backdrop-blur-xl">
      <div className="border-b border-border/35">
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Logo className="shrink-0" />
          <div className="ml-auto flex shrink-0 items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              aria-label="Search the website (press /)"
              onClick={() => setSearchOpen(true)}
              className="h-8 rounded-md px-2 text-[11px] text-muted-foreground"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span className="hidden 2xl:inline">Search</span>
            </Button>
            <span className="mx-1 hidden h-4 w-px bg-border lg:block" aria-hidden="true" />
            <Button
              render={<Link href={"/fellowship" as Route} />}
              size="sm"
              className="hidden h-8 rounded-md bg-orange-500 px-3 text-[11px] text-white hover:bg-orange-400 sm:inline-flex"
            >
              Become a Fellow
            </Button>
            <MobileNav sections={sections} />
          </div>
        </div>
      </div>
      <div className="hidden border-b border-border/30 xl:block">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <DesktopNav sections={sections} />
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
