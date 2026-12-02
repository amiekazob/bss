import { AboutReferenceLayout } from "@/components/site/about-page";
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
    <AboutReferenceLayout
      title={programme.title}
      description={programme.tagline}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: sectionTitle, href: sectionHref },
        { label: programme.title },
      ]}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12">
        <div className="min-w-0">
          <RichBody sections={programme.sections} pathway={programme.pathway} />
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-28 border-l border-[#e4ded7] py-6 pl-5">
            <p className="text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase">
              In this section
            </p>
            <p className="mt-2 text-[15px] leading-[27px] text-[#657188]">
              {programme.description}
            </p>
          </div>
        </aside>
      </div>
    </AboutReferenceLayout>
  );
}
