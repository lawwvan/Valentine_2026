import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Heart } from 'lucide-react';
import { WhiteRose, WhiteRosePetal } from './WhiteRose';
import { FloatingParticles } from './FloatingParticles';
import { useLanguage } from '../contexts/LanguageContext';

export function LoveCounter() {
  const { t } = useLanguage();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  // Start date of the relationship - November 1, 2025
  const startDate = new Date('2025-11-01');
  
  const [timeElapsed, setTimeElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();

      // Calculate total days
      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));

      // Calculate time components
      const seconds = Math.floor((diff / 1000) % 60);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const days = Math.floor((diff / (1000 * 60 * 60 * 24)) % 30);
      const months = Math.floor((diff / (1000 * 60 * 60 * 24 * 30)) % 12);
      const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));

      setTimeElapsed({ years, months, days, hours, minutes, seconds, totalDays });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: t('counter.years'), value: timeElapsed.years },
    { label: t('counter.months'), value: timeElapsed.months },
    { label: t('counter.days'), value: timeElapsed.days },
    { label: t('counter.hours'), value: timeElapsed.hours },
    { label: t('counter.minutes'), value: timeElapsed.minutes },
    { label: t('counter.seconds'), value: timeElapsed.seconds }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-gradient-to-b from-background to-secondary/20">
      {/* Floating Particles */}
      <FloatingParticles />
      
      {/* White Rose Decorations - Hidden on mobile */}
      <div className="hidden md:block absolute top-16 right-12 opacity-20 z-[5]">
        <WhiteRose size={90} />
      </div>
      <div className="hidden md:block absolute bottom-16 left-12 opacity-20 z-[5]">
        <WhiteRose size={100} />
      </div>
      <div className="hidden lg:block absolute top-1/3 left-1/3 opacity-15 z-[5]">
        <WhiteRose size={70} />
      </div>

      {/* Floating white rose petals */}
      {[...Array(9)].map((_, i) => (
        <motion.div
          key={`counter-petal-${i}`}
          className="absolute z-[5]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -38, 0],
            x: [0, Math.sin(i) * 28, 0],
            rotate: [0, 360],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 10 + i * 1.8,
            repeat: Infinity,
            delay: i * 0.65,
            ease: "easeInOut"
          }}
        >
          <WhiteRosePetal size={23 + Math.random() * 18} />
        </motion.div>
      ))}

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <div className="w-12 sm:w-16 h-px bg-primary mx-auto mb-6 sm:mb-8" />
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 tracking-tight px-4"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              color: '#5a4a42',
            }}
          >
            {t('counter.title')}
          </h2>
          <p 
            className="text-base sm:text-lg mb-8 sm:mb-12 px-4"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              color: '#9d8b85',
              fontWeight: 300,
            }}
          >
            {t('counter.subtitle')}
          </p>

          {/* Total days highlight */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="inline-block mb-6 sm:mb-8"
          >
            <div 
              className="rounded-xl sm:rounded-2xl px-8 py-6 sm:px-12 md:px-16 sm:py-8 md:py-10"
              style={{
                background: 'rgba(245, 230, 232, 0.4)',
                border: '1px solid rgba(212, 165, 165, 0.2)',
              }}
            >
              <p 
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-2 sm:mb-3 tracking-tight"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 300,
                  color: '#d4a5a5',
                }}
              >
                {timeElapsed.totalDays}
              </p>
              <p 
                className="text-sm sm:text-base md:text-lg"
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  color: '#9d8b85',
                }}
              >
                {t('counter.total')}
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Time breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
              className="rounded-lg sm:rounded-xl p-4 sm:p-6 text-center"
              style={{
                background: 'rgba(255, 255, 255, 0.6)',
                border: '1px solid rgba(212, 165, 165, 0.15)',
              }}
            >
              <p 
                className="text-3xl sm:text-4xl mb-1 sm:mb-2 tracking-tight"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 300,
                  color: '#5a4a42',
                }}
              >
                {String(stat.value).padStart(2, '0')}
              </p>
              <p 
                className="text-[10px] sm:text-xs tracking-wider uppercase"
                style={{ 
                  fontFamily: "'Inter', sans-serif",
                  color: '#9d8b85',
                }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center mt-12 sm:mt-16 text-base sm:text-lg md:text-xl px-4"
          style={{ 
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            color: '#9d8b85',
            fontWeight: 300,
          }}
        >
          "In every second that passes, my love for you grows stronger"
        </motion.p>
      </div>
    </section>
  );
}