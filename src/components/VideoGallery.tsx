import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Play, Download } from 'lucide-react';
import { WhiteRose, WhiteRosePetal } from './WhiteRose';
import { FloatingParticles } from './FloatingParticles';
import { useLanguage } from '../contexts/LanguageContext';
import PoebeVideo from '../assets/happy valentine.mp4';

export function VideoGallery() {
  const { t } = useLanguage();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const videos = [
    {
      title: t('video.video1'),
      videoSrc: PoebeVideo,
      downloadUrl: PoebeVideo,
      thumbnail: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-gradient-to-b from-background to-secondary/30">
      {/* Floating Particles */}
      <FloatingParticles />
      
      {/* White Rose Decorations - Hidden on mobile */}
      <div className="hidden md:block absolute top-10 left-10 opacity-20 z-[5]">
        <WhiteRose size={80} />
      </div>
      <div className="hidden md:block absolute bottom-20 right-10 opacity-20 z-[5]">
        <WhiteRose size={100} />
      </div>
      <div className="hidden lg:block absolute top-1/2 left-1/4 opacity-15 z-[5]">
        <WhiteRose size={60} />
      </div>

      {/* Floating white rose petals */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute z-[5]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(i) * 20, 0],
            rotate: [0, 360],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        >
          <WhiteRosePetal size={20 + Math.random() * 15} />
        </motion.div>
      ))}

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-3 sm:mb-4 text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {t('video.title')}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            {t('video.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 place-items-center">
          {videos.map((video, index) => (
            <VideoCard key={index} video={video} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface VideoCardProps {
  video: {
    title: string;
    videoSrc: string;
    downloadUrl: string;
    thumbnail: string;
  };
  index: number;
  isInView: boolean;
}

function VideoCard({ video, index, isInView }: VideoCardProps) {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group w-full mx-auto"
      style={{ maxWidth: 320 }}
    >
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-primary/10">
        {/* Video Player - 4:5 frame */}
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: '4 / 5' }}
        >
          {!isPlaying ? (
            <>
              <video
                src={video.videoSrc}
                className="w-full h-full object-cover"
                muted
                playsInline
                preload="metadata"
              />
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-all group"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 flex items-center justify-center shadow-lg"
                >
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 text-primary ml-1" fill="currentColor" />
                </motion.div>
              </button>
            </>
          ) : (
            <video
              src={video.videoSrc}
              className="w-full h-full object-cover"
              controls
              autoPlay
            />
          )}
        </div>

        {/* Video Info */}
        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
          <h3 className="text-xl sm:text-2xl text-center text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {video.title}
          </h3>

          {/* Download Button */}
          <a
            href={video.downloadUrl}
            download
            className="w-full flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base rounded-full hover:bg-primary/90 transition-all shadow-md hover:shadow-lg group"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5 group-hover:animate-bounce" />
            <span className="font-medium">{t('video.download')}</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}