import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';

const moments = [
  {
    date: 'January 5, 2026',
    title: 'Our Beginning',
    description: 'The day we decided to choose each other, no matter the distance. Two hearts, one promise.',
  },
  {
    date: 'Every Evening',
    title: 'Calls Across Time Zones',
    description: 'Your voice became the sound I looked forward to. Distance felt smaller with every conversation.',
  },
  {
    date: 'Every Night',
    title: 'Under the Same Moon',
    description: 'Looking up at the same sky, knowing you were somewhere out there thinking of me too.',
  },
  {
    date: 'Every Morning',
    title: 'First Thoughts',
    description: 'Waking up to your messages. Starting each day knowing I am loved.',
  },
  {
    date: 'Soon',
    title: 'Until We Meet',
    description: 'Counting down to the moment I can finally hold you. The wait will be worth it.',
  },
];

export function OurStory() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="our-story" className="py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-24"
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
            Our Story
          </h2>
          <p 
            className="text-lg"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              color: '#9d8b85',
              fontWeight: 300,
            }}
          >
            Every moment that led us here
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-20">
          {moments.map((moment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="relative pl-8 md:pl-12 border-l"
              style={{ borderColor: 'rgba(212, 165, 165, 0.2)' }}
            >
              {/* Timeline dot */}
              <div 
                className="absolute left-0 top-0 w-2 h-2 -translate-x-[5px] rounded-full"
                style={{ backgroundColor: '#d4a5a5' }}
              />

              {/* Content */}
              <div className="space-y-3">
                <p 
                  className="text-xs tracking-widest uppercase"
                  style={{ color: '#d4a5a5', fontFamily: "'Inter', sans-serif" }}
                >
                  {moment.date}
                </p>
                <h3 
                  className="text-3xl md:text-4xl tracking-tight"
                  style={{ 
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 400,
                    color: '#5a4a42',
                  }}
                >
                  {moment.title}
                </h3>
                <p 
                  className="text-lg leading-relaxed max-w-2xl"
                  style={{ 
                    fontFamily: "'Inter', sans-serif",
                    color: '#9d8b85',
                    fontWeight: 300,
                  }}
                >
                  {moment.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}