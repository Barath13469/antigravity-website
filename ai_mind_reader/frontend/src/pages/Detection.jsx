import React, { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import CameraFeed from '../components/CameraFeed';
import EmotionResult from '../components/EmotionResult';
import MusicPlayer from '../components/MusicPlayer';

const Detection = () => {
  const [detectedData, setDetectedData] = useState(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [isLoadingApi, setIsLoadingApi] = useState(false);
  const lastEmotionSent = useRef(null);

  const fetchMusicRecommendation = async (emotionPayload) => {
    setIsLoadingApi(true);
    try {
      const response = await fetch('http://localhost:5000/detect-emotion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emotionPayload),
      });
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const data = await response.json();
      setDetectedData(data);
      lastEmotionSent.current = emotionPayload.emotion;
    } catch (error) {
      console.error("Failed to fetch recommendation", error);
    } finally {
      setIsLoadingApi(false);
    }
  };

  const handleEmotionDetected = useCallback((data) => {
    // Only fetch new recommendation if emotion changes significantly or it's the first time
    if (data.emotion !== lastEmotionSent.current) {
      fetchMusicRecommendation(data);
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-8"
    >
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-display font-bold mb-4 text-gradient">
          Real-time Detection
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Look directly into the camera. We analyze your expression completely locally and privately.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 h-full">
        {/* Left Column: Camera Feed */}
        <div className="flex flex-col gap-6">
          <div className="glass-card p-2 md:p-6 rounded-3xl neon-border min-h-[400px] flex items-center justify-center relative overflow-hidden">
             <CameraFeed onDetect={handleEmotionDetected} setIsDetecting={setIsDetecting} />
          </div>
        </div>

        {/* Right Column: Results & Music */}
        <div className="flex flex-col gap-8">
          <div className="glass-card p-6 md:p-8 rounded-3xl min-h-[220px] relative overflow-hidden">
            <EmotionResult data={detectedData} isDetecting={isDetecting} isLoading={isLoadingApi && !detectedData} />
          </div>

          <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden flex-grow flex items-center justify-center min-h-[300px]">
             <MusicPlayer data={detectedData} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Detection;
