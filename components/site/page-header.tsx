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
    <section className="relative overflow-hidden border-b border-border bg-background py-16 sm:py-20">
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-violet-700 uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
