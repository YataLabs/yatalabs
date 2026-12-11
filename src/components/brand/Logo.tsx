import { EMBLEM, WORDMARK } from "./paths";

type SvgProps = { className?: string; title?: string };

/** Standalone raven emblem. Inherits `color`; size it by height or width. */
export function Emblem({ className, title }: SvgProps) {
  return (
    <svg
      viewBox={EMBLEM.viewBox}
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={EMBLEM.d} fillRule="evenodd" />
    </svg>
  );
}

/** Spaced YATALABS wordmark from the brand board. */
export function Wordmark({ className, title }: SvgProps) {
  return (
    <svg
      viewBox={WORDMARK.viewBox}
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={WORDMARK.d} fillRule="evenodd" />
    </svg>
  );
}

/** Horizontal lockup: emblem + wordmark, with clear space built in. */
export function Lockup({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3.5 text-crimson ${className ?? ""}`}>
      <Emblem className="h-8 w-auto" />
      <Wordmark className="h-[0.7rem] w-auto" />
      <span className="sr-only">Yatalabs</span>
    </span>
  );
}
