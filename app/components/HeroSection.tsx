"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Button } from "./Button";
import DialogueBox from "./DialogueBox";
import Link from "next/link";

interface HeroSectionProps {
  fadeUp: Variants;
}

export default function HeroSection({ fadeUp }: HeroSectionProps) {
  const [isClucking, setIsClucking] = React.useState(false);

  const handleChickenClick = () => {
    setIsClucking(true);
    setTimeout(() => setIsClucking(false), 1000);
    
    // Local chicken sound asset
    const audio = new Audio('/chicken.wav');
    audio.volume = 0.5;
    audio.play().catch(() => console.log("Audio play blocked - Interaction required"));
  };

  return (
    <motion.section 
      id="home"
      initial="hidden"
      whileInView="visible"
      variants={fadeUp}
      className="flex flex-col md:flex-row items-center gap-12 pt-12 pb-12 relative bg-hero-pattern rounded-3xl px-8 md:px-12 border-2 border-border/20 shadow-inner"
    >
      {/* Visual Cluck Feedback */}
      {isClucking && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 0 }}
          animate={{ opacity: 1, scale: 1.2, y: -50 }}
          exit={{ opacity: 0 }}
          className="absolute left-[80%] top-[70%] z-50 pointer-events-none"
        >
          <span className="font-pixel text-primary text-xl drop-shadow-lg text-shadow-pixel">CLUCK!</span>
        </motion.div>
      )}
      <div className="flex-1 space-y-6">
        <DialogueBox name="Katung">
          <h1 className="text-4xl md:text-5xl font-pixel text-primary leading-tight mb-4 text-shadow-pixel">
            Hi, I&apos;m Ekkrit 🌿
          </h1>
          <p className="text-text-primary text-lg leading-relaxed">
            &quot;Building innovative solutions with passion and precision. Computer Science student specializing in modern web technologies and software development. Building cozy software, mobile apps, and developer tools.&quot;
          </p>
        </DialogueBox>
        
        <div className="flex flex-wrap gap-4 pt-4">
          <a href="#about">
            <Button variant="primary">Explore My Work</Button>
          </a>
          <Link href="/resume">
            <Button variant="secondary">View Resume</Button>
          </Link>
          <a href="#contact">
            <Button variant="secondary">Get in Touch</Button>
          </a>
        </div>
      </div>
      
      <div className="relative group">
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="w-[200px] h-[200px] md:w-[250px] md:h-[250px] shrink-0 border-4 border-primary rounded-full overflow-hidden relative z-10"
        >
           <Image
             src="/profilePic.webp"
             alt="Ekkrit Kanchanasiri"
             fill
             className="object-cover"
             priority
           />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleChickenClick}
          className="absolute -bottom-4 -left-8 w-16 h-16 cursor-pointer z-20"
          title="Click me! 🐔"
        >
          <Image src="/chicken.png" alt="Stardew Chicken" width={64} height={64} className="pixel-antialiased" />
        </motion.div>
      </div>
    </motion.section>
  );
}
