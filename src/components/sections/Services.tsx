import { CodeXml, Layers, PenTool } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type ServiceIcon } from "@/content/site";

const icons: Record<ServiceIcon, typeof CodeXml> = {
  code: CodeXml,
  design: PenTool,
  systems: Layers,
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-line-soft py-28 md:py-36">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="services-title" eyebrow="Services" title="What We Do" />
          <Reveal delay={100}>
            <p className="max-w-sm text-muted">
              Three disciplines, one team. From first sketch to production code.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 md:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal as="li" key={s.n} delay={i * 90} className="group relative flex flex-col bg-ink-2 p-8 md:p-10">
                {/* accent rule that draws in on hover */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-crimson transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between">
                  <Icon aria-hidden className="size-7 text-crimson-text" strokeWidth={1.25} />
                  <span className="text-sm tabular-nums text-dim">{s.n}</span>
                </div>
                <h3 className="mt-16 text-2xl font-light tracking-tight md:mt-24">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{s.body}</p>
                <ul className="mt-8 space-y-2.5 border-t border-line pt-6 text-sm text-muted">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span aria-hidden className="h-px w-3 bg-crimson" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
