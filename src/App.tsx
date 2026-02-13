import { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { LoveLetter } from './components/LoveLetter';
import { VideoGallery } from './components/VideoGallery';
import { Timeline } from './components/Timeline';
import { LoveCounter } from './components/LoveCounter';
import { Closing } from './components/Closing';
import { MusicPlayer } from './components/MusicPlayer';
import { SectionDivider } from './components/SectionDivider';
import { LanguageSwitch } from './components/LanguageSwitch';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <LanguageSwitch />
        <MusicPlayer />
        <Hero />
        <SectionDivider />
        <LoveLetter />
        <SectionDivider />
        <VideoGallery />
        <SectionDivider />
        <Timeline />
        <SectionDivider />
        <LoveCounter />
        <SectionDivider />
        <Closing />
      </div>
    </LanguageProvider>
  );
}

export default App;