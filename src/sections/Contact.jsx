import { site } from "../data/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-between bg-canvas pt-24 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 w-full flex-1 flex flex-col justify-center items-center text-center reveal">
        <h2 className="text-5xl md:text-7xl font-serif text-ink mb-6">
          Say Hello
        </h2>
        <div className="w-16 h-1 bg-magenta mb-8" />
        <p className="text-xl text-grey max-w-xl mb-12 font-serif italic">
          Ember loves hearing from readers, travelers, and fellow writers.
        </p>

        <a
          href={`mailto:${site.email}`}
          className="bg-ink text-canvas font-bold text-sm tracking-[0.2em] uppercase px-10 py-5 hover:bg-magenta transition-colors shadow-xl"
        >
          {site.email}
        </a>
      </div>

      <div className="w-full border-t-2 border-ink py-6 text-center text-xs font-bold tracking-[0.2em] uppercase text-grey">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </section>
  );
}
