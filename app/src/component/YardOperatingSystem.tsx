"use client";

import React, { useEffect, useRef } from "react";

type Square = {
  x: number;
  y: number;
  size: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function YardOperatingSystem() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // The three persistent letters
  const yRef = useRef<HTMLSpanElement | null>(null);
  const oRef = useRef<HTMLSpanElement | null>(null);
  const sRef = useRef<HTMLSpanElement | null>(null);

  // The three "rest of word" chunks that collapse away
  const restRefs = [
    useRef<HTMLSpanElement | null>(null),
    useRef<HTMLSpanElement | null>(null),
    useRef<HTMLSpanElement | null>(null),
  ];

  // Natural (uncollapsed) pixel width of each rest-chunk, remeasured on resize
  const widthsRef = useRef<number[]>([0, 0, 0]);

  const progressRef = useRef(0);
  const squaresRef = useRef<Square[]>([]);
  const viewportRef = useRef({ width: 0, height: 0 });
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;

    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const createGrid = () => {
      const { width, height } = viewportRef.current;
      const gap = Math.min(width, height) / 9;
      const size = gap * 0.7;
      const cols = Math.ceil(width / gap) + 2;
      const rows = Math.ceil(height / gap) + 2;
      const offsetX = (width - (cols - 1) * gap) / 2;
      const offsetY = (height - (rows - 1) * gap) / 2;

      const list: Square[] = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          list.push({
            x: offsetX + col * gap - size / 2,
            y: offsetY + row * gap - size / 2,
            size,
          });
        }
      }
      squaresRef.current = list;
    };

    // Measure the natural width of each collapsing chunk so we can
    // animate width -> 0 accurately instead of guessing pixel offsets.
    const measureRestWidths = () => {
      restRefs.forEach((ref, i) => {
        const el = ref.current;
        if (!el) return;
        const prevWidth = el.style.width;
        // temporarily let it size naturally
        el.style.width = "auto";
        widthsRef.current[i] = el.scrollWidth;
        el.style.width = prevWidth;
      });
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      viewportRef.current = { width, height };

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createGrid();
      measureRestWidths();
    };

    const updateScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      progressRef.current = clamp(-rect.top / total, 0, 1);
    };

  const animateText = (progress: number) => {
  // Letters scale smoothly
  const scaleP = easeInOutCubic(
    clamp(progress / 0.75, 0, 1)
  );

  const scale = lerp(
    1,
    1.45,
    scaleP
  );


  // Gap animation:
  // Initial: 0rem
  // Final: 2rem
  const gap = lerp(
    0,
    2,
    scaleP
  );


  [yRef, oRef, sRef].forEach((ref, index) => {
    const el = ref.current;
    if (!el) return;


    el.style.transform =
      `scale(${scale})`;


    el.style.transformOrigin =
      "center bottom";


    // No extra space after S
    el.style.marginRight =
      index === 2
        ? "0rem"
        : `${gap}rem`;
  });



  // Collapse "ard" / "perating" / "ystem"
  // by reducing their real layout width
  const fadeProgress =
    clamp(
      progress / 0.65,
      0,
      1
    );


  const eased =
    easeInOutCubic(
      fadeProgress
    );


  restRefs.forEach(
    (ref, index) => {

      const el = ref.current;
      if (!el) return;


      const naturalWidth =
        widthsRef.current[index] || 0;


      const width =
        naturalWidth *
        (1 - eased);


      el.style.width =
        `${width}px`;


      el.style.opacity =
        `${1 - eased}`;


      el.style.overflow =
        "hidden";

    }
  );
};

    const draw = () => {
      const { width, height } = viewportRef.current;
      const progress = progressRef.current;

      ctx.clearRect(0, 0, width, height);

      const expand = easeInOutCubic(clamp(progress / 0.55, 0, 1));
      const fade =
        1 - easeInOutCubic(clamp((progress - 0.55) / 0.35, 0, 1));

      const gap = Math.min(width, height) / 9;
      const finalSize = gap;

      ctx.strokeStyle = `rgba(217, 217, 217, ${fade})`;
      ctx.lineWidth = 1.5;

      squaresRef.current.forEach((square) => {
        const centerX = square.x + square.size / 2;
        const centerY = square.y + square.size / 2;

        const size = lerp(square.size, finalSize, expand);

        const x = centerX - size / 2;
        const y = centerY - size / 2;

        const radius = Math.min(18, size / 2);

        ctx.beginPath();
        ctx.roundRect(x, y, size, size, radius);
        ctx.stroke();
      });

      animateText(progress);

      frameRef.current = requestAnimationFrame(draw);
    };

    resize();
    updateScroll();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const restChunkStyle: React.CSSProperties = {
    display: "inline-block",
    overflow: "hidden",
    whiteSpace: "nowrap",
    verticalAlign: "bottom",
  };

  return (
    <section ref={sectionRef} className="relative h-[350vh] bg-white">
      <div className="sticky top-0 h-screen overflow-hidden bg-white">
        <canvas ref={canvasRef} className="absolute inset-0" />

        <div
          className="relative z-10 h-full flex items-center justify-center font-bold text-black select-none"
          style={{ fontSize: "clamp(3rem, 7vw, 7rem)" }}
        >
          <span ref={yRef} style={{ display: "inline-block; " }}>
            Y
          </span>
          <span ref={restRefs[0]} style={restChunkStyle}>
            ard
          </span>

          <span ref={oRef} style={{ display: "inline-block; " }}>
            O
          </span>
          <span ref={restRefs[1]} style={restChunkStyle}>
            perating
          </span>

          <span ref={sRef} style={{ display: "inline-block ; " }}>
            S
          </span>
          <span ref={restRefs[2]} style={restChunkStyle}>
            ystem
          </span>
        </div>
      </div>
    </section>
  );
}