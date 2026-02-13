import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export function HeroCinematic() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Trigger cinematic intro after component mounts
    setTimeout(() => setShowContent(true), 500);
  }, []);

  const scrollToNext = () => {
    const nextSection = document.querySelector('#love-letter');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0e27] via-[#1a1a3e] to-[#2d1b3d]">
      {/* Vignette overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.4) 100%)'
      }} />

      {/* Animated space background */}
      <div className="absolute inset-0">
        {/* Stars */}
        {[...Array(80)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Floating particles with glow */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 8 + 4,
              height: Math.random() * 8 + 4,
              background: `radial-gradient(circle, ${
                i % 3 === 0 ? '#d4af37' : i % 3 === 1 ? '#b48ead' : '#81a1c1'
              }, transparent)`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              filter: 'blur(1px)',
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 8,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Soft orbital rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <div 
            className="rounded-full border opacity-10"
            style={{
              width: '800px',
              height: '800px',
              borderColor: '#d4af37',
              borderWidth: '1px',
            }}
          />
        </motion.div>
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        >
          <div 
            className="rounded-full border opacity-10"
            style={{
              width: '1000px',
              height: '1000px',
              borderColor: '#b48ead',
              borderWidth: '1px',
            }}
          />
        </motion.div>

        {/* Central glow orb */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15), transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <AnimatePresence>
          {showContent && (
            <>
              {/* Main title */}
              <motion.h1
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 1.5, 
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  background: 'linear-gradient(to right, #ffffff, #d4af37, #ffffff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundSize: '200% auto',
                }}
              >
                Our Story Begins
                <br />
                <motion.span
                  animate={{
                    backgroundPosition: ['0% center', '200% center'],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    background: 'linear-gradient(90deg, #d4af37, #f4e5b8, #d4af37)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundSize: '200% auto',
                  }}
                >
                  on January 5
                </motion.span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 1.2, 
                  delay: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-xl md:text-2xl lg:text-3xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic',
                }}
              >
                "Distance could never fade my love for you."
              </motion.p>

              {/* Decorative line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mb-12"
                style={{ maxWidth: '400px' }}
              />

              {/* Location tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.5 }}
                className="flex items-center justify-center gap-6 text-gray-400 mb-16"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-6 py-3 rounded-full border border-[#d4af37]/30 backdrop-blur-sm"
                  style={{ background: 'rgba(212, 175, 55, 0.05)' }}
                >
                  <span className="text-sm md:text-base">🇮🇩 Indonesia</span>
                </motion.div>
                <motion.div
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-2xl"
                >
                  💫
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="px-6 py-3 rounded-full border border-[#d4af37]/30 backdrop-blur-sm"
                  style={{ background: 'rgba(212, 175, 55, 0.05)' }}
                >
                  <span className="text-sm md:text-base">🇹🇭 Thailand</span>
                </motion.div>
              </motion.div>

              {/* CTA Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.8 }}
                onClick={scrollToNext}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full text-white text-base md:text-lg relative overflow-hidden group"
                style={{
                  background: 'linear-gradient(135deg, #d4af37, #f4e5b8)',
                  boxShadow: '0 8px 32px rgba(212, 175, 55, 0.3)',
                }}
              >
                <span className="relative z-10 font-medium">Read Our Love Letter</span>
                <motion.div
                  className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </>
          )}
        </AnimatePresence>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 2.2, duration: 1 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut", delay: 2.2 }
          }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-400 uppercase tracking-wider">Scroll</span>
          <ArrowDown className="w-5 h-5 text-[#d4af37]" />
        </motion.div>
      </div>
    </section>
  );
}