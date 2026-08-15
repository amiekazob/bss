import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-16 sm:py-20 dark:border-white/6 dark:bg-[#0d0315]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bss-grid-bg absolute inset-0 opacity-40" />
        <div className="bss-glow-violet absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 blur-3xl" />
      </div>
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-violet-700 uppercase dark:text-violet-300">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg dark:text-slate-400">
              {description}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
