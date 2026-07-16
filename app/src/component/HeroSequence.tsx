"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

const TOTAL_FRAMES = 400;

export default function HeroSequence() {
  const [frame, setFrame] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  const frames = useMemo(() => {
    return Array.from(
      { length: TOTAL_FRAMES },
      (_, i) =>
        `https://terminal-industries.com/static/frames/home/desktop/webp/hero_anim_desktop_60_${
          i + 1
        }.webp`
    );
  }, []);

  // Preload frames
  useEffect(() => {
    frames.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [frames]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();

      const sectionTop = window.scrollY + rect.top;
      const sectionHeight = sectionRef.current.offsetHeight;

      // Scroll only inside this section
      const scrollInSection = window.scrollY - sectionTop;

      const maxScroll = sectionHeight - window.innerHeight;

      const progress = Math.min(
        Math.max(scrollInSection / maxScroll, 0),
        1
      );

      const currentFrame =
        Math.floor(progress * (TOTAL_FRAMES - 1)) + 1;

      setFrame(currentFrame);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[500vh]"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center bg-black">
        <img
          src={frames[frame - 1]}
          alt={`Frame ${frame}`}
          draggable={false}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      </div>
    </section>
  );
}