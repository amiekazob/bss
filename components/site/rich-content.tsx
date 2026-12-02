import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ProgrammeSection } from "@/content/schema";

export function PathwayStrip({ pathway }: { pathway: string }) {
  const steps = pathway.split("→").map((step) => step.trim()).filter(Boolean);

  return (
    <div className="border-y border-[#e4ded7] py-6 md:col-span-2">
      <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">
        Our pathway
      </p>
      <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-[15px] font-medium text-[#657188]">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            <span>{step}</span>
            {index < steps.length - 1 ? (
              <ArrowRight className="size-3.5 text-orange-600" aria-hidden="true" />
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
    <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
      {pathway ? <PathwayStrip pathway={pathway} /> : null}
      {sections.map((section, index) => (
        <article key={section.heading} className="border-t border-[#e4ded7] py-7 sm:py-9">
          <h2 className="mb-4 grid grid-cols-[30px_minmax(0,1fr)] gap-[13px] font-serif text-[23px] leading-[1.12] font-medium tracking-[-0.035em] text-[#171b27] md:text-[30px]">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{section.heading}</span>
          </h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-3 max-w-[520px] text-[15px] leading-[27px] text-[#657188]">
              {paragraph}
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 ? (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-[15px] leading-[27px] text-[#657188]">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-orange-600" aria-hidden="true" />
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
