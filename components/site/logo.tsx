import Link from "next/link";
import { BssLogoMark } from "@/components/site/bss-logo-mark";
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
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn("flex items-center gap-2.5", className)}
    >
      <BssLogoMark className="size-9 shrink-0 sm:size-10" />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="text-[11px] font-bold tracking-tight whitespace-nowrap text-foreground sm:hidden">
          Bangladesh Semiconductor Society
        </span>
        <span
          className={cn(
            "hidden text-sm font-extrabold tracking-tight sm:block",
            tone === "inverse" ? "text-white" : "text-foreground",
          )}
        >
          {siteConfig.shortName}
        </span>
        <span
          className={cn(
            "truncate text-[11px] font-medium",
            compact ? "hidden 2xl:block" : "hidden sm:block",
            tone === "inverse" ? "text-zinc-500" : "text-muted-foreground",
          )}
        >
          Bangladesh Semiconductor Society
        </span>
      </span>
    </Link>
  );
}
