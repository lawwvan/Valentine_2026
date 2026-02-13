import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { VideoSection } from '../components/VideoSection';
import { Footer } from '../components/Footer';
import { LanguageToggle } from '../components/LanguageToggle';
import { MusicPlayer } from '../components/MusicPlayer';
import { FloatingPetals } from '../components/FloatingPetals';

export type Language = 'en' | 'th';

function Home() {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <div className="relative min-h-screen">
      <FloatingPetals />
      <LanguageToggle language={language} setLanguage={setLanguage} />
      <MusicPlayer />
      
      <HeroSection language={language} />
      <AboutSection language={language} />
      <VideoSection language={language} />
      <Footer language={language} />
    </div>
  );
}

export default Home;
