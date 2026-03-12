import React from 'react';
import { motion } from 'framer-motion';
import { Activity, BrainCircuit } from 'lucide-react';

const EmotionResult = ({ data, isDetecting, isLoading }) => {
  if (!isDetecting && !data) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 opacity-60">
        <BrainCircuit className="w-16 h-16 mb-4" />
        <p>Turn on camera to analyze emotion</p>
      </div>
    );
  }

  if (isLoading || (!data && isDetecting)) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-[var(--color-neon-cyan)]">
        <Activity className="w-12 h-12 animate-pulse mb-4" />
        <p className="animate-pulse">Analyzing neural patterns...</p>
      </div>
    );
  }

  const confidencePercentage = Math.round(data.confidence * 100);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col h-full justify-between"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">
            Detected Emotion
          </h2>
          <h3 className="text-3xl font-display font-bold text-gradient capitalize flex items-center gap-3">
            {data.emotion}
            <span className="text-4xl drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] bg-white/10 rounded-full p-2">
              {data.emoji}
            </span>
          </h3>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2 text-gray-300">
          <span>Confidence Score</span>
          <span className="text-[var(--color-neon-cyan)] font-bold">{confidencePercentage}%</span>
        </div>
        <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden border border-white/10 relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${confidencePercentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-purple)]"
          />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSJ0cmFuc3BhcmVudCIvPgo8cGF0aCBkPSJNMCA4TDEwIC0yWk0yIDEwTDEyIDBaIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4yKSIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjwvc3ZnPg==')] opacity-30" />
        </div>
      </div>

      <motion.p 
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-300 italic border-l-2 border-[var(--color-neon-purple)] pl-4 py-2 bg-white/5 rounded-r-lg"
      >
        "{data.message}"
      </motion.p>
    </motion.div>
  );
};

export default EmotionResult;
