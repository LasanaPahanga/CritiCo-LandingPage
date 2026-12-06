import type { ComponentChildren } from "preact";
import { ArrowRight } from "lucide-react";

export const Container = ({ children, className = "" }: { children: ComponentChildren; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-6 md:px-8 ${className}`}>{children}</div>
);

/** Numbered section label, like the reference number on a drawing sheet. */
export const SectionLabel = ({ index, children }: { index: string; children: ComponentChildren }) => (
  <p className="flex items-center gap-3 font-mono text-xs text-ink-3">
    <span className="text-accent">{index}</span>
    <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
    <span>{children}</span>
  </p>
);

export const SectionHeader = ({
  index,
  label,
  title,
  intro,
  className = "",
}: {
  index: string;
  label: string;
  title: ComponentChildren;
  intro?: ComponentChildren;
  className?: string;
}) => (
  <div className={`flex max-w-[640px] flex-col gap-4 ${className}`}>
    <SectionLabel index={index}>{label}</SectionLabel>
    <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink md:text-[40px]">{title}</h2>
    {intro && <p className="text-[17px] leading-7 text-ink-2">{intro}</p>}
  </div>
);

type ButtonProps = {
  href: string;
  children: ComponentChildren;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
  external?: boolean;
};

export const Button = ({ href, children, variant = "primary", size = "md", arrow = false, className = "", external }: ButtonProps) => {
  const sizes = size === "md" ? "h-12 px-5 text-[15px]" : "h-9 px-4 text-sm";
  const variants =
    variant === "primary"
      ? "bg-ink text-white hover:bg-[#1f2937]"
      : "bg-surface text-ink border border-line-strong hover:bg-raised";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-[background-color,transform] duration-150 ease-out active:scale-[0.98] ${sizes} ${variants} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
      )}
    </a>
  );
};

/** A plain raised card. */
export const Card = ({ children, className = "" }: { children: ComponentChildren; className?: string }) => (
  <div className={`rounded-2xl border border-line bg-surface shadow-card ${className}`}>{children}</div>
);
