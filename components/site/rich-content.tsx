import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ProgrammeSection } from "@/content/schema";

export function PathwayStrip({ pathway }: { pathway: string }) {
  const steps = pathway.split("→").map((step) => step.trim()).filter(Boolean);

  return (
    <div className="bss-glass rounded-[1.25rem] p-5">
      <p className="text-[10px] font-bold tracking-[0.16em] text-violet-700 uppercase">
        Our pathway
      </p>
      <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs font-semibold text-slate-700">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            <span className="rounded-md border border-violet-200 bg-violet-50 px-2.5 py-1 text-violet-800">
              {step}
            </span>
            {index < steps.length - 1 ? (
              <ArrowRight className="size-3.5 text-slate-400" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function RichBody({
  sections,
  pathway,
}: {
  sections: readonly ProgrammeSection[];
  pathway?: string;
}) {
  return (
    <div className="space-y-5">
      {pathway ? <PathwayStrip pathway={pathway} /> : null}
      {sections.map((section) => (
        <article key={section.heading} className="bss-glass rounded-[1.25rem] p-6 sm:p-7">
          <h2 className="text-lg font-bold text-foreground">{section.heading}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 ? (
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 rounded-lg border border-border bg-slate-50/60 p-3 text-sm leading-snug text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-violet-600" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}
