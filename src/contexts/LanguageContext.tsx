import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'th';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    // Hero Section
    'hero.title': 'Happy Valentine 2026',
    'hero.subtitle': 'Across the miles between Indonesia and Thailand,',
    'hero.subtitle2': 'two hearts beat as one ✨',
    'hero.button': 'Read My Heart',
    'hero.indonesia': '🇮🇩 Indonesia',
    'hero.thailand': '🇹🇭 Thailand',

    // Love Letter Section
    'letter.title': 'My Dearest Fiona',
    'letter.p1': 'From the moment we connected, my world became brighter. Distance may separate us physically, but our hearts remain intertwined across the miles between Indonesia and Thailand.',
    'letter.p2': 'Every message, every call, every shared moment reminds me that true love knows no boundaries. You are my sunshine on cloudy days, my strength when I feel weak, and my happiness in every moment.',
    'letter.p3': 'Though we are apart, you are always in my thoughts and forever in my heart. Our love story is proof that the best things in life are worth waiting for.',
    'letter.closing': 'Forever yours,',
    'letter.signature': 'With all my love',

    // Video Gallery Section
    'video.title': 'Captured Moments',
    'video.subtitle': 'Precious moments captured in time',
    'video.video1': 'Happy Valentine',
    'video.video2': 'For You, Fiona',
    'video.download': 'Download',

    // Timeline Section
    'timeline.title': 'Our Journey Together',
    'timeline.subtitle': 'Every moment with you is a treasured memory',
    'timeline.m1.date': 'November 2025',
    'timeline.m1.title': 'First Connection',
    'timeline.m1.desc': 'The day our paths crossed and everything changed',
    'timeline.m2.date': 'December 2025',
    'timeline.m2.title': 'First Video Call',
    'timeline.m2.desc': 'Seeing your smile for the first time made my heart skip',
    'timeline.m3.date': 'January 5, 2026',
    'timeline.m3.title': 'The Day I Confessed My Feelings 💕',
    'timeline.m3.desc': 'The moment I finally told you what my heart had been holding.',
    'timeline.m4.date': 'February 2026',
    'timeline.m4.title': "Valentine's Together",
    'timeline.m4.desc': 'Celebrating valentine across the distance',
    'timeline.m5.date': 'Future',
    'timeline.m5.title': 'Our Forever',
    'timeline.m5.desc': 'Looking forward to all our tomorrows together',

    // Love Counter Section
    'counter.title': 'Time Together',
    'counter.subtitle': 'Counting every precious moment with you',
    'counter.years': 'Years',
    'counter.months': 'Months',
    'counter.days': 'Days',
    'counter.hours': 'Hours',
    'counter.minutes': 'Minutes',
    'counter.seconds': 'Seconds',
    'counter.total': 'days together',

    // Closing Section
    'closing.title': 'Until We Meet Again',
    'closing.message': 'No matter the distance, no matter the time,',
    'closing.message2': 'my heart will always celebrate you.',
    'closing.love': 'Happy Valentine’s Day, Fiona 💕',
    'closing.final': 'Today and always, you are my favorite place to belong. ✨',

    // Music Player
    'music.playing': 'Now Playing',
    'music.song': 'Our Song',
  },
  th: {
    // Hero Section
    'hero.title': 'สุขสันต์วันวาเลนไทน์ 2026',
    'hero.subtitle': 'ข้ามระยะทางระหว่างอินโดนีเซียและไทย',
    'hero.subtitle2': 'สองหัวใจเต้นเป็นหนึ่งเดียว ✨',
    'hero.button': 'อ่านหัวใจของฉัน',
    'hero.indonesia': '🇮🇩 อินโดนีเซีย',
    'hero.thailand': '🇹🇭 ไทย',

    // Love Letter Section
    'letter.title': 'ฟีโอน่าที่รักของฉัน',
    'letter.p1': 'ตั้งแต่วินาทีที่เราได้เจอกัน โลกของฉันก็สว่างไสวขึ้น ระยะทางอาจแยกเราออกจากกันทางกายภาพ แต่หัวใจของเรายังคงผูกพันกันข้ามระยะทางระหว่างอินโดนีเซียและไทย',
    'letter.p2': 'ทุกข้อความ ทุกสายโทรศัพท์ ทุกช่วงเวลาที่เราแบ่งปัน เตือนฉันว่าความรักที่แท้จริงไม่มีขอบเขต คุณคือแสงแดดของฉันในวันที่มีเมฆมาก เป็นความแข็งแกร่งของฉันเมื่อฉันรู้สึกอ่อนแอ และเป็นความสุขของฉันในทุกช่วงเวลา',
    'letter.p3': 'แม้เราจะอยู่ห่างกัน แต่คุณอยู่ในความคิดของฉันเสมอและอยู่ในหัวใจของฉันตลอดไป เรื่องราวความรักของเราพิสูจน์ว่าสิ่งที่ดีที่สุดในชีวิตคุ้มค่าที่จะรอคอย',
    'letter.closing': 'เป็นของคุณตลอดไป',
    'letter.signature': 'ด้วยรักทั้งหมดของฉัน',

    // Video Gallery Section
    'video.title': 'บันทึกช่วงเวลาของเรา',
    'video.subtitle': 'ช่วงเวลาอันมีค่าที่ถูกบันทึกไว้',
    'video.video1': 'สุขสันต์วันวาเลนไทน์',
    'video.video2': 'สำหรับคุณ ฟีโอน่า',
    'video.download': 'ดาวน์โหลด',

    // Timeline Section
    'timeline.title': 'การเดินทางร่วมกันของเรา',
    'timeline.subtitle': 'ทุกช่วงเวลากับคุณคือความทรงจำที่มีค่า',
    'timeline.m1.date': 'พฤศจิกายน 2025',
    'timeline.m1.title': 'การเชื่อมต่อครั้งแรก',
    'timeline.m1.desc': 'วันที่เส้นทางของเราตัดกันและทุกอย่างเปลี่ยนไป',
    'timeline.m2.date': 'ธันวาคม 2025',
    'timeline.m2.title': 'วิดีโอคอลครั้งแรก',
    'timeline.m2.desc': 'การเห็นรอยยิ้มของคุณครั้งแรกทำให้หัวใจฉันเต้นแรง',
    'timeline.m3.date': '5 มกราคม 2026',
    'timeline.m3.title': 'วันที่ฉันบอกความรู้สึกของฉัน 💕',
    'timeline.m3.desc': 'ช่วงเวลาที่ฉันบอกคุณในสิ่งที่หัวใจเก็บไว้ตลอดมา',
    'timeline.m4.date': 'กุมภาพันธ์ 2026',
    'timeline.m4.title': 'วาเลนไทน์ด้วยกัน',
    'timeline.m4.desc': 'ฉลองวันวาเลนไทน์ข้ามระยะทาง',
    'timeline.m5.date': 'อนาคต',
    'timeline.m5.title': 'ตลอดกาลของเรา',
    'timeline.m5.desc': 'รอคอยทุกวันพรุ่งนี้ของเราด้วยกัน',

    // Love Counter Section
    'counter.title': 'เวลาด้วยกัน',
    'counter.subtitle': 'นับทุกช่วงเวลาอันมีค่ากับคุณ',
    'counter.years': 'ปี',
    'counter.months': 'เดือน',
    'counter.days': 'วัน',
    'counter.hours': 'ชั่วโมง',
    'counter.minutes': 'นาที',
    'counter.seconds': 'วินาที',
    'counter.total': 'วันด้วยกัน',

    // Closing Section
    'closing.title': 'จนกว่าเราจะพบกันอีกครั้ง',
    'closing.message': 'ไม่ว่าจะห่างไกลแค่ไหน ไม่ว่าจะนานแค่ไหน',
    'closing.message2': 'หัวใจของฉันจะเฉลิมฉลองคุณเสมอ',
    'closing.love': 'สุขสันต์วันวาเลนไทน์ ฟีโอน่า 💕',
    'closing.final': 'วันนี้และตลอดไป คุณคือสถานที่ที่ฉันรักที่จะได้เป็นของคุณ ✨',

    // Music Player
    'music.playing': 'กำลังเล่น',
    'music.song': 'เพลงของเรา',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
