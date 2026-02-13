import React from 'react';
import { motion } from 'motion/react';
import { Heart, ArrowDown } from 'lucide-react';
import { FloatingParticles } from './FloatingParticles';
import { WhiteRose, WhiteRosePetal } from './WhiteRose';
import { useLanguage } from '../contexts/LanguageContext';

export function Hero() {
  const { t } = useLanguage();
  const scrollToLetter = () => {
    document.getElementById('love-letter')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1604330427326-8a9ee38fb8cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHNreSUyMGNsb3Vkc3xlbnwxfHx8fDE3Njg0NzgyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: '0.25'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background z-0" />

      {/* White Rose Decorations - Hidden on mobile, visible on larger screens */}
      <div className="hidden md:block absolute top-20 left-10 opacity-20 z-[5]">
        <WhiteRose size={80} />
      </div>
      <div className="hidden md:block absolute bottom-24 right-16 opacity-20 z-[5]">
        <WhiteRose size={90} />
      </div>
      <div className="hidden lg:block absolute top-1/3 right-1/4 opacity-15 z-[5]">
        <WhiteRose size={60} />
      </div>

      {/* Floating white rose petals - Reduced on mobile */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`petal-${i}`}
          className={`absolute z-[5] ${i > 2 ? 'hidden sm:block' : ''}`}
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
            duration: 10 + i * 1.5,
            repeat: Infinity,
            delay: i * 0.7,
            ease: "easeInOut"
          }}
        >
          <WhiteRosePetal size={20 + Math.random() * 15} />
        </motion.div>
      ))}

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            className="inline-block mb-3 sm:mb-4"
          >
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-primary/60 fill-primary/20" />
          </motion.div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-3 sm:mb-4 text-foreground px-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {t('hero.title')}
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="space-y-2 sm:space-y-3"
          >
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed px-4">
              {t('hero.subtitle')}
              <br />
              {t('hero.subtitle2')}
            </p>

            <div className="flex items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm text-muted-foreground/80 mt-3 sm:mt-4 px-4">
              <motion.span 
                whileHover={{ scale: 1.05 }}
                className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-primary/10 backdrop-blur-sm cursor-default"
              >
                {t('hero.indonesia')}
              </motion.span>
              <motion.span 
                className="text-primary text-base sm:text-lg"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                💌
              </motion.span>
              <motion.span 
                whileHover={{ scale: 1.05 }}
                className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-primary/10 backdrop-blur-sm cursor-default"
              >
                {t('hero.thailand')}
              </motion.span>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            onClick={scrollToLetter}
            className="mt-8 sm:mt-10 px-5 py-2 sm:px-6 sm:py-2.5 text-sm sm:text-base rounded-full bg-primary/90 text-white hover:bg-primary transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            {t('hero.button')}
          </motion.button>
        </motion.div>

        {/* Animated Arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1.5, duration: 0.8 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }}
          className="mt-8 sm:mt-10"
        >
          <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 text-primary/60 mx-auto" />
        </motion.div>
      </div>
    </section>
  );
}