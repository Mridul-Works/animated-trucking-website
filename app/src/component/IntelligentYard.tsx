"use client";

import React, { useEffect, useRef, useState } from "react";

const points = [
  {
    id: "01",
    title: "Connected yard operations",
    description:
      "Transform disconnected yard activities into a connected intelligent ecosystem that communicates in real time.",
    video: "https://a.storyblok.com/f/337048/x/408e8d26ba/vid_5-4_prerender_1.mp4",
  },
  {
    id: "02",
    title: "Autonomous decision making",
    description:
      "AI-powered systems analyze movement, inventory, and traffic to optimize every yard operation.",
    video: "https://a.storyblok.com/f/337048/x/cbcaf12722/hp-where-4.mp4",
  },
  {
    id: "03",
    title: "Seamless highway connection",
    description:
      "Bridge the gap between transportation networks and warehouses with intelligent coordination.",
    video: "https://a.storyblok.com/f/337048/x/5d1992bef6/vid_3-2_prerender_1.mp4",
  },
  {
    id: "04",
    title: "The warehouse of tomorrow",
    description:
      "Create a future-ready logistics infrastructure where every movement is predictable and optimized.",
    video: "https://a.storyblok.com/f/337048/x/f0f51ea10f/vid_3-1_prerender_1.mp4",
  },
];

export default function IntelligentYard() {
  const [active, setActive] = useState(0);

  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(
              entry.target.getAttribute("data-index")
            );

            setActive(index);
          }
        });
      },
      {
        threshold: 0.55,
        rootMargin: "0px 0px -20% 0px",
      }
    );


    contentRefs.current.forEach((item) => {
      if (item) observer.observe(item);
    });


    return () => observer.disconnect();
  }, []);


  return (
    <section
      className="
        bg-white
        py-32
        text-[#062526]
      "
    >

      {/* Heading */}
      <div
        className="
          mx-auto
          max-w-7xl
          px-6
          text-center
          mb-24
          lg:mb-24
        "
      >
        <h2
          className="
            text-[clamp(3rem,5vw,5rem)]
            font-medium
            leading-[0.95]
            tracking-[-0.06em]
          "
        >
          Imagine the yard as an intelligent bridge
          <br />
          seamlessly connecting highway to warehouse
        </h2>
      </div>



      {/* Scroll Wrapper */}
      <div
        className="
          relative
          mx-auto
          max-w-7xl
          px-6
        "
      >

        {/* Fixed Number */}
        <div
          className="
            pointer-events-none
            absolute
            left-0
            top-0
            hidden
            h-full
            lg:block
          "
        >
          <div
            className="
              sticky
              top-1/2
            //
            "
          >
            <span
              className="
                text-[9rem]
                font-medium
                leading-none
                tracking-[-0.08em]
                text-[#dce5df]
                transition-all
                duration-500
              "
            >
              {points[active].id}
            </span>
          </div>
        </div>




        {/* Flex Wrapper */}
        <div
          className="
            flex
            gap-16
            lg:gap-24
          "
        >


          {/* Left Content */}
          <div
            className="
              w-full
              lg:w-1/2
            "
          >

            {points.map((point, index) => (
              <div
                key={point.id}
                ref={(el) => {
                  contentRefs.current[index] = el;
                }}
                data-index={index}
                className="
                  flex
                  min-h-[90vh]
                  items-center
                "
              >

                <div
                  className={`
                    max-w-xl
                    transition-all
                    duration-700
                    ease-out
                    ${
                      active === index
                        ? "translate-y-0 opacity-100"
                        : "translate-y-10 opacity-30"
                    }
                  `}
                >

                  <p
                    className="
                      mb-6
                      text-sm
                      uppercase
                      tracking-[0.35em]
                      text-[#718079]
                    "
                  >
                    Point {point.id}
                  </p>


                  <h3
                    className="
                      mb-6
                      text-5xl
                      font-medium
                      leading-tight
                      tracking-[-0.04em]
                    "
                  >
                    {point.title}
                  </h3>


                  <p
                    className="
                      max-w-lg
                      text-lg
                      leading-relaxed
                      text-[#52615b]
                    "
                  >
                    {point.description}
                  </p>

                </div>

              </div>
            ))}

          </div>





          {/* Right Video */}
          <div
            className="
              hidden
              w-1/2
              lg:block
            "
          >

            <div
              className="
                sticky
                top-1/5
                h-[560px]
                
                overflow-hidden
                rounded-3xl
                bg-black
              "
            >

              {points.map((point, index) => (
                <video
                  key={point.video}
                  src={point.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className={`
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                    transition-opacity
                    duration-700
                    ${
                      active === index
                        ? "opacity-100"
                        : "opacity-0"
                    }
                  `}
                />
              ))}

            </div>

          </div>


        </div>

      </div>

    </section>
  );
}