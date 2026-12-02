import { CheckCircle2, Quote } from "lucide-react";
import type { FellowshipType } from "@/content/schema";

export function FellowshipDocument({ type }: { type: FellowshipType }) {
  return (
    <div className="mt-8 space-y-5">
      <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
        <p className="font-display text-xl font-bold leading-snug tracking-[-0.025em] text-foreground sm:text-2xl">
          {type.tagline}
        </p>
        {type.intro.slice(1).map((paragraph) => (
          <p key={paragraph} className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {paragraph}
          </p>
        ))}
      </article>

      {type.sections.map((section) => {
        const isFormalWhySection = section.heading.startsWith("Why ");

        return (
          <article
            key={section.heading}
            className={
              isFormalWhySection
                ? "border-t border-border px-6 py-8 sm:px-8 sm:py-10"
                : "bss-glass rounded-[1.5rem] p-6 sm:p-8"
            }
          >
            <div className="flex items-start gap-4">
              <h2
                className={
                  isFormalWhySection
                    ? "text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
                    : "text-xl font-extrabold tracking-tight text-foreground sm:text-2xl"
                }
              >
                {section.heading}
              </h2>
            </div>
            <div className="mt-5 max-w-3xl">
              {section.blocks.map((block, blockIndex) => {
                if (block.type === "paragraph") {
                  return (
                    <p
                      key={`${block.type}-${blockIndex}`}
                      className={
                        isFormalWhySection
                          ? "mt-4 text-base leading-8 text-slate-700 first:mt-0"
                          : "mt-4 text-sm leading-relaxed text-muted-foreground first:mt-0 sm:text-base"
                      }
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "subheading") {
                  return (
                    <h3 key={`${block.type}-${blockIndex}`} className="mt-7 border-t border-border pt-6 text-base font-bold text-foreground sm:text-lg">
                      {block.text}
                    </h3>
                  );
                }

                if (block.type === "quote") {
                  return (
                    <blockquote key={`${block.type}-${blockIndex}`} className="mt-6 border-l-2 border-orange-500 pl-4 text-base font-semibold leading-relaxed text-slate-700 sm:text-lg">
                      <Quote className="mb-2 size-4 text-orange-600" aria-hidden="true" />
                      {block.text}
                    </blockquote>
                  );
                }

                return (
                  <ul
                    key={`${block.type}-${blockIndex}`}
                    className={
                      isFormalWhySection
                        ? "mt-4 list-disc space-y-2.5 pl-6 text-base leading-7 text-slate-700 marker:text-orange-600"
                        : "mt-5 grid gap-2.5 sm:grid-cols-2"
                    }
                  >
                    {block.items.map((item) =>
                      isFormalWhySection ? (
                        <li key={item} className="pl-1">
                          {item}
                        </li>
                      ) : (
                        <li key={item} className="flex items-start gap-2.5 rounded-lg border border-border bg-slate-50/60 p-3 text-sm leading-snug text-slate-700">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-orange-600" aria-hidden="true" />
                          {item}
                        </li>
                      ),
                    )}
                  </ul>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
}
