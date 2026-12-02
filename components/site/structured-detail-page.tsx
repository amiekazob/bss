import { AboutPage } from "@/components/site/about-page";
import type { BreadcrumbItem } from "@/components/site/breadcrumbs";
import { Reveal } from "@/components/site/reveal";

export function StructuredDetailPage({
  title,
  items,
  description,
  breadcrumbItems,
}: {
  title: string;
  items: readonly string[];
  description: string;
  breadcrumbItems?: BreadcrumbItem[];
}) {
  return (
    <AboutPage
      eyebrow="Programme area"
      title={title}
      description={description}
      breadcrumbItems={breadcrumbItems}
      referenceStyle
    >
      <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
        {items.length > 0 ? (
          items.map((item, index) => (
            <Reveal
              key={item}
              className={index === items.length - 1 ? "md:col-span-2 md:max-w-[760px]" : undefined}
            >
              <article className="border-t border-[#e4ded7] py-7 sm:py-9">
                <h2 className="grid grid-cols-[30px_minmax(0,1fr)] gap-[13px] font-serif text-[23px] leading-[1.12] font-medium tracking-[-0.035em] text-[#171b27] md:text-[30px]">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </h2>
              </article>
            </Reveal>
          ))
        ) : (
          <Reveal className="md:col-span-2 md:max-w-[760px]">
            <article className="border-y border-[#e4ded7] py-7 sm:py-9">
              <p className="max-w-[520px] text-[15px] leading-[27px] text-[#657188]">
                Content and opportunities in this area will be published by the Society as they
                become available.
              </p>
            </article>
          </Reveal>
        )}
      </div>
    </AboutPage>
  );
}
