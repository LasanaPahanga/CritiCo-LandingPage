import type { ComponentChildren } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { ArrowUpRight } from "lucide-react";

/** True while the element is on screen. Card loops only run while visible. */
export function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** Visitor asked the OS for less motion. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/**
 * Steps 0..count-1 on a timer while `active`. Under reduced motion it rests on
 * `restAt` (the finished state), so nothing is left hidden.
 */
export function useStepLoop(count: number, intervalMs: number, active: boolean, restAt = count - 1) {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduced) { setStep(restAt); return; }
    if (!active) return;
    const t = setInterval(() => setStep((s) => (s + 1) % count), intervalMs);
    return () => clearInterval(t);
  }, [count, intervalMs, active, reduced, restAt]);
  return step;
}

export const IconTile = ({ children, size = 40, accent = false, className = "" }: { children: ComponentChildren; size?: number; accent?: boolean; className?: string }) => (
  <span className={`icon-tile ${accent ? "accent" : ""} ${className}`} style={{ width: size, height: size }}>
    {children}
  </span>
);

/** A real brand logo from /assets/tools, on a soft white tile. */
export const ToolIcon = ({ name, label, size = 40, className = "" }: { name: string; label: string; size?: number; className?: string }) => (
  <span className={`icon-tile ${className}`} style={{ width: size, height: size }} title={label}>
    <img src={`/assets/tools/${name}.svg`} alt={label} width={Math.round(size * 0.52)} height={Math.round(size * 0.52)} style={{ width: size * 0.52, height: size * 0.52 }} className="object-contain" loading="lazy" />
  </span>
);

/** The small label above a section heading, between two hairlines. */
export const SectionLabel = ({ children, className = "" }: { children: ComponentChildren; className?: string }) => (
  <div className={`pre-title-wrap ${className}`}>
    <div className="pre-title-line" />
    <div className="pre-title">{children}</div>
    <div className="pre-title-line" />
  </div>
);

export const PrimaryLink = ({ href, children, className = "" }: { href: string; children: ComponentChildren; className?: string }) => (
  <a href={href} className={`btn-primary ${className}`}>
    <span className="whitespace-nowrap">{children}</span>
    <span className="btn-arrow" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.75} /></span>
  </a>
);
