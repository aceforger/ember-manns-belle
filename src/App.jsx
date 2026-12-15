import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./sections/Hero";
import Books from "./sections/Books";
import About from "./sections/About";
import Contact from "./sections/Contact";

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-canvas font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <Books />
        <About />
        <Contact />
      </main>
    </div>
  );
}
