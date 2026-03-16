"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface WoodenPanelProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}

export default function WoodenPanel({ children, className = "", animate = true }: WoodenPanelProps) {
  const content = (
    <div className={`bg-wood stardew-border p-6 rounded-sm ${className}`}>
      <div className="bg-background/20 backdrop-blur-sm p-4 h-full">
        {children}
      </div>
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {content}
    </motion.div>
  );
}
