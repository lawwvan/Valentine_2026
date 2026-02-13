import { Language } from '../pages/Home';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const content = {
    en: {
      message: "Maybe not today. But maybe someday.",
      year: "2025"
    },
    th: {
      message: "อาจจะยังไม่ใช่วันนี้… แต่สักวันหนึ่ง",
      year: "2025"
    }
  };

  const text = content[language];

  return (
    <footer className="relative py-16 px-6 bg-gradient-to-b from-[--color-ivory] to-[--color-pearl]">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* White rose decoration */}
        <div className="flex justify-center mb-6">
          <svg
            width="50"
            height="50"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-40"
          >
            <g>
              <ellipse cx="50" cy="45" rx="18" ry="22" fill="#e8e9eb" transform="rotate(-45 50 45)" />
              <ellipse cx="50" cy="45" rx="18" ry="22" fill="#e8e9eb" transform="rotate(45 50 45)" />
              <ellipse cx="50" cy="45" rx="18" ry="22" fill="#e8e9eb" transform="rotate(0 50 45)" />
              <ellipse cx="50" cy="45" rx="18" ry="22" fill="#e8e9eb" transform="rotate(90 50 45)" />
              <ellipse cx="50" cy="45" rx="12" ry="15" fill="#f8f7f4" transform="rotate(-30 50 45)" />
              <ellipse cx="50" cy="45" rx="12" ry="15" fill="#f8f7f4" transform="rotate(30 50 45)" />
              <ellipse cx="50" cy="45" rx="12" ry="15" fill="#f8f7f4" transform="rotate(90 50 45)" />
              <circle cx="50" cy="45" r="8" fill="#fffef9" />
              <circle cx="50" cy="45" r="4" fill="#c5c6c8" opacity="0.3" />
              <line x1="50" y1="60" x2="50" y2="85" stroke="#b5c4b1" strokeWidth="2" strokeLinecap="round" />
              <path d="M 50 70 Q 40 72 38 68 Q 40 70 50 70" fill="#b5c4b1" />
              <path d="M 50 75 Q 60 77 62 73 Q 60 75 50 75" fill="#b5c4b1" />
            </g>
          </svg>
        </div>

        <p className="text-2xl md:text-3xl text-gray-700 italic font-serif">
          {text.message}
        </p>

        <div className="pt-8 text-sm text-gray-500">
          © {text.year}
        </div>
      </div>
    </footer>
  );
}
