import { site } from "../data/site";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-royal text-canvas relative overflow-hidden"
    >
      <div className="absolute top-10 right-10 text-[10rem] font-script text-white/5 pointer-events-none select-none">
        Ember
      </div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-magenta/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 grid md:grid-cols-[1fr_300px] gap-16 items-center">
        <div className="reveal order-2 md:order-1">
          <p className="text-pink font-bold tracking-[0.2em] uppercase text-xs mb-2">
            About the Author
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-canvas mb-6">
            Ember Manns-Belle
          </h2>
          <div className="w-16 h-1 bg-gold mb-8" />

          <div className="space-y-6 text-canvas/80 leading-relaxed text-lg">
            <p>{site.bio}</p>
            <p className="font-serif italic text-pink">
              Also published under the name Eileen McManus.
            </p>
          </div>
        </div>

        <div className="reveal order-1 md:order-2 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 border-2 border-gold translate-x-4 translate-y-4" />
            <div className="relative bg-canvas p-3 shadow-2xl">
              <img
                src={site.photo}
                alt={site.name}
                className="w-64 h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
