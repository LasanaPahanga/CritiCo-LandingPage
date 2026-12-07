import { ArrowUpRight, Check } from "lucide-react";
import { cases, type Case } from "../content";
import { SectionLabel } from "./ui";

/** A screen from the client's live site, in a light browser frame. */
const Screen = ({ src, alt, host, sizes, eager = false }: { src: string; alt: string; host: string; sizes: string; eager?: boolean }) => (
  <div className="rounded-[14px] bg-white border border-line shadow-[0_0_0_6px_#eef1f5] overflow-hidden">
    <div className="flex items-center gap-3 px-4 h-9 border-b border-line bg-[#f8fafc]" aria-hidden="true">
      <span className="flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#dfe4ec]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#dfe4ec]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#dfe4ec]" />
      </span>
      <span className="font-mono text-[11px] text-muted truncate">{host}</span>
    </div>
    <img
      src={`${src}-1200.webp`}
      srcSet={`${src}-640.webp 640w, ${src}-1200.webp 1200w`}
      sizes={sizes}
      width="1200"
      height="750"
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="block w-full h-auto aspect-[1200/750] object-cover object-top"
    />
  </div>
);

const Project = ({ c, flip }: { c: Case; flip: boolean }) => (
  <article className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-center">
    <div className={`flex flex-col gap-6 ${flip ? "lg:order-2" : ""}`}>
      <Screen src={c.cover.src} alt={c.cover.alt} host={c.host} sizes="(min-width: 1024px) 660px, 92vw" />
      <div className={`hidden sm:block w-[62%] -mt-24 relative ${flip ? "self-start lg:-ml-3" : "self-end lg:-mr-3"}`}>
        <Screen src={c.detail.src} alt={c.detail.alt} host={c.host} sizes="(min-width: 1024px) 410px, 56vw" />
      </div>
    </div>

    <div className={`flex flex-col gap-6 ${flip ? "lg:order-1" : ""}`}>
      <div className="flex flex-col gap-2">
        <span className="text-[14px] text-muted">{c.name} · {c.sector}</span>
        <h3 className="text-[28px] lg:text-[34px] font-medium text-ink leading-[1.15] tracking-tight">{c.title}</h3>
      </div>
      <p className="text-muted text-[16px] leading-[1.6]">{c.summary}</p>
      <ul className="flex flex-col gap-3">
        {c.points.map((p) => (
          <li key={p} className="flex items-start gap-3">
            <span className="mt-0.5 w-[18px] h-[18px] rounded-full bg-accent-soft text-accent flex items-center justify-center flex-none">
              <Check size={11} strokeWidth={3} />
            </span>
            <span className="text-[14px] text-ink-2 leading-relaxed">{p}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {c.tags.map((t) => (
          <span key={t} className="px-3 py-1 rounded-full border border-line bg-white text-[12px] text-ink-2">{t}</span>
        ))}
      </div>
      <a href={c.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2 self-start min-h-[44px] text-[15px] font-medium text-ink-2 hover:text-accent transition-colors">
        <span className="live-dot" aria-hidden="true" />
        Live at {c.host}
        <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  </article>
);

export const CaseStudies = () => (
  <section className="py-24 bg-paper relative">
    <div id="case" className="absolute -top-24" />
    <div className="container max-w-[1260px] mx-auto px-6">
      <div className="flex flex-col items-center text-center gap-6 mb-16">
        <SectionLabel>Our work</SectionLabel>
        <h2 className="heading-ink text-4xl lg:text-[54px] font-medium tracking-tight leading-[1.1]">
          Success stories
        </h2>
        <p className="text-muted text-lg leading-relaxed max-w-[620px]">
          Two platforms we designed and built for UK legal-services firms. Both are live and taking orders today.
        </p>
      </div>

      <div className="flex flex-col gap-24">
        {cases.map((c, i) => <Project key={c.name} c={c} flip={i % 2 === 1} />)}
      </div>
    </div>
  </section>
);
