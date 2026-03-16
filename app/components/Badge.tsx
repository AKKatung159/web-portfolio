"use client";

import { motion, HTMLMotionProps } from 'framer-motion';

interface BadgeProps extends HTMLMotionProps<"span"> {
  children: React.ReactNode;
}

export function Badge({ children, className = '', ...props }: BadgeProps) {
  return (
    <motion.span 
      whileHover={{ scale: 1.1, rotate: 2 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 500, damping: 15 }}
      className={`bg-[#4A3B2C] border-2 border-[#2A1E12] text-primary px-3 py-1 text-[10px] font-pixel inline-block rounded-sm shadow-[inset_1px_1px_0_rgba(255,255,255,0.1)] cursor-default ${className}`}
      {...props}
    >
      {children}
    </motion.span>
  );
}

