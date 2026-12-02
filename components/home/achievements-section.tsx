import { ArrowRight, Award, Trophy } from "lucide-react";
import { achievements } from "@/content/home";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/site/reveal";
import { ButtonLink } from "@/components/ui/button";

export function AchievementsSection() {
  return (
    <section className="relative overflow-hidden border-y border-orange-100 bg-[#fff8f1] py-16 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl" />
      </div>
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-600/25 bg-orange-50 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-orange-700 uppercase sm:text-xs">
            <Trophy className="size-3.5" aria-hidden="true" />
            What we have built
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-4xl">
            Our Notable Milestones
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            The Society&apos;s early steps toward a stronger semiconductor ecosystem in Bangladesh.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {achievements.map((achievement, index) => (
            <Reveal key={achievement.title} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-[1.5rem] bg-white p-6 shadow-[0_2px_6px_rgb(15_23_42_/_4%),0_20px_50px_rgb(15_23_42_/_7%)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgb(234_88_12_/_12%)]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-orange-600/25 bg-orange-50 px-2.5 py-1 text-[10px] font-bold tracking-wide text-orange-700 uppercase">
                    <Award className="size-3.5" aria-hidden="true" />
                    {achievement.kicker}
                  </span>
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase">
                    BSS
                  </span>
                </div>
                <h3 className="mt-5 text-lg leading-snug font-bold text-foreground">
                  {achievement.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {achievement.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs font-medium text-muted-foreground">
                    {achievement.date}
                  </span>
                  <ButtonLink
                    href="/stay-informed/news-updates"
                    className="h-9 rounded-lg px-3.5 text-xs font-semibold"
                  >
                    View More
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15} className="mt-10 text-center">
          <ButtonLink
            href="/stay-informed/news-updates"
            className="h-12 rounded-full px-8 text-sm font-bold"
          >
            View all News &amp; Updates
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
