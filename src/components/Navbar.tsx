import { useEffect, useState } from "preact/hooks";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button, Container } from "./ui";

const links = [
  { name: "Services", id: "service" },
  { name: "Why us", id: "why-choose" },
  { name: "Process", id: "process" },
  { name: "Stack", id: "tech" },
  { name: "Work", id: "case" },
  { name: "FAQ", id: "faq" },
];

export const Navbar = ({ onHome = true }: { onHome?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const prefix = onHome ? "" : "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [onHome]);

  return (
    <header
      className={`sticky top-0 z-[100] border-b transition-colors duration-200 ease-out ${
        scrolled || open ? "border-line bg-paper/95 backdrop-blur-sm" : "border-transparent bg-paper"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href={onHome ? "#main" : "/"} className="-ml-1 flex items-center rounded-md p-1 text-ink" aria-label="CritiCo home">
          <Logo className="h-7 w-auto" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`${prefix}#${l.id}`}
              className={`rounded-md px-3 py-2 text-sm transition-colors duration-150 ease-out ${
                active === l.id ? "bg-raised text-ink" : "text-ink-2 hover:bg-raised hover:text-ink"
              }`}
            >
              {l.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href={`${prefix}#ready-to-start`} size="sm" className="hidden sm:inline-flex">
            Start a project
          </Button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="animate-fade border-t border-line bg-paper lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a
                key={l.id}
                href={`${prefix}#${l.id}`}
                onClick={() => setOpen(false)}
                className="flex h-11 items-center rounded-lg px-3 text-[15px] text-ink-2 hover:bg-raised hover:text-ink"
              >
                {l.name}
              </a>
            ))}
            <Button href={`${prefix}#ready-to-start`} className="mt-2 sm:hidden">
              Start a project
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
};
