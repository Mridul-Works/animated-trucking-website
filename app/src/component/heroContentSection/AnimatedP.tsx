"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

const TEXT_COLOR = "rgba(255,255,255,1)";
const HIDDEN_COLOR = "rgba(255,255,255,0)";

function Character({
  char,
  index,
  total,
  scrollYProgress,
}: {
  char: string;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  // Reveal phase: 0 -> 0.5
  const revealStart = index / total * 0.5;
  const revealEnd = (index + 1) / total * 0.5;

  // Remove phase: 0.5 -> 1
const REMOVE_DURATION = 0.25; // 25% of scroll instead of 50%

const removeStart = 0.5 + (index / total) * REMOVE_DURATION;

const removeEnd =
  0.5 + ((index + 1) / total) * REMOVE_DURATION;

  const opacity = useTransform(
    scrollYProgress,
    [
      revealStart,
      revealEnd,
      removeStart,
      removeEnd,
    ],
    [
      0,
      1,
      1,
      0,
    ]
  );

  return (
    <motion.span style={{ opacity }}>
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

export default function AnimatedP({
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

  const parts = text.split(/(<br\s*\/?>)/gi);

  const content = parts.flatMap((part) => {
    if (/<br\s*\/?>/i.test(part)) {
      return [{ type: "br" as const }];
    }

    return part
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({
        type: "word" as const,
        word,
      }));
  });

  const totalCharacters = content.reduce((acc, item) => {
    if (item.type === "word") {
      return acc + item.word.length;
    }
    return acc;
  }, 0);

  let charIndex = 0;

  return (
    <section
      ref={sectionRef}
      className={`relative h-[180vh] ${className}`}
    >
      <div className="sticky top-0 flex h-screen items-center justify-center px-6">
        <p className="max-w-6xl text-center text-6xl font-light leading-[0.95] tracking-tight md:text-6xl">
          {content.map((item, index) => {
            if (item.type === "br") {
              return <br key={index} />;
            }

            return (
              <span
                key={index}
                className="inline-block"
              >
                {item.word.split("").map((char) => {
                  const currentIndex = charIndex++;

                  return (
                    <Character
                      key={currentIndex}
                      char={char}
                      index={currentIndex}
                      total={totalCharacters}
                      scrollYProgress={scrollYProgress}
                    />
                  );
                })}

                {"\u00A0"}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}