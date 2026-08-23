import Link from "next/link";
import { Cpu } from "lucide-react";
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
  const inverse = tone === "inverse";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn("flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-xl",
          inverse
            ? "bg-orange-500 text-white ring-1 ring-orange-300/35"
            : "bg-orange-600 text-white ring-1 ring-orange-600/25",
        )}
      >
        <Cpu className="size-5" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={cn(
            "text-sm font-extrabold tracking-tight",
            inverse ? "text-white" : "text-foreground",
          )}
        >
          {siteConfig.shortName}
        </span>
        <span
          className={cn(
            "truncate text-[11px] font-medium",
            compact ? "hidden 2xl:block" : "hidden sm:block",
            inverse ? "text-zinc-500" : "text-muted-foreground",
          )}
        >
          Bangladesh Semiconductor Society
        </span>
      </span>
    </Link>
  );
}
