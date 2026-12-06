import {
  Workflow, Bot, Check, ScanSearch, Compass, Milestone, Rocket, Loader2, Combine, CalendarClock, GitBranch,
} from "lucide-react";
import { useEffect, useRef, useState } from "preact/hooks";
import { motion } from "framer-motion";
import Spotlight from "./reactbits/Spotlight";
import ShinyText from "./reactbits/ShinyText";
import { IconTile, PrimaryLink, ToolIcon, useInView, usePrefersReducedMotion, useStepLoop } from "./ui";

const SPOT = "rgba(42,143,212,0.07)";

const Counter = ({ target }: { target: number }) => {
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          let startTime: number | null = null;
          const duration = 1600;
          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}</span>;
};

const Point = ({ children }: { children: string }) => (
  <div className="flex items-center gap-3">
    <span className="w-[18px] h-[18px] rounded-full bg-accent-soft text-accent flex items-center justify-center flex-none">
      <Check size={11} strokeWidth={3} />
    </span>
    <div className="font-mono text-[11px] text-muted uppercase tracking-wider">{children}</div>
  </div>
);

/* ------------------------------------------------------------------ */
/* 1. Process Automation: one trigger, the workflow engine, four actions */
/* ------------------------------------------------------------------ */
const OUTPUTS = [
  { icon: "si-hubspot", tool: "HubSpot", label: "Update CRM", y: 48 },
  { icon: "si-stripe", tool: "Stripe", label: "Send invoice", y: 112 },
  { icon: "slack", tool: "Slack", label: "Notify team", y: 176 },
  { icon: "gmail", tool: "Gmail", label: "Follow-up email", y: 240 },
];

const Pulse = ({ d, run, delay = 0, duration = 0.55 }: { d: string; run: number; delay?: number; duration?: number }) => (
  <motion.path
    key={run}
    d={d}
    pathLength={1}
    stroke="url(#pa-pulse)"
    strokeWidth="3"
    strokeLinecap="round"
    fill="none"
    strokeDasharray="0.3 1"
    initial={{ strokeDashoffset: 0.3, opacity: 0 }}
    animate={{ strokeDashoffset: -1, opacity: [0, 1, 1, 0] }}
    transition={{ duration, delay, ease: "easeInOut" }}
  />
);

const ProcessAutomationVisual = () => {
  const [ref, inView] = useInView<HTMLDivElement>();
  // 0 order arrives · 1 travels to engine · 2 engine runs · 3 fans out · 4-5 all done
  const step = useStepLoop(6, 620, inView, 5);
  const [run, setRun] = useState(0);
  useEffect(() => { if (step === 0) setRun((r) => r + 1); }, [step]);

  const inD = "M70 144 L150 144";
  const outD = (y: number) => `M206 144 C 240 144, 238 ${y}, 270 ${y}`;

  return (
    <div ref={ref} className="well relative w-full max-w-[560px] mx-auto aspect-[400/288]" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 288" fill="none">
        <defs>
          <linearGradient id="pa-pulse" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2a8fd4" stopOpacity="0" />
            <stop offset="1" stopColor="#1f6cc2" />
          </linearGradient>
        </defs>
        <path d={inD} stroke="#d3dbe7" strokeWidth="1.5" strokeDasharray="3 4" />
        {OUTPUTS.map((o) => <path key={o.y} d={outD(o.y)} stroke="#d3dbe7" strokeWidth="1.5" strokeDasharray="3 4" />)}
        {step === 1 && <Pulse d={inD} run={run} />}
        {step === 3 && OUTPUTS.map((o, i) => <Pulse key={o.y} d={outD(o.y)} run={run * 10 + i} delay={i * 0.06} />)}
      </svg>

      {/* Trigger */}
      <div className="absolute flex flex-col items-center gap-1.5 -translate-x-1/2 -translate-y-1/2" style={{ left: "13%", top: "50%" }}>
        <div className={`transition-transform duration-300 ${step === 0 ? "scale-110" : ""}`}>
          <ToolIcon name="shopify" label="Shopify" size={40} />
        </div>
        <span className="font-mono text-[9px] sm:text-[10px] text-muted whitespace-nowrap">New order</span>
      </div>

      {/* Engine */}
      <div className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5" style={{ left: "44.5%", top: "50%" }}>
        <div className="relative">
          <IconTile accent size={56} className="rounded-2xl">
            <Workflow size={24} strokeWidth={1.75} />
          </IconTile>
          <span className={`absolute -inset-1.5 rounded-[20px] border-2 border-accent/40 transition-opacity duration-300 ${step === 2 ? "opacity-100 animate-pulse" : "opacity-0"}`} />
        </div>
        <span className="font-mono text-[9px] sm:text-[10px] text-ink-2 whitespace-nowrap">{step === 2 ? "Running…" : "Workflow"}</span>
      </div>

      {/* Actions */}
      {OUTPUTS.map((o, i) => {
        const done = step >= 4;
        return (
          <div key={o.y} className="absolute -translate-y-1/2" style={{ left: "67.5%", top: `${(o.y / 288) * 100}%` }}>
            <div className={`flex items-center gap-2 rounded-xl bg-white border pl-1 pr-2 py-1 transition-all duration-300 ${done ? "border-[#bfe3cd] shadow-[0_4px_12px_-6px_rgba(18,161,80,0.35)]" : "border-line"}`}
                 style={{ transitionDelay: done ? `${i * 70}ms` : "0ms" }}>
              <ToolIcon name={o.icon} label={o.tool} size={26} className="rounded-lg !shadow-none" />
              <span className="hidden sm:inline text-[10.5px] font-medium text-ink-2 whitespace-nowrap">{o.label}</span>
              <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${done ? "bg-ok text-white scale-100" : "bg-[#e9edf2] text-transparent scale-90"}`}
                    style={{ transitionDelay: done ? `${i * 70}ms` : "0ms" }}>
                <Check size={9} strokeWidth={3.5} />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2. Bespoke Software: the code writes itself, then ships               */
/* ------------------------------------------------------------------ */
type Tok = [string, string];
const CODE: Tok[][] = [
  [["text-[#1f6cc2]", "export "], ["text-[#b4235a]", "const "], ["text-[#0f7b54]", "orders"], ["text-ink-2", " = router({"]],
  [["text-ink-2", "  list: "], ["text-[#b4235a]", "async "], ["text-ink-2", "(ctx) "], ["text-[#0f7b54]", "=>"], ["text-ink-2", " {"]],
  [["text-ink-2", "    "], ["text-[#b4235a]", "return "], ["text-ink-2", "db.orders."], ["text-[#1f6cc2]", "findMany"], ["text-ink-2", "({"]],
  [["text-ink-2", "      where: { team: ctx.team },"]],
  [["text-ink-2", "    });"]],
  [["text-ink-2", "  },"]],
  [["text-ink-2", "});"]],
];
const CODE_LEN = CODE.reduce((n, l) => n + l.reduce((m, t) => m + t[1].length, 0), 0);

const CodeVisual = () => {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const [chars, setChars] = useState(CODE_LEN);
  const [phase, setPhase] = useState<"typing" | "deploying" | "live">("live");

  useEffect(() => {
    if (reduced || !inView) { setChars(CODE_LEN); setPhase("live"); return; }
    let c = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (c < CODE_LEN) {
        setChars(c); setPhase("typing");
        c += 2;
        t = setTimeout(tick, 22);
      } else {
        setChars(CODE_LEN);
        setPhase("deploying");
        t = setTimeout(() => {
          setPhase("live");
          t = setTimeout(() => { c = 0; tick(); }, 1800);
        }, 1100);
      }
    };
    tick();
    return () => clearTimeout(t);
  }, [inView, reduced]);

  let left = chars;
  return (
    <div ref={ref} className="mt-8 flex-1 flex flex-col relative rounded-2xl bg-white border border-line overflow-hidden shadow-[0_12px_30px_-18px_rgba(16,24,40,0.3)]" aria-hidden="true">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-line bg-[#f8fafc]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-[10px] text-muted">orders.ts</span>
        <GitBranch size={12} className="text-muted" />
      </div>
      <div className="flex-1 px-4 py-4 font-mono text-[11.5px] leading-[1.9] min-h-[170px]">
        {CODE.map((line, li) => {
          const lineLen = line.reduce((m, t) => m + t[1].length, 0);
          const show = Math.max(0, Math.min(lineLen, left));
          const isCaretLine = phase === "typing" && left >= 0 && left <= lineLen;
          left -= lineLen;
          let rem = show;
          return (
            <div key={li} className="flex gap-4 whitespace-pre">
              <span className="text-[#b6bfcc] w-4 text-right select-none">{li + 1}</span>
              <span>
                {line.map(([cls, txt], ti) => {
                  const part = txt.slice(0, Math.max(0, rem));
                  rem -= txt.length;
                  return <span key={ti} className={cls}>{part}</span>;
                })}
                {isCaretLine && <span className="caret" />}
              </span>
            </div>
          );
        })}
      </div>
      <div className="px-4 pb-3 font-mono text-[10.5px] leading-[1.9] text-muted min-h-[64px]">
        {[
          ["Type check", phase !== "typing"],
          ["Tests passed", phase !== "typing"],
          ["Build and release", phase === "live"],
        ].map(([label, done], i) => (
          <div key={label as string} className={`flex items-center gap-2 transition-all duration-300 ${phase === "typing" ? "opacity-0" : "opacity-100"}`} style={{ transitionDelay: `${i * 180}ms` }}>
            <span className="text-[#b6bfcc]">$</span>
            {done ? <Check size={11} strokeWidth={3} className="text-ok" /> : <Loader2 size={11} className="text-accent animate-spin" />}
            <span className={done ? "text-ink-2" : ""}>{label as string}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 px-4 py-2.5 border-t border-line bg-[#f8fafc] font-mono text-[10.5px]">
        {phase === "live" ? (
          <><span className="live-dot" /><span className="text-ink-2">Deployed to production</span><Rocket size={12} className="ml-auto text-accent" /></>
        ) : phase === "deploying" ? (
          <><Loader2 size={12} className="text-accent animate-spin" /><span className="text-ink-2">Running tests and deploying…</span></>
        ) : (
          <><span className="w-[7px] h-[7px] rounded-full bg-[#febc2e]" /><span className="text-muted">Writing code…</span></>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 3. Autonomous Support Agent: the conversation plays out               */
/* ------------------------------------------------------------------ */
const ChatVisual = () => {
  const [ref, inView] = useInView<HTMLDivElement>();
  // 0 m1 · 1 m2 · 2 typing · 3 m3 · 4 m4 · 5-6 hold
  const step = useStepLoop(7, 1000, inView, 6);
  const [drafts, setDrafts] = useState(12);

  useEffect(() => {
    if (step !== 3) return;
    let n = 0;
    setDrafts(0);
    const t = setInterval(() => { n += 1; setDrafts(n); if (n >= 12) clearInterval(t); }, 45);
    return () => clearInterval(t);
  }, [step]);

  const shown = (i: number) => (step >= i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2");
  const BotAvatar = () => <IconTile size={28} className="rounded-lg"><Bot size={14} strokeWidth={1.75} /></IconTile>;
  const UserAvatar = () => (
    <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#e7eef8] to-[#d5e2f3] border border-[#cddaea] text-[9px] font-semibold text-accent-deep flex items-center justify-center flex-none">You</span>
  );

  return (
    <div ref={ref} className="space-y-3" aria-hidden="true">
      <div className={`flex items-start gap-2 transition-all duration-500 ${shown(0)}`}>
        <BotAvatar />
        <div className="bg-[#f3f6fa] p-3 rounded-2xl rounded-tl-sm text-[11px] text-ink-2 border border-line">
          Welcome back. Should I begin triaging the pending support tickets?
        </div>
      </div>
      <div className={`flex items-start gap-2 flex-row-reverse transition-all duration-500 ${shown(1)}`}>
        <UserAvatar />
        <div className="bg-accent p-3 rounded-2xl rounded-tr-sm text-[11px] text-white">
          Yes, prioritize high-revenue accounts first.
        </div>
      </div>
      <div className="relative">
        <div className={`absolute flex items-start gap-2 transition-opacity duration-300 ${step === 2 ? "opacity-100" : "opacity-0"}`}>
          <BotAvatar />
          <div className="bg-[#f3f6fa] px-3 py-3 rounded-2xl rounded-tl-sm border border-line flex gap-1">
            <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
          </div>
        </div>
        <div className={`flex items-start gap-2 transition-all duration-500 ${shown(3)}`}>
          <BotAvatar />
          <div className="bg-[#f3f6fa] p-3 rounded-2xl rounded-tl-sm text-[11px] text-ink-2 border border-line">
            Processing. {drafts} responses drafted based on v2 docs. Ready for review.
            <div className="mt-2 h-1 rounded-full bg-[#e2e8f0] overflow-hidden">
              <div className="h-full bg-ok transition-[width] duration-100" style={{ width: `${(drafts / 12) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
      <div className={`flex items-start gap-2 flex-row-reverse transition-all duration-500 ${shown(4)}`}>
        <UserAvatar />
        <div className="bg-accent p-3 rounded-2xl rounded-tr-sm text-[11px] text-white">
          Excellent. Send them over for a final check.
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 4. Technical Strategy: audit, then strategy, then a roadmap           */
/* ------------------------------------------------------------------ */
const STAGES = [
  { Icon: ScanSearch, label: "Audit", status: "Reviewing your architecture" },
  { Icon: Compass, label: "Strategy", status: "Choosing the right approach" },
  { Icon: Milestone, label: "Roadmap", status: "Roadmap ready to build" },
];

const StrategyVisual = () => {
  const [ref, inView] = useInView<HTMLDivElement>();
  const step = useStepLoop(4, 1000, inView, 2);
  const at = Math.min(step, 2);
  return (
    <div ref={ref} className="well relative flex-1 mt-4 p-5 flex flex-col justify-center gap-6 min-h-[170px]" aria-hidden="true">
      <div className="relative flex items-start justify-between px-2">
        <div className="absolute top-5 left-8 right-8 h-[2px] bg-[#dfe5ee] rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-accent-bright to-accent transition-[width] duration-700 ease-out" style={{ width: `${(at / 2) * 100}%` }} />
        </div>
        {STAGES.map(({ Icon, label }, i) => {
          const done = i < at;
          const active = i === at;
          return (
            <div key={label} className="relative z-10 flex flex-col items-center gap-2 w-16">
              <IconTile size={40} accent={active} className={`transition-all duration-500 ${active ? "scale-110" : ""}`}>
                {done ? <Check size={16} strokeWidth={2.5} className="text-ok" /> : <Icon size={17} strokeWidth={1.75} className={active ? "" : "text-muted"} />}
              </IconTile>
              <span className={`text-[10px] font-mono uppercase tracking-wider transition-colors ${active ? "text-accent font-semibold" : "text-muted"}`}>{label}</span>
            </div>
          );
        })}
      </div>
      <div className="mx-auto flex items-center gap-2 rounded-full bg-white border border-line px-3 py-1.5 text-[10.5px] text-ink-2 shadow-sm">
        <span className={`w-1.5 h-1.5 rounded-full ${at === 2 ? "bg-ok" : "bg-accent animate-pulse"}`} />
        <span key={at}>{STAGES[at].status}</span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 5. Data & workflow automation: sources → pipeline → destinations      */
/* ------------------------------------------------------------------ */
const SOURCES = [
  { icon: "postgres", label: "PostgreSQL", y: 70 },
  { icon: "google-sheets", label: "Google Sheets", y: 150 },
  { icon: "salesforce", label: "Salesforce", y: 230 },
];
const DESTS = [
  { icon: "googlebigquery", label: "BigQuery", y: 105 },
  { icon: "slack", label: "Slack", y: 195 },
];

const DataPipelineVisual = () => {
  const reduced = usePrefersReducedMotion();
  const inD = (y: number) => `M86 ${y} C 140 ${y}, 140 150, 176 150`;
  const outD = (y: number) => `M224 150 C 262 150, 262 ${y}, 314 ${y}`;
  return (
    <div className="well relative w-full max-w-[460px] mx-auto aspect-[400/300]" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" fill="none">
        <defs>
          <linearGradient id="dp-flow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2a8fd4" stopOpacity="0" />
            <stop offset="1" stopColor="#1f6cc2" />
          </linearGradient>
        </defs>
        {SOURCES.map((s) => <path key={s.y} d={inD(s.y)} stroke="#d3dbe7" strokeWidth="1.5" />)}
        {DESTS.map((s) => <path key={s.y} d={outD(s.y)} stroke="#d3dbe7" strokeWidth="1.5" />)}
        {!reduced && SOURCES.map((s, i) => (
          <path key={`f${s.y}`} d={inD(s.y)} pathLength={1} stroke="url(#dp-flow)" strokeWidth="2.5" strokeLinecap="round"
                strokeDasharray="0.25 1" className="dp-flow" style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
        {!reduced && DESTS.map((s, i) => (
          <path key={`o${s.y}`} d={outD(s.y)} pathLength={1} stroke="url(#dp-flow)" strokeWidth="2.5" strokeLinecap="round"
                strokeDasharray="0.25 1" className="dp-flow" style={{ animationDelay: `${1.4 + i * 0.35}s` }} />
        ))}
      </svg>
      <style>{`
        @keyframes dp-flow { 0% { stroke-dashoffset: .25; opacity: 0 } 10% { opacity: 1 } 45% { stroke-dashoffset: -1; opacity: 1 } 46%, 100% { stroke-dashoffset: -1; opacity: 0 } }
        .dp-flow { animation: dp-flow 3s ease-in-out infinite; stroke-dashoffset: .25; opacity: 0 }
      `}</style>

      {SOURCES.map((s) => (
        <div key={s.y} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "14%", top: `${(s.y / 300) * 100}%` }}>
          <ToolIcon name={s.icon} label={s.label} size={42} />
        </div>
      ))}

      <div className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5" style={{ left: "50%", top: "50%" }}>
        <div className="relative">
          <span className="absolute -inset-3 rounded-full bg-accent/10 animate-pulse" />
          <IconTile accent size={58} className="relative rounded-2xl"><Combine size={24} strokeWidth={1.75} /></IconTile>
        </div>
      </div>
      <span className="absolute -translate-x-1/2 font-mono text-[9px] sm:text-[10px] text-ink-2 whitespace-nowrap" style={{ left: "50%", top: "64%" }}>Clean · Merge</span>

      {DESTS.map((s) => (
        <div key={s.y} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "84%", top: `${(s.y / 300) * 100}%` }}>
          <ToolIcon name={s.icon} label={s.label} size={42} />
        </div>
      ))}

      <div className="absolute left-1/2 -translate-x-1/2 bottom-3 flex items-center gap-2 rounded-full bg-white border border-line px-3 py-1 text-[10px] font-mono text-ink-2 shadow-sm whitespace-nowrap">
        <span className="live-dot" /> Synced just now
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 6. Consultation: an open slot gets picked                             */
/* ------------------------------------------------------------------ */
const SLOTS = ["Tue 10:00", "Wed 14:30", "Thu 09:00", "Fri 16:00"];
const SlotsVisual = () => {
  const [ref, inView] = useInView<HTMLDivElement>();
  const step = useStepLoop(SLOTS.length, 1400, inView, 1);
  return (
    <div ref={ref} className="mt-8 w-full max-w-sm" aria-hidden="true">
      <div className="flex items-center justify-center gap-2 mb-3 text-[11px] text-muted font-mono">
        <CalendarClock size={13} className="text-accent" /> Pick a 20–30 min slot
      </div>
      <div className="grid grid-cols-2 gap-2">
        {SLOTS.map((s, i) => (
          <div key={s} className={`relative rounded-lg border px-3 py-2 text-[12px] font-mono transition-all duration-300 ${i === step ? "border-accent bg-accent-soft text-accent shadow-[0_6px_16px_-10px_rgba(31,108,194,0.7)]" : "border-line bg-white text-ink-2"}`}>
            {s}
            <span className={`absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-accent text-white flex items-center justify-center transition-all duration-300 ${i === step ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}>
              <Check size={10} strokeWidth={3} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */

export const Expertise = () => {
  return (
    <section id="service" className="feature-section py-24 bg-paper">
      <div className="container max-w-[1260px] mx-auto px-6">

        <motion.div
          className="flex flex-col items-center mb-20 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="pre-title-line" />
            <ShinyText text="EXPERTISE & CAPABILITIES" speed={4} color="#4b5565" shineColor="#2a8fd4" className="font-mono text-[11px] tracking-[0.25em] uppercase font-medium" />
            <div className="pre-title-line" />
          </div>
          <h2 className="heading-ink text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight pb-1">
            Custom Software & AI Engineering
          </h2>
        </motion.div>

        <div className="flex flex-col gap-8">

          {/* TOP GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
            <div className="frame">
              <Spotlight className="frame-inner p-6 sm:p-10 flex flex-col justify-between" spotlightColor={SPOT}>
                <div className="flex flex-col gap-6 relative z-10">
                  <div>
                    <h3 className="text-2xl text-ink font-medium mb-2">Process Automation</h3>
                    <p className="text-muted max-w-sm">We design intelligent systems that automate complex business processes and ensure smooth, error-free operations.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Point>Workflow mapping</Point>
                    <Point>Real-time system integration</Point>
                  </div>
                </div>
                <div className="mt-10">
                  <ProcessAutomationVisual />
                </div>
              </Spotlight>
            </div>

            <div className="frame">
              <Spotlight className="frame-inner p-6 sm:p-10 flex flex-col justify-between" spotlightColor={SPOT}>
                <div>
                  <h3 className="text-2xl text-ink font-medium mb-2">Bespoke Software</h3>
                  <p className="text-muted">We build modern, scalable web and mobile applications tailored to your specific business needs and user requirements.</p>
                </div>
                <CodeVisual />
              </Spotlight>
            </div>
          </div>

          {/* MIDDLE GRID */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_0.6fr_1fr] gap-6">
            <div className="frame">
              <Spotlight className="frame-inner p-6 sm:p-8" spotlightColor={SPOT}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-xl text-ink font-medium">Autonomous Support Agent</h3>
                  <span className="flex items-center gap-1.5 text-[10px] font-mono text-ok-ink"><span className="live-dot" />Online</span>
                </div>
                <ChatVisual />
              </Spotlight>
            </div>

            <div className="flex flex-col gap-6">
              <div className="frame flex-1">
                <Spotlight className="frame-inner flex flex-col items-center justify-center text-center p-8" spotlightColor={SPOT}>
                  <div className="flex -space-x-3 mb-4">
                    {[
                      { code: "ae", name: "UAE" },
                      { code: "gb", name: "UK" },
                      { code: "lk", name: "Sri Lanka" },
                      { code: "au", name: "Australia" },
                    ].map((flag) => (
                      <img
                        key={flag.code}
                        src={`https://flagcdn.com/w80/${flag.code}.png`}
                        className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                        alt={flag.name}
                        width="40"
                        height="40"
                        loading="lazy"
                      />
                    ))}
                  </div>
                  <span className="text-3xl font-medium text-ink mb-1">
                    <Counter target={15} />+
                  </span>
                  <span className="text-[10px] font-mono text-muted uppercase tracking-[0.2em]">Countries Reached</span>
                </Spotlight>
              </div>

              <div className="frame flex-1">
                <Spotlight className="frame-inner flex flex-col items-center justify-center text-center p-8" spotlightColor={SPOT}>
                  <span className="text-3xl font-medium text-ink mb-1">
                    <Counter target={99} />%
                  </span>
                  <span className="text-[10px] font-mono text-muted uppercase tracking-[0.2em]">Client Satisfaction Rate</span>
                </Spotlight>
              </div>
            </div>

            <div className="frame">
              <Spotlight className="frame-inner p-6 sm:p-8 flex flex-col justify-between" spotlightColor={SPOT}>
                <div className="mb-2">
                  <h3 className="text-xl text-ink font-medium mb-2">Technical Strategy</h3>
                  <p className="text-muted text-[13px]">We guide organizations through digital transformation, from architectural audits to AI implementation roadmaps.</p>
                </div>
                <StrategyVisual />
              </Spotlight>
            </div>
          </div>

          {/* BOTTOM GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">
            <div className="frame">
              <Spotlight className="frame-inner" spotlightColor={SPOT}>
                <div className="flex flex-col lg:flex-row justify-between gap-10 p-6 sm:p-10 h-full relative">
                  <div className="flex flex-col gap-6 relative z-10 lg:w-[40%]">
                    <div>
                      <h3 className="text-[32px] text-ink font-medium leading-tight mb-4">Data & Workflow Automation</h3>
                      <p className="text-muted text-[15px] leading-relaxed">We unify data across your ecosystem to power intelligent workflows that move information automatically and accurately.</p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Point>Data pipeline setup</Point>
                      <Point>Cross-platform automation</Point>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center">
                    <DataPipelineVisual />
                  </div>
                </div>
              </Spotlight>
            </div>

            <div className="frame">
              <Spotlight className="frame-inner bg-[radial-gradient(ellipse_at_top,#eaf3fc,transparent_70%)]" spotlightColor={SPOT}>
                <div className="p-6 sm:p-10 flex flex-col justify-center items-center text-center h-full">
                  <h3 className="text-[32px] sm:text-[38px] text-ink font-medium leading-[1.1] tracking-tight">Need a Bespoke<br />Software Solution?</h3>
                  <SlotsVisual />
                  <div className="mt-8 flex flex-col items-center gap-4 w-full">
                    <PrimaryLink href="#ready-to-start" className="w-full max-w-sm">Schedule a Consultation</PrimaryLink>
                    <div className="text-[12px] text-muted">Only 20–30 min. Friendly chat, no pressure.</div>
                  </div>
                </div>
              </Spotlight>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
