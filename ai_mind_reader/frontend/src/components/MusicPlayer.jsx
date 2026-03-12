import React from 'react';
import { Music, Disc } from 'lucide-react';
import { motion } from 'framer-motion';

const MusicPlayer = ({ data }) => {
  if (!data || !data.song_url) {
    return (
      <div className="flex flex-col items-center justify-center text-gray-500 opacity-60 h-full w-full">
        <Music className="w-16 h-16 mb-4" />
        <p>Waiting for emotion to recommend music...</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full h-full flex flex-col"
    >
      <div className="flex items-center gap-3 mb-4">
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 4, ease: "linear", repeat: Infinity }}
        >
          <Disc className="w-6 h-6 text-[var(--color-neon-pink)]" />
        </motion.div>
        <h2 className="text-lg font-bold">Recommended Vibe</h2>
      </div>
      
      <div className="w-full relative pt-[56.25%] rounded-xl overflow-hidden border border-[var(--color-glass-border)] neon-border bg-black">
        <iframe 
          className="absolute inset-0 w-full h-full"
          src={data.song_url} 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
        ></iframe>
      </div>
    </motion.div>
  );
};

export default MusicPlayer;
