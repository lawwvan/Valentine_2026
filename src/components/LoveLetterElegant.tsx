import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';

export function LoveLetterElegant() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Soft background accent */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(245, 230, 232, 0.3), transparent, rgba(245, 230, 232, 0.3))',
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <div className="w-16 h-px bg-primary mx-auto mb-8" />
          <h2 
            className="text-4xl md:text-6xl mb-6 tracking-tight"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              color: '#5a4a42',
            }}
          >
            A Letter to You
          </h2>
        </motion.div>

        {/* Letter content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="space-y-8"
        >
          {/* Opening */}
          <p 
            className="text-2xl md:text-3xl leading-relaxed"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#5a4a42',
            }}
          >
            My dearest Fiona,
          </p>

          {/* Main paragraphs */}
          <div className="space-y-6">
            <p 
              className="text-lg md:text-xl leading-relaxed"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                color: '#5a4a42',
                lineHeight: '1.8',
              }}
            >
              There are moments in life that change everything. Meeting you was one of them. 
              In a world that feels vast and unpredictable, you became my certainty. 
              My constant. My home.
            </p>

            <p 
              className="text-lg md:text-xl leading-relaxed"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                color: '#5a4a42',
                lineHeight: '1.8',
              }}
            >
              Distance has tested us in ways I never imagined. The miles between Indonesia and Thailand 
              sometimes feel endless. But every call, every message, every "good morning" and "good night" 
              reminds me that love isn't about proximity—it's about presence. And you are always present 
              in my heart.
            </p>

            <p 
              className="text-lg md:text-xl leading-relaxed"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                color: '#5a4a42',
                lineHeight: '1.8',
              }}
            >
              I think about the first time I heard your laugh. The way your voice sounds when you're excited 
              about something. How you understand me in ways no one else does. These are the things that make 
              the distance bearable. Because I know that what we have is worth every moment of waiting.
            </p>

            <p 
              className="text-lg md:text-xl leading-relaxed"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                color: '#5a4a42',
                lineHeight: '1.8',
              }}
            >
              Every day, I choose you. Not because it's easy, but because you make everything worthwhile. 
              You've taught me that love is patient, that it grows in the quiet moments, in the spaces 
              between words, in the comfort of knowing someone truly sees you.
            </p>

            <p 
              className="text-lg md:text-xl leading-relaxed"
              style={{ 
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
                color: '#5a4a42',
                lineHeight: '1.8',
              }}
            >
              This Valentine's Day, and every day after, I want you to know: you are cherished. 
              You are loved beyond measure. And I can't wait for the day when distance is just a memory, 
              and all we have is each other.
            </p>
          </div>

          {/* Closing */}
          <div className="pt-8">
            <p 
              className="text-2xl md:text-3xl leading-relaxed"
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontStyle: 'italic',
                color: '#5a4a42',
              }}
            >
              Forever yours,
            </p>
            <p 
              className="text-xl mt-2"
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                color: '#5a4a42',
              }}
            >
              Your love from Indonesia
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}