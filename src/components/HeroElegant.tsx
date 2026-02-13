import React from 'react';
import { motion } from 'motion/react';

export function HeroElegant() {
  const scrollToNext = () => {
    const nextSection = document.querySelector('#our-story');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-background">
      {/* Subtle gradient overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center top, rgba(212, 165, 165, 0.08), transparent 60%)',
        }}
      />

      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Small decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-12"
        >
          <div className="w-16 h-px bg-primary mx-auto mb-12" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl mb-10 leading-[1.1] tracking-tight"
          style={{ 
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            color: '#5a4a42',
          }}
        >
          Every day,
          <br />
          I choose you.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-2xl mb-16 leading-relaxed"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            color: '#9d8b85',
            maxWidth: '600px',
            margin: '0 auto 4rem',
          }}
        >
          Even across distance, my love stays the same.
        </motion.p>

        {/* Location tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex items-center justify-center gap-4 mb-16 text-sm tracking-wider"
          style={{ color: '#9d8b85' }}
        >
          <span>INDONESIA</span>
          <span className="w-1 h-1 rounded-full bg-primary" />
          <span>THAILAND</span>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          onClick={scrollToNext}
          whileHover={{ y: -2 }}
          className="px-10 py-4 rounded-full border transition-all duration-300"
          style={{
            borderColor: 'rgba(212, 165, 165, 0.3)',
            color: '#5a4a42',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.875rem',
            letterSpacing: '0.05em',
            fontWeight: 500,
          }}
        >
          READ OUR STORY
        </motion.button>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 2, duration: 1 },
            y: { repeat: Infinity, duration: 2, delay: 2, ease: "easeInOut" }
          }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 text-xs tracking-widest"
          style={{ color: '#9d8b85' }}
        >
          SCROLL
        </motion.div>
      </div>
    </section>
  );
}
