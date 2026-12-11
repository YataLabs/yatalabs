import { ArrowUpRight } from "lucide-react";
import { Emblem, Wordmark } from "@/components/brand/Logo";
import { contact, mailtoHref, nav, services, site, whatsappHref } from "@/content/site";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-line-soft bg-ink pt-20 pb-10">
      <div className="shell">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" aria-label="Yatalabs — back to top" className="inline-flex flex-col gap-5 text-crimson">
              <Emblem className="h-12 w-auto self-start" />
              <Wordmark className="h-3 w-auto self-start" />
            </a>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted">{site.description}</p>
          </div>

          <FooterCol title="Navigate" className="md:col-span-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-fg">{n.label}</a>
              </li>
            ))}
            <li>
              <a href="#process" className="transition-colors hover:text-fg">Process</a>
            </li>
          </FooterCol>

          <FooterCol title="Services" className="md:col-span-2">
            {services.map((s) => (
              <li key={s.n}>
                <a href="#services" className="transition-colors hover:text-fg">{s.title}</a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contact" className="md:col-span-3">
            <li>
              <a href={mailtoHref()} className="transition-colors hover:text-fg">{contact.email}</a>
            </li>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">WhatsApp {contact.phone}</a>
            </li>
            <li>{contact.location}</li>
          </FooterCol>
        </div>

        <div className="mt-20 flex flex-col gap-8 border-t border-line-soft pt-8 md:flex-row md:items-center md:justify-between">
          <ul aria-label="Social media" className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            {contact.socials.map((s) =>
              s.href ? (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-muted transition-colors hover:text-fg">
                    {s.label}
                    <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
                  </a>
                </li>
              ) : (
                <li key={s.label} className="text-dim" title="Coming soon">
                  {s.label} <span className="sr-only">(coming soon)</span>
                </li>
              ),
            )}
          </ul>
          <p className="text-xs text-dim">
            © {year} Yatalabs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="text-xs tracking-[0.2em] text-dim uppercase">{title}</h2>
      <ul className="mt-6 space-y-3.5 text-sm text-muted">{children}</ul>
    </div>
  );
}
