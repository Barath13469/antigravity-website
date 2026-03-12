import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Sparkles, Play } from 'lucide-react';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center min-h-[80vh] text-center"
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        className="mb-8 relative"
      >
        <div className="absolute inset-0 bg-[var(--color-neon-cyan)] blur-[100px] opacity-20 rounded-full w-64 h-64 mx-auto" />
        <Brain className="w-32 h-32 mx-auto text-[var(--color-neon-purple)] animate-pulse-slow relative z-10" />
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-5xl md:text-7xl font-display font-black mb-6 tracking-tight"
      >
        AI <span className="text-gradient">Mind Reader</span>
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-lg md:text-2xl text-gray-300 mb-12 max-w-2xl font-light leading-relaxed"
      >
        Facial Emotion Detection with <br className="hidden md:block" />
        <span className="text-white font-medium">Tamil Music Recommendation</span>
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex gap-6 flex-col sm:flex-row"
      >
        <Link
          to="/detect"
          className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-purple)] rounded-full text-white font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(188,19,254,0.4)]"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <Play className="w-5 h-5 fill-current relative z-10" />
          <span className="relative z-10">Start Camera</span>
        </Link>

        <Link
          to="/about"
          className="group inline-flex items-center justify-center gap-3 px-8 py-4 glass-card rounded-full text-white font-medium hover:bg-white/10 transition-colors"
        >
          <Sparkles className="w-5 h-5 text-[var(--color-neon-cyan)]" />
          <span>How it works</span>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default Home;
