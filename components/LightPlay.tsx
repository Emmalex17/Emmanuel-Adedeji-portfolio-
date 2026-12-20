"use client";
import { useEffect, useRef } from "react";

/** Plays the light along the method line once when it scrolls into view,
    and again whenever someone clicks or taps the diagram. */
export default function LightPlay({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const lines = [...root.querySelectorAll<HTMLElement>(".ml")];
    const play = (el: HTMLElement) => {
      el.classList.remove("play");
      void el.offsetWidth; // restart the animation
      el.classList.add("play");
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            play(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.45 },
    );
    const onTap = (e: Event) => play(e.currentTarget as HTMLElement);
    lines.forEach((el) => {
      io.observe(el);
      el.addEventListener("click", onTap);
    });
    return () => {
      io.disconnect();
      lines.forEach((el) => el.removeEventListener("click", onTap));
    };
  }, []);
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
}
