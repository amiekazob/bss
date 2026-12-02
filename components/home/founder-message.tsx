import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ArrowUpRight } from "lucide-react";
import { aboutContent } from "@/content/about";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";

export function FounderMessage() {
  const { title, role, organization } = aboutContent.founderMessage;
  const name = aboutContent.founder.name;
  const messageHeading = "Building Bangladesh’s semiconductor future.";
  const message =
    "Semiconductors are at the heart of the technologies shaping our future. I established the Bangladesh Semiconductor Society to help build the knowledge, skills and connections that will enable Bangladesh to take part in this vital global industry. By bringing together students, researchers, professionals and industry partners, we can grow local capability, encourage research and turn promising ideas into lasting contributions. I invite everyone who shares this ambition to join us in building a confident, innovative semiconductor community for Bangladesh.";

  return (
    <section className="relative overflow-hidden bg-[#f3f0e8] py-14 sm:py-20 lg:py-24">
      <Container className="relative z-10 max-w-[1216px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-stretch lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal className="lg:h-full">
            <figure className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] overflow-hidden bg-white lg:mx-0 lg:aspect-[3/4] lg:max-w-none lg:self-start">
              <Image
                src={aboutContent.founder.photo}
                alt={`Portrait of ${aboutContent.founder.name}`}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-contain"
              />
            </figure>
          </Reveal>

          <Reveal className="lg:h-full" delay={0.08}>
            <div className="flex h-full min-h-[500px] flex-col justify-start bg-[#122a4d] px-7 py-9 text-white sm:px-10 sm:py-12 lg:min-h-0 lg:justify-center lg:px-8 lg:py-6 xl:px-11 xl:py-7">
              <div className="w-full lg:translate-y-4">
                <div className="lg:-translate-y-4">
                  <div className="relative lg:-translate-y-7">
                    <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#f3cd67] uppercase sm:text-xs lg:text-[13px]">
                      {title}
                    </p>
                    <span
                      aria-hidden="true"
                      className="mt-3 block h-8 font-serif text-[3.25rem] leading-[0.85] text-[#f3cd67]"
                    >
                      “
                    </span>
                  </div>
                  <h2 className="mt-1 max-w-[18ch] font-serif text-[clamp(2.15rem,4vw,3.75rem)] leading-[1.02] font-medium tracking-[-0.045em] text-white lg:text-[2.85rem] lg:leading-[1.04] xl:text-[3rem]">
                    {messageHeading}
                  </h2>
                  <p className="mt-4 max-w-[62ch] text-base leading-7 text-white/75 sm:leading-8 lg:mt-6 lg:leading-[1.55]">
                    {message}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/15 pt-5 lg:mt-5 lg:translate-y-3 lg:pt-3 xl:pt-4">
                  <p className="font-serif text-[17px] font-semibold text-white">{name}</p>
                  <p className="mt-1 text-xs leading-5 text-white/75 sm:text-sm">
                    {role}, {organization}
                  </p>
                  <Link
                    href={"/about/founder" as Route}
                    className="mt-4 inline-flex w-fit items-center gap-2 text-[11px] font-extrabold tracking-[0.12em] text-[#f3cd67] uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3cd67]"
                  >
                    Read the full message
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>

    </section>
  );
}
