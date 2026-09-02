"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Mail, Phone, Search } from "lucide-react";
import type { Route } from "next";
import { Button } from "@/components/ui/button";
import { DesktopNav } from "@/components/site/desktop-nav";
import { Logo } from "@/components/site/logo";
import { MobileNav } from "@/components/site/mobile-nav";
import { SearchDialog } from "@/components/site/search-dialog";
import type { Section } from "@/content/schema";
import { siteConfig } from "@/lib/site";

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
      <div className="border-b border-border/30 bg-[#0a0a0b] text-zinc-400">
        <div className="flex h-9 w-full items-center justify-between gap-4 px-4 text-xs font-medium sm:px-6 lg:px-8">
          <a
            href="tel:+8801700000000"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-orange-400"
          >
            <Phone className="size-3.5 text-orange-400" aria-hidden="true" />
            {siteConfig.contact.phone}
          </a>
          <div className="ml-auto flex items-center gap-4">
            <Link
              href={"/contact" as Route}
              className="inline-flex items-center gap-1.5 font-semibold text-orange-400 transition-colors hover:text-orange-300"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              Contact Us
            </Link>
            <span
              className="h-3 w-px bg-white"
              aria-hidden="true"
            />
            <Link
              href={"/fellowship" as Route}
              className="bss-fellow-link font-semibold text-orange-400 transition-colors hover:text-orange-300"
            >
              <span className="bss-fellow-link-label">Become a Fellow</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="border-b border-border/35">
        <div className="grid h-16 w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Logo compact className="shrink-0" />
          <DesktopNav sections={sections} />
          <div className="flex shrink-0 items-center gap-1.5 justify-self-end">
            <Button
              variant="ghost"
              size="sm"
              aria-label="Search the website (press /)"
              onClick={() => setSearchOpen(true)}
              className="h-8 rounded-md px-2 text-xs text-muted-foreground"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span className="hidden 2xl:inline">Search</span>
            </Button>
            <MobileNav sections={sections} />
          </div>
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
