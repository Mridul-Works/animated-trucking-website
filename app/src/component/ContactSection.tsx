"use client";

import React from "react";

export default function ContactSection() {
  return (
    <section
      className="
        min-h-screen
        bg-white
        px-6
        py-24
        lg:px-24
      "
    >

      {/* Heading */}
      <div
        className="
          mx-auto
          max-w-6xl
          text-center
        "
      >
        <h1
          className="
            text-[clamp(2.2rem,4vw,4rem)]
            leading-[1.08]
            font-semibold
            tracking-[-0.04em]
            text-[#062b2c]
          "
        >
          Contact us and we will be in touch
          <br />
          same day, your way
        </h1>
      </div>



      <div
        className="
          mx-auto
          mt-24
          grid
          max-w-7xl
          grid-cols-1
          gap-14
          lg:grid-cols-2
          lg:gap-20
          items-center
        "
      >


        {/* Left */}
        <div>


          <p
            className="
              max-w-lg
              text-lg
              leading-relaxed
              text-[#163b3c]
              font-normal
            "
          >
            Fill out the form, and we’ll be happy to discuss how
            Terminal can help you build the yard of the future.
          </p>



          <div
            className="
              mt-8
              border-l
              border-lime-400
              pl-6
            "
          >

            <ul
              className="
                space-y-4
                text-lg
                text-neutral-600
              "
            >

              {[
                "30-minute demo",
                "Needs discovery call",
                "Yard ROI assessment",
              ].map((item)=>(
                <li
                  key={item}
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >

                  <span
                    className="
                      text-lime-400
                      text-xl
                    "
                  >
                    •
                  </span>

                  {item}

                </li>
              ))}


            </ul>


          </div>




          {/* Trusted */}
          <div
            className="
              mt-20
            "
          >

            <p
              className="
                text-sm
                uppercase
                tracking-[0.18em]
                text-neutral-400
              "
            >
              Trusted by those in the know
            </p>



            <div
              className="
                mt-8
                flex
                flex-wrap
                gap-8
                opacity-40
                grayscale

              "
            >

              {[
                "Ryder",
                "HONDA",
                "Ocean Spray",
                "DSV",
                "NFI",
                "GOODYEAR",
              ].map(
                logo=>(
                  <span
                    key={logo}
                    className="
                      text-sm
                      font-semibold
                      tracking-tight
                      text-black
                    "
                  >
                    {logo}
                  </span>
                )
              )}

            </div>


          </div>


        </div>





        {/* Form */}
        <div
          className="
            rounded-[24px]
            bg-[#062d2e]
            p-8
            lg:p-10
            shadow-[0_20px_60px_rgba(0,0,0,0.08)]
          "
        >

          <div
            className="
              grid
              gap-x-10
              gap-y-8
              md:grid-cols-2
            "
          >

            <Input
              label="Full Name *"
              value="John Doe"
            />


            <Input
              label="Role or position *"
              value="Project manager"
            />


            <Input
              label="Phone number"
              value="(323) 555-0147"
            />


            <Input
              label="Email *"
              value="name@email.com"
            />


            <div
              className="
                md:col-span-2
              "
            >

              <Input
                label="Company name *"
                value="Acme"
              />

            </div>


            <div
              className="
                md:col-span-2
              "
            >

              <label
                className="
                  text-sm
                  font-medium
                  text-white
                "
              >
                How Can We Help? *
              </label>


              <div
                className="
                  mt-4
                  h-16
                  border-b
                  border-white/20
                "
              />

            </div>


          </div>


        </div>


      </div>

    </section>
  );
}





function Input({
  label,
  value,
}:{
  label:string;
  value:string;
}) {

  return (

    <div>

      <label
        className="
          text-sm
          font-medium
          text-white
        "
      >
        {label}
      </label>


      <div
        className="
          mt-3
          border-b
          border-white/20
          pb-3
          text-base
          text-white/60
        "
      >
        {value}
      </div>


    </div>

  );
}