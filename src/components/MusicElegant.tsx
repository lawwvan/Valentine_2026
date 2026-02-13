import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export function MusicElegant() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // YouTube Video ID - GANTI INI dengan video yang sebenarnya
  const youtubeVideoId = 'YOUR_YOUTUBE_VIDEO_ID';

  const togglePlay = () => {
    const iframe = document.getElementById('youtube-player-elegant') as HTMLIFrameElement;
    if (isPlaying) {
      iframe?.contentWindow?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    } else {
      iframe?.contentWindow?.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const iframe = document.getElementById('youtube-player-elegant') as HTMLIFrameElement;
    if (isMuted) {
      iframe?.contentWindow?.postMessage('{"event":"command","func":"unMute","args":""}', '*');
    } else {
      iframe?.contentWindow?.postMessage('{"event":"command","func":"mute","args":""}', '*');
    }
    setIsMuted(!isMuted);
  };

  return (
    <>
      {/* Hidden YouTube Player */}
      <iframe
        id="youtube-player-elegant"
        style={{ display: 'none' }}
        src={`https://www.youtube.com/embed/${youtubeVideoId}?enablejsapi=1&loop=1&playlist=${youtubeVideoId}`}
        allow="autoplay"
      />

      {/* Music Player - Subtle bottom corner */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <div 
          className="rounded-full p-4 backdrop-blur-sm flex items-center gap-4"
          style={{
            background: 'rgba(254, 249, 246, 0.9)',
            border: '1px solid rgba(212, 165, 165, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
          }}
        >
          {/* Play/Pause */}
          <motion.button
            onClick={togglePlay}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-full flex items-center justify-center relative"
            style={{
              background: '#d4a5a5',
            }}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white" fill="white" />
            ) : (
              <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
            )}
            
            {/* Pulse when playing */}
            {isPlaying && (
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ border: '2px solid #d4a5a5' }}
                animate={{
                  scale: [1, 1.4],
                  opacity: [0.5, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              />
            )}
          </motion.button>

          {/* Song info */}
          <div className="pr-2">
            <p 
              className="text-sm leading-tight mb-0.5"
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                color: '#5a4a42',
                fontWeight: 500,
              }}
            >
              Love
            </p>
            <p 
              className="text-xs"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                color: '#9d8b85',
              }}
            >
              Keyshia Cole
            </p>
          </div>

          {/* Volume */}
          <motion.button
            onClick={toggleMute}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-full flex items-center justify-center"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" style={{ color: '#9d8b85' }} />
            ) : (
              <Volume2 className="w-4 h-4" style={{ color: '#d4a5a5' }} />
            )}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
