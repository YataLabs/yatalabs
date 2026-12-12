import { Reveal } from "@/components/ui/Reveal";
import { clients } from "@/content/site";

/** Text-only client list: names, no logos, sitting directly under the hero. */
export function Clients() {
  return (
    <section aria-labelledby="clients-title" className="border-y border-line-soft">
      <div className="shell flex flex-col gap-8 py-10 md:py-12 xl:flex-row xl:items-center xl:gap-16">
        <h2 id="clients-title" className="shrink-0 text-sm whitespace-nowrap text-dim">
          Trusted by
        </h2>
        <Reveal
          as="ul"
          className="grid flex-1 grid-cols-2 gap-y-6 sm:grid-cols-3 xl:flex xl:items-center xl:justify-between xl:gap-0"
        >
          {clients.map((c) => (
            <li
              key={c.name}
              className="flex min-h-12 flex-col justify-center border-l border-line pr-3 pl-4 sm:pr-4 sm:pl-5 xl:pr-0"
            >
              <span className="text-[0.9375rem] leading-tight text-muted xl:whitespace-nowrap">
                {c.name}
              </span>
              {c.note && (
                <span className="mt-1 text-xs text-dim xl:whitespace-nowrap">
                  {c.note}
                </span>
              )}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
