import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

export function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const newPetals: Petal[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 10,
      size: 20 + Math.random() * 20,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-float opacity-20"
          style={{
            left: `${petal.left}%`,
            top: '-50px',
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          >
            <path
              d="M12 2C10 2 8 3 8 5C8 3 6 2 4 2C2 2 2 4 2 6C2 9 5 11 8 12C5 13 2 15 2 18C2 20 2 22 4 22C6 22 8 21 8 19C8 21 10 22 12 22C14 22 16 21 16 19C16 21 18 22 20 22C22 22 22 20 22 18C22 15 19 13 16 12C19 11 22 9 22 6C22 4 22 2 20 2C18 2 16 3 16 5C16 3 14 2 12 2Z"
              fill="#b5c4b1"
              opacity="0.3"
            />
          </svg>
        </div>
      ))}
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(-50px) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(100vh) translateX(100px) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  );
}
