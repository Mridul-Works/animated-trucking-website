"use client";

import React from "react";
import {
  ChevronDown,
  Phone,
} from "lucide-react";


export default function Navbar() {
  return (
    <header
      className="
        fixed
        top-5
        left-0
        right-0
        z-50
        px-5
      "
    >

      <nav
        className="
          relative
          mx-auto
          flex
          max-w-7xl
          items-center
          justify-between
          overflow-hidden
          rounded-2xl

          border
          border-white/15

          bg-black/30

          px-6
          py-3.5

          backdrop-blur-2xl
          backdrop-saturate-150

          shadow-[0_12px_50px_rgba(0,0,0,0.18)]
        "
      >


        {/* Glass reflections */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-br
            from-white/[0.12]
            via-transparent
            to-white/[0.04]
          "
        />


        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_35%)]
          "
        />


        <div
          className="
            pointer-events-none
            absolute
            top-0
            left-8
            right-8
            h-px
            bg-white/20
          "
        />



        {/* Logo */}
        <div
          className="
            relative
            z-10
            flex
            items-center
            gap-3
          "
        >

          <div
            className="
              flex
              h-9
              w-9
              items-center
              justify-center

              rounded-lg

              bg-white

              text-[#062b2c]

              text-base
              font-black

              shadow-sm
            "
          >
            T
          </div>


          <span
            className="
              text-[21px]
              font-semibold

              tracking-[-0.03em]

              text-white
            "
          >
            Terminal
          </span>

        </div>





        {/* Navigation */}
        <div
          className="
            relative
            z-10

            hidden
            lg:flex

            items-center
            gap-10
          "
        >

          {[
            "System",
            "Markets",
            "Featured",
            "Resources",
          ].map(
            (item)=>(
              <button
                key={item}
                className="
                  group

                  flex
                  items-center
                  gap-1.5

                  text-[15px]
                  font-medium

                  tracking-[-0.01em]

                  text-white/90

                  transition

                  hover:text-white
                "
              >

                {item}


                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  className="
                    text-white/60
                    transition
                    group-hover:translate-y-px
                  "
                />

              </button>
            )
          )}



          <button
            className="
              text-[15px]

              font-medium

              tracking-[-0.01em]

              text-white/90

              transition

              hover:text-white
            "
          >
            About
          </button>


        </div>







        {/* Actions */}
        <div
          className="
            relative
            z-10

            flex
            items-center
            gap-3
          "
        >


          {/* Phone */}
          <button
            className="
              hidden
              md:flex

              h-12
              w-12

              items-center
              justify-center

              rounded-xl

              border
              border-white/20

              bg-white/[0.06]

              text-white

              backdrop-blur-xl

              transition

              hover:bg-white/[0.15]
            "
          >

            <Phone
              size={19}
              strokeWidth={1.8}
            />

          </button>





          {/* Demo */}
          <button
            className="
              hidden
              md:block

              h-12

              rounded-xl

              bg-white

              px-9

              text-[12px]

              font-bold

              tracking-[0.25em]

              text-[#062b2c]

              transition

              hover:bg-neutral-100

              active:scale-[0.98]
            "
          >
            DEMO
          </button>





          {/* Contact */}
          <button
            className="
              h-12

              rounded-xl

              bg-[#8cff00]

              px-9

              text-[12px]

              font-bold

              tracking-[0.25em]

              text-black

              transition

              hover:bg-[#a6ff32]

              active:scale-[0.98]
            "
          >
            CONTACT
          </button>


        </div>


      </nav>

    </header>
  );
}