import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { RichBody } from "@/components/site/rich-content";
import type { ProgrammePage } from "@/content/schema";

export function ProgrammePageView({
  programme,
  sectionTitle,
  sectionHref,
}: {
  programme: ProgrammePage;
  sectionTitle: string;
  sectionHref: string;
}) {
  return (
    <>
      <PageHeader eyebrow={sectionTitle} title={programme.title} description={programme.tagline} />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: sectionTitle, href: sectionHref },
              { label: programme.title },
            ]}
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_16rem]">
            <div className="min-w-0">
              <RichBody sections={programme.sections} pathway={programme.pathway} />
            </div>
            <aside className="hidden lg:block">
              <div className="bss-glass sticky top-28 rounded-[1.25rem] p-5">
                <p className="text-[10px] font-bold tracking-[0.16em] text-violet-700 uppercase">
                  In this section
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {programme.description}
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
