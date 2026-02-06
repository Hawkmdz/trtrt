import { useState, useEffect, useRef } from 'react';

/**
 * Birthday Surprise Page
 * Design: Minimalist Festive Modern
 * - Clean white background with warm accent colors (gold, coral)
 * - Pastel balloon colors (light blue, light pink, light green)
 * - Elegant animations and interactions
 * - Typography: Playfair Display (display) + Poppins (body)
 * - 3D Present Image: Realistic golden box with pink ribbon (transparent background)
 * - Happy Birthday music plays when present is opened
 */

interface Balloon {
  id: string;
  left: number;
  delay: number;
  duration: number;
  color: string;
}

interface Confetti {
  id: string;
  left: number;
  delay: number;
  duration: number;
  rotation: number;
}

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Initialize balloons on component mount
  useEffect(() => {
    const balloonColors = [
      'rgb(173, 216, 230)', // Light blue
      'rgb(255, 182, 193)', // Light pink
      'rgb(144, 238, 144)', // Light green
      'rgb(255, 218, 185)', // Peach
      'rgb(221, 160, 221)', // Plum
    ];

    const newBalloons = Array.from({ length: 8 }).map((_, i) => ({
      id: `balloon-${i}`,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 2,
      color: balloonColors[i % balloonColors.length],
    }));

    setBalloons(newBalloons);
  }, []);

  const handlePresentClick = () => {
    if (isOpened) return;

    setIsOpened(true);

    // Play Happy Birthday music with reduced volume
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // 30% volume
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((error) => {
        console.log('Audio playback failed:', error);
      });
    }

    // Create confetti
    const confettiPieces = Array.from({ length: 30 }).map((_, i) => ({
      id: `confetti-${i}`,
      left: 50 + (Math.random() - 0.5) * 20,
      delay: Math.random() * 0.2,
      duration: 2 + Math.random() * 1,
      rotation: Math.random() * 360,
    }));

    setConfetti(confettiPieces);

    // Clear confetti after animation
    setTimeout(() => {
      setConfetti([]);
    }, 3500);
  };

  return (
    <div className="min-h-screen w-full bg-white overflow-hidden relative flex flex-col items-center justify-center">
      {/* Hidden audio element for Happy Birthday */}
      <audio
        ref={audioRef}
        src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663053709611/gMIYNkFULGjCZYpz.mp3"
        preload="auto"
      />

      {/* Floating Balloons */}
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="balloon fixed pointer-events-none"
          style={{
            left: `${balloon.left}%`,
            bottom: '-50px',
            width: '40px',
            height: '50px',
            backgroundColor: balloon.color,
            borderRadius: '50% 50% 50% 0',
            transform: 'rotate(-45deg)',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            animation: `float-up ${balloon.duration}s linear infinite`,
            animationDelay: `${balloon.delay}s`,
          }}
        >
          {/* Balloon string */}
          <div
            style={{
              position: 'absolute',
              width: '2px',
              height: '60px',
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
              bottom: '-60px',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          />
        </div>
      ))}

      {/* Confetti */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="confetti fixed pointer-events-none"
          style={{
            left: `${piece.left}%`,
            top: '50%',
            width: '8px',
            height: '8px',
            backgroundColor: ['#FFD700', '#FF69B4', '#87CEEB', '#98FB98', '#FFB6C1'][
              Math.floor(Math.random() * 5)
            ],
            animation: `confetti-fall ${piece.duration}s linear forwards`,
            animationDelay: `${piece.delay}s`,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4">
        {/* Title */}
        <h1
          className="display-font text-5xl md:text-6xl text-gray-800 mb-4 text-center"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            letterSpacing: '-0.02em',
          }}
        >
          Feliz Aniversário!
        </h1>

        {/* Subtitle */}
        <p
          className="body-font text-lg md:text-xl text-gray-600 mb-12 text-center"
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 400,
          }}
        >
          Clique no presente para abrir sua surpresa
        </p>

        {/* Present Box - 3D Image with Transparent Background */}
        <div className="relative mb-8">
          <button
            onClick={handlePresentClick}
            className={`present-box relative transition-all duration-300 ${
              isOpened ? 'opacity-50' : 'hover:shadow-2xl'
            }`}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: isOpened ? 'default' : 'pointer',
            }}
            disabled={isOpened}
          >
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/Baq4JholsmTTGxfmqZCN8h/sandbox/yFhFoXdINoTAxPakJrl4zG_1770344975823_na1fn_cHJlc2VudC0zZC10cmFuc3BhcmVudA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvQmFxNEpob2xzbVRUR3hmbXFaQ044aC9zYW5kYm94L3lGaEZvWGRJTm9UQXhQYWtKcmw0ekdfMTc3MDM0NDk3NTgyM19uYTFmbl9jSEpsYzJWdWRDMHpaQzEwY21GdWMzQmhjbVZ1ZEEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=oJ~LEpkRU4mkTFGyopTpV6iqYbdmKKdO4nWRhDOeLM1fdrbCcwg0htIe70WrwJpiIzLeDagCjW-C52yub8rk3I1cuc8eQoNtxQDmrZhv0sq1RcrfxZD52MoxVqFwwuYdppuAVRuJ0rYDzoQ-GqnPfSe92tmLLOdjJfm29L2aEZpzDsUvkdvckq79nxSILj-fn9-~6wO6M0R8EZr4UaiZdN3l8H1FBdgqMPX364GBKvIdtD1cIc6yXhyBXAWLdWRAzudngrRPVBuxLRfopcOSoxnQVW5nz68NmJYsMCdvS5x~ldJLBwuw26-LSCZIvfDx~c4xR5AxTfANkaLI02aJgw__"
              alt="Presente 3D"
              className="w-40 h-40 md:w-48 md:h-48 object-contain"
              style={{
                filter: isOpened ? 'brightness(0.8)' : 'brightness(1)',
                transition: 'filter 0.3s ease',
              }}
            />
            {!isOpened && (
              <span
                className="absolute inset-0 flex items-center justify-center text-center text-white font-bold text-sm md:text-base pointer-events-none"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }}
              >
                Clique aqui
              </span>
            )}
          </button>
        </div>

        {/* Message - Revealed after clicking */}
        {isOpened && (
          <div
            className="animate-in fade-in zoom-in duration-500 text-center max-w-md"
            style={{
              animation: 'fadeInZoom 0.6s ease-out',
            }}
          >
            <style>{`
              @keyframes fadeInZoom {
                0% {
                  opacity: 0;
                  transform: scale(0.8);
                }
                100% {
                  opacity: 1;
                  transform: scale(1);
                }
              }
            `}</style>

            <div
              className="bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl p-8 md:p-10 shadow-lg border-2"
              style={{
                borderColor: '#FFD700',
              }}
            >
              <p
                className="text-2xl md:text-3xl mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  color: '#FF8C00',
                  letterSpacing: '-0.02em',
                }}
              >
                🎉 Parabéns amigoooo! 🎉
              </p>

              <p
                className="text-base md:text-lg leading-relaxed"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  color: '#333',
                  fontWeight: 400,
                }}
              >
                Que este dia seja tão especial quanto você é! Amei ter te conhecido, você é uma pessoa maravilhosaaaaaa 💚. Desejo que todos os seus desejos se realizem e que você tenha um ano repleto de alegria, saúde e muitos momentos felizes.
              </p>

              <p
                className="text-lg md:text-xl mt-6"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  color: '#FF1493',
                  letterSpacing: '-0.02em',
                }}
              >
                Aproveite cada momento! 🎂✨
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
