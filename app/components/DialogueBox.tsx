"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface DialogueBoxProps {
  children: React.ReactNode;
  className?: string;
  name?: string;
}

export default function DialogueBox({ children, className = "", name }: DialogueBoxProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      className={`relative ${className}`}
    >
      <div className="parchment-bg p-8 rounded-lg pixel-corners relative z-10">
        <div className="font-sans text-lg text-[#3a1f0d] leading-relaxed text-shadow-pixel">
          {children}
        </div>
        <div className="absolute bottom-4 right-4 animate-bounce">
          <span className="text-primary text-xl">▼</span>
        </div>
      </div>
      
      {name && (
        <div className="absolute -top-6 left-8 bg-[#9d6b41] border-4 border-[#542d13] px-4 py-1 text-white font-pixel text-xs shadow-md z-20">
          {name}
        </div>
      )}
    </motion.div>
  );
}
