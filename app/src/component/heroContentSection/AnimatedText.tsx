"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

const HIGHLIGHT_COLOR = "rgba(255, 255, 255, 1)";
const BASE_COLOR = "rgba(171, 255, 2, 0)";

function Character({
  char,
  start,
  end,
  scrollYProgress,
}: {
  char: string;
  start: number;
  end: number;
  scrollYProgress: MotionValue<number>;
}) {
  const color = useTransform(
    scrollYProgress,
    [start, end],
    [BASE_COLOR, HIGHLIGHT_COLOR]
  );

  return <motion.span style={{ color }}>{char}</motion.span>;
}

export default function AnimatedText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const words = text.split(" ");

  const totalCharacters = text.replace(/\s/g, "").length;
  let charIndex = 0;

  return (
    <section
      ref={sectionRef}
      className={`relative h-[160vh] ${className}`}
    >
      <div className="sticky top-0 flex h-screen items-center justify-center px-6">
        <h1 className="max-w-6xl text-center text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl">
          {words.map((word, wordIndex) => (
            <span
              key={wordIndex}
              className="inline-block"
            >
              {word.split("").map((char, index) => {
                const start = charIndex / totalCharacters;
                const end = (charIndex + 1) / totalCharacters;

                charIndex++;

                return (
                  <Character
                    key={index}
                    char={char}
                    start={start}
                    end={end}
                    scrollYProgress={scrollYProgress}
                  />
                );
              })}

              {wordIndex !== words.length - 1 && "\u00A0"}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}