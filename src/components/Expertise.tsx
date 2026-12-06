import type { ComponentChildren } from "preact";
import {
  Activity,
  Bot,
  ChevronRight,
  Cloud,
  Database,
  Layers,
  Mail,
  Map as MapIcon,
  Search,
  Server,
  Settings,
  Workflow,
  Zap,
} from "lucide-react";
import { Card, Container, SectionHeader } from "./ui";

const CardTitle = ({ title, desc }: { title: string; desc?: string }) => (
  <div className="flex flex-col gap-2">
    <h3 className="text-xl font-medium tracking-[-0.01em] text-ink">{title}</h3>
    {desc && <p className="text-[15px] leading-6 text-ink-2">{desc}</p>}
  </div>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-2">
    {items.map((t) => (
      <li key={t} className="flex items-center gap-2 text-sm text-ink-2">
        <ChevronRight size={16} strokeWidth={1.5} className="text-ink-3" />
        {t}
      </li>
    ))}
  </ul>
);

const Node = ({ icon, label }: { icon: ComponentChildren; label: string }) => (
  <div className="flex flex-col items-center gap-2">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-2 shadow-card">
      {icon}
    </span>
    <span className="whitespace-nowrap font-mono text-xs text-ink-3">{label}</span>
  </div>
);

/* ---------- Process automation: a hub connecting five systems ---------- */
const AutomationHub = () => {
  // Nodes on a circle around the hub (percent of the box).
  const nodes = [
    { label: "Data", icon: <Database size={18} strokeWidth={1.5} />, x: 50, y: 12 },
    { label: "App stack", icon: <Layers size={18} strokeWidth={1.5} />, x: 86, y: 40 },
    { label: "Monitoring", icon: <Activity size={18} strokeWidth={1.5} />, x: 72, y: 84 },
    { label: "Workflows", icon: <Workflow size={18} strokeWidth={1.5} />, x: 28, y: 84 },
    { label: "Config", icon: <Settings size={18} strokeWidth={1.5} />, x: 14, y: 40 },
  ];
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[360px]" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {nodes.map((n) => (
          <line
            key={n.label}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke="currentColor"
            className="text-line-strong"
            strokeWidth="1"
            strokeDasharray="2 2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-ink text-white">
        <Zap size={20} strokeWidth={1.5} />
      </span>
      {nodes.map((n) => (
        <div
          key={n.label}
          className="absolute -translate-x-1/2 -translate-y-[20px]"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <Node icon={n.icon} label={n.label} />
        </div>
      ))}
    </div>
  );
};

/* ---------- Bespoke software: a light code editor ---------- */
const CodeCard = () => {
  const k = "text-accent"; // keywords
  const s = "text-positive"; // strings
  const lines: ComponentChildren[] = [
    <>
      <span className={k}>export const</span> AppConfig = {"{"}
    </>,
    <>
      {"  "}strategy: <span className={s}>'high-performance'</span>,
    </>,
    <>
      {"  "}scaling: <span className={s}>'auto-optimized'</span>,
    </>,
    <>
      {"  "}deploy: <span className={k}>async</span> (env) =&gt; {"{"}
    </>,
    <>
      {"    "}
      <span className={k}>await</span> infrastructure.provision(env);
    </>,
    <>{"  "}{"}"},</>,
    <>{"};"}</>,
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-paper" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2">
        <span className="font-mono text-xs text-ink-3">infrastructure.ts</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-6 text-ink">
        {lines.map((l, i) => (
          <div key={i} className="flex gap-4">
            <span className="tabular w-4 flex-none select-none text-right text-ink-3">{i + 1}</span>
            <span className="whitespace-pre">{l}</span>
          </div>
        ))}
      </pre>
    </div>
  );
};

/* ---------- Support agent: a short transcript ---------- */
const transcript = [
  { from: "agent", text: "Should I start triaging the pending support tickets?" },
  { from: "you", text: "Yes, prioritise high-revenue accounts first." },
  { from: "agent", text: "Done. 12 replies drafted from the v2 docs, ready for your review." },
  { from: "you", text: "Great, send them over for a final check." },
];

const Transcript = () => (
  <ul className="flex flex-col gap-3">
    {transcript.map((m, i) =>
      m.from === "agent" ? (
        <li key={i} className="flex items-start gap-3">
          <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-raised text-ink-2">
            <Bot size={16} strokeWidth={1.5} />
          </span>
          <p className="rounded-xl rounded-tl-sm bg-raised px-3 py-2 text-sm leading-5 text-ink">{m.text}</p>
        </li>
      ) : (
        <li key={i} className="flex justify-end">
          <p className="max-w-[85%] rounded-xl rounded-tr-sm bg-ink px-3 py-2 text-sm leading-5 text-white">{m.text}</p>
        </li>
      )
    )}
  </ul>
);

/* ---------- Data & workflow automation: sources into one pipeline ---------- */
const Pipeline = () => {
  const sources = [
    { label: "Cloud", icon: <Cloud size={18} strokeWidth={1.5} /> },
    { label: "Database", icon: <Database size={18} strokeWidth={1.5} /> },
    { label: "Email", icon: <Mail size={18} strokeWidth={1.5} /> },
    { label: "Servers", icon: <Server size={18} strokeWidth={1.5} /> },
  ];
  return (
    <div className="flex items-center gap-4" aria-hidden="true">
      <div className="grid grid-cols-2 gap-3">
        {sources.map((s) => (
          <Node key={s.label} icon={s.icon} label={s.label} />
        ))}
      </div>
      <div className="h-px flex-1 border-t border-dashed border-line-strong" />
      <div className="flex flex-col items-center gap-2">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-white">
          <Workflow size={20} strokeWidth={1.5} />
        </span>
        <span className="font-mono text-xs text-ink-3">Pipeline</span>
      </div>
    </div>
  );
};

/* ---------- Technical strategy: three stages ---------- */
const StrategySteps = () => (
  <ol className="flex flex-col gap-2">
    {[
      { label: "Audit", icon: <Search size={16} strokeWidth={1.5} /> },
      { label: "Strategy", icon: <Settings size={16} strokeWidth={1.5} /> },
      { label: "Roadmap", icon: <MapIcon size={16} strokeWidth={1.5} /> },
    ].map((s, i) => (
      <li key={s.label} className="flex h-11 items-center gap-3 rounded-lg border border-line bg-paper px-3">
        <span className="tabular font-mono text-xs text-ink-3">0{i + 1}</span>
        <span className="text-ink-3">{s.icon}</span>
        <span className="text-sm text-ink">{s.label}</span>
      </li>
    ))}
  </ol>
);

const flags = [
  { code: "ae", name: "UAE" },
  { code: "gb", name: "UK" },
  { code: "lk", name: "Sri Lanka" },
  { code: "au", name: "Australia" },
];

export const Expertise = () => (
  <section id="service" className="py-24 md:py-32">
    <Container className="flex flex-col gap-12">
      <SectionHeader index="01" label="Services" title="Custom software and AI engineering" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Row 1 */}
        <Card className="grid gap-8 p-6 md:grid-cols-2 lg:col-span-7">
          <div className="flex flex-col gap-6">
            <CardTitle
              title="Process automation"
              desc="We design systems that automate complex business processes and keep operations running without manual errors."
            />
            <Bullets items={["Workflow mapping", "Real-time system integration"]} />
          </div>
          <AutomationHub />
        </Card>

        <Card className="flex flex-col gap-6 p-6 lg:col-span-5">
          <CardTitle
            title="Bespoke software"
            desc="Modern, scalable web and mobile applications built for your business and the people who use it."
          />
          <CodeCard />
        </Card>

        {/* Row 2 */}
        <Card className="flex flex-col gap-6 p-6 lg:col-span-5">
          <CardTitle title="Autonomous support agents" desc="AI agents that triage, draft and resolve, with your team in the loop." />
          <Transcript />
        </Card>

        <div className="grid grid-cols-2 gap-4 lg:col-span-3 lg:grid-cols-1">
          <Card className="flex flex-col justify-between gap-6 p-6">
            <div className="flex -space-x-2">
              {flags.map((f) => (
                <img
                  key={f.code}
                  src={`https://flagcdn.com/w80/${f.code}.png`}
                  alt={f.name}
                  width={32}
                  height={32}
                  loading="lazy"
                  className="h-8 w-8 rounded-full border-2 border-surface object-cover"
                />
              ))}
            </div>
            <div className="flex flex-col gap-1">
              <p className="tabular text-[32px] font-medium leading-none tracking-[-0.02em] text-ink">15+</p>
              <p className="text-sm text-ink-2">Countries reached</p>
            </div>
          </Card>
          <Card className="flex flex-col justify-end gap-1 p-6">
            <p className="tabular text-[32px] font-medium leading-none tracking-[-0.02em] text-ink">99%</p>
            <p className="text-sm text-ink-2">Client satisfaction</p>
          </Card>
        </div>

        <Card className="flex flex-col justify-between gap-6 p-6 lg:col-span-4">
          <CardTitle
            title="Technical strategy"
            desc="We guide teams through digital transformation, from architecture audits to AI implementation roadmaps."
          />
          <StrategySteps />
        </Card>

        {/* Row 3 */}
        <Card className="grid gap-8 p-6 md:grid-cols-2 lg:col-span-7">
          <div className="flex flex-col gap-6">
            <CardTitle
              title="Data and workflow automation"
              desc="We unify data across your systems so information moves between them automatically and accurately."
            />
            <Bullets items={["Data pipeline setup", "Cross-platform automation"]} />
          </div>
          <div className="flex items-center">
            <Pipeline />
          </div>
        </Card>

        <div className="flex flex-col justify-between gap-8 rounded-2xl bg-ink p-6 text-white lg:col-span-5">
          <h3 className="max-w-[18ch] text-2xl font-medium leading-[1.2] tracking-[-0.01em]">
            Need a bespoke software solution?
          </h3>
          <div className="flex flex-col items-start gap-3">
            <a
              href="#ready-to-start"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-5 text-[15px] font-medium text-ink transition-colors duration-150 ease-out hover:bg-raised"
            >
              Book a consultation
            </a>
            <p className="text-sm text-white/60">A 20 to 30 minute call. No pressure.</p>
          </div>
        </div>
      </div>
    </Container>
  </section>
);
