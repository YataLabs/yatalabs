import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  children?: ReactNode;
  className?: string;
};

/** Eyebrow + headline (+ optional lede) used to open each section. */
export function SectionHeading({ eyebrow, title, id, children, className = "" }: Props) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <p className="eyebrow flex items-center gap-3">
        <span aria-hidden className="slash !h-[3px] !w-4" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-5 text-[2.25rem] leading-[1.08] font-light tracking-[-0.03em] text-balance md:text-5xl lg:text-[3.5rem]"
      >
        {title}
      </h2>
      {children && (
        <div className="mt-6 max-w-xl text-base leading-relaxed text-muted text-pretty md:text-lg">
          {children}
        </div>
      )}
    </Reveal>
  );
}
