"use client";

import { useEffect, useRef, useState } from "react";

export default function ExpandingGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const section = sectionRef.current!;
    const ctx = canvas.getContext("2d")!;

    let width = 0;
    let height = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const draw = () => {
      const rect = section.getBoundingClientRect();

      const progress = Math.min(
        Math.max(-rect.top / (rect.height - window.innerHeight), 0),
        1
      );

      // Background transition
      const bg = {
        r: Math.round(lerp(10, 255, progress)),
        g: Math.round(lerp(90, 255, progress)),
        b: Math.round(lerp(40, 255, progress)),
      };

      ctx.fillStyle = `rgb(${bg.r},${bg.g},${bg.b})`;
      ctx.fillRect(0, 0, width, height);

      // Grid color transition
      const grid = {
        r: Math.round(lerp(255, 20, progress)),
        g: Math.round(lerp(255, 60, progress)),
        b: Math.round(lerp(255, 30, progress)),
      };

      ctx.strokeStyle = `rgba(${grid.r},${grid.g},${grid.b},0.25)`;

      ctx.lineWidth = 1;

      const spacing = lerp(40, 120, progress);

      const cx = width / 2;
      const cy = height / 2;

      const max = Math.max(width, height);

      for (let i = -40; i <= 40; i++) {
        for (let j = -40; j <= 40; j++) {
          const x = i * spacing;
          const y = j * spacing;

          const dist = Math.sqrt(x * x + y * y);

          const push =
            progress *
            Math.pow(dist / max, 1.2) *
            300;

          const angle = Math.atan2(y, x);

          const nx = cx + x + Math.cos(angle) * push;
          const ny = cy + y + Math.sin(angle) * push;

          ctx.strokeRect(
            nx - spacing / 2,
            ny - spacing / 2,
            spacing,
            spacing
          );
        }
      }

      requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[300vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-6xl font-semibold tracking-tight text-white mix-blend-difference">
            Intelligent Grid
          </h2>
        </div>
      </div>
    </section>
  );
}