"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const progressPercent = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="absolute bottom-0 left-0 right-0 h-1 z-20 pointer-events-none hidden md:block">
      {/* Background track */}
      <div className="absolute inset-0 bg-border/5 backdrop-blur-sm" />
      
      {/* Progress line */}
      <motion.div
        className="absolute top-0 left-0 h-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]"
        style={{ scaleX, transformOrigin: "0%" }}
      />
      
      {/* Thematic Icon (Horse) following the progress */}
      <motion.div
        className="absolute top-0 w-8 h-8 pointer-events-none"
        style={{ left: progressPercent, x: "-50%", y: "-60%" }}
      >
        <Image 
          src="/horse.png" 
          alt="Stardew Horse" 
          width={32} 
          height={32} 
          className="pixel-antialiased drop-shadow-md brightness-110"
        />
      </motion.div>
    </div>
  );
}

