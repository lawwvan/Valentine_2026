import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Heart, MessageCircle, Plane, Video, MapPin, Calendar } from 'lucide-react';
import { WhiteRose, WhiteRosePetal } from './WhiteRose';
import { FloatingParticles } from './FloatingParticles';
import { useLanguage } from '../contexts/LanguageContext';

export function Timeline() {
  const { t } = useLanguage();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const milestones = [
    {
      id: 1,
      date: t('timeline.m1.date'),
      title: t('timeline.m1.title'),
      description: t('timeline.m1.desc'),
      icon: MessageCircle
    },
    {
      id: 2,
      date: t('timeline.m2.date'),
      title: t('timeline.m2.title'),
      description: t('timeline.m2.desc'),
      icon: Video
    },
    {
      id: 3,
      date: t('timeline.m3.date'),
      title: t('timeline.m3.title'),
      description: t('timeline.m3.desc'),
      icon: Heart
    },
    {
      id: 4,
      date: t('timeline.m4.date'),
      title: t('timeline.m4.title'),
      description: t('timeline.m4.desc'),
      icon: Calendar
    },
    {
      id: 5,
      date: t('timeline.m5.date'),
      title: t('timeline.m5.title'),
      description: t('timeline.m5.desc'),
      icon: Plane
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-background relative overflow-hidden">
      {/* White Rose Decorations - Hidden on mobile */}
      <div className="hidden md:block absolute top-20 left-16 opacity-20 z-[5]">
        <WhiteRose size={100} />
      </div>
      <div className="hidden md:block absolute bottom-20 right-20 opacity-20 z-[5]">
        <WhiteRose size={120} />
      </div>
      <div className="hidden lg:block absolute top-1/2 right-1/3 opacity-15 z-[5]">
        <WhiteRose size={70} />
      </div>

      {/* Floating white rose petals */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`timeline-petal-${i}`}
          className="absolute z-[5]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -35, 0],
            x: [0, Math.sin(i) * 25, 0],
            rotate: [0, 360],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 11 + i * 1.5,
            repeat: Infinity,
            delay: i * 0.6,
            ease: "easeInOut"
          }}
        >
          <WhiteRosePetal size={22 + Math.random() * 18} />
        </motion.div>
      ))}

      {/* Floating particles */}
      <FloatingParticles />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {t('timeline.title')}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground px-4">
            {t('timeline.subtitle')}
          </p>
        </motion.div>

        <div ref={ref} className="relative">
          {/* Vertical line - Adjusted for mobile */}
          <div className="absolute left-6 sm:left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-primary to-primary/20 transform md:-translate-x-1/2" />

          <div className="space-y-12 sm:space-y-16">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Content card */}
                  <div className={`flex-1 ${isLeft ? 'md:pr-16 pl-12 sm:pl-16' : 'md:pl-16 pl-12 sm:pl-16'}`}>
                    <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-primary/10">
                      <div className="flex items-start gap-3 sm:gap-4">
                        <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs sm:text-sm text-primary mb-1">{milestone.date}</p>
                          <h3 className="text-lg sm:text-xl mb-1 sm:mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            {milestone.title}
                          </h3>
                          <p className="text-sm sm:text-base text-muted-foreground">
                            {milestone.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-6 sm:left-8 md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-primary border-2 sm:border-4 border-background shadow-lg z-10" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}