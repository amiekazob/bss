import Link from "next/link";
import { Cpu } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ className, tone = "default" }: { className?: string; tone?: "default" | "inverse" }) {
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
            ? "bg-violet-500 text-white ring-1 ring-violet-300/35"
            : "bg-navy-900 text-teal-400 ring-1 ring-navy-800 dark:bg-teal-500 dark:text-navy-950 dark:ring-teal-400/40",
        )}
      >
        <Cpu className="size-5" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={cn(
            "text-sm font-extrabold tracking-tight",
            inverse ? "text-foreground dark:text-white" : "text-foreground",
          )}
        >
          {siteConfig.shortName}
        </span>
        <span
          className={cn(
            "hidden truncate text-[11px] font-medium sm:block",
            inverse ? "text-muted-foreground dark:text-slate-500" : "text-muted-foreground",
          )}
        >
          Bangladesh Semiconductor Society
        </span>
      </span>
    </Link>
  );
}
