import { Reveal } from "@/components/ui/Reveal";

export function Intro() {
  return (
    <section id="about" aria-labelledby="intro-title" className="relative py-28 md:py-44">
      <div className="shell grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="slash !h-[3px] !w-4" />
            About
          </p>
        </Reveal>

        <div className="md:col-span-9">
          <Reveal>
            <h2
              id="intro-title"
              className="text-[2.5rem] leading-[1.04] font-extralight tracking-[-0.04em] text-balance md:text-6xl lg:text-7xl"
            >
              Technology built around <span className="font-normal">your business.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-10 grid gap-8 md:mt-14 md:grid-cols-9">
            <div aria-hidden className="hidden h-px self-center bg-line md:col-span-3 md:block" />
            <p className="text-lg leading-relaxed text-muted text-pretty md:col-span-6">
              Every business has different challenges. We combine thoughtful design and reliable
              engineering to create digital solutions that solve real problems and support
              long-term growth.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
