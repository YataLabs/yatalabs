import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/content/site";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-line-soft py-28 md:py-36">
      <div className="shell">
        <SectionHeading id="process-title" eyebrow="Our Process" title="From idea to impact." />

        <Reveal className="relative mt-16 md:mt-24">
          {/* Track: vertical on mobile, horizontal on desktop. Fill draws in on reveal. */}
          <div aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line lg:top-[5px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto">
            <div className="process-fill size-full bg-crimson" />
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((s) => (
              <li key={s.n} className="grid grid-cols-[11px_1fr] gap-x-6 lg:grid-cols-1 lg:gap-y-10">
                <span
                  aria-hidden
                  className="mt-1.5 size-[11px] rotate-45 border border-crimson bg-ink lg:mt-0"
                />
                <div className="lg:pr-6">
                  <p className="text-sm tabular-nums text-crimson-text">{s.n}</p>
                  <h3 className="mt-3 text-2xl font-light tracking-tight md:text-3xl">{s.title}</h3>
                  <p className="mt-4 max-w-xs leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
