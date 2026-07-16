"use client";

import { motion } from "framer-motion";
import AnimatedText from "./heroContentSection/AnimatedText";
import AnimatedP from "./heroContentSection/AnimatedP";



const reveal = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: (delay: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function HeroContent() {
  return (
    <div className="absolute inset-0 z-20">

       <AnimatedText
  text={"We have reinvented the future of logistics"}
/>

<AnimatedP 
 text={"through the yard."}
 />

<AnimatedP 

 text={"AI-native technology that turns manual tasks into connected missions."}
 />


    </div>
  );
}