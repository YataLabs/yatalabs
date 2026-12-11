import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-normal tracking-[0.01em] whitespace-nowrap " +
  "transition-[background-color,border-color,color,transform] duration-300 ease-out-quart active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-crimson text-fg hover:bg-crimson-hover",
  outline: "border border-crimson text-fg hover:bg-crimson/15",
  ghost: "border border-line text-fg hover:border-muted",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-sm",
  sm: "h-10 px-5 text-[0.8125rem]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
      strokeWidth={1.5}
    />
  );
}

type LinkProps = ComponentProps<"a"> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
};

export function ButtonLink({ variant, size, arrow = true, className, children, ...rest }: LinkProps) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}

type BtnProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
};

export function Button({ variant, size, arrow = true, className, children, ...rest }: BtnProps) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
