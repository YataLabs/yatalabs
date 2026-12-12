import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { HeroArchitecture } from "./HeroArchitecture";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Visual: right-weighted on desktop, a darkened backdrop on mobile */}
      <div className="absolute inset-0 -z-10 animate-fade lg:left-[38%]" style={{ animationDelay: "150ms" }}>
        <HeroArchitecture className="size-full opacity-45 lg:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/10" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent" />
      </div>

      <div className="shell flex flex-1 flex-col justify-center pt-32 pb-24 md:pt-36">
        <div className="max-w-5xl animate-rise" style={{ animationDelay: "100ms" }}>
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="slash !h-[3px] !w-4" />
            {site.tagline}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[3.25rem] leading-[0.98] font-light tracking-[-0.045em] sm:text-7xl lg:text-[5.75rem] xl:text-[6.5rem]"
          >
            <span className="block">
              Build. <br className="sm:hidden" />Transform.
            </span>
            <span className="block font-normal text-crimson-display">Grow.</span>
          </h1>

          <p className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">
            We design and build modern digital solutions that help businesses move forward.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="#work">Explore our work</ButtonLink>
            <ButtonLink href="#contact" variant="ghost" arrow={false}>
              Let&rsquo;s talk
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="shell flex animate-fade items-end justify-between pb-8 text-xs text-dim" style={{ animationDelay: "900ms" }}>
        <a href="#about" className="group flex items-center gap-3 transition-colors hover:text-muted">
          <span aria-hidden className="relative h-7 w-[1.125rem] rounded-full border border-line">
            <span className="absolute top-1.5 left-1/2 h-1.5 w-px -translate-x-1/2 bg-muted" />
          </span>
          Scroll down
        </a>
        <p className="hidden text-sm md:block">
          Web development <span aria-hidden className="mx-2 text-line">/</span> UI/UX design{" "}
          <span aria-hidden className="mx-2 text-line">/</span> Digital solutions
        </p>
      </div>
    </section>
  );
}
