"use client";

import React, { useState } from "react";

const brands = [
  "DSV",
  "Lineage",
  "Goodyear",
  "Ocean Spray",
  "Culligan",
  "NFI",
  "Ryder",
  "hp",
  "TJ MAXX",
  "PROLOGIS",
  "VINCE",
  "STANLEY",
  "PAC",
  "MARC JACOBS",
  "PODS",
  "FOXCONN",
  "NINE WEST",
  "KIRKLAND",
  "DB SCHENKER",
  "KASPER",
];


const BrandCell = ({ name }: { name: string }) => {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  const [active, setActive] = useState(false);


  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };


  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setActive(false);

        setMouse({
          x: 0,
          y: 0,
        });
      }}
      className="
        group
        relative
        flex
        h-32
        items-center
        justify-center
        overflow-hidden
        bg-white
      "
    >

      {/* Moving hover gradient */}
      <div
        className="
          pointer-events-none
          absolute
          z-0
          h-44
          w-44
          rounded-full
          bg-[#dfffbd]
          blur-2xl
          transition-opacity
          duration-500
        "
        style={{
          left: mouse.x,
          top: mouse.y,
          transform: "translate(-50%, -50%)",
          opacity: active ? 0.75 : 0,
        }}
      />


      {/* Inner hover border */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-10
          border
          border-transparent
          transition-all
          duration-300
          group-hover:border-[#d6e8c9]
        "
      />


      {/* Brand Name */}
      <span
        className="
          relative
          z-20
          select-none
          text-center
          text-xl
          font-semibold
          tracking-tight
          text-[#071f20]
          opacity-80
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      >
        {name}
      </span>

    </div>
  );
};



export default function TrustedBrands() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
        py-24
      "
    >

      <div
        className="
          mx-auto
          max-w-7xl
          px-6
        "
      >

        {/* Heading */}
        <div
          className="
            mx-auto
            mb-24
            max-w-5xl
            text-center
          "
        >
          <h2
            className="
              text-[clamp(3rem,6vw,5.8rem)]
              font-medium
              leading-[0.95]
              tracking-[-0.06em]
              text-[#062526]
            "
          >
            Powering the yards behind
            <br />
            the brands you know
          </h2>
        </div>


        {/* Brand Grid */}
        <div
          className="
            grid
            grid-cols-2
            overflow-hidden
            border
            border-[#dfe4df]
            sm:grid-cols-3
            md:grid-cols-10
          "
        >

          {brands.map((brand) => (
            <div
              key={brand}
              className="
                border-r
                border-b
                border-[#dfe4df]
              "
            >
              <BrandCell name={brand} />
            </div>
          ))}

        </div>

      </div>


      {/* Background Grid */}
      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          bottom-0
          -z-10
          h-72
          bg-[linear-gradient(to_right,#edf0ed_1px,transparent_1px),linear-gradient(to_bottom,#edf0ed_1px,transparent_1px)]
          bg-[size:140px_140px]
          opacity-40
        "
      />

    </section>
  );
}