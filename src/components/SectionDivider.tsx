import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function SectionDivider() {
  return (
    <div className="relative w-full py-8">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-center gap-6">
        {/* Left line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-primary/50"
        />

        {/* Center heart decoration */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative"
        >
          <Heart className="w-6 h-6 text-primary/60 fill-primary/20" />
          
          {/* Subtle pulse animation */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0"
          >
            <Heart className="w-6 h-6 text-primary/40 fill-primary/10" />
          </motion.div>
        </motion.div>

        {/* Right line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 h-px bg-gradient-to-l from-transparent via-primary/30 to-primary/50"
        />
      </div>

      {/* Decorative dots */}
      <div className="absolute inset-0 flex items-center justify-center gap-2 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex gap-1"
        >
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full bg-primary/40"
              style={{ marginLeft: i === 1 ? '180px' : '0', marginRight: i === 1 ? '180px' : '0' }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
