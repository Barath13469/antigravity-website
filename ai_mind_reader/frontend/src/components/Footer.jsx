import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full py-6 mt-12 text-center text-sm text-gray-400 border-t border-[var(--color-glass-border)] bg-[var(--color-dark-bg)] backdrop-blur-md">
      <p className="flex items-center justify-center gap-2">
        Built with <Heart className="w-4 h-4 text-[var(--color-neon-pink)] animate-pulse" /> for AI & Music lovers
      </p>
      <p className="mt-2 text-xs opacity-60">AI Mind Reader - College Project Demo</p>
    </footer>
  );
};

export default Footer;
