import { Language } from '../pages/Home';
import { useEffect, useRef } from 'react';

interface AboutSectionProps {
  language: Language;
}

export function AboutSection({ language }: AboutSectionProps) {
  const content = {
    en: {
      title: "Across Borders",
      indonesia: "Indonesia",
      thailand: "Thailand",
      description: "Two different countries. Two different cultures. One connection that feels effortless. Long distance doesn't make this any less real — it just makes every moment we share that much more precious."
    },
    th: {
      title: "ข้ามพรมแดน",
      indonesia: "อินโดนีเซีย",
      thailand: "ไทย",
      description: "สองประเทศที่แตกต่าง สองวัฒนธรรมที่แตกต่าง แต่เป็นความเชื่อมโยงที่รู้สึกง่ายดาย ระยะทางไม่ได้ทำให้สิ่งนี้มีความจริงน้อยลง — แต่มันทำให้ทุกช่วงเวลาที่เราแบ่งปันมีค่ามากขึ้น"
    }
  };

  const text = content[language];
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slideUp');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 px-6 bg-gradient-to-b from-[--color-ivory] to-[--color-pearl]"
    >
      <div className="max-w-6xl mx-auto opacity-0" style={{ animationFillMode: 'forwards' }}>
        <h2 className="text-5xl md:text-6xl text-center text-gray-800 mb-16">
          {text.title}
        </h2>

        {/* Connection Map */}
        <div className="relative mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            {/* Indonesia */}
            <div className="text-center md:text-right space-y-4">
              <div className="inline-block bg-white/60 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-lg">
                <span className="text-4xl mb-2 block">🇮🇩</span>
                <h3 className="text-2xl text-gray-800">{text.indonesia}</h3>
              </div>
            </div>

            {/* Thailand */}
            <div className="text-center md:text-left space-y-4">
              <div className="inline-block bg-white/60 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-lg">
                <span className="text-4xl mb-2 block">🇹🇭</span>
                <h3 className="text-2xl text-gray-800">{text.thailand}</h3>
              </div>
            </div>
          </div>

          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2">
            <svg width="100%" height="4" className="animate-drawLine">
              <line
                x1="0"
                y1="2"
                x2="100%"
                y2="2"
                stroke="#b5c4b1"
                strokeWidth="2"
                strokeDasharray="8 4"
              />
            </svg>
          </div>
        </div>

        {/* Description */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xl text-gray-600 leading-relaxed">
            {text.description}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
        }
        @keyframes drawLine {
          from {
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        .animate-drawLine {
          animation: drawLine 2s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
