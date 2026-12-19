import { site } from "../data/site";

function scrollToId(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const headerHeight = document.querySelector("header")?.offsetHeight || 80;
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-canvas pt-28 pb-16 flex items-center overflow-hidden"
    >
      {/* Bold Editorial Background Blocks */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Left pink block */}
        <div className="absolute top-0 left-0 w-1/3 h-2/3 bg-pink/50" />
        {/* Top royal accent strip */}
        <div className="absolute top-0 left-1/3 w-1/4 h-1 bg-royal" />
        {/* Bottom right royal blue block */}
        <div className="absolute bottom-0 right-0 w-1/2 h-1/3 bg-royal/10" />
        {/* Warm gold sun block behind portrait */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gold/20 rounded-full blur-3xl" />
        {/* Magazine grid lines */}
        <div className="absolute top-0 left-1/3 w-[2px] h-full bg-ink/5" />
        <div className="absolute bottom-1/3 right-0 w-full h-[2px] bg-ink/5" />
        {/* Watermark */}
        <div className="absolute -bottom-20 -left-10 text-[20rem] font-serif font-extrabold leading-none text-ink/[0.03] select-none">
          Ember
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center relative z-10">
        <div className="reveal">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-[2px] bg-magenta" />
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-magenta">
              Author · Traveler · Storyteller
            </p>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-[6.5rem] leading-[0.9] text-ink mb-8">
            Ember <br />
            <span className="italic font-normal">Manos-</span> <br />
            Belle
          </h1>

          <p className="text-xl md:text-2xl text-grey font-serif italic mb-10 max-w-lg border-l-4 border-magenta pl-5">
            "A bold new voice exploring the collision of cultures, identity, and
            the human mind."
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#books"
              onClick={(e) => scrollToId(e, "books")}
              className="bg-ink text-canvas font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 hover:bg-magenta transition-all duration-300 flex items-center gap-3 group"
            >
              Explore the Books
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#about"
              onClick={(e) => scrollToId(e, "about")}
              className="border-2 border-ink text-ink font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 hover:bg-ink hover:text-canvas transition-all duration-300"
            >
              Meet the Author
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: Portrait */}
        <div className="reveal flex justify-center lg:justify-end relative">
          {/* Gold offset block */}
          <div className="absolute inset-0 bg-gold translate-x-6 translate-y-6" />
          {/* Pink offset block */}
          <div className="absolute inset-0 bg-pink translate-x-3 translate-y-3" />
          {/* Ink outline */}
          <div className="absolute inset-0 border-2 border-ink -translate-x-2 -translate-y-2" />

          <div className="relative w-72 md:w-80 lg:w-96 aspect-[4/5] bg-ink p-2 shadow-2xl group hover:-translate-y-2 transition-transform duration-500">
            <img
              src={site.photo}
              alt={site.name}
              className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute -bottom-5 -left-5 bg-magenta text-white font-serif italic px-5 py-2.5 text-xl shadow-xl rotate-[-4deg] group-hover:rotate-0 transition-transform duration-300">
              The Author
            </div>
            <div className="absolute -top-3 -right-3 bg-royal text-white text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rotate-3 shadow-lg">
              Est. NYC
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Strip */}
      <div className="absolute bottom-0 left-0 w-full border-t-2 border-ink py-3 px-6 bg-canvas">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] font-bold tracking-[0.3em] uppercase text-ink">
          <span>Issue 01 · Featured Author</span>
          <span className="hidden md:inline text-royal">
            Two Books · One Voice
          </span>
          <span>Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  );
}
