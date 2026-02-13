import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { WhiteRose, WhiteRosePetal } from './WhiteRose';
import { FloatingParticles } from './FloatingParticles';
import { useLanguage } from '../contexts/LanguageContext';

export function Closing() {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 relative overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #d4a5a5 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* White Rose Decorations - Hidden on mobile */}
      <div className="hidden md:block absolute top-20 left-16 opacity-20 z-[5]">
        <WhiteRose size={100} />
      </div>
      <div className="hidden md:block absolute bottom-20 right-16 opacity-20 z-[5]">
        <WhiteRose size={110} />
      </div>
      <div className="hidden lg:block absolute top-1/2 right-1/4 opacity-15 z-[5]">
        <WhiteRose size={80} />
      </div>

      {/* Floating white rose petals */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={`closing-petal-${i}`}
          className="absolute z-[5]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, Math.sin(i) * 30, 0],
            rotate: [0, 360],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 9 + i * 1.6,
            repeat: Infinity,
            delay: i * 0.7,
            ease: "easeInOut"
          }}
        >
          <WhiteRosePetal size={24 + Math.random() * 20} />
        </motion.div>
      ))}

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main message */}
          <div className="space-y-4 sm:space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Heart className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-primary/60 fill-primary/20" />
            </motion.div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 px-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {t('closing.title')}
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto px-4">
              {t('closing.message')}
              <br />
              {t('closing.message2')}
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl sm:text-2xl md:text-3xl pt-6 sm:pt-8 px-4" 
              style={{ fontFamily: "'Cormorant Garamond', serif", color: '#d4a5a5' }}
            >
              {t('closing.love')}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-base sm:text-lg text-muted-foreground px-4"
            >
              {t('closing.final')}
            </motion.p>
          </div>

          {/* Decorative divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1 }}
            className="w-24 sm:w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto my-8 sm:my-12"
          />

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="pt-6 sm:pt-8 pb-8 sm:pb-12"
          >
            <p className="text-xs sm:text-sm text-muted-foreground/70 px-4">
              Made with endless love 
              <span className="inline-block mx-2">•</span> 
              Indonesia 🇮🇩 ↔ Thailand 🇹🇭
            </p>
            <p className="text-[10px] sm:text-xs text-muted-foreground/50 mt-2">
              Valentine's Day 2026
            </p>
          </motion.div>

          {/* Floating hearts decoration */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute ${i > 4 ? 'hidden sm:block' : ''}`}
                style={{
                  left: `${10 + i * 12}%`,
                  bottom: '10%',
                }}
                animate={{
                  y: [0, -100, -200],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeOut"
                }}
              >
                <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-primary/40 fill-primary/20" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}