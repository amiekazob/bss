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
import { ThemeToggle } from "@/components/site/theme-toggle";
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
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/75 backdrop-blur-xl dark:border-white/8 dark:bg-[#0d0315]/80">
      <div className="border-b border-border/35 dark:border-white/6">
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Logo className="shrink-0" />
          <div className="ml-auto flex shrink-0 items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              aria-label="Search the website (press /)"
              onClick={() => setSearchOpen(true)}
              className="h-8 rounded-md px-2 text-[11px] text-muted-foreground dark:text-slate-400 dark:hover:bg-white/8 dark:hover:text-white"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span className="hidden 2xl:inline">Search</span>
            </Button>
            <ThemeToggle />
            <span className="mx-1 hidden h-4 w-px bg-border lg:block dark:bg-white/10" aria-hidden="true" />
            <Link
              href={"/contact" as Route}
              className="hidden items-center rounded-md px-2.5 py-2 text-[11px] font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:flex dark:text-slate-400 dark:hover:bg-white/8 dark:hover:text-white"
            >
              Contact
            </Link>
            <Button
              render={<Link href={"/membership/apply" as Route} />}
              size="sm"
              className="hidden h-8 rounded-md bg-violet-500 px-3 text-[11px] text-white hover:bg-violet-400 sm:inline-flex"
            >
              Join BSS
            </Button>
            <MobileNav sections={sections} />
          </div>
        </div>
      </div>
      <div className="hidden border-b border-border/30 xl:block dark:border-white/5">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <DesktopNav sections={sections} />
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
