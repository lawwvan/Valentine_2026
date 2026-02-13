  import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export function MusicPlayerCinematic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Start with sound
  const [showTooltip, setShowTooltip] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const hasStartedRef = useRef(false);

  // YouTube Video ID untuk Love - Keyshia Cole
  const youtubeVideoId = "YKuHdOxj46I";

  // Function to send command to YouTube iframe
  const sendCommand = (func: string, args: any = '') => {
    const iframe = iframeRef.current;
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage(
        JSON.stringify({
          event: 'command',
          func: func,
          args: args
        }),
        '*'
      );
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      sendCommand('pauseVideo');
    } else {
      // First time user plays: seek to ~20s, then play
      if (!hasStartedRef.current) {
        sendCommand('seekTo', [20, true]);
        hasStartedRef.current = true;
      }
      sendCommand('playVideo');
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (isMuted) {
      sendCommand('unMute');
    } else {
      sendCommand('mute');
    }
    setIsMuted(!isMuted);
  };

  return (
    <>
      {/* Hidden YouTube Player */}
      <iframe
        ref={iframeRef}
        id="youtube-player-cinematic"
        style={{ display: 'none' }}
        src={`https://www.youtube.com/embed/${youtubeVideoId}?enablejsapi=1&loop=1&playlist=${youtubeVideoId}&autoplay=0&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&playsinline=1&mute=0&origin=${window.location.origin}`}
        allow="autoplay; encrypted-media"
        allowFullScreen
        title="YouTube Music Player"
      />

      {/* Music Player Bar - Top positioned */}
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <div 
          className="relative overflow-hidden"
          style={{
            background: 'linear-gradient(to bottom, rgba(10, 14, 39, 0.95), rgba(10, 14, 39, 0.7))',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
          }}
        >
          {/* Animated waveform background */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bottom-0 bg-gradient-to-t from-[#d4af37] to-transparent"
                style={{
                  left: `${i * 2}%`,
                  width: '1.5%',
                }}
                animate={{
                  height: isPlaying 
                    ? [`${10 + Math.random() * 20}%`, `${30 + Math.random() * 40}%`, `${10 + Math.random() * 20}%`]
                    : '10%',
                }}
                transition={{
                  duration: 0.8 + Math.random() * 0.4,
                  repeat: Infinity,
                  delay: i * 0.05,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Main content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
            {/* Left side - Song info */}
            <div className="flex items-center gap-4 flex-1">
              {/* Play/Pause button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={togglePlay}
                className="w-12 h-12 rounded-full flex items-center justify-center relative group"
                style={{
                  background: 'linear-gradient(135deg, #d4af37, #f4e5b8)',
                  boxShadow: isPlaying 
                    ? '0 0 30px rgba(212, 175, 55, 0.6)' 
                    : '0 4px 15px rgba(212, 175, 55, 0.3)',
                }}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-[#0a0e27]" fill="currentColor" />
                ) : (
                  <Play className="w-5 h-5 text-[#0a0e27] ml-0.5" fill="currentColor" />
                )}

                {/* Pulse rings when playing */}
                {isPlaying && (
                  <>
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[#d4af37]"
                      animate={{
                        scale: [1, 1.5],
                        opacity: [0.5, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[#d4af37]"
                      animate={{
                        scale: [1, 1.5],
                        opacity: [0.5, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: 0.75,
                      }}
                    />
                  </>
                )}
              </motion.button>

              {/* Song info */}
              <div className="flex flex-col">
                <p className="text-white text-sm md:text-base font-medium">
                  Keyshia Cole - Love
                </p>
                <p className="text-gray-400 text-xs md:text-sm">
                  {isPlaying ? 'Now Playing' : 'Paused'}
                </p>
              </div>
            </div>

            {/* Center - Progress line (simulated) */}
            <div className="hidden md:flex flex-1 max-w-md">
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #d4af37, #f4e5b8)',
                    boxShadow: '0 0 10px rgba(212, 175, 55, 0.5)',
                  }}
                  animate={{
                    width: isPlaying ? ['0%', '100%'] : '0%',
                  }}
                  transition={{
                    duration: 240, // 4 minutes
                    ease: "linear",
                  }}
                />
              </div>
            </div>

            {/* Right side - Volume */}
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleMute}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{
                  background: isMuted ? 'rgba(255, 255, 255, 0.1)' : 'rgba(212, 175, 55, 0.2)',
                }}
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-gray-400" />
                ) : (
                  <Volume2 className="w-5 h-5 text-[#d4af37]" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Glowing bottom line */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, #d4af37, transparent)',
            }}
            animate={{
              opacity: isPlaying ? [0.3, 1, 0.3] : 0.3,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </div>

        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && !isPlaying && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-4 py-2 rounded-lg whitespace-nowrap"
              style={{
                background: 'rgba(10, 14, 39, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
              }}
            >
              <p className="text-sm text-gray-300">
                ✨ Play this song while you read our story
              </p>
              <div 
                className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45"
                style={{
                  background: 'rgba(10, 14, 39, 0.95)',
                  borderLeft: '1px solid rgba(212, 175, 55, 0.3)',
                  borderTop: '1px solid rgba(212, 175, 55, 0.3)',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
