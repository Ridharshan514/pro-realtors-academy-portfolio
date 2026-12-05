import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  opacity: number;
  wind: number;
  blur: number;
  layer: number;
}

const ChristmasOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showSanta, setShowSanta] = useState(false);
  const [santaKey, setSantaKey] = useState(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Santa timing: Run on load, then every 45 seconds
  useEffect(() => {
    // Initial appearance after 2 seconds
    const initialTimer = setTimeout(() => {
      setShowSanta(true);
    }, 2000);

    // Set up interval for repeated appearances
    const interval = setInterval(() => {
      setSantaKey(prev => prev + 1);
      setShowSanta(true);
    }, 60000); // 60 seconds (15s animation + 45s wait)

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  // Hide Santa after animation completes
  const handleSantaComplete = useCallback(() => {
    setShowSanta(false);
  }, []);

  // Advanced 3-Layer Parallax Snow
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Three layers: far (slow, small, blurry), mid, near (fast, large, sharp)
    const layers = [
      { count: isMobile ? 30 : 80, speedMult: 0.3, sizeRange: [1, 2], blur: 2, opacity: 0.3 },
      { count: isMobile ? 40 : 100, speedMult: 0.6, sizeRange: [2, 3], blur: 1, opacity: 0.5 },
      { count: isMobile ? 25 : 60, speedMult: 1, sizeRange: [3, 5], blur: 0, opacity: 0.8 },
    ];

    const snowflakes: Snowflake[] = [];

    layers.forEach((layer, layerIndex) => {
      for (let i = 0; i < layer.count; i++) {
        const radius = layer.sizeRange[0] + Math.random() * (layer.sizeRange[1] - layer.sizeRange[0]);
        snowflakes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius,
          speed: (0.5 + Math.random() * 1) * layer.speedMult,
          opacity: layer.opacity * (0.7 + Math.random() * 0.3),
          wind: (Math.random() - 0.5) * 0.3 * layer.speedMult,
          blur: layer.blur,
          layer: layerIndex,
        });
      }
    });

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Group snowflakes by layer for efficient blur rendering
      const layerGroups: Snowflake[][] = [[], [], []];
      snowflakes.forEach(flake => layerGroups[flake.layer].push(flake));

      layerGroups.forEach((group, layerIndex) => {
        const blur = layers[layerIndex].blur;
        ctx.filter = blur > 0 ? `blur(${blur}px)` : 'none';

        group.forEach(flake => {
          // Draw snowflake
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
          ctx.fill();

          // Gentle glow for larger flakes
          if (flake.radius > 3) {
            const gradient = ctx.createRadialGradient(
              flake.x, flake.y, 0,
              flake.x, flake.y, flake.radius * 2
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${flake.opacity * 0.4})`);
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.radius * 2, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
          }

          // Physics movement with gentle sway
          flake.y += flake.speed;
          flake.x += flake.wind + Math.sin(flake.y * 0.008 + flake.layer) * 0.2;

          // Reset when out of bounds
          if (flake.y > canvas.height + 10) {
            flake.y = -10;
            flake.x = Math.random() * canvas.width;
          }
          if (flake.x > canvas.width + 10) flake.x = -10;
          if (flake.x < -10) flake.x = canvas.width + 10;
        });
      });

      ctx.filter = 'none';
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  return (
    <>
      {/* 3-Layer Parallax Snow Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 9998 }}
        aria-hidden="true"
      />

      {/* Flying Santa Sleigh */}
      <AnimatePresence>
        {showSanta && (
          <SantaSleigh 
            key={santaKey} 
            onComplete={handleSantaComplete}
            isMobile={isMobile}
          />
        )}
      </AnimatePresence>

      {/* Festive Scrollbar Styles */}
      <style>{`
        ::-webkit-scrollbar {
          width: 12px;
        }
        ::-webkit-scrollbar-track {
          background: linear-gradient(to bottom, #1a1a1a, #0d1f0d);
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #D42426, #8b0000);
          border-radius: 6px;
          border: 2px solid #1a1a1a;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #ff4040, #D42426);
        }
        * {
          scrollbar-width: thin;
          scrollbar-color: #D42426 #1a1a1a;
        }
      `}</style>
    </>
  );
};

// Santa Sleigh Component with Sine Wave Animation
const SantaSleigh = ({ 
  onComplete, 
  isMobile 
}: { 
  onComplete: () => void;
  isMobile: boolean;
}) => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1920);
  
  useEffect(() => {
    setWindowWidth(window.innerWidth);
  }, []);

  const sleighSize = isMobile ? 120 : 200;
  const animationDuration = isMobile ? 10 : 12;

  return (
    <motion.div
      className="fixed pointer-events-none"
      style={{ 
        zIndex: 9999,
        width: sleighSize * 2.5,
        height: sleighSize,
      }}
      initial={{ 
        left: -sleighSize * 3,
        top: '20%',
      }}
      animate={{
        left: windowWidth + sleighSize,
        top: ['20%', '30%', '15%', '35%', '20%', '25%'],
      }}
      transition={{
        left: {
          duration: animationDuration,
          ease: "linear",
        },
        top: {
          duration: animationDuration,
          ease: "easeInOut",
          times: [0, 0.2, 0.4, 0.6, 0.8, 1],
        },
      }}
      onAnimationComplete={onComplete}
    >
      {/* Santa & Sleigh SVG */}
      <svg 
        viewBox="0 0 500 180" 
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.3))' }}
      >
        {/* Reindeer 1 (Front) */}
        <g transform="translate(20, 60)">
          <ReindeerSVG delay={0} />
        </g>
        
        {/* Reindeer 2 */}
        <g transform="translate(70, 55)">
          <ReindeerSVG delay={0.1} />
        </g>
        
        {/* Reindeer 3 */}
        <g transform="translate(120, 62)">
          <ReindeerSVG delay={0.2} />
        </g>

        {/* Reins/Harness Lines */}
        <motion.path
          d="M165,75 Q200,65 240,80 Q280,90 320,85"
          stroke="#8B4513"
          strokeWidth="2"
          fill="none"
          animate={{ d: [
            "M165,75 Q200,65 240,80 Q280,90 320,85",
            "M165,78 Q200,70 240,82 Q280,88 320,87",
            "M165,75 Q200,65 240,80 Q280,90 320,85",
          ]}}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Sleigh */}
        <g transform="translate(280, 50)">
          <SleighSVG />
        </g>

        {/* Santa */}
        <g transform="translate(300, 20)">
          <SantaSVG />
        </g>

        {/* Magic Trail/Sparkles */}
        <MagicTrail />
      </svg>
    </motion.div>
  );
};

// Animated Reindeer SVG
const ReindeerSVG = ({ delay }: { delay: number }) => (
  <motion.g
    animate={{ y: [-2, 2, -2] }}
    transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", delay }}
  >
    {/* Body */}
    <ellipse cx="25" cy="25" rx="20" ry="12" fill="#8B4513" />
    {/* Head */}
    <circle cx="50" cy="15" r="10" fill="#A0522D" />
    {/* Antlers */}
    <path d="M48,5 L45,-5 L42,-2 M48,5 L52,-8 L48,-3" stroke="#654321" strokeWidth="2" fill="none" />
    <path d="M52,5 L55,-5 L58,-2 M52,5 L48,-8 L52,-3" stroke="#654321" strokeWidth="2" fill="none" />
    {/* Red Nose (Rudolph style for lead) */}
    <circle cx="58" cy="15" r="4" fill="#D42426">
      <animate attributeName="opacity" values="0.7;1;0.7" dur="1s" repeatCount="indefinite" />
    </circle>
    {/* Legs with running animation */}
    <motion.g
      animate={{ rotate: [-15, 15, -15] }}
      transition={{ duration: 0.3, repeat: Infinity, ease: "linear", delay }}
      style={{ transformOrigin: "15px 35px" }}
    >
      <line x1="15" y1="35" x2="10" y2="55" stroke="#654321" strokeWidth="3" />
    </motion.g>
    <motion.g
      animate={{ rotate: [15, -15, 15] }}
      transition={{ duration: 0.3, repeat: Infinity, ease: "linear", delay }}
      style={{ transformOrigin: "35px 35px" }}
    >
      <line x1="35" y1="35" x2="40" y2="55" stroke="#654321" strokeWidth="3" />
    </motion.g>
    {/* Eye */}
    <circle cx="52" cy="12" r="2" fill="#000" />
  </motion.g>
);

// Sleigh SVG
const SleighSVG = () => (
  <g>
    {/* Sleigh Base */}
    <path 
      d="M0,60 Q-10,80 20,85 L140,85 Q160,80 150,60 L140,40 Q130,30 100,30 L40,30 Q10,30 0,60 Z"
      fill="url(#sleighGradient)"
      stroke="#8B0000"
      strokeWidth="2"
    />
    {/* Sleigh Runner */}
    <path 
      d="M-5,90 Q-15,95 0,100 L160,100 Q175,95 165,90"
      fill="#FFD700"
      stroke="#B8860B"
      strokeWidth="1"
    />
    {/* Runner Curl */}
    <path 
      d="M-5,90 Q-20,85 -25,70 Q-28,55 -15,50"
      fill="none"
      stroke="#FFD700"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Gift Sack */}
    <ellipse cx="60" cy="45" rx="35" ry="30" fill="#D42426" />
    <path d="M30,30 Q60,10 90,30" fill="#8B0000" />
    {/* Gift decorations */}
    <rect x="45" y="55" width="12" height="12" fill="#228B22" rx="2" />
    <rect x="65" y="50" width="10" height="10" fill="#FFD700" rx="2" />
    <rect x="80" y="58" width="8" height="8" fill="#4169E1" rx="1" />
    
    <defs>
      <linearGradient id="sleighGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#D42426" />
        <stop offset="100%" stopColor="#8B0000" />
      </linearGradient>
    </defs>
  </g>
);

// Santa SVG
const SantaSVG = () => (
  <motion.g
    animate={{ rotate: [-2, 2, -2] }}
    transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
  >
    {/* Body */}
    <ellipse cx="50" cy="80" rx="30" ry="35" fill="#D42426" />
    {/* Belt */}
    <rect x="20" y="85" width="60" height="8" fill="#1a1a1a" />
    <rect x="42" y="83" width="16" height="12" fill="#FFD700" rx="2" />
    
    {/* Head */}
    <circle cx="50" cy="40" r="22" fill="#FFDAB9" />
    {/* Beard */}
    <ellipse cx="50" cy="55" rx="20" ry="18" fill="#FFFFFF" />
    <ellipse cx="50" cy="48" rx="15" ry="10" fill="#FFFFFF" />
    {/* Mustache */}
    <ellipse cx="42" cy="42" rx="8" ry="4" fill="#FFFFFF" />
    <ellipse cx="58" cy="42" rx="8" ry="4" fill="#FFFFFF" />
    
    {/* Eyes */}
    <circle cx="42" cy="35" r="3" fill="#000" />
    <circle cx="58" cy="35" r="3" fill="#000" />
    <circle cx="43" cy="34" r="1" fill="#FFF" />
    <circle cx="59" cy="34" r="1" fill="#FFF" />
    
    {/* Nose */}
    <ellipse cx="50" cy="42" rx="4" ry="3" fill="#FFB6C1" />
    
    {/* Rosy Cheeks */}
    <circle cx="35" cy="42" r="4" fill="#FFB6C1" opacity="0.5" />
    <circle cx="65" cy="42" r="4" fill="#FFB6C1" opacity="0.5" />
    
    {/* Hat */}
    <path d="M28,30 Q30,5 55,5 Q80,5 75,25 L72,30" fill="#D42426" />
    <ellipse cx="50" cy="30" rx="25" ry="6" fill="#FFFFFF" />
    {/* Hat Pompom */}
    <motion.circle 
      cx="78" cy="8" r="8" fill="#FFFFFF"
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 1, repeat: Infinity }}
    />
    
    {/* Waving Arm */}
    <motion.g
      animate={{ rotate: [-10, 20, -10] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "80px 70px" }}
    >
      <ellipse cx="90" cy="60" rx="8" ry="15" fill="#D42426" transform="rotate(30, 90, 60)" />
      {/* Glove */}
      <circle cx="100" cy="48" r="7" fill="#FFFFFF" />
    </motion.g>
  </motion.g>
);

// Magic Sparkle Trail
const MagicTrail = () => (
  <g>
    {[...Array(8)].map((_, i) => (
      <motion.g key={i}>
        <motion.circle
          cx={280 - i * 35}
          cy={90 + Math.sin(i) * 10}
          r={3 - i * 0.3}
          fill="#FFD700"
          animate={{
            opacity: [0.8, 0.2, 0.8],
            scale: [1, 1.5, 1],
            cy: [90 + Math.sin(i) * 10, 85 + Math.sin(i) * 15, 90 + Math.sin(i) * 10],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
        <motion.path
          d={`M${275 - i * 35},${88 + Math.sin(i) * 10} l2,-4 l2,4 l-4,0 Z`}
          fill="#FFD700"
          animate={{
            opacity: [0.6, 0.1, 0.6],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.15,
          }}
        />
      </motion.g>
    ))}
  </g>
);

export default ChristmasOverlay;
