import { useState } from "preact/hooks";
import { CheckCircle2, Clock, Mail, Phone } from "lucide-react";
import { CONTACT } from "../content";
import { Container, SectionLabel } from "./ui";

type FormState = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full rounded-lg border border-line-strong bg-surface px-4 text-[15px] text-ink placeholder:text-ink-3 transition-colors duration-150 ease-out hover:border-ink-3 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 disabled:opacity-60";

const Field = ({ label, id, children }: { label: string; id: string; children: preact.ComponentChildren }) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="text-sm font-medium text-ink">
      {label}
    </label>
    {children}
  </div>
);

export const CTAReady = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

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
      const data = (await res.json()) as { success?: boolean; error?: string };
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

  const loading = state === "loading";

  return (
    <section id="ready-to-start" className="border-t border-line bg-surface py-24 md:py-32">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <SectionLabel index="07">Contact</SectionLabel>
            <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-ink md:text-[40px]">
              Ready to start your next project?
            </h2>
            <p className="text-[17px] leading-7 text-ink-2">
              Tell us what you're building. We reply within one business day, with no jargon and no pressure.
            </p>
          </div>
          <ul className="flex flex-col gap-3 text-[15px] text-ink-2">
            <li className="flex items-center gap-3">
              <Mail size={18} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-ink">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
              <a href={CONTACT.phoneHref} className="tabular hover:text-ink">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={18} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />A 20 to 30 minute call follows
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-paper p-6 md:p-8">
          {state === "success" ? (
            <div className="flex animate-fade flex-col items-start gap-4 py-8" role="status">
              <CheckCircle2 size={28} strokeWidth={1.5} className="text-positive" aria-hidden="true" />
              <h3 className="text-2xl font-medium text-ink">Message received</h3>
              <p className="text-[15px] leading-7 text-ink-2">
                We'll get back to you within one business day. Check your inbox for a confirmation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Name" id="contact-name">
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onInput={(e) => setName((e.target as HTMLInputElement).value)}
                    required
                    disabled={loading}
                    className={`${inputClass} h-11`}
                  />
                </Field>
                <Field label="Email" id="contact-email">
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onInput={(e) => setEmail((e.target as HTMLInputElement).value)}
                    required
                    disabled={loading}
                    className={`${inputClass} h-11`}
                  />
                </Field>
              </div>
              <Field label="About your project" id="contact-message">
                <textarea
                  id="contact-message"
                  value={message}
                  onInput={(e) => setMessage((e.target as HTMLTextAreaElement).value)}
                  required
                  rows={5}
                  disabled={loading}
                  placeholder="What are you building, and what's the challenge?"
                  className={`${inputClass} resize-none py-3 leading-6`}
                />
              </Field>

              {state === "error" && (
                <p className="text-sm text-negative" role="alert">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-[15px] font-medium text-white transition-[background-color,transform] duration-150 ease-out hover:bg-accent-hover active:scale-[0.98] disabled:opacity-70"
                >
                  {loading ? "Sending…" : "Send message"}
                </button>
                <p className="text-xs text-ink-3">
                  See our{" "}
                  <a href="/privacy-policy" className="underline underline-offset-2 hover:text-ink">
                    privacy policy
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
};
