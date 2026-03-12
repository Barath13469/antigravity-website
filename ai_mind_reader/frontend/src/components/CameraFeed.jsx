import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import * as faceapi from 'face-api.js';
import { Camera, CameraOff, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CameraFeed = ({ onDetect, setIsDetecting }) => {
  const webcamRef = useRef(null);
  const [isModelsLoaded, setIsModelsLoaded] = useState(false);
  const [cameraActive, setCameraActive] = useState(true);
  const [error, setError] = useState(null);

  // Load Models
  useEffect(() => {
    const loadModels = async () => {
      try {
        const MODEL_URL = '/models';
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        setIsModelsLoaded(true);
      } catch (err) {
        console.error("Error loading models:", err);
        setError("Failed to load AI models. Make sure models are in public/models folder.");
      }
    };
    loadModels();
  }, []);

  // Detection Loop
  useEffect(() => {
    let interval;
    if (isModelsLoaded && cameraActive) {
      setIsDetecting(true);
      interval = setInterval(async () => {
        if (webcamRef.current && webcamRef.current.video && webcamRef.current.video.readyState === 4) {
          const video = webcamRef.current.video;
          
          try {
            const detections = await faceapi.detectSingleFace(
              video, 
              new faceapi.TinyFaceDetectorOptions()
            ).withFaceExpressions();

            if (detections && detections.expressions) {
              // Find the most dominant expression
              const expressions = detections.expressions;
              const emotionMap = Object.entries(expressions);
              let maxEmotion = emotionMap[0];
              
              for(let i = 1; i < emotionMap.length; i++) {
                if(emotionMap[i][1] > maxEmotion[1]) {
                  maxEmotion = emotionMap[i];
                }
              }

              // Send to parent component to trigger API call
              // We only want to trigger it if confidence is somewhat decent
              if (maxEmotion[1] > 0.5) {
                onDetect({
                  emotion: maxEmotion[0], // e.g., 'happy'
                  confidence: maxEmotion[1]
                });
              }
            }
          } catch(err) {
            console.error("Detection error:", err);
          }
        }
      }, 2000); // Check every 2 seconds
    } else {
      setIsDetecting(false);
    }

    return () => clearInterval(interval);
  }, [isModelsLoaded, cameraActive, onDetect, setIsDetecting]);

  const toggleCamera = () => {
    setCameraActive(!cameraActive);
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      {error ? (
        <div className="text-red-400 p-4 text-center">{error}</div>
      ) : !isModelsLoaded ? (
        <div className="flex flex-col items-center text-[var(--color-neon-cyan)]">
          <Loader2 className="w-12 h-12 animate-spin mb-4" />
          <p className="animate-pulse">Loading Neural Networks...</p>
        </div>
      ) : (
        <>
          <div className={`relative rounded-2xl overflow-hidden shadow-lg border border-white/10 ${!cameraActive && 'hidden'}`}>
             <Webcam
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/jpeg"
                videoConstraints={{
                  width: 640,
                  height: 480,
                  facingMode: "user"
                }}
                className="w-full h-auto transform -scale-x-100 object-cover"
             />
             
             {/* Scanning Line Animation */}
             <motion.div 
               animate={{ top: ['0%', '100%', '0%'] }}
               transition={{ duration: 3, ease: "linear", repeat: Infinity }}
               className="absolute left-0 w-full h-0.5 bg-[var(--color-neon-cyan)] shadow-[0_0_15px_#00f3ff] z-10"
             />
          </div>

          {!cameraActive && (
            <div className="flex flex-col items-center text-gray-500 py-12">
              <CameraOff className="w-16 h-16 mb-4 opacity-50" />
              <p>Camera is turned off</p>
            </div>
          )}

          <button 
            onClick={toggleCamera}
            className="absolute bottom-4 right-4 p-3 rounded-full bg-black/50 backdrop-blur-md border border-white/20 hover:bg-white/10 transition-colors z-20 group"
          >
            {cameraActive ? (
               <CameraOff className="w-5 h-5 text-gray-400 group-hover:text-red-400" />
            ) : (
               <Camera className="w-5 h-5 text-[var(--color-neon-cyan)] group-hover:text-white" />
            )}
          </button>
        </>
      )}
    </div>
  );
};

export default CameraFeed;
