import React from 'react';
import { Language } from '../pages/Home';
import { Download, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import PoebeVideo from '../assets/happy valentine.mp4';

interface VideoSectionProps {
  language: Language;
}

export function VideoSection({ language }: VideoSectionProps) {
  const content = {
    en: {
      title: "Moments I Made For You",
      video1Caption: "A small gift from my heart",
      video2Caption: "Because words aren't always enough",
      download: "Download"
    },
    th: {
      title: "ช่วงเวลาที่ฉันสร้างเพื่อคุณ",
      video1Caption: "ของขวัญเล็กๆ จากใจฉัน",
      video2Caption: "เพราะบางครั้งคำพูดไม่เพียงพอ",
      download: "ดาวน์โหลด"
    }
  };

  const text = content[language];
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slideUp');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 px-6 bg-gradient-to-b from-[--color-pearl] to-[--color-ivory]"
    >
      <div className="max-w-6xl mx-auto opacity-0" style={{ animationFillMode: 'forwards' }}>
        <h2 className="text-5xl md:text-6xl text-center text-gray-800 mb-20">
          {text.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
          {/* Video Card 1 */}
          <VideoCard
            title={text.video1Caption}
            downloadText={text.download}
            videoSrc={PoebeVideo}
            thumbnailUrl="https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80"
          />
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
}

interface VideoCardProps {
  title: string;
  downloadText: string;
  videoSrc: string;
  thumbnailUrl: string;
}

function VideoCard({ title, downloadText, videoSrc, thumbnailUrl }: VideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className="group bg-white/60 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 mx-auto"
      style={{ maxWidth: 320 }}
    >
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: '4 / 5' }}
      >
        {!isPlaying ? (
          <>
            <video
              src={videoSrc}
              className="w-full h-full object-cover"
              muted
              playsInline
              preload="metadata"
            />
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-gray-800 ml-1" />
              </div>
            </button>
          </>
        ) : (
          <video
            src={videoSrc}
            className="w-full h-full object-cover"
            controls
            autoPlay
          />
        )}
      </div>
      
      <div className="p-6 space-y-4">
        <p className="text-lg text-gray-700 text-center">{title}</p>
        
        <a
          href={videoSrc}
          download
          className="w-full flex items-center justify-center gap-2 bg-[--color-sage] text-white px-6 py-3 rounded-full hover:bg-[#9fb09b] transition-all"
        >
          <Download className="w-4 h-4" />
          <span>{downloadText}</span>
        </a>
      </div>
    </div>
  );
}