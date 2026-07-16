import React from "react";

/**
 * Site footer recreated from terminal-industries.com.
 *
 * Structural notes:
 * - Same dark, near-black teal-green background as the CTA band above it.
 * - Faint rounded-rectangle outlines bleed off the top-left and top-right
 *   corners, echoing the line-art language used elsewhere on the page,
 *   plus a small dash accent in the top-left corner.
 * - Four content groups: brand + Gartner badge, "Technology" links,
 *   "Company" links, and a "Reach us" contact block — separated by two
 *   thin vertical rules.
 * - Bottom row: copyright + legal link on the left, "Made by" credit
 *   on the right.
 */

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M13.6 10.3 20.9 2h-1.7l-6.3 7.2L7.9 2H2l7.6 10.9L2 22h1.7l6.7-7.6 5.3 7.6H22l-8.4-11.7Zm-2.4 2.7-.8-1.1L4.3 3.3h2.6l5 7.1.8 1.1 6.5 9.3h-2.6l-5.4-7.8Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M21.6 7.2s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C15.9 4 12 4 12 4h0s-3.9 0-6.7.2c-.4.1-1.3.1-2.1.9-.6.6-.8 2.1-.8 2.1S2.2 9 2.2 10.7v1.6c0 1.7.2 3.5.2 3.5s.2 1.5.8 2.1c.8.8 1.9.8 2.4.9 1.7.2 7.4.2 7.4.2s3.9 0 6.7-.2c.4-.1 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.2-1.7.2-3.5v-1.6c0-1.7-.2-3.5-.2-3.5ZM9.9 14.6V8.9l5.4 2.9-5.4 2.8Z" />
    </svg>
  );
}

function TerminalLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#8ee000]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M5 8h14M12 8v9M9 17h6"
            stroke="#0b2420"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className="text-2xl font-semibold text-white">Terminal</span>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0b2420]">
      {/* Decorative line art */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1897 511"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* small dash, top-left */}
        {/* <path d="M80 22 H100" stroke="rgba(255,255,255,0.35)" strokeWidth="2" /> */}
        {/* rounded outline bleeding off top-left */}
        {/* <path
          d="M-40,150 L-40,60 Q-40,20 0,20 L430,20 Q490,20 490,80 L490,260"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
        /> */}
        {/* rounded outline bleeding off top-right */}
        {/* <path
          d="M1937,150 L1937,60 Q1937,20 1897,20 L1330,20 Q1270,20 1270,80 L1270,240"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
        /> */}
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-10">
        <div className="grid grid-cols-1 gap-14 sm:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          {/* Brand + Gartner */}
          <div>
            <TerminalLogo />

            <div className="mt-14">
              <div className="text-3xl font-bold text-white">
                Gartner<span className="align-top text-xs">®</span>
              </div>
              <p className="mt-3 text-xs font-semibold leading-relaxed text-white/70">
                2025 Market Guide
                <br />
                Yard Management
                <br />
                Featured Vendor
              </p>
            </div>
          </div>

          {/* Technology */}
          <div className=" pt-8 sm:border-t-0  sm:pl-12 sm:pt-0">
            <p className="text-xs font-semibold tracking-[0.15em] text-white/50">
              TECHNOLOGY
            </p>
            <ul className="mt-6 space-y-4 text-lg text-white">
              <li>
                <a href="" className="hover:text-white/80">Homepage</a>
              </li>
              <li>
                <a href="" className="hover:text-white/80">Yard Operating System</a>
              </li>
              <li>
                <a href="" className="hover:text-white/80">The Agentic AI Yard</a>
              </li>
              <li>
                <a href="" className="hover:text-white/80">Yard Efficiency Calculator</a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-white/50">
              COMPANY
            </p>
            <ul className="mt-6 space-y-4 text-lg text-white">
              <li>
                <a href="" className="hover:text-white/80">About</a>
              </li>
              <li>
                <a href="" className="hover:text-white/80">Resources</a>
              </li>
              <li>
                <a href="" className="hover:text-white/80">Contact</a>
              </li>
            </ul>
          </div>

          {/* Reach us */}
          <div className="border-t border-white/10 pt-8 sm:border-t-0 sm:pl-12 sm:pt-0">
            <p className="text-xs font-semibold tracking-[0.15em] text-white/50">
              REACH US
            </p>
            <p className="mt-6 text-xl font-medium text-white">
              Ready for your yard of the future?
            </p>
            <p className="mt-3 text-xl font-medium text-white">
              +91 7XXX-XX8937
            </p>
            <p className="mt-2 text-white/40">Give us a call today.</p>

            <div className="mt-8 flex items-center gap-3">
              <a
                href=""
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-[#0b2420] transition-opacity hover:opacity-80"
              >
                <LinkedInIcon />
              </a>
              <a
                href=""
                aria-label="X"
                className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-[#0b2420] transition-opacity hover:opacity-80"
              >
                <XIcon />
              </a>
              <a
                href=""
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-[#0b2420] transition-opacity hover:opacity-80"
              >
                <YouTubeIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-24 flex flex-col gap-1 border-t border-white/10 pt-6 sm:mt-16 sm:flex-row sm:items-end sm:justify-between sm:gap-0">
          <div className="space-y-1">
            <p className="text-sm text-white/50">
              Copyright Terminal Industries © 2025 All Rights Reserved
            </p>
            <a href="" className="block text-sm text-white/50 hover:text-white/70">
              Technical Index
            </a>
          </div>
          <p className="text-sm text-white/40">
            Made by <span className="font-semibold text-white/60">XYZ</span>
          </p>
        </div>
      </div>
    </footer>
  );
}