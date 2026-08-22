import { CheckCircle2, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";

type AboutPageProps = {
  eyebrow?: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export function AboutPage({ eyebrow = "About BSS", title, description, children }: AboutPageProps) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <section className="relative overflow-hidden bg-background py-14 sm:py-16">
        <Container className="relative">
          <Breadcrumbs
            items={
              eyebrow === title
                ? [{ label: "Home", href: "/" }, { label: title }]
                : [{ label: "Home", href: "/" }, { label: eyebrow, href: eyebrow === "About BSS" ? "/about" : undefined }, { label: title }]
            }
          />
          <div className="mt-10">{children}</div>
        </Container>
      </section>
    </>
  );
}

export function AboutText({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <Reveal>
      <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </article>
    </Reveal>
  );
}

export function AboutStatement({ title, statement, description }: { title: string; statement: string; description: string }) {
  return (
    <Reveal delay={0.08}>
      <aside className="bss-glass rounded-[1.5rem] border-violet-300/20 p-6 sm:p-8">
        <p className="text-xs font-bold tracking-[0.16em] text-violet-700 uppercase">{title}</p>
        <p className="mt-4 text-xl leading-snug font-bold text-foreground">{statement}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </aside>
    </Reveal>
  );
}

export function ObjectiveList({ objectives }: { objectives: readonly (readonly [string, string])[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {objectives.map(([title, description], index) => (
        <Reveal key={title} delay={(index % 2) * 0.05}>
          <article className="bss-glass h-full rounded-[1.25rem] p-6">
            <span className="flex size-9 items-center justify-center rounded-lg border border-violet-300/30 bg-violet-50 text-sm font-bold text-violet-700">{String(index + 1).padStart(2, "0")}</span>
            <h2 className="mt-4 text-base leading-snug font-bold text-foreground">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function GoverningBodyList({ members }: { members: readonly (readonly [string, string])[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {members.map(([name, role], index) => (
        <Reveal key={name} delay={(index % 3) * 0.05}>
          <article className="bss-glass flex h-full items-start gap-4 rounded-[1.25rem] p-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-50 text-violet-700"><Users className="size-5" aria-hidden="true" /></span>
            <div>
              <h2 className="text-base font-bold text-foreground">{name}</h2>
              <p className="mt-1 text-xs font-semibold tracking-wide text-violet-700 uppercase">{role}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function VisionMissionCard({ title, text }: { title: string; text: string }) {
  return (
    <Reveal>
      <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="size-5 text-violet-600" aria-hidden="true" />
          <h2 className="text-xl font-bold text-foreground">{title}</h2>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{text}</p>
      </article>
    </Reveal>
  );
}
