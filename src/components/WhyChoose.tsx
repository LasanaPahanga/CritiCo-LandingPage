import { useEffect, useRef, useState } from "preact/hooks";
import {
  ArrowUp, Paperclip, Plus, Mic, KeyRound, FileText, Milestone, UserCheck, ServerCog, BellRing, Cloud,
  BookOpenText, Bot, UsersRound, Link2, Combine, Send,
} from "lucide-react";
import { IconTile, SectionLabel, ToolIcon, useInView, usePrefersReducedMotion } from "./ui";

// The studio's own terms of work
const features = [
  { Icon: KeyRound, title: "You own everything", desc: "Domain, hosting, code and every login are in your name from day one." },
  { Icon: FileText, title: "Fixed price, written scope", desc: "Anything extra is quoted in writing before work starts." },
  { Icon: Milestone, title: "Pay as you see progress", desc: "Payments are tied to milestones you can click through." },
  { Icon: UserCheck, title: "AI that a person checks", desc: "We test it on your real customer questions, and a person reviews it." },
];

type Tool = { icon: string; label: string };
type Scenario = {
  chip: string;
  prompt: string;
  plan: { Icon: typeof KeyRound; text: string }[];
  tools: Tool[];
};

const SCENARIOS: Scenario[] = [
  {
    chip: "Automate follow-ups",
    prompt: "How can we build a scalable platform that handles our unique business logic and automates follow-ups?",
    plan: [
      { Icon: ServerCog, text: "Model your business rules in a custom backend" },
      { Icon: BellRing, text: "Trigger follow-ups from real customer events" },
      { Icon: Cloud, text: "Run it on managed cloud that scales with you" },
    ],
    tools: [
      { icon: "si-hubspot", label: "HubSpot" },
      { icon: "gmail", label: "Gmail" },
      { icon: "postgres", label: "PostgreSQL" },
      { icon: "aws", label: "AWS" },
    ],
  },
  {
    chip: "AI support agent",
    prompt: "Can an AI agent answer our support tickets using our own docs and past replies?",
    plan: [
      { Icon: BookOpenText, text: "Index your docs and resolved tickets" },
      { Icon: Bot, text: "Draft accurate replies with an AI agent" },
      { Icon: UsersRound, text: "Hand edge cases to your team for review" },
    ],
    tools: [
      { icon: "notion", label: "Notion" },
      { icon: "openai", label: "OpenAI" },
      { icon: "anthropic", label: "Anthropic" },
      { icon: "intercom", label: "Intercom" },
    ],
  },
  {
    chip: "Stop copying spreadsheets",
    prompt: "We copy data between spreadsheets and our CRM every week. Can that run on its own?",
    plan: [
      { Icon: Link2, text: "Connect your sheets, CRM and database" },
      { Icon: Combine, text: "Clean and merge the data on a schedule" },
      { Icon: Send, text: "Post the weekly report to your team" },
    ],
    tools: [
      { icon: "google-sheets", label: "Google Sheets" },
      { icon: "salesforce", label: "Salesforce" },
      { icon: "n8n", label: "n8n" },
      { icon: "slack", label: "Slack" },
    ],
  },
];

type Phase = "typing" | "thinking" | "answer";

const Composer = () => {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(SCENARIOS[0].prompt.length);
  const [phase, setPhase] = useState<Phase>("typing");
  const [planShown, setPlanShown] = useState(0);
  const [paused, setPaused] = useState(false);     // pointer over the card
  const [userMode, setUserMode] = useState(false); // visitor typing their own question
  const [draft, setDraft] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const scenario = SCENARIOS[idx];
  const running = inView && !reduced && !userMode;

  // The scripted loop: type → send → think → answer line by line → next question
  useEffect(() => {
    clearTimeout(timer.current);
    if (!running) {
      if (reduced && !userMode) { setTyped(scenario.prompt.length); setPhase("answer"); setPlanShown(3); }
      return;
    }
    if (paused && phase === "answer") return; // hold the answer while the pointer is on it
    const next = (fn: () => void, ms: number) => { timer.current = setTimeout(fn, ms); };

    if (phase === "typing") {
      if (typed < scenario.prompt.length) next(() => setTyped((t) => t + 1), 28);
      else next(() => setPhase("thinking"), 650);
    } else if (phase === "thinking") {
      next(() => { setPhase("answer"); setPlanShown(0); }, 900);
    } else if (planShown < 3) {
      next(() => setPlanShown((n) => n + 1), 420);
    } else {
      next(() => { setIdx((i) => (i + 1) % SCENARIOS.length); setTyped(0); setPhase("typing"); setPlanShown(0); }, 3400);
    }
    return () => clearTimeout(timer.current);
  }, [running, paused, phase, typed, planShown, idx, reduced, userMode, scenario.prompt.length]);

  const pick = (i: number) => {
    setUserMode(false);
    setIdx(i); setTyped(0); setPhase("typing"); setPlanShown(0);
  };

  const sendOwn = () => {
    const text = (userMode ? draft : scenario.prompt).trim();
    if (!text) return;
    window.dispatchEvent(new CustomEvent("critico:prefill", { detail: text }));
    document.getElementById("ready-to-start")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  const showingAnswer = !userMode && phase === "answer";
  const promptText = scenario.prompt.slice(0, typed);

  return (
    <div ref={ref} className="w-full flex flex-col items-center"
         onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* Composer */}
      <div className="z-10 w-full max-w-[650px] p-5 sm:p-6 rounded-[24px] bg-white border border-line shadow-[0_0_0_6px_#eef1f5,0_24px_60px_-30px_rgba(16,24,40,0.25)]">
        <div className="relative min-h-[300px] sm:min-h-[200px]">
          {userMode ? (
            <label className="block">
              <span className="sr-only">Describe what you want to build</span>
              <textarea
                autoFocus
                value={draft}
                onInput={(e) => setDraft((e.target as HTMLTextAreaElement).value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendOwn(); } }}
                rows={5}
                placeholder="Describe what you want to build…"
                className="w-full resize-none bg-transparent text-[15px] text-ink leading-relaxed placeholder:text-muted/70"
              />
            </label>
          ) : !showingAnswer ? (
            <button type="button" onClick={() => { setUserMode(true); setDraft(""); }}
                    className="block w-full text-left text-[15px] text-ink-2 leading-relaxed cursor-text rounded-lg"
                    aria-label="Write your own question">
              <span aria-hidden="true">{promptText}</span>
              {phase === "typing" && <span className="caret" aria-hidden="true" />}
              {phase === "thinking" && (
                <span className="mt-5 flex items-center gap-2 text-[12px] text-muted" aria-hidden="true">
                  CritiCo is drafting a plan
                  <span className="flex gap-1 ml-1"><span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" /></span>
                </span>
              )}
            </button>
          ) : (
            <div aria-live="polite">
              <div className="flex justify-end mb-4">
                <div className="max-w-[85%] bg-accent text-white text-[12px] leading-snug px-3 py-2 rounded-2xl rounded-tr-sm">{scenario.prompt}</div>
              </div>
              <div className="flex items-start gap-3">
                <img src="/assets/critico-mark.svg" alt="" width="22" height="26" className="w-[22px] h-[26px] mt-0.5 flex-none" />
                <ol className="flex flex-col gap-2 w-full">
                  {scenario.plan.map(({ Icon, text }, i) => (
                    <li key={text}
                        className={`flex items-center gap-3 text-[13px] text-ink-2 transition-[opacity,transform] duration-500 ${i < planShown ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}>
                      <IconTile size={28} className="rounded-lg"><Icon size={14} strokeWidth={1.75} /></IconTile>
                      <span><span className="font-mono text-[10px] text-muted mr-1.5">0{i + 1}</span>{text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-[#f3f5f8] border border-line flex items-center justify-center text-muted" aria-hidden="true">
              <Plus size={15} />
            </span>
            <span className="hidden sm:flex px-3 h-9 rounded-full bg-[#f3f5f8] border border-line items-center gap-2 text-muted" aria-hidden="true">
              <Paperclip size={13} />
              <span className="text-[11px] font-mono">Attach</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-[#f3f5f8] border border-line flex items-center justify-center text-muted" aria-hidden="true">
              <Mic size={15} />
            </span>
            <button
              type="button"
              onClick={sendOwn}
              aria-label="Send this question to the CritiCo team"
              className={`w-12 h-12 rounded-full flex items-center justify-center text-white bg-accent hover:bg-[#1a5fae] transition-[transform,background-color] duration-200 active:scale-95 ${phase === "thinking" && !userMode ? "scale-90" : ""}`}
            >
              <ArrowUp size={17} strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </div>

      {/* Stack bar: the tools this answer would use */}
      <div className="z-0 w-full max-w-[460px] px-5 py-3.5 rounded-b-[24px] bg-white border border-line border-t-0 -mt-[1px] shadow-[0_5px_0_6px_#eef1f5]">
        <div className="flex items-center justify-between gap-3">
          <div className="text-[13px] text-muted">Works with your tools</div>
          <div className="flex items-center gap-1.5" key={idx}>
            {scenario.tools.map((t, i) => (
              <span key={t.icon} className="rise-in" style={{ animationDelay: `${i * 80}ms` }}>
                <ToolIcon name={t.icon} label={t.label} size={28} className="rounded-lg" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Suggested questions */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.chip}
            type="button"
            onClick={() => pick(i)}
            aria-pressed={!userMode && i === idx}
            className={`min-h-[44px] px-4 rounded-full border text-[13px] transition-colors duration-200 ${!userMode && i === idx ? "bg-accent-soft border-[#b9d3ef] text-accent" : "bg-white border-line text-ink-2 hover:border-[#c7d7ec]"}`}
          >
            {s.chip}
          </button>
        ))}
        <button
          type="button"
          onClick={() => { setUserMode(true); setDraft(""); }}
          aria-pressed={userMode}
          className={`min-h-[44px] px-4 rounded-full border text-[13px] transition-colors duration-200 ${userMode ? "bg-accent-soft border-[#b9d3ef] text-accent" : "bg-white border-dashed border-line-strong text-muted hover:text-ink-2"}`}
        >
          Ask your own
        </button>
      </div>
    </div>
  );
};

export const WhyChoose = () => (
  <section id="why-choose" className="choose-section py-24 bg-paper relative overflow-hidden">
    <div className="container max-w-[1260px] mx-auto px-6">

      <div className="flex flex-col items-center text-center gap-6 mb-16">
        <SectionLabel>Why CritiCo</SectionLabel>
        <h2 className="heading-ink text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] max-w-3xl">
          Software built around how your business works
        </h2>
        <p className="text-muted text-lg max-w-2xl leading-relaxed">
          Tell us what slows your team down. We write the plan, build it in short cycles you can click through, and stay on after launch. Try one of the questions below, or ask your own.
        </p>
      </div>

      <div className="relative flex flex-col items-center justify-center mb-24 min-h-[460px]">
        <div className="absolute inset-0 pointer-events-none [background-image:radial-gradient(circle_at_1px_1px,#d5dce6_1px,transparent_0)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_55%_60%_at_50%_45%,#000_20%,transparent_75%)]" aria-hidden="true" />
        <Composer />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(({ Icon, title, desc }) => (
          <div key={title} className="h-full flex flex-col items-start gap-4 p-6 rounded-[16px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#c7d7ec]">
            <IconTile size={44}><Icon size={18} strokeWidth={1.5} /></IconTile>
            <h3 className="text-lg font-medium text-ink">{title}</h3>
            <p className="text-[14px] text-muted leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
