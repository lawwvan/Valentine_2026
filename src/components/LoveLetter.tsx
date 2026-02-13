import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { WhiteRose, WhiteRosePetal } from './WhiteRose';
import { FloatingParticles } from './FloatingParticles';
import { useLanguage } from '../contexts/LanguageContext';

export function LoveLetter() {
  const { t } = useLanguage();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="love-letter" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #d4a5a5 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* White Rose Decorations - Hidden on mobile */}
      <div className="hidden md:block absolute top-16 right-10 opacity-20 z-[5]">
        <WhiteRose size={90} />
      </div>
      <div className="hidden md:block absolute bottom-20 left-10 opacity-20 z-[5]">
        <WhiteRose size={110} />
      </div>

      {/* Floating white rose petals - Reduced on mobile */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`letter-petal-${i}`}
          className={`absolute z-[5] ${i > 3 ? 'hidden sm:block' : ''}`}
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(i) * 20, 0],
            rotate: [0, 360],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeInOut"
          }}
        >
          <WhiteRosePetal size={20 + Math.random() * 15} />
        </motion.div>
      ))}

      {/* Floating sparkles - Reduced on mobile */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-2 h-2 bg-primary/30 rounded-full ${i > 4 ? 'hidden sm:block' : ''}`}
          style={{
            top: `${10 + i * 12}%`,
            left: `${5 + i * 10}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut"
          }}
        />
      ))}

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 shadow-2xl border border-primary/10"
        >
          <div className="space-y-4 sm:space-y-6">
            <div className="text-right text-xs sm:text-sm text-muted-foreground/80 mb-6 sm:mb-8">
              January 15, 2026
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8 text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {t('letter.title')}
            </h2>

            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base md:text-lg leading-relaxed text-foreground">
              <p>
                Lately, I've really been enjoying getting to know you in this way. 
                Everything still feels new, but in the best kind of way. 
                Every conversation, every laugh, every late-night call — 
                they've made these moments feel meaningful and special. 💕
              </p>

              <p>
                I know we're still at the beginning of whatever this is, but it already feels different. 
                You make me smile at the most random times just thinking about you. 
                Somehow, you've turned ordinary days into something I genuinely look forward to. ✨
              </p>

              <p>
                Thailand and Indonesia might be different countries, different time zones, different everything — 
                but when I talk to you, none of that really matters. 
                You make the distance feel lighter. 
                Every "good morning" text, every voice note, every silly meme we share 
                slowly becomes my favorite part of the day.
              </p>

              <p>
                I don't know exactly where this will lead, and maybe we don't need to figure that out right now. 
                What matters is that I enjoy what we have in this moment. 
                The calls, the jokes, the random conversations — all of it feels easy and real. 🌟
              </p>

              <p>
                So here's to whatever this becomes. 
                No pressure, no expectations — just two people choosing to enjoy each other's presence 
                and seeing where it naturally goes. 
                Thank you for sharing your time, your thoughts, and your energy with me. 💗
              </p>

              <p className="pt-4">
                I'm just glad our paths crossed.
              </p>
            </div>

            <div className="pt-6 sm:pt-8 text-right">
              <p className="text-xl sm:text-2xl mb-2 text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {t('letter.closing')}
              </p>
              <p className="text-base sm:text-lg text-muted-foreground/80">
                {t('letter.signature')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}