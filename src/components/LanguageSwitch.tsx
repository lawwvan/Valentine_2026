import React from 'react';
import { motion } from 'motion/react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-lg"
    >
      <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
      <div className="flex gap-1">
        <button
          onClick={() => setLanguage('en')}
          className={`px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
            language === 'en'
              ? 'bg-primary text-white shadow-md'
              : 'text-muted-foreground hover:text-primary'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLanguage('th')}
          className={`px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
            language === 'th'
              ? 'bg-primary text-white shadow-md'
              : 'text-muted-foreground hover:text-primary'
          }`}
        >
          TH
        </button>
      </div>
    </motion.div>
  );
}