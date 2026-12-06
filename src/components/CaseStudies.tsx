import { useState } from "preact/hooks";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container, SectionHeader } from "./ui";

const cases = [
  {
    title: "AI support automation for a SaaS company",
    desc: "We built an AI support system for a high-growth SaaS platform, trained on its product documentation, historical tickets and FAQs. It now resolves 40% of standard inquiries on its own, so the human team can focus on high-priority clients.",
    stats: [
      { value: "70%", label: "faster support replies" },
      { value: "40%", label: "less human ticket load" },
      { value: "2 weeks", label: "build time" },
    ],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "AI product catalogue management",
    desc: "A global e-commerce brand was struggling with thousands of SKU updates. We built an AI agent that classifies new products, writes SEO-ready descriptions in several languages and syncs inventory across four platforms, with consistent data across the whole storefront.",
    stats: [
      { value: "5×", label: "faster product updates" },
      { value: "4", label: "platforms kept in sync" },
      { value: "100%", label: "data consistency" },
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Automated financial reporting",
    desc: "To remove manual errors from complex reporting, we built a pipeline that consolidates data from several accounting streams, flags discrepancies in real time and produces monthly reports. Executives now get verified figures daily without anyone updating a spreadsheet.",
    stats: [
      { value: "80%", label: "faster monthly reporting" },
      { value: "Daily", label: "verified financial insights" },
      { value: "Real time", label: "error detection" },
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Reducing support workload with AI agents",
    desc: "We deployed contextual AI support agents for a fast-growing technology company. They use retrieval-augmented generation to answer from up-to-date internal knowledge, giving accurate, human-sounding replies around the clock.",
    stats: [
      { value: "50%", label: "fewer tickets" },
      { value: "24/7", label: "instant resolutions" },
      { value: "RAG", label: "answers from live internal docs" },
    ],
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
  },
];

const navButton =
  "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink transition-colors duration-150 ease-out hover:bg-raised";

export const CaseStudies = () => {
  const [index, setIndex] = useState(0);
  const go = (i: number) => setIndex((i + cases.length) % cases.length);
  const c = cases[index];

  return (
    <section id="case" className="py-24 md:py-32" aria-roledescription="carousel" aria-label="Case studies">
      <Container className="flex flex-col gap-12">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader index="05" label="Work" title="Success stories" />
          <div className="flex items-center gap-2">
            <span className="tabular mr-2 hidden font-mono text-xs text-ink-3 sm:inline">
              0{index + 1} / 0{cases.length}
            </span>
            <button type="button" onClick={() => go(index - 1)} className={navButton} aria-label="Previous case study">
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => go(index + 1)} className={navButton} aria-label="Next case study">
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <article
          key={index}
          className="grid grid-cols-1 animate-fade overflow-hidden rounded-2xl border border-line bg-surface shadow-card lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
          aria-live="polite"
        >
          <div className="relative aspect-[16/10] bg-raised lg:aspect-auto">
            <img src={c.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-between gap-10 p-6 md:p-10">
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-ink md:text-[28px]">{c.title}</h3>
              <p className="text-[15px] leading-7 text-ink-2">{c.desc}</p>
            </div>
            <ul className="grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-3">
              {c.stats.map((s) => (
                <li key={s.label} className="flex flex-col gap-1">
                  <span className="tabular text-2xl font-medium tracking-[-0.01em] text-ink">{s.value}</span>
                  <span className="text-sm text-ink-2">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="flex justify-center gap-2">
          {cases.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show case study ${i + 1}`}
              aria-current={i === index}
              className="flex h-6 items-center px-1"
            >
              <span
                className={`block h-1 rounded-full transition-colors duration-150 ease-out ${
                  i === index ? "w-8 bg-ink" : "w-4 bg-line-strong hover:bg-ink-3"
                }`}
              />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
};
