import { Language } from '../pages/Home';

interface HeroSectionProps {
  language: Language;
}

export function HeroSection({ language }: HeroSectionProps) {
  const content = {
    en: {
      headline: "Not Official, But Still Special.",
      subtext: "Distance means so little when someone means so much. Every moment we share, every laugh, every conversation — they all matter. This is for you, to remind you that even across borders, you're always on my mind."
    },
    th: {
      headline: "ยังไม่ใช่แฟน… แต่ก็สำคัญ",
      subtext: "ระยะทางไม่ได้หมายความอะไร เมื่อมีคนที่มีความหมายมากขนาดนี้ ทุกช่วงเวลาที่เราแบ่งปัน ทุกเสียงหัวเราะ ทุกการสนทนา — ล้วนมีความหมาย นี่คือสิ่งที่ฉันทำเพื่อคุณ เพื่อเตือนคุณว่าแม้จะห่างไกล คุณก็อยู่ในใจฉันเสมอ"
    }
  };

  const text = content[language];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-gradient-to-b from-[--color-ivory] via-[--color-pearl] to-[--color-ivory]">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-[--color-sage]/20 blur-3xl" />
        <div className="absolute bottom-40 right-20 w-40 h-40 rounded-full bg-[--color-blush]/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-36 h-36 rounded-full bg-[--color-sage]/10 blur-3xl" />
      </div>

      {/* White rose decorations */}
      <div className="absolute top-10 left-10 opacity-20">
        <WhiteRose size={80} />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <WhiteRose size={100} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 animate-fadeIn">
        <h1 className="text-6xl md:text-8xl text-gray-800 leading-tight">
          {text.headline}
        </h1>
        
        <div className="w-24 h-px bg-[--color-sage] mx-auto" />
        
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
          {text.subtext}
        </p>

        <div className="pt-8">
          <WhiteRose size={60} className="mx-auto opacity-40" />
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out;
        }
      `}</style>
    </section>
  );
}

function WhiteRose({ size = 60, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g opacity="0.6">
        {/* Outer petals */}
        <ellipse cx="50" cy="45" rx="18" ry="22" fill="#e8e9eb" transform="rotate(-45 50 45)" />
        <ellipse cx="50" cy="45" rx="18" ry="22" fill="#e8e9eb" transform="rotate(45 50 45)" />
        <ellipse cx="50" cy="45" rx="18" ry="22" fill="#e8e9eb" transform="rotate(0 50 45)" />
        <ellipse cx="50" cy="45" rx="18" ry="22" fill="#e8e9eb" transform="rotate(90 50 45)" />
        
        {/* Inner petals */}
        <ellipse cx="50" cy="45" rx="12" ry="15" fill="#f8f7f4" transform="rotate(-30 50 45)" />
        <ellipse cx="50" cy="45" rx="12" ry="15" fill="#f8f7f4" transform="rotate(30 50 45)" />
        <ellipse cx="50" cy="45" rx="12" ry="15" fill="#f8f7f4" transform="rotate(90 50 45)" />
        
        {/* Center */}
        <circle cx="50" cy="45" r="8" fill="#fffef9" />
        <circle cx="50" cy="45" r="4" fill="#c5c6c8" opacity="0.3" />
        
        {/* Stem */}
        <line x1="50" y1="60" x2="50" y2="85" stroke="#b5c4b1" strokeWidth="2" strokeLinecap="round" />
        
        {/* Leaves */}
        <path d="M 50 70 Q 40 72 38 68 Q 40 70 50 70" fill="#b5c4b1" />
        <path d="M 50 75 Q 60 77 62 73 Q 60 75 50 75" fill="#b5c4b1" />
      </g>
    </svg>
  );
}
