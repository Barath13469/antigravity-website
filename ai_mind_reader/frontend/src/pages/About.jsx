import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Video, Music, Cpu, Github, BrainCircuit } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: 'spring' } }
  };

  const techStack = [
    { name: 'React', icon: Code2, desc: 'Frontend UI library', color: 'text-blue-400' },
    { name: 'Vite', icon: Github, desc: 'Build tool', color: 'text-purple-400' },
    { name: 'TailwindCSS', icon: Code2, desc: 'Styling & Animations', color: 'text-cyan-400' },
    { name: 'Framer Motion', icon: Video, desc: 'Smooth Transitions', color: 'text-pink-400' },
    { name: 'face-api.js', icon: BrainCircuit, desc: 'Browser ML Models', color: 'text-green-400' },
    { name: 'Flask (Python)', icon: Cpu, desc: 'Backend API Engine', color: 'text-yellow-400' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-4xl mx-auto py-12"
    >
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gradient">
          About The Project
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          A college tech demo showcasing real-time artificial intelligence running in the browser.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 neon-border relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <BrainCircuit className="w-32 h-32" />
          </div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <Video className="w-6 h-6 text-[var(--color-neon-cyan)]" />
            How the AI Works
          </h2>
          <p className="text-gray-300 leading-relaxed">
            The application accesses your webcam and uses <strong>face-api.js</strong>, a JavaScript API 
            for face detection and face recognition in the browser implemented on top of the tensorflow.js core. 
            It detects your face and analyzes micro-expressions to predict your dominant emotion.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 border-[var(--color-neon-purple)]/30 border-2 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Music className="w-32 h-32" />
          </div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <Music className="w-6 h-6 text-[var(--color-neon-purple)]" />
            Music Recommendation
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Once an emotion is confidently detected, the frontend sends this data to our Python <strong>Flask backend</strong>. 
            The backend maps your mood to a carefully curated Tamil song which is then seamlessly embedded and played using the YouTube API.
          </p>
        </motion.div>
      </div>

      <motion.div variants={containerVariants} initial="hidden" animate="show" className="mb-12">
        <h2 className="text-3xl font-display font-bold text-center mb-8">Tech Stack</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {techStack.map((tech) => (
            <motion.div key={tech.name} variants={itemVariants} className="glass-card p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors cursor-default">
              <tech.icon className={`w-10 h-10 mb-4 ${tech.color}`} />
              <h3 className="font-bold text-lg">{tech.name}</h3>
              <p className="text-sm text-gray-400 mt-2">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default About;
