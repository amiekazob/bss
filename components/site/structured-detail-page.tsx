import { AboutPage } from "@/components/site/about-page";
import { Reveal } from "@/components/site/reveal";

export function StructuredDetailPage({ title, items, description }: { title: string; items: readonly string[]; description: string }) {
  return (
    <AboutPage eyebrow="Programme area" title={title} description={description}>
      <Reveal>
        <article className="bss-glass rounded-[1.5rem] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground dark:text-slate-100">{title}</h2>
          {items.length > 0 ? <ul className="mt-6 grid gap-3 sm:grid-cols-2">{items.map((item) => <li key={item} className="rounded-xl border border-border bg-muted/40 p-4 text-sm font-medium text-foreground dark:border-white/8 dark:bg-white/[0.025] dark:text-slate-200">{item}</li>)}</ul> : <p className="mt-4 text-sm leading-relaxed text-muted-foreground dark:text-slate-400">Content and opportunities in this area will be published by the Society as they become available.</p>}
        </article>
      </Reveal>
    </AboutPage>
  );
}
