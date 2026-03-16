"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function Terminal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [history, setHistory] = useState<string[]>(['Welcome to Katung@Portfolio! Type "help" for a list of commands.']);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.toLowerCase().trim();
    const newHistory = [...history, `katung@portfolio:~$ ${input}`];

    switch (cmd) {
      case 'help':
        newHistory.push('Available commands: about, projects, resume, contact, github, journal, clear, exit');
        break;
      case 'about':
        newHistory.push('Navigating to About section...');
        router.push('/#about');
        onClose();
        break;
      case 'projects':
        newHistory.push('Navigating to Projects section...');
        router.push('/#projects');
        onClose();
        break;
      case 'resume':
        newHistory.push('Opening Resume page...');
        router.push('/resume');
        onClose();
        break;
      case 'contact':
        newHistory.push('Navigating to Contact section...');
        router.push('/#contact');
        onClose();
        break;
      case 'journal':
      case 'blog':
        newHistory.push('Opening Journal...');
        router.push('/blog');
        onClose();
        break;
      case 'github':
        newHistory.push('Opening GitHub profile...');
        window.open('https://github.com/akkatung159', '_blank');
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case 'exit':
        onClose();
        break;
      default:
        newHistory.push(`Command not found: ${cmd}. Type "help" for commands.`);
    }

    setHistory(newHistory);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-100 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="w-full max-w-2xl bg-[#2C1E14] stardew-border p-1 rounded-sm overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-[#4A3B2C] border-b-2 border-[#1A1109] p-2 flex justify-between items-center">
            <span className="font-pixel text-[10px] text-primary">KATUNG TERMINAL v1.0</span>
            <button onClick={onClose} className="text-text-muted hover:text-white font-pixel text-xs px-2">X</button>
          </div>

          {/* Body */}
          <div className="p-6 font-mono text-green-400 text-sm h-[400px] flex flex-col">
            <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-2 mb-4 scrollbar-hide">
              {history.map((line, i) => (
                <div key={i} className="leading-relaxed whitespace-pre-wrap">{line}</div>
              ))}
            </div>
            <form onSubmit={handleCommand} className="flex gap-2 items-center">
              <span className="text-yellow-500 font-bold">katung@portfolio:~$</span>
              <input 
                autoFocus
                className="flex-1 bg-transparent border-none outline-none text-green-400 font-mono"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
