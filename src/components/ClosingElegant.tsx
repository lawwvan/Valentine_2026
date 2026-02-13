import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';

export function ClosingElegant() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Soft gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(245, 230, 232, 0.4))',
        }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10" ref={ref}>
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1 }}
          className="w-16 h-px bg-primary mx-auto mb-12"
        />

        {/* Main message */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl mb-8 leading-tight tracking-tight"
          style={{ 
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            color: '#5a4a42',
          }}
        >
          Happy Valentine's Day
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-2xl mb-12 leading-relaxed"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 300,
            color: '#9d8b85',
          }}
        >
          February 14, 2026
        </motion.p>

        {/* Heart message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="mb-16"
        >
          <p 
            className="text-2xl md:text-3xl leading-relaxed"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#5a4a42',
            }}
          >
            To Fiona,
            <br />
            my heart across the sea
          </p>
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="pt-12 border-t"
          style={{ borderColor: 'rgba(212, 165, 165, 0.2)' }}
        >
          <p 
            className="text-sm tracking-wider"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: '#9d8b85',
            }}
          >
            Made with love from Indonesia to Thailand
          </p>
        </motion.div>
      </div>
    </section>
  );
}
