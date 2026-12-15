import { useEffect, useState } from "react";
import { site } from "../data/site";

function scrollToId(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const headerHeight = document.querySelector("header")?.offsetHeight || 80;
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 bg-ink border-b-2 border-magenta transition-all duration-300 ${
        scrolled ? "py-3 shadow-xl" : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand / Wordmark */}
        <a
          href="#home"
          onClick={(e) => scrollToId(e, "home")}
          className="flex items-center gap-3 group"
        >
          {/* Magenta block with initials */}
          <div className="bg-magenta text-white font-serif font-extrabold w-10 h-10 flex items-center justify-center text-lg leading-none transition-transform duration-300 group-hover:rotate-6">
            EM
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg md:text-xl font-extrabold text-canvas tracking-tight uppercase group-hover:text-pink transition-colors">
              {site.name}
            </span>
            <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-pink/70 mt-1">
              Author · Traveler
            </span>
          </div>
        </a>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "Home", id: "home" },
            { label: "The Books", id: "books" },
            { label: "About", id: "about" },
            { label: "Contact", id: "contact" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToId(e, item.id)}
              className="group relative text-xs font-bold tracking-[0.2em] uppercase text-canvas/80 hover:text-pink transition-colors py-2"
            >
              {item.label}
              {/* Animated magenta underline */}
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-magenta scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        {/* Mobile menu icon (visual) */}
        <button className="md:hidden text-canvas hover:text-pink transition-colors focus:outline-none">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
