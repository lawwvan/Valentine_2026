import { Language } from '../pages/Home';

interface LanguageToggleProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export function LanguageToggle({ language, setLanguage }: LanguageToggleProps) {
  return (
    <div className="fixed top-8 right-8 z-50 flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 rounded-full transition-all duration-300 ${
          language === 'en'
            ? 'bg-[--color-sage] text-white'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        English
      </button>
      <div className="w-px h-4 bg-gray-300" />
      <button
        onClick={() => setLanguage('th')}
        className={`px-3 py-1 rounded-full transition-all duration-300 ${
          language === 'th'
            ? 'bg-[--color-sage] text-white'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      >
        ไทย
      </button>
    </div>
  );
}
