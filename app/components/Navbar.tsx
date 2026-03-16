"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import Terminal from './Terminal';
import ScrollProgress from './ScrollProgress';
import { Terminal as TerminalIcon } from 'lucide-react';

export function Navbar() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/') {
        e.preventDefault();
        setIsTerminalOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <nav className="w-full bg-card border-b-[3px] border-border sticky top-0 z-50">
      <div className="max-w-[1100px] mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-pixel text-primary text-lg hover:-translate-y-px transition-transform">
            Katung.dev 🌾
          </Link>
          <button 
            onClick={() => setIsTerminalOpen(true)}
            className="p-1.5 bg-[#4A3B2C] border-2 border-[#1A1109] rounded-sm text-primary hover:bg-[#5A4B3C] transition-colors"
            title="Open Terminal (Press /)"
          >
            <TerminalIcon size={16} />
          </button>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-sans font-bold text-text-primary">
          <Link href="/#home" className="hover:text-primary transition-colors hover:-translate-y-px">
            Home
          </Link>
          <Link href="/#about" className="hover:text-primary transition-colors hover:-translate-y-px">
            About
          </Link>
          <Link href="/#projects" className="hover:text-primary transition-colors hover:-translate-y-px">
            Projects
          </Link>
          <Link href="/blog" className="hover:text-primary transition-colors hover:-translate-y-px">
            Journal
          </Link>
          <Link href="/#contact" className="hover:text-primary transition-colors hover:-translate-y-px">
            Contact
          </Link>
          <ThemeToggle />
        </div>
      </div>
      <ScrollProgress />
      <Terminal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
    </nav>
  );
}
