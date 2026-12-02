"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "default",
  compact = false,
}: {
  className?: string;
  tone?: "default" | "inverse";
  compact?: boolean;
}) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} - ${siteConfig.shortName} — home`}
      className={cn("flex items-center gap-2.5", className)}
      onClick={(event) => {
        if (
          pathname !== "/" ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <Image
        src="/images/bss-logo-symbol.png"
        alt=""
        aria-hidden="true"
        width={48}
        height={48}
        sizes="(min-width: 640px) 48px, 44px"
        className="size-11 shrink-0 object-contain sm:size-12"
      />
      <span className="min-w-0 text-[10px] leading-tight text-foreground sm:whitespace-nowrap sm:text-sm">
        <span className={cn("font-bold tracking-tight", tone === "inverse" && "text-white")}>
          Bangladesh Semiconductor Society
        </span>
        <span className={cn("font-medium", compact ? "hidden 2xl:inline" : "inline", tone === "inverse" ? "text-zinc-500" : "text-muted-foreground")}>
          {` - ${siteConfig.shortName}`}
        </span>
      </span>
    </Link>
  );
}
