import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "preact/hooks";
import {
  ArrowUp, Paperclip, Plus, Mic, Target, PlugZap, Handshake, Rocket, Sparkles, ServerCog, BellRing, Cloud,
  BookOpenText, Bot, UsersRound, Link2, Combine, Send,
} from "lucide-react";
import ShinyText from "./reactbits/ShinyText";
import Spotlight from "./reactbits/Spotlight";
import { IconTile, ToolIcon, useInView, usePrefersReducedMotion } from "./ui";

const features = [
  { Icon: Target, title: "Custom Strategies", desc: "Tailored solutions that align with your goals, not one-size-fits-all templates." },
  { Icon: PlugZap, title: "Seamless Integration", desc: "We connect AI with your tools, data, and workflows for instant adoption." },
  { Icon: Handshake, title: "Human + AI Approach", desc: "Balanced solutions that combine automation with real oversight." },
  { Icon: Rocket, title: "End-to-End Delivery", desc: "From idea to deployment, we handle strategy, development, and optimization." },
];

type Tool = { icon: string; label: string };
type Scenario = {
  chip: string;
  prompt: string;
  plan: { Icon: typeof Target; text: string }[];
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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="z-10 w-full max-w-[650px] p-5 sm:p-6 rounded-[24px] bg-white/90 backdrop-blur-sm border border-line shadow-[0_0_0_6px_#eef1f5,0_24px_60px_-30px_rgba(16,24,40,0.35)]"
      >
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
                className="w-full resize-none bg-transparent text-[15px] text-ink leading-relaxed placeholder:text-muted/70 focus:outline-none"
              />
            </label>
          ) : !showingAnswer ? (
            <button type="button" onClick={() => { setUserMode(true); setDraft(""); }}
                    className="block w-full text-left text-[15px] text-ink-2 leading-relaxed cursor-text focus-visible:outline-none"
                    aria-label="Write your own question">
              <span aria-hidden="true">{promptText}</span>
              {phase === "typing" && <span className="caret" aria-hidden="true" />}
              {phase === "thinking" && (
                <span className="mt-5 flex items-center gap-2 text-[12px] text-muted" aria-hidden="true">
                  <Sparkles size={14} className="text-accent animate-pulse" /> CritiCo is drafting a plan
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
                        className={`flex items-center gap-3 text-[13px] text-ink-2 transition-all duration-500 ${i < planShown ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}>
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
              className={`w-11 h-11 rounded-full flex items-center justify-center text-white bg-gradient-to-b from-[#2a86d0] to-[#1f62b8] shadow-[0_8px_18px_-8px_rgba(31,98,184,0.8)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 ${phase === "thinking" && !userMode ? "scale-90" : ""}`}
            >
              <ArrowUp size={17} strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stack bar: the tools this answer would use */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="z-0 w-full max-w-[460px] px-5 py-3.5 rounded-b-[24px] bg-white/70 backdrop-blur-md border border-line border-t-0 -mt-[1px] shadow-[0_5px_0_6px_#eef1f5]"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="text-[11px] font-mono text-muted uppercase tracking-wider">We plug into your stack:</div>
          <div className="flex items-center gap-1.5" key={idx}>
            {scenario.tools.map((t, i) => (
              <motion.span key={t.icon} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <ToolIcon name={t.icon} label={t.label} size={28} className="rounded-lg" />
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Suggested questions */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.chip}
            type="button"
            onClick={() => pick(i)}
            aria-pressed={!userMode && i === idx}
            className={`min-h-[44px] px-4 rounded-full border text-[13px] transition-all duration-200 hover:-translate-y-0.5 ${!userMode && i === idx ? "bg-accent-soft border-[#b9d3ef] text-accent" : "bg-white border-line text-ink-2 hover:border-[#c7d7ec]"}`}
          >
            {s.chip}
          </button>
        ))}
        <button
          type="button"
          onClick={() => { setUserMode(true); setDraft(""); }}
          aria-pressed={userMode}
          className={`min-h-[44px] px-4 rounded-full border text-[13px] transition-all duration-200 hover:-translate-y-0.5 ${userMode ? "bg-accent-soft border-[#b9d3ef] text-accent" : "bg-white border-dashed border-line-strong text-muted hover:text-ink-2"}`}
        >
          Ask your own
        </button>
      </div>
    </div>
  );
};

export const WhyChoose = () => {
  return (
    <section id="why-choose" className="choose-section py-24 bg-paper relative overflow-hidden">
      <div className="container max-w-[1260px] mx-auto px-6">

        <motion.div
          className="flex flex-col items-center text-center gap-6 mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pre-title-wrap flex items-center gap-4">
            <div className="pre-title-line" />
            <ShinyText text="WHY CHOOSE US" speed={4} color="#5d6678" shineColor="#2a8fd4" className="font-mono text-[11px] tracking-[0.3em] uppercase" />
            <div className="pre-title-line" />
          </div>
          <h2 className="heading-ink text-4xl md:text-5xl font-medium tracking-tight max-w-3xl pb-1">
            High-Performance Software & Intelligent Systems
          </h2>
          <p className="text-muted text-lg max-w-2xl leading-relaxed">
            We're a team of software architects, engineers, and AI strategists building the digital infrastructure that moves modern companies forward.
          </p>
        </motion.div>

        <div className="relative flex flex-col items-center justify-center mb-24 min-h-[460px]">
          <div className="absolute inset-0 pointer-events-none [background-image:radial-gradient(circle_at_1px_1px,#d5dce6_1px,transparent_0)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_55%_60%_at_50%_45%,#000_20%,transparent_75%)]" aria-hidden="true" />
          <div className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full bg-[radial-gradient(closest-side,rgba(42,143,212,0.14),transparent)] pointer-events-none" aria-hidden="true" />
          <Composer />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <Spotlight
                className="h-full flex flex-col items-center text-center gap-5 p-8 rounded-[20px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#c7d7ec] group-hover:shadow-[0_18px_40px_-24px_rgba(16,24,40,0.3)]"
                spotlightColor="rgba(42,143,212,0.07)"
              >
                <IconTile size={52} className="rounded-2xl transition-transform duration-300 group-hover:scale-105">
                  <Icon size={22} strokeWidth={1.6} />
                </IconTile>
                <h3 className="text-xl font-medium text-ink">{title}</h3>
                <p className="text-[14px] text-muted leading-relaxed max-w-[220px]">{desc}</p>
              </Spotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
