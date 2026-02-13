import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const photos = [
  {
    url: 'https://images.unsplash.com/photo-1589553009868-c7b2bb474531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4NTMyNTkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Your smile that lights up my world',
  },
  {
    url: 'https://images.unsplash.com/photo-1514846528774-8de9d4a07023?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBsb3ZlJTIwcm9tYW50aWN8ZW58MXx8fHwxNzY4NTI2NTkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Dreaming of moments together',
  },
  {
    url: 'https://images.unsplash.com/photo-1513267000941-598abe7be16f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kcyUyMGhvbGRpbmd8ZW58MXx8fHwxNzY4NDE3Mjg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Soon I will hold your hand',
  },
  {
    url: 'https://images.unsplash.com/photo-1549413947-4757a901a36a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRpbWF0ZSUyMG1vbWVudHxlbnwxfHx8fDE3Njg1MzUwMjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Every intimate moment we share',
  },
  {
    url: 'https://images.unsplash.com/photo-1500245804862-0692ee1bbee8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHN1bnNldHxlbnwxfHx8fDE3Njg0NTI0MDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'Watching sunsets, thinking of you',
  },
  {
    url: 'https://images.unsplash.com/photo-1578089157777-bfb0a155c18f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3Njg1Mjk1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    caption: 'The happiness you bring',
  },
];

export function GalleryElegant() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % photos.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + photos.length) % photos.length);
    }
  };

  return (
    <section className="py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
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
            Moments with You
          </h2>
          <p 
            className="text-lg"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              color: '#9d8b85',
              fontWeight: 300,
            }}
          >
            Memories we're building together
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onClick={() => setSelectedImage(index)}
              className="cursor-pointer group relative aspect-[3/4] overflow-hidden rounded-lg"
            >
              <ImageWithFallback
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              <div 
                className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6"
              >
                <p 
                  className="text-white text-sm"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                >
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center transition-colors"
              style={{ 
                border: '1px solid rgba(212, 165, 165, 0.3)',
                color: '#5a4a42',
              }}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={photos[selectedImage].url}
                  alt={photos[selectedImage].caption}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Caption */}
              <motion.p
                key={selectedImage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mt-6 text-lg"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  color: '#5a4a42',
                  fontStyle: 'italic',
                }}
              >
                {photos[selectedImage].caption}
              </motion.p>

              {/* Navigation */}
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all"
                style={{ 
                  background: 'rgba(254, 249, 246, 0.9)',
                  border: '1px solid rgba(212, 165, 165, 0.3)',
                }}
              >
                <ChevronLeft className="w-5 h-5" style={{ color: '#5a4a42' }} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all"
                style={{ 
                  background: 'rgba(254, 249, 246, 0.9)',
                  border: '1px solid rgba(212, 165, 165, 0.3)',
                }}
              >
                <ChevronRight className="w-5 h-5" style={{ color: '#5a4a42' }} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}