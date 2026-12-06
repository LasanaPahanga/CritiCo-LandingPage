import { Check, GitBranch, Lock } from "lucide-react";
import { Button, Container, SectionLabel } from "./ui";

type Status = "shipped" | "review" | "progress" | "planned";

const sprintItems: { title: string; detail: string; status: Status }[] = [
  { title: "Shopify to ERP stock sync", detail: "4 platforms, every 5 min", status: "shipped" },
  { title: "AI product descriptions", detail: "English and Arabic", status: "review" },
  { title: "Price discrepancy alerts", detail: "Slack and email", status: "progress" },
  { title: "Operations dashboard", detail: "Roles and audit log", status: "planned" },
];

const statusStyle: Record<Status, { label: string; className: string }> = {
  shipped: { label: "Shipped", className: "bg-positive-soft text-positive" },
  review: { label: "In review", className: "bg-accent-soft text-accent" },
  progress: { label: "In progress", className: "bg-caution-soft text-caution" },
  planned: { label: "Planned", className: "bg-raised text-ink-3" },
};

/** The hero's product view: a sprint review, the thing clients see every two weeks. */
const SprintReview = () => (
  <div className="rounded-2xl border border-line bg-surface shadow-float" aria-label="Example sprint review">
    {/* Window bar */}
    <div className="flex items-center justify-between border-b border-line px-5 py-3">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
      </div>
      <span className="font-mono text-xs text-ink-3">sprint-review.md</span>
      <span className="w-[42px]" aria-hidden="true" />
    </div>

    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs text-ink-3">Inventory sync platform</p>
          <p className="text-lg font-medium text-ink">Sprint 4 review</p>
        </div>
        <p className="tabular pt-0.5 font-mono text-xs text-ink-3">Week 8 of 12</p>
      </div>

      {/* Progress: 4 of 6 sprints */}
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-6 gap-1" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={`h-1.5 rounded-full ${i < 4 ? "bg-accent" : "bg-raised"}`} />
          ))}
        </div>
        <p className="tabular text-xs text-ink-3">4 of 6 sprints complete</p>
      </div>

      <ul className="flex flex-col divide-y divide-line rounded-xl border border-line">
        {sprintItems.map((item) => (
          <li key={item.title} className="flex items-center justify-between gap-4 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-5 w-5 flex-none items-center justify-center rounded-full border ${
                  item.status === "shipped" ? "border-positive bg-positive text-white" : "border-line-strong"
                }`}
                aria-hidden="true"
              >
                {item.status === "shipped" && <Check size={12} strokeWidth={2.5} />}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm text-ink">{item.title}</p>
                <p className="truncate text-xs text-ink-3">{item.detail}</p>
              </div>
            </div>
            <span className={`flex-none rounded-md px-2 py-1 text-xs font-medium ${statusStyle[item.status].className}`}>
              {statusStyle[item.status].label}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-ink-3">
        <span className="flex items-center gap-2 font-mono">
          <GitBranch size={14} strokeWidth={1.5} />
          main · 38 commits this sprint
        </span>
        <span className="flex items-center gap-2">
          <Lock size={14} strokeWidth={1.5} />
          Repository owned by you
        </span>
      </div>
    </div>
  </div>
);

export const Hero = () => (
  <section className="overflow-hidden border-b border-line">
    <Container className="grid grid-cols-1 items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16">
      <div className="flex animate-enter flex-col gap-6">
        <SectionLabel index="00">Bespoke engineering for high-growth teams</SectionLabel>
        <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.03em] text-ink md:text-[56px]">
          Custom software and AI systems, built around how you work
        </h1>
        <p className="max-w-[34rem] text-lg leading-[1.6] text-ink-2">
          We design and build web apps, AI agents and automation tailored to your workflows, from first prototype to
          production. You own all of the code.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button href="#ready-to-start" arrow>
            Start a project
          </Button>
          <Button href="#case" variant="secondary">
            See our work
          </Button>
        </div>
      </div>

      <div className="animate-enter [animation-delay:80ms]">
        <SprintReview />
      </div>
    </Container>
  </section>
);
