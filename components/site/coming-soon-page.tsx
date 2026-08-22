import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Hourglass } from "lucide-react";

export function ComingSoonPage({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <section className="bg-white py-14 sm:py-16">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <Reveal className="mt-8">
            <div className="bss-glass rounded-[1.5rem] p-12 text-center">
              <Hourglass className="mx-auto size-8 text-orange-500" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-bold text-foreground">
                Information will be published here
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                The Bangladesh Semiconductor Society will publish details for this page as they
                become available.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
