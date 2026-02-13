import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Heart, MessageCircle, Video, Moon, Sparkles, Plane } from 'lucide-react';

const milestones = [
  {
    id: 1,
    date: 'January 5',
    title: 'First Day',
    description: 'The day we became us',
    icon: Heart,
    iconColor: '#d4af37',
  },
  {
    id: 2,
    date: 'Every Evening',
    title: 'First call across time zones',
    description: 'Your voice became my favorite sound',
    icon: Video,
    iconColor: '#b48ead',
  },
  {
    id: 3,
    date: 'Every Night',
    title: 'Under the same moon',
    description: 'Looking up at the same sky, thinking of you',
    icon: Moon,
    iconColor: '#81a1c1',
  },
  {
    id: 4,
    date: 'Every Morning',
    title: 'Good morning messages',
    description: 'Starting every day with you',
    icon: MessageCircle,
    iconColor: '#d4af37',
  },
  {
    id: 5,
    date: 'Every Day',
    title: 'Growing closer',
    description: 'Distance means nothing when you mean everything',
    icon: Sparkles,
    iconColor: '#b48ead',
  },
  {
    id: 6,
    date: 'Soon',
    title: 'Until we meet',
    description: 'Counting down to the moment I hold you',
    icon: Plane,
    iconColor: '#d4af37',
  }
];

export function TimelineCinematic() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-[#2d1b3d] via-[#1a1a3e] to-[#0a0e27]">
      {/* Background stars */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: Math.random() * 2 + 1,
            height: Math.random() * 2 + 1,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.1, 0.8, 0.1],
          }}
          transition={{
            duration: Math.random() * 4 + 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="inline-block mb-6"
          >
            <div className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: 'radial-gradient(circle, rgba(212, 175, 55, 0.2), transparent)',
              }}
            >
              <Sparkles className="w-8 h-8 text-[#d4af37]" />
            </div>
          </motion.div>
          
          <h2 
            className="text-4xl md:text-6xl lg:text-7xl mb-6 text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Our Journey
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Every moment together, written in the stars
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical glowing line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px transform md:-translate-x-1/2"
            style={{
              background: 'linear-gradient(to bottom, transparent, #d4af37, transparent)',
              boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)',
            }}
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          <div className="space-y-24">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, x: isLeft ? -80 : 80 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.15,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className={`relative flex items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Content card */}
                  <div className={`flex-1 ${isLeft ? 'md:pr-20 pl-20' : 'md:pl-20 pl-20'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="rounded-2xl p-8 relative overflow-hidden group"
                      style={{
                        background: 'rgba(26, 26, 62, 0.6)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(212, 175, 55, 0.2)',
                        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                      }}
                    >
                      {/* Glow effect on hover */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `radial-gradient(circle at center, ${milestone.iconColor}15, transparent 70%)`,
                        }}
                      />

                      <div className="relative z-10">
                        {/* Icon */}
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                          className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                          style={{
                            background: `${milestone.iconColor}20`,
                            border: `1px solid ${milestone.iconColor}40`,
                          }}
                        >
                          <Icon className="w-7 h-7" style={{ color: milestone.iconColor }} />
                        </motion.div>

                        {/* Date */}
                        <p 
                          className="text-sm mb-2 tracking-wider uppercase"
                          style={{ color: milestone.iconColor }}
                        >
                          {milestone.date}
                        </p>

                        {/* Title */}
                        <h3 
                          className="text-2xl md:text-3xl mb-3 text-white"
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                          {milestone.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>

                      {/* Decorative corner accent */}
                      <div 
                        className="absolute top-0 right-0 w-32 h-32 opacity-10"
                        style={{
                          background: `radial-gradient(circle at top right, ${milestone.iconColor}, transparent 70%)`,
                        }}
                      />
                    </motion.div>
                  </div>

                  {/* Center dot with pulse */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-20">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: index * 0.15 + 0.3, type: "spring", stiffness: 200 }}
                      className="relative"
                    >
                      <div 
                        className="w-5 h-5 rounded-full"
                        style={{
                          background: milestone.iconColor,
                          boxShadow: `0 0 20px ${milestone.iconColor}`,
                        }}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{
                          border: `2px solid ${milestone.iconColor}`,
                        }}
                        animate={{
                          scale: [1, 2, 1],
                          opacity: [0.6, 0, 0.6],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.3,
                        }}
                      />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom decorative text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 2, duration: 1 }}
          className="text-center mt-32"
        >
          <p 
            className="text-2xl md:text-3xl text-gray-400 italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            This is just the beginning of our forever...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
