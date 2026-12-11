import { Emblem } from "@/components/brand/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { principles } from "@/content/site";

export function Why() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden border-t border-line-soft bg-ink-2 py-28 md:py-40"
    >
      {/* Oversized emblem, cropped: identity without decoration */}
      <Emblem className="pointer-events-none absolute -bottom-[12%] -left-[14%] -z-10 w-[min(70rem,140vw)] text-crimson-deep opacity-[0.22]" />

      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden className="slash !h-[3px] !w-4" />
                Why Yatalabs
              </p>
              <h2
                id="why-title"
                className="mt-5 text-[2.5rem] leading-[1.04] font-extralight tracking-[-0.04em] text-balance md:text-6xl"
              >
                More than just <span className="font-normal text-crimson-display">development.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <figure className="mt-12 flex max-w-sm gap-5 border-l border-crimson pl-5">
                <span lang="ja" aria-hidden className="text-sm leading-6 tracking-[0.3em] text-crimson-text [writing-mode:vertical-rl]">
                  八咫烏
                </span>
                <figcaption className="text-sm leading-relaxed text-muted">
                  Our name comes from <span className="text-fg">Yatagarasu</span>, the crow that guides
                  travellers through unfamiliar terrain. It is how we see our role: bring direction
                  to complex decisions, then build the way forward.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 60} className="group border-t border-line last:border-b">
              <div className="grid grid-cols-[3rem_1fr] gap-x-4 py-8 md:grid-cols-[4.5rem_1fr_1.1fr] md:gap-x-8 md:py-10">
                <span className="pt-1 text-sm tabular-nums text-dim transition-colors duration-300 group-hover:text-crimson-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-light tracking-tight md:text-2xl">{p.title}</h3>
                <p className="col-start-2 mt-3 leading-relaxed text-muted md:col-start-3 md:mt-0">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
