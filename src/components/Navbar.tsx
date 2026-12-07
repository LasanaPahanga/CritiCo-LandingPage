import { useState, useEffect } from "preact/hooks";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight active nav link based on scroll position
  useEffect(() => {
    const sections = ["service", "why-choose", "process", "tech", "case", "faq"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-10% 0px -60% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const links = [
    { name: "Services", href: "#service", id: "service" },
    { name: "Why us", href: "#why-choose", id: "why-choose" },
    { name: "Process", href: "#process", id: "process" },
    { name: "Tools", href: "#tech", id: "tech" },
    { name: "Our work", href: "#case", id: "case" },
    { name: "FAQ", href: "#faq", id: "faq" }
  ];

  return (
    <nav className="fixed bottom-10 left-0 right-0 z-[100]" aria-label="Main">
      <div className="container max-w-[1260px] mx-auto px-6 relative">
        <div
          className={`navbar-inner-wrap relative border backdrop-blur-xl shadow-[0_12px_32px_-12px_rgba(16,24,40,0.25)] flex justify-between items-center h-16 transition-colors duration-300 ${
            scrolled ? "border-line-strong bg-white/95" : "border-line/90 bg-white/80"
          }`}
        >

          {/* Left Nav (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 flex-1 justify-center pr-12">
            {links.slice(0, 3).map(link => (
              <a
                key={link.name}
                href={link.href}
                className={`nav-link whitespace-nowrap ${
                  activeSection === link.id
                    ? "bg-accent-soft text-accent shadow-[inset_0_0_0_1px_#c9dcf2]"
                    : "text-muted hover:text-ink"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Logo (Centered) */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[10%] z-20">
            <a href="/" aria-label="CritiCo home" className="relative block w-20 h-11">
               <div className="brand-bg-inner-wrap">
                  <div className="nav-brand-wrap">
                     <img src="/assets/critico-mark.svg" width="34" height="41" className="w-[34px] h-[41px] object-contain" alt="CritiCo" />
                  </div>
               </div>
            </a>
          </div>

          {/* Right Nav (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 flex-1 justify-center pl-12">
            {links.slice(3).map(link => (
              <a
                key={link.name}
                href={link.href}
                className={`nav-link whitespace-nowrap ${
                  activeSection === link.id
                    ? "bg-accent-soft text-accent shadow-[inset_0_0_0_1px_#c9dcf2]"
                    : "text-muted hover:text-ink"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex-1 flex justify-end pr-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-11 h-11 rounded-[10px] bg-white border border-line flex flex-col items-center justify-center gap-1.5"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <div className={`w-5 h-[1.5px] bg-ink transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`}></div>
              <div className={`w-5 h-[1.5px] bg-ink transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-5 h-[1.5px] bg-ink transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`}></div>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
          <div className="rise-in absolute bottom-full left-6 right-6 mb-4 lg:hidden" style={{ animationDuration: ".2s" }}>
            <div className="p-8 rounded-[20px] bg-white/95 backdrop-blur-2xl border border-line shadow-[0_20px_50px_-20px_rgba(16,24,40,0.35)]">
              <div className="flex flex-col gap-4 items-center">
                {links.map(link => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg py-2 w-full text-center rounded-lg transition-colors ${
                      activeSection === link.id
                        ? "text-ink bg-[#eef2f7]"
                        : "text-muted hover:text-ink hover:bg-[#f3f5f8]"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
      )}
    </nav>
  );
};
