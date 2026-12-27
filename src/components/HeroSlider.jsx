import { useEffect, useState } from "react";

const slides = ["hero5.jpeg", "hero6.jpeg", "hero2.jpeg", "hero3.jpeg"];

export default function HeroSlider({ children }) {
  const [active, setActive] = useState(0);

  // Le délai repart à zéro quand on choisit une image.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((active + 1) % slides.length), 5000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <section className="relative overflow-hidden bg-nuit text-white">
      {slides.map((file, i) => (
        <div key={file} aria-hidden="true"
          className={`absolute inset-0 bg-cover bg-center transition duration-[1500ms] ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          style={{ backgroundImage: `url(/images/${file})` }} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-nuit/80 via-nuit/55 to-nuit/90" />
      <div className="relative">{children}</div>
      <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2">
        {slides.map((file, i) => (
          <button key={file} onClick={() => setActive(i)} aria-label={`Image ${i + 1}`} aria-current={i === active}
            className={`h-2 rounded-full transition-all ${i === active ? "w-8 bg-orange" : "w-2 bg-white/50"}`} />
        ))}
      </div>
    </section>
  );
}
