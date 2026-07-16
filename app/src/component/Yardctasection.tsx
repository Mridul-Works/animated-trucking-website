import React from "react";

/**
 * "The yard of the future starts today." CTA section
 * Recreated from terminal-industries.com (final CTA band before the footer).
 *
 * Structural notes:
 * - Section background is a very dark, near-black teal-green.
 * - The top edge isn't a straight line: a white bar sits above the section,
 *   and the green pokes up into it in the middle like a folder tab —
 *   built here as a stretched SVG mask so it scales with the container.
 * - Faint rounded-rectangle line art sits behind the copy for depth,
 *   plus a couple of thin diagonal accent lines bleeding off the corners.
 * - Copy is centered, large, and light-weight; the button is a quiet
 *   translucent pill with small tracked-out uppercase label text.
 */

export default function YardCTASection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b2420]">
      {/* Decorative line art */}
   
      {/* Top "folder tab" mask: white band with the green rising into it */}
      <svg
        className="absolute top-0  h-[90px] w-full sm:h-[110px]"
        viewBox="0 0 1897 90"
        preserveAspectRatio="none"
        fill="none"
      >
         <path
  d="
    M0 0
    H1897
    V0
    H1420
    L1300 40
    H600
    L477 0
    H0
    Z
  "
  fill="white"
/>
      </svg>

      {/* Content */}
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-32 text-center sm:py-40">
        <h2 className="text-[2.25rem] font-medium leading-[1.15] tracking-tight text-white sm:text-6xl sm:leading-[1.1]">
          The yard of the future starts today.
        </h2>

        <button
          type="button"
          className="mt-12 rounded-xl border border-white/10 bg-white/[0.06] px-8 py-4 text-[11px] font-semibold tracking-[0.18em] text-white/90 backdrop-blur-sm transition-colors hover:bg-white/[0.1] sm:mt-14"
        >
          TAKE CHARGE OF YOUR YARD
        </button>
      </div>
    </section>
  );
}