import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Star } from 'lucide-react';

export function FloatingParticles() {
  const particles = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    Icon: i % 3 === 0 ? Heart : i % 3 === 1 ? Sparkles : Star,
    size: Math.random() * 12 + 8,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 15,
    opacity: Math.random() * 0.4 + 0.3
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => {
        const Icon = particle.Icon;
        return (
          <motion.div
            key={particle.id}
            className="absolute"
            style={{
              left: `${particle.left}%`,
              bottom: '-5%',
            }}
            animate={{
              y: [0, -window.innerHeight - 100],
              x: [0, Math.sin(particle.id) * 50],
              rotate: [0, 360],
              opacity: [0, particle.opacity, particle.opacity, 0],
              scale: [0.5, 1, 1, 0.5]
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear"
            }}
          >
            <Icon 
              className="text-primary" 
              style={{ 
                width: particle.size, 
                height: particle.size,
                fill: particle.Icon === Heart ? 'currentColor' : 'none'
              }} 
            />
          </motion.div>
        );
      })}
    </div>
  );
}