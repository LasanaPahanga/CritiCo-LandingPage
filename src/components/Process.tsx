import { Search, DraftingCompass, Code2, Gauge, Check, ChevronRight } from "lucide-react";
import { IconTile, PrimaryLink } from "./ui";

const steps = [
  {
    number: "Step 01",
    Icon: Search,
    title: "Map the problem",
    desc: "What you sell, who uses it and what already exists, so we don't rebuild the wrong thing.",
    listText: "Where the work goes",
    kind: "phases" as const,
    listItems: ["Map", "Plan", "Build", "Launch", "Support"],
  },
  {
    number: "Step 02",
    Icon: DraftingCompass,
    title: "Agree the plan",
    desc: "Scope, milestones and ownership, written down. You know the cost of done before we start.",
    listText: "What you sign off",
    kind: "checklist" as const,
    listItems: [
      "A written scope and a fixed price",
      "Milestones, each with something you can click through",
      "Who owns what: code, domain, hosting and logins in your name",
    ],
  },
  {
    number: "Step 03",
    Icon: Code2,
    title: "Build and show",
    desc: "Short cycles. You click real software early, not a slide deck at the end.",
    listText: "How the build runs",
    kind: "text" as const,
    listItems: ["We build the app, the automation or the assistant in short cycles and show you working software at each milestone. One short written update every week, in one channel. Each part is connected to your tools and tested before it goes live."],
  },
  {
    number: "Step 04",
    Icon: Gauge,
    title: "Launch and stay",
    desc: "Go live with monitoring and a short runway of support, so the first week isn't a fire drill.",
    listText: "After launch",
    kind: "checklist" as const,
    listItems: [
      "Monitoring from the first day",
      "A named contact and a reply within one business day",
      "A monthly care plan for hosting, backups and changes, if you want one",
    ],
  },
];

export const Process = () => {
  return (
    <section id="process" className="step-section py-24 bg-paper">
      <div className="container max-w-[1260px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-20 items-start">

          <div className="lg:sticky lg:top-32 h-fit max-w-[400px]">
            <div className="space-y-8">
              <h2 className="heading-ink text-4xl md:text-5xl font-medium tracking-tight leading-[1.1]">
                How a project runs
              </h2>
              <p className="text-muted text-lg leading-relaxed">
                Four steps, each ending in something you can see: a written plan, working software, a live launch.
              </p>
              <PrimaryLink href="#ready-to-start">Start a project</PrimaryLink>
            </div>
          </div>

          <div className="flex flex-col gap-14">
            {steps.map((step) => (
              <div key={step.number} className="frame">
                <div className="frame-inner overflow-hidden">
                  <div className="p-6 sm:p-10 flex flex-col gap-5">
                    <div className="flex items-center gap-4">
                      <IconTile size={44}><step.Icon size={20} strokeWidth={1.6} /></IconTile>
                      <div className="font-mono text-[13px] text-muted">{step.number}</div>
                    </div>
                    <h3 className="text-2xl text-ink font-medium">{step.title}</h3>
                    <p className="text-muted leading-relaxed">{step.desc}</p>
                  </div>

                  <div className="p-6 sm:p-8 md:px-10 border-t border-line relative bg-[#f8fafc]">
                    <span className="absolute -top-4 right-10 w-8 h-8 rounded-full bg-white border border-line flex items-center justify-center shadow-sm text-accent" aria-hidden="true">
                      <step.Icon size={14} strokeWidth={1.75} />
                    </span>
                    <div className="text-[14px] font-medium text-ink-2 mb-4">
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
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
