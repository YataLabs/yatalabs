import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/site";

const layoutClass = {
  wide: "md:col-span-7",
  narrow: "md:col-span-5 md:mt-28",
  half: "md:col-span-6",
} as const;

const aspectClass = {
  wide: "aspect-[16/10]",
  narrow: "aspect-[4/3]",
  half: "aspect-[16/10]",
} as const;

const sizes = {
  wide: "(min-width: 768px) 58vw, 100vw",
  narrow: "(min-width: 768px) 42vw, 100vw",
  half: "(min-width: 768px) 50vw, 100vw",
} as const;

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line-soft py-28 md:py-36">
      <div className="shell">
        <SectionHeading id="work-title" eyebrow="Selected Work" title="Built with purpose.">
          <p>Products, platforms and websites we have designed and built.</p>
        </SectionHeading>

        <ul className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-12 md:gap-y-24">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.name} delay={(i % 2) * 120} className={layoutClass[p.layout]}>
              <article className="group">
                <div
                  className={`relative overflow-hidden rounded-xl border border-line-soft bg-ink-2 ${aspectClass[p.layout]}`}
                >
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    width={p.image.width}
                    height={p.image.height}
                    sizes={sizes[p.layout]}
                    style={{ objectPosition: p.focus ?? "top" }}
                    className="size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
                  />
                  {/* keep bright screenshots sitting inside the dark page */}
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                  <div aria-hidden className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/5 ring-inset" />
                </div>

                <div className="mt-6 grid gap-2 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-4">
                  <h3 className="text-xl font-light tracking-tight">
                    {p.href ? (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-crimson-text"
                      >
                        {p.name}
                        <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                        <span className="sr-only">(opens live site)</span>
                      </a>
                    ) : (
                      p.name
                    )}
                  </h3>
                  <p className="text-xs tracking-[0.16em] text-muted uppercase">{p.industry}</p>
                </div>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{p.description}</p>
                <ul aria-label="Services provided" className="mt-5 flex flex-wrap gap-2">
                  {p.services.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
