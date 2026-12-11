import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { contact, mailtoHref, whatsappHref } from "@/content/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line-soft py-28 md:py-40">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_0%_100%,rgba(90,8,18,0.45),transparent_70%)]"
      />
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="slash !h-[3px] !w-4" />
            Contact
          </p>
          <h2
            id="contact-title"
            className="mt-5 text-[2.75rem] leading-[1.02] font-extralight tracking-[-0.045em] text-balance md:text-7xl"
          >
            Have something <span className="font-normal">in mind?</span>
          </h2>
          <p className="mt-8 max-w-sm text-lg leading-relaxed text-muted">
            Let&rsquo;s turn your next big idea into a digital solution.
          </p>

          <dl className="mt-14 space-y-6 border-t border-line pt-8 text-sm">
            <div>
              <dt className="text-dim">Email</dt>
              <dd className="mt-1.5">
                <a href={mailtoHref()} className="group inline-flex items-center gap-1.5 text-fg transition-colors hover:text-crimson-text">
                  {contact.email}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-dim">WhatsApp</dt>
              <dd className="mt-1.5">
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-fg transition-colors hover:text-crimson-text">
                  {contact.phone}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-dim">Location</dt>
              <dd className="mt-1.5 text-fg">{contact.location}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-2xl border border-line bg-ink-2/80 p-6 backdrop-blur-sm sm:p-10">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
