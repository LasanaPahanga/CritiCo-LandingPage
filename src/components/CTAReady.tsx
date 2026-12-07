import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "preact/hooks";
import { ArrowUpRight, CheckCircle } from "lucide-react";

const field = "w-full bg-white border border-line rounded-xl py-3.5 px-5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10 transition disabled:opacity-60";
const label = "block text-[12px] font-medium text-ink-2 mb-1.5 text-left";
import DecryptedText from "./reactbits/DecryptedText";
import ShinyText from "./reactbits/ShinyText";

type FormState = "idle" | "loading" | "success" | "error";

export const CTAReady = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // The "Why choose us" composer sends its question here
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      if (typeof text === "string") { setMessage(text); setState((st) => (st === "success" ? st : "idle")); }
    };
    window.addEventListener("critico:prefill", onPrefill);
    return () => window.removeEventListener("critico:prefill", onPrefill);
  }, []);

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json() as { success?: boolean; error?: string };

      if (!res.ok || !data.success) {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setState("error");
      } else {
        setState("success");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setState("error");
    }
  };

  return (
    <section id="ready-to-start" className="split-cta-section relative flex flex-col items-center justify-center py-[8rem] overflow-hidden bg-paper">

      {/* Light ground: a soft blue light behind the form */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 [background-image:linear-gradient(#e3e8f0_1px,transparent_1px),linear-gradient(90deg,#e3e8f0_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_50%_55%_at_50%_50%,#000_10%,transparent_75%)] opacity-60"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_50%_45%,rgba(42,143,212,0.14),transparent_70%)]"></div>
      </div>

      {/* Content */}
      <div className="split-cta-content relative z-10 w-full max-w-[620px] px-6">
        <AnimatePresence mode="wait">
          {state === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-6 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#e7f6ee] border border-[#bfe3cd] flex items-center justify-center">
                <CheckCircle size={28} className="text-ok" />
              </div>
              <h2 className="text-4xl md:text-5xl font-medium leading-[1.2]">
                <ShinyText text="Message received." speed={3} color="#0d1424" shineColor="#2a8fd4" className="text-4xl md:text-5xl font-medium" />
              </h2>
              <p className="text-muted text-lg leading-[1.4]">
                We'll be back in touch within 1 business day. Check your inbox for a confirmation.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-8"
            >
              {/* Heading */}
              <motion.div
                className="flex flex-col gap-3 items-center text-center"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="text-4xl md:text-5xl font-medium leading-[1.2] max-w-[420px] text-ink text-center">
                  <DecryptedText
                    text="Ready to Start Your Next Big Project?"
                    animateOn="view"
                    sequential={true}
                    revealDirection="start"
                    speed={22}
                    className="text-ink"
                    encryptedClassName="text-accent/60"
                    parentClassName="justify-center flex-wrap"
                  />
                </h2>
                <p className="text-muted text-[1.125rem] leading-[1.3] max-w-[500px]">
                  Tell us what you're building. We'll reply within 1 business day — no jargon, no pressure.
                </p>
              </motion.div>

              {/* Contact Form */}
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="w-full flex flex-col gap-4 p-5 sm:p-6 rounded-[20px] bg-white/80 backdrop-blur border border-line shadow-[0_0_0_6px_#eef1f5,0_24px_60px_-30px_rgba(16,24,40,0.3)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block"><span className={label}>Name</span><input
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onInput={(e) => setName((e.target as HTMLInputElement).value)}
                    required
                    disabled={state === "loading"}
                    placeholder="Your name"
                    className={field}
                  /></label>
                  <label className="block"><span className={label}>Email</span><input
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onInput={(e) => setEmail((e.target as HTMLInputElement).value)}
                    required
                    disabled={state === "loading"}
                    placeholder="Email address"
                    className={field}
                  /></label>
                </div>
                <label className="block"><span className={label}>Project details</span><textarea
                  name="message"
                  value={message}
                  onInput={(e) => setMessage((e.target as HTMLTextAreaElement).value)}
                  required
                  rows={4}
                  disabled={state === "loading"}
                  placeholder="Tell us about your project — what are you building and what's the challenge?"
                  className={`${field} resize-none`}
                /></label>

                <p role="status" className={state === "error" ? "text-[13px] text-signal pl-1" : "sr-only"}>
                  {state === "loading" ? "Sending your message…" : state === "error" ? errorMsg : ""}
                </p>

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="btn-primary w-full disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {state === "loading" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span className="relative z-10">Sending...</span>
                    </>
                  ) : (
                    <>
                      <span className="btn-arrow"><ArrowUpRight size={14} /></span>
                      <span className="relative z-10">Send Message</span>
                    </>
                  )}
                </button>

                <p className="font-mono text-[10px] text-muted uppercase tracking-widest text-center">
                  20–30 min call to follow. No pressure.
                </p>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
