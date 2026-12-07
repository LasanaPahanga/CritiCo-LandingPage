import { useEffect, useState } from "preact/hooks";
import { ArrowUpRight, CheckCircle } from "lucide-react";

const field = "w-full bg-white border border-line rounded-xl py-3.5 px-5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10 transition disabled:opacity-60";
const label = "block text-[12px] font-medium text-ink-2 mb-1.5 text-left";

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
      </div>

      {/* Content */}
      <div className="split-cta-content relative z-10 w-full max-w-[620px] px-6">
          {state === "success" ? (
            <div className="rise-in flex flex-col items-center gap-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#e7f6ee] border border-[#bfe3cd] flex items-center justify-center">
                <CheckCircle size={28} className="text-ok" />
              </div>
              <h2 className="text-4xl md:text-5xl font-medium leading-[1.2] text-ink">Message received</h2>
              <p className="text-muted text-lg leading-[1.5]">
                We'll reply within one business day. Check your inbox for a confirmation.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-8">
              <div className="flex flex-col gap-4 items-center text-center">
                <h2 className="text-4xl md:text-5xl font-medium leading-[1.15] max-w-[520px] text-ink">
                  Tell us what you want to build
                </h2>
                <p className="text-muted text-[1.125rem] leading-[1.5] max-w-[500px]">
                  A website, an app, a chatbot or one workflow to automate. We reply within one business day with next steps, in plain words.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-4 p-5 sm:p-6 rounded-[20px] bg-white border border-line shadow-[0_0_0_6px_#eef1f5,0_24px_60px_-30px_rgba(16,24,40,0.25)]"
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
                  placeholder="What do you want to build, and what is slowing you down today?"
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
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                      <span>Sending</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <span className="btn-arrow" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.75} /></span>
                    </>
                  )}
                </button>

                <p className="text-[13px] text-muted text-center">
                  Or write to <a href="mailto:hello@critico.live" className="text-ink-2 underline underline-offset-4 decoration-line-strong hover:text-accent">hello@critico.live</a>
                </p>
              </form>
            </div>
          )}
      </div>
    </section>
  );
};
