import { motion } from "framer-motion";
import { Search, DraftingCompass, Code2, Gauge, Check, ChevronRight } from "lucide-react";
import { IconTile, PrimaryLink, useInView } from "./ui";

const steps = [
  {
    number: "Step - 01",
    Icon: Search,
    title: "Discovery & Consultation",
    desc: "We begin by understanding your business goals, challenges, and where technology or AI can drive measurable impact.",
    listText: "Identify automation opportunities",
    kind: "phases" as const,
    listItems: ["Discovery", "Planning", "Development", "Optimization", "Review"],
  },
  {
    number: "Step - 02",
    Icon: DraftingCompass,
    title: "Strategy & Blueprint",
    desc: "We create a detailed roadmap outlining software architecture, AI solutions, and seamless integration points.",
    listText: "Build your strategy blueprint",
    kind: "checklist" as const,
    listItems: [
      "Outline project scope and success metrics",
      "Map AI workflow architecture",
      "Approve the final implementation plan",
    ],
  },
  {
    number: "Step - 03",
    Icon: Code2,
    title: "Development & Implementation",
    desc: "Our engineers and specialists build and deploy your custom solution, engineered for scale and high performance.",
    listText: "Design, build, and test your solution",
    kind: "text" as const,
    listItems: ["Our engineers bring the plan to life, developing custom AI agents, automation pipelines, and chat systems. Each component is integrated with your internal tools and tested before it goes live."],
  },
  {
    number: "Step - 04",
    Icon: Gauge,
    title: "Optimization & Support",
    desc: "After deployment, we monitor performance, refine workflows, and provide ongoing support.",
    listText: "Continuous improvement and support",
    kind: "metrics" as const,
    listItems: ["Task success rate", "Response accuracy", "Processing speed"],
  },
];

const Metrics = ({ items }: { items: string[] }) => {
  const [ref, inView] = useInView<HTMLDivElement>(0.5);
  const widths = [92, 88, 80];
  return (
    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
      {items.map((m, i) => (
        <div key={m} className="flex flex-col gap-2">
          <span className="text-[12px] text-muted">{m}</span>
          <div className="h-1.5 rounded-full bg-[#e6ebf1] overflow-hidden" aria-hidden="true">
            <div className="h-full rounded-full bg-gradient-to-r from-accent-bright to-accent transition-[width] duration-1000 ease-out"
                 style={{ width: inView ? `${widths[i]}%` : "8%", transitionDelay: `${i * 150}ms` }} />
          </div>
        </div>
      ))}
    </div>
  );
};

export const Process = () => {
  return (
    <section id="process" className="step-section py-24 bg-paper">
      <div className="container max-w-[1260px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-20 items-start">

          <motion.div
            className="lg:sticky lg:top-32 h-fit max-w-[400px]"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-8">
              <h2 className="heading-ink text-4xl md:text-5xl font-medium tracking-tight pb-1">
                From Strategy to <br /> Scalable Solutions
              </h2>
              <p className="text-muted text-lg leading-relaxed">
                A framework that unites human insight with automation to drive growth at every stage.
              </p>
              <PrimaryLink href="#ready-to-start">Start a Project</PrimaryLink>
            </div>
          </motion.div>

          <div className="flex flex-col gap-14">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="frame"
              >
                <div className="frame-inner overflow-hidden">
                  <div className="p-6 sm:p-10 flex flex-col gap-5">
                    <div className="flex items-center gap-4">
                      <IconTile size={44}><step.Icon size={20} strokeWidth={1.6} /></IconTile>
                      <div className="font-mono text-[11px] text-muted uppercase tracking-wider">[ {step.number} ]</div>
                    </div>
                    <h3 className="text-2xl text-ink font-medium">{step.title}</h3>
                    <p className="text-muted leading-relaxed">{step.desc}</p>
                  </div>

                  <div className="p-6 sm:p-8 md:px-10 border-t border-line relative bg-[#f8fafc]">
                    <span className="absolute -top-4 right-10 w-8 h-8 rounded-full bg-white border border-line flex items-center justify-center shadow-sm text-accent" aria-hidden="true">
                      <step.Icon size={14} strokeWidth={1.75} />
                    </span>
                    <div className="text-[13px] font-semibold text-ink-2 uppercase tracking-wider mb-5">
                      {step.listText}
                    </div>

                    {step.kind === "phases" && (
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
                        {step.listItems.map((item, idx) => (
                          <div key={item} className="flex items-center gap-2">
                            {idx > 0 && <ChevronRight size={12} className="text-[#b6bfcc]" aria-hidden="true" />}
                            <span className={`text-[12px] px-2.5 py-1 rounded-full border ${idx === 0 ? "bg-accent-soft border-[#b9d3ef] text-accent" : "bg-white border-line text-muted"}`}>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {step.kind === "checklist" && (
                      <ul className="flex flex-col gap-2.5">
                        {step.listItems.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span className="mt-0.5 w-[18px] h-[18px] rounded-full bg-accent-soft text-accent flex items-center justify-center flex-none"><Check size={11} strokeWidth={3} /></span>
                            <span className="text-[13px] text-ink-2 leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {step.kind === "text" && <p className="text-[13px] text-ink-2 leading-relaxed">{step.listItems[0]}</p>}
                    {step.kind === "metrics" && <Metrics items={step.listItems} />}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
