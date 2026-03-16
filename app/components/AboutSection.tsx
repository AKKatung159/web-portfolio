"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import WoodenPanel from "./WoodenPanel";
import { Badge } from "./Badge";

interface SkillGroup {
  name: string;
  tools: string[];
}

interface AboutSectionProps {
  fadeUp: Variants;
  skills: SkillGroup[];
  journeys: string[];
}

export default function AboutSection({ fadeUp, skills, journeys }: AboutSectionProps) {
  const [leafKey, setLeafKey] = useState(0);
  const handleTreeClick = () => {
    setLeafKey(prev => prev + 1);
  };

  return (
    <motion.section 
      id="about"
      initial="hidden"
      whileInView="visible"
      variants={fadeUp}
      className="flex flex-col gap-12 scroll-mt-24"
    >
      <div className="flex items-center gap-4">
        <h1 className="text-4xl font-pixel text-primary">About Me 🌾</h1>
      </div>
      
      <WoodenPanel animate={false} className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h2 className="text-2xl font-pixel text-primary mb-4">Hi, I&apos;m Katung!</h2>
          <p className="text-text-primary leading-relaxed text-lg mb-4">
            I&apos;m Ekkrit Kanchanasiri, currently pursuing my Bachelor&apos;s degree in Computer Science at Chulalongkorn University. As a fourth-year student, I&apos;ve developed a deep passion for creating innovative software solutions that make a real impact.
          </p>
        </div>
        <div className="relative shrink-0">
          <motion.div
            whileHover={{ rotate: 2 }}
            onClick={handleTreeClick}
            className="w-[180px] h-[220px] relative cursor-pointer"
            title="Give it a shake! 🌳"
          >
            <Image src="/tree.png" alt="Stardew Tree" fill className="object-contain" />
          </motion.div>
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`${leafKey}-${i}`}
              initial={{ opacity: 0, y: 0, x: 20 + i * 20 }}
              animate={leafKey > 0 ? { 
                opacity: [0, 1, 0], 
                y: [0, 150], 
                x: [20 + i * 20, 0 + i * 10, 30 + i * 20],
                rotate: [0, 180, 360]
              } : {}}
              transition={{ duration: 2, delay: i * 0.3 }}
              className="absolute top-10 pointer-events-none"
            >
              <Image src="/leaf.png" alt="Leaf" width={80} height={80} />
            </motion.div>
          ))}
        </div>
      </WoodenPanel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-2xl font-pixel text-primary">Inventory Slots</h2>
          <div className="bg-[#1A1A1A]/50 stardew-border p-6 grid grid-cols-2 gap-4">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="space-y-3">
                <h3 className="font-pixel text-[10px] text-text-muted uppercase tracking-tighter">{skillGroup.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.tools.map((tool: string) => (
                    <Badge key={tool}>{tool}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-pixel text-primary">My Journey</h2>
          <ul className="space-y-3">
            {journeys.map((item, idx) => (
              <li key={idx} className="flex gap-4 text-text-muted leading-relaxed">
                <span className="bg-card px-2 min-w-[60px] h-8 flex items-center justify-center rounded stardew-border shrink-0 text-[10px] font-pixel">{item.split(' ')[0]}</span>
                <span className="flex-1 bg-card/30 p-2 stardew-border rounded-sm">{item.substring(item.indexOf(' ') + 1)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}
