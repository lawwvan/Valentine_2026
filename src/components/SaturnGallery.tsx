import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'motion/react';
import { Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function SaturnGallery() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // GANTI DENGAN FOTO FIONA - EDIT SESUAI KEINGINAN
  const photos = [
    {
      url: "https://images.unsplash.com/photo-1589553009868-c7b2bb474531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NTMyNTkzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Your beautiful smile"
    },
    {
      url: "https://images.unsplash.com/photo-1578089157777-bfb0a155c18f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3Njg1Mjk1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Happiness in your eyes"
    },
    {
      url: "https://images.unsplash.com/photo-1670758108290-d3ef354bbffb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjByb21hbnRpY3xlbnwxfHx8fDE3Njg1MzI1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Dreaming of us together"
    },
    {
      url: "https://images.unsplash.com/photo-1579343586312-1d83a2733353?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWxlbnRpbmUlMjBsb3ZlfGVufDF8fHx8MTc2ODUzMjU5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Forever my Valentine"
    },
    {
      url: "https://images.unsplash.com/photo-1743642890337-239d8834c807?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMG1vbWVudHxlbnwxfHx8fDE3Njg1MzI1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Moments I cherish"
    },
    {
      url: "https://images.unsplash.com/photo-1460904577954-8fadb262612c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBleWVzfGVufDF8fHx8MTc2ODUzMjU5NHww&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Eyes that see into my soul"
    }
  ];

  const loveMessages = [
    "I", "LOVE", "YOU", "FIONA", "♥", "FOREVER", "ALWAYS", "MY", "HEART"
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % photos.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <section className="py-32 px-6 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      {/* Background decorative hearts */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.05, 0.15, 0.05],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <Heart className="w-8 h-8 text-primary/20 fill-primary/10" />
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4 text-foreground" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Our Universe 🪐
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Click on the planet to explore our memories together
          </p>
        </motion.div>

        {/* Saturn Planet with rotating ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative flex items-center justify-center"
          style={{ height: '700px' }}
        >
          {/* Rotating Ring with photo particles - BEHIND planet */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={{ zIndex: 10 }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {/* Ring ellipse with photos */}
            <div className="relative" style={{ width: '800px', height: '300px' }}>
              {/* Visible ring path */}
              <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.3 }}>
                <ellipse
                  cx="400"
                  cy="150"
                  rx="380"
                  ry="130"
                  fill="none"
                  stroke="url(#ringGradient)"
                  strokeWidth="3"
                  opacity="0.6"
                />
                <defs>
                  <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff6b9d" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#ffc3d7" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Photos on the ring */}
              {photos.map((photo, i) => {
                const angle = (i / photos.length) * 2 * Math.PI;
                const x = Math.cos(angle) * 380;
                const y = Math.sin(angle) * 130;
                
                return (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                    animate={{
                      rotate: -360,
                    }}
                    transition={{
                      duration: 60,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full overflow-hidden shadow-xl border-4 border-white/90 bg-white"
                      whileHover={{ scale: 1.3, zIndex: 50 }}
                      animate={{
                        y: [0, -8, 0],
                      }}
                      transition={{
                        y: {
                          duration: 2 + (i * 0.3),
                          repeat: Infinity,
                          delay: i * 0.2,
                        }
                      }}
                    >
                      <ImageWithFallback
                        src={photo.url}
                        alt={photo.caption}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Center Planet - Clickable Button - IN FRONT of ring */}
          <motion.button
            onClick={() => setIsGalleryOpen(true)}
            className="relative cursor-pointer group"
            style={{ zIndex: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Planet core */}
            <motion.div
              className="w-72 h-72 rounded-full relative overflow-hidden shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #ff6b9d 0%, #ffc3d7 50%, #ff8fb3 100%)',
              }}
              animate={{
                boxShadow: [
                  '0 0 60px rgba(255, 107, 157, 0.5)',
                  '0 0 90px rgba(255, 107, 157, 0.7)',
                  '0 0 60px rgba(255, 107, 157, 0.5)',
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              {/* Inner glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.4) 0%, transparent 60%)',
                }}
              />
              
              {/* Rotating hearts inside planet */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 0.5, 0.2],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                >
                  <Heart className="w-6 h-6 text-white/40 fill-white/30" />
                </motion.div>
              ))}

              {/* Click hint text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-white text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                >
                  <Heart className="w-12 h-12 mx-auto mb-2 fill-white/90 text-white" />
                  <p className="text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Open Gallery
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Pulse effect on hover */}
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255, 107, 157, 0.3) 0%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0, 0.3]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.button>

          {/* "I Love You" text orbiting - OUTERMOST */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ zIndex: 5 }}
            animate={{ rotate: -360 }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <div className="relative" style={{ width: '650px', height: '650px' }}>
              {loveMessages.map((text, i) => {
                const angle = (i / loveMessages.length) * 2 * Math.PI;
                const radius = 325;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                
                return (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 40,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <motion.span
                      className="text-2xl font-bold text-primary drop-shadow-lg"
                      style={{ 
                        fontFamily: "'Cormorant Garamond', serif",
                        textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.7, 1, 0.7]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    >
                      {text}
                    </motion.span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Gallery Modal */}
      <AnimatePresence>
        {isGalleryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setIsGalleryOpen(false)}
          >
            {/* Close button */}
            <button
              onClick={() => setIsGalleryOpen(false)}
              className="absolute top-6 right-6 z-50 text-white hover:text-primary transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Image viewer */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              {/* Main image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={photos[currentImageIndex].url}
                  alt={photos[currentImageIndex].caption}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Caption */}
              <motion.p
                key={currentImageIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mt-6 text-xl text-white"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {photos[currentImageIndex].caption}
              </motion.p>

              {/* Navigation */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 text-white transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 text-white transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Dots indicator */}
              <div className="flex justify-center gap-2 mt-6">
                {photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImageIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentImageIndex 
                        ? 'bg-primary w-8' 
                        : 'bg-white/40 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}