"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectSlideshowProps {
  images: string[];
  title: string;
}

export default function ProjectSlideshow({ images, title }: ProjectSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="w-full md:w-1/3 aspect-video md:aspect-4/3 relative overflow-hidden border-4 border-border shrink-0 bg-black/20 group">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <Image
            src={images[currentIndex]}
            alt={`${title} - screenshot ${currentIndex + 1}`}
            fill
            className="object-contain pixel-antialiased"
            loading="lazy"
          />
        </motion.div>
      </AnimatePresence>

      {images.length > 1 && (
        <>
          {/* Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-primary border-2 border-border p-1 z-20 transition-colors opacity-0 group-hover:opacity-100"
          >
            <span className="font-pixel text-[10px]">◀</span>
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-primary border-2 border-border p-1 z-20 transition-colors opacity-0 group-hover:opacity-100"
          >
            <span className="font-pixel text-[10px]">▶</span>
          </button>

          {/* Indicators */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-20">
            {images.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 border border-border ${
                  idx === currentIndex ? "bg-primary" : "bg-card/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
