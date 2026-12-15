import { useState } from "react";
import { site } from "../data/site";

function Stars({ count }) {
  return (
    <div className="flex gap-1 text-magenta mb-2">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          className={`w-4 h-4 ${n <= count ? "fill-current" : "text-gray-300 fill-current opacity-30"}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Books() {
  const [flippedBook, setFlippedBook] = useState(null);

  return (
    <section id="books" className="bg-canvas relative overflow-hidden">
      {/* Magazine-style header */}
      <div className="relative border-b-4 border-ink">
        <div className="max-w-7xl mx-auto px-6 py-20 relative">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <p className="text-magenta font-bold tracking-[0.4em] uppercase text-xs mb-4">
                The Collection
              </p>
              <h2 className="text-6xl md:text-8xl lg:text-9xl text-ink leading-none font-serif">
                Two <br /> Books.
              </h2>
            </div>
            <p className="text-ink/70 max-w-xs text-lg font-serif italic">
              Two very different lives. Both raw, both unapologetic, both
              written with an edge.
            </p>
          </div>
          {/* Giant watermark number */}
          <div className="absolute -top-10 right-6 text-[18rem] leading-none font-serif text-ink/[0.04] pointer-events-none select-none hidden md:block">
            02
          </div>
        </div>
      </div>

      {/* Books — Magazine Spreads */}
      <div className="max-w-7xl mx-auto">
        {site.books.map((book, index) => {
          const isEven = index % 2 === 0;
          const accentText =
            book.accent === "royal" ? "text-royal" : "text-magenta";
          const accentBg = book.accent === "royal" ? "bg-royal" : "bg-magenta";
          const accentBorder =
            book.accent === "royal" ? "border-royal" : "border-magenta";
          const accentHover =
            book.accent === "royal" ? "hover:bg-royal" : "hover:bg-magenta";
          const bgTint =
            book.accent === "royal" ? "bg-royal/[0.04]" : "bg-magenta/[0.05]";
          const accentHex =
            book.accent === "royal"
              ? "rgba(30,44,122,0.35)"
              : "rgba(184,29,92,0.35)";

          return (
            <div
              key={book.id}
              className={`relative border-b-2 border-ink overflow-hidden ${bgTint}`}
            >
              {/* Huge index number */}
              <div
                className="absolute top-0 text-[22rem] leading-none font-serif font-extrabold text-ink/[0.06] pointer-events-none select-none hidden lg:block"
                style={{ [isEven ? "left" : "right"]: "-2rem" }}
              >
                {String(index + 1).padStart(2, "0")}
              </div>

              <div
                className={`relative max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${isEven ? "" : "lg:[&>*:first-child]:order-2"}`}
              >
                {/* COVER COLUMN */}
                <div className="relative flex justify-center lg:justify-start reveal">
                  {/* Stacked "paper" behind the cover */}
                  <div
                    className="absolute -bottom-4 -right-4 w-60 md:w-80 h-full border-2 border-ink"
                    style={{ transform: "translate(16px, 16px)" }}
                  />
                  <div
                    className="absolute -bottom-4 -right-4 w-60 md:w-80 h-full border-2 border-ink"
                    style={{ transform: "translate(8px, 8px)", opacity: 0.5 }}
                  />

                  {/* The Book Cover with Flip */}
                  <div
                    className="relative w-60 md:w-80 cursor-pointer group perspective-1000 reveal"
                    onClick={() => book.backCover && setFlippedBook(book)}
                    style={{ perspective: "1200px" }}
                  >
                    <div
                      className="relative w-full aspect-[2/3] transition-transform duration-700"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      {/* Front */}
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="absolute inset-0 w-full h-full object-contain border-2 border-ink bg-white"
                        style={{
                          backfaceVisibility: "hidden",
                          boxShadow: `12px 12px 0 ${accentHex}`,
                        }}
                      />

                      {/* Back (only appears when backCover exists and hovered/clicked) */}
                      {book.backCover && (
                        <img
                          src={book.backCover}
                          alt={`${book.title} back cover`}
                          className="absolute inset-0 w-full h-full object-contain border-2 border-ink bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{ boxShadow: `12px 12px 0 ${accentHex}` }}
                        />
                      )}
                    </div>

                    {/* Hover hint tag */}
                    {book.backCover && (
                      <div
                        className={`absolute -bottom-4 -left-4 ${accentBg} text-white font-bold text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rotate-[-4deg] shadow-lg group-hover:hidden`}
                      >
                        Hover · Back Cover
                      </div>
                    )}
                  </div>
                </div>

                {/* TEXT COLUMN */}
                <div className="reveal">
                  {/* Category + Index */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`w-10 h-[2px] ${accentBg}`} />
                    <span
                      className={`text-xs font-bold tracking-[0.3em] uppercase ${accentText}`}
                    >
                      Book {String(index + 1).padStart(2, "0")} —{" "}
                      {book.subtitle}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-4xl md:text-6xl lg:text-7xl font-serif text-ink leading-[0.95] mb-8">
                    {book.title}
                  </h3>

                  {/* Quote-style first line */}
                  <p
                    className={`text-xl md:text-2xl font-serif italic text-ink/80 border-l-4 ${accentBorder} pl-5 mb-8 leading-relaxed`}
                  >
                    {book.blurb}
                  </p>

                  {/* Body */}
                  <p className="text-lg text-ink/70 leading-relaxed mb-8">
                    {book.extendedBlurb}
                  </p>

                  {/* Reviews */}
                  {book.reviews && book.reviews.length > 0 && (
                    <div className="border-t-2 border-ink pt-6 mb-8">
                      <p
                        className={`text-xs font-bold uppercase tracking-[0.3em] mb-4 ${accentText}`}
                      >
                        Reader Reviews
                      </p>
                      {book.reviews.map((rev, i) => (
                        <div key={i}>
                          <Stars count={rev.rating} />
                          <p className="italic text-ink/80 text-lg mb-3 font-serif">
                            "{rev.text}"
                          </p>
                          <p
                            className={`text-xs font-bold uppercase tracking-wider ${accentText}`}
                          >
                            — {rev.reviewer}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* CTAs */}
                  <div className="flex flex-wrap items-center gap-4">
                    {book.buyLink ? (
                      <a
                        href={book.buyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-3 ${accentBg} text-white font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 ${accentHover} transition-all group/btn`}
                      >
                        Buy the Book
                        <svg
                          className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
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
                    ) : (
                      <span className="inline-flex items-center gap-3 border-2 border-dashed border-ink/30 text-ink/50 font-bold text-xs tracking-[0.2em] uppercase px-8 py-4">
                        Buy Link Coming Soon
                      </span>
                    )}

                    {book.backCover && (
                      <button
                        onClick={() => setFlippedBook(book)}
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-ink hover:text-magenta transition-colors group/back"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                        View Back Cover
                        <span className="w-0 group-hover/back:w-6 h-[1px] bg-magenta transition-all duration-300" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Giant closing line */}
      <div className="bg-ink text-canvas py-16 text-center">
        <p className="font-serif italic text-2xl md:text-4xl">
          And the story continues...
        </p>
      </div>

      {/* Lightbox Modal */}
      {flippedBook && (
        <div
          className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setFlippedBook(null)}
        >
          <div
            className="relative max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setFlippedBook(null)}
              className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-canvas text-ink font-bold text-2xl flex items-center justify-center hover:bg-magenta hover:text-white transition-colors z-10 border-2 border-ink"
            >
              ×
            </button>
            <img
              src={flippedBook.backCover}
              alt={`${flippedBook.title} back cover`}
              className="w-full h-auto object-contain shadow-2xl border-4 border-canvas"
            />
            <p className="text-center text-canvas/70 text-sm mt-4 font-serif italic">
              Back cover of {flippedBook.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
