import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function MusicPlayer() {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // Start with sound
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const hasStartedRef = useRef(false);

  // YouTube Video ID untuk Keyshia Cole - Love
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
        id="youtube-player"
        style={{ display: 'none' }}
        src={`https://www.youtube.com/embed/${youtubeVideoId}?enablejsapi=1&loop=1&playlist=${youtubeVideoId}&autoplay=0&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&playsinline=1&mute=0&origin=${window.location.origin}`}
        allow="autoplay; encrypted-media"
        allowFullScreen
        title="YouTube Music Player"
      />

      <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 bg-white/80 backdrop-blur-md rounded-full shadow-lg px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3">
        <button
          onClick={togglePlay}
          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full bg-primary text-white hover:bg-primary/80 transition-all"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5" />}
        </button>
        
        <div className="hidden sm:flex flex-col">
          <span className="text-xs text-gray-900">{t('music.playing')}</span>
          <span className="text-[10px] text-gray-500">Keyshia Cole - Love</span>
        </div>

        <button
          onClick={toggleMute}
          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 transition-all"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
        </button>
      </div>
    </>
  );
}