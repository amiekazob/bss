import Image from "next/image";

const imageCreditUrl =
  "https://unsplash.com/photos/silicon-wafer-with-iridescent-microchip-grid-qOx9KsvpqcM";

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="w-full bg-white">
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-[48%_52%]">
        <div className="flex min-h-[410px] items-center bg-[#122a4d] px-6 py-14 text-white sm:px-10 lg:min-h-[560px] lg:px-[clamp(3rem,6.2vw,6rem)] lg:py-16">
          <div className="max-w-[37rem]">
            <h1
              id="home-hero-title"
              className="font-serif text-[clamp(2.75rem,4.7vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance"
            >
              Advancing semiconductor research and technology
            </h1>
            <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.7] text-[#e0e7f0] sm:text-[19px]">
              Connecting Bangladesh&apos;s researchers, engineers, students and industry to grow
              knowledge, skills and innovation across the semiconductor ecosystem.
            </p>
          </div>
        </div>

        <figure className="relative h-[320px] min-w-0 overflow-hidden sm:h-[420px] lg:h-auto lg:min-h-[560px]">
          <Image
            src="/images/bss-wafer-hero.jpg"
            alt="Close-up photograph of patterned silicon wafer dies used in semiconductor manufacturing"
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-center"
          />
          <figcaption className="absolute right-3 bottom-3 bg-[#0b1f3a]/75 px-2.5 py-1.5 text-[11px] leading-4 text-white/85 sm:right-4 sm:bottom-4">
            Photo by{" "}
            <a
              href={imageCreditUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              Laura Ockel
            </a>{" "}
            on Unsplash
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
