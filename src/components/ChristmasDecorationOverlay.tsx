import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  windOffset: number;
  windPhase: number;
  rotation: number;
  rotationSpeed: number;
  variant: number;
  layer: 'back' | 'mid' | 'front';
}

const ChristmasDecorationOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Dendritic Snowfall Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let snowflakes: Snowflake[] = [];
    let time = 0;
    let globalWind = 0;
    let targetWind = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initSnowflakes();
    };

    const initSnowflakes = () => {
      snowflakes = [];
      const area = canvas.width * canvas.height;
      const density = isMobile ? 0.00003 : 0.00005;
      const count = Math.floor(area * density);

      for (let i = 0; i < count; i++) {
        const layer = Math.random() < 0.3 ? 'front' : Math.random() < 0.5 ? 'mid' : 'back';
        snowflakes.push(createSnowflake(layer, canvas.width, canvas.height));
      }
    };

    const createSnowflake = (layer: 'back' | 'mid' | 'front', width: number, height: number): Snowflake => {
      const configs = {
        back: { sizeRange: [4, 8], speedRange: [0.3, 0.5], opacityRange: [0.3, 0.5] },
        mid: { sizeRange: [8, 14], speedRange: [0.5, 0.8], opacityRange: [0.5, 0.7] },
        front: { sizeRange: [14, 22], speedRange: [0.8, 1.2], opacityRange: [0.6, 0.85] },
      };
      const config = configs[layer];

      return {
        x: Math.random() * width,
        y: Math.random() * height * 1.5 - height * 0.5,
        size: config.sizeRange[0] + Math.random() * (config.sizeRange[1] - config.sizeRange[0]),
        speed: config.speedRange[0] + Math.random() * (config.speedRange[1] - config.speedRange[0]),
        opacity: config.opacityRange[0] + Math.random() * (config.opacityRange[1] - config.opacityRange[0]),
        windOffset: Math.random() * Math.PI * 2,
        windPhase: 0.3 + Math.random() * 0.8,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        variant: Math.floor(Math.random() * 4),
        layer,
      };
    };

    // Draw dendritic snowflake variants
    const drawDendriticSnowflake = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      opacity: number,
      variant: number,
      isBackground: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;

      // Icy blue-white color
      const mainColor = isBackground ? 'rgba(200, 220, 255, 0.9)' : 'rgba(240, 248, 255, 0.95)';
      const glowColor = 'rgba(180, 210, 255, 0.4)';

      // Outer glow
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.3);
      gradient.addColorStop(0, glowColor);
      gradient.addColorStop(1, 'rgba(180, 210, 255, 0)');
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.3, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.strokeStyle = mainColor;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const arms = 6;
      const armLength = size;

      for (let i = 0; i < arms; i++) {
        const angle = (i / arms) * Math.PI * 2;
        ctx.save();
        ctx.rotate(angle);

        switch (variant) {
          case 0: // Classic dendritic with multiple branches
            drawClassicDendritic(ctx, armLength, size);
            break;
          case 1: // Stellar dendrite with plates
            drawStellarDendrite(ctx, armLength, size);
            break;
          case 2: // Fernlike stellar
            drawFernlikeStellar(ctx, armLength, size);
            break;
          case 3: // Simple stellar with side branches
            drawSimpleStellar(ctx, armLength, size);
            break;
        }

        ctx.restore();
      }

      // Center crystal
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = mainColor;
      ctx.fill();

      ctx.restore();
    };

    const drawClassicDendritic = (ctx: CanvasRenderingContext2D, length: number, size: number) => {
      ctx.lineWidth = size * 0.08;
      
      // Main arm
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -length);
      ctx.stroke();

      // Primary branches
      const branchPoints = [0.3, 0.5, 0.7, 0.85];
      branchPoints.forEach((pos, idx) => {
        const branchY = -length * pos;
        const branchLen = length * 0.4 * (1 - pos * 0.4);
        const angle = Math.PI / 4;

        ctx.lineWidth = size * 0.06;
        ctx.beginPath();
        ctx.moveTo(0, branchY);
        ctx.lineTo(-Math.sin(angle) * branchLen, branchY - Math.cos(angle) * branchLen);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, branchY);
        ctx.lineTo(Math.sin(angle) * branchLen, branchY - Math.cos(angle) * branchLen);
        ctx.stroke();

        // Sub-branches on larger branches
        if (idx < 2) {
          const subLen = branchLen * 0.4;
          ctx.lineWidth = size * 0.04;
          
          [-1, 1].forEach(dir => {
            const bx = dir * Math.sin(angle) * branchLen * 0.5;
            const by = branchY - Math.cos(angle) * branchLen * 0.5;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + dir * subLen * 0.5, by - subLen * 0.5);
            ctx.stroke();
          });
        }
      });
    };

    const drawStellarDendrite = (ctx: CanvasRenderingContext2D, length: number, size: number) => {
      ctx.lineWidth = size * 0.1;
      
      // Main arm with hexagonal plate at end
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -length * 0.7);
      ctx.stroke();

      // End plate (hexagon)
      ctx.save();
      ctx.translate(0, -length * 0.85);
      ctx.beginPath();
      for (let j = 0; j < 6; j++) {
        const a = (j / 6) * Math.PI * 2;
        const px = Math.cos(a) * length * 0.2;
        const py = Math.sin(a) * length * 0.2;
        if (j === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.lineWidth = size * 0.06;
      ctx.stroke();
      ctx.restore();

      // Side branches
      [0.35, 0.55].forEach(pos => {
        const by = -length * pos;
        const blen = length * 0.35;
        ctx.lineWidth = size * 0.07;
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(-blen * 0.7, by - blen * 0.7);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(blen * 0.7, by - blen * 0.7);
        ctx.stroke();
      });
    };

    const drawFernlikeStellar = (ctx: CanvasRenderingContext2D, length: number, size: number) => {
      ctx.lineWidth = size * 0.09;
      
      // Main arm
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -length);
      ctx.stroke();

      // Many small fern-like branches
      const numBranches = 6;
      for (let i = 0; i < numBranches; i++) {
        const pos = 0.2 + (i / numBranches) * 0.7;
        const by = -length * pos;
        const blen = length * 0.25 * (1 - pos * 0.3);
        
        ctx.lineWidth = size * 0.05;
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(-blen, by - blen * 0.3);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(blen, by - blen * 0.3);
        ctx.stroke();
      }
    };

    const drawSimpleStellar = (ctx: CanvasRenderingContext2D, length: number, size: number) => {
      ctx.lineWidth = size * 0.1;
      
      // Main arm
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -length);
      ctx.stroke();

      // Two pairs of branches
      [0.4, 0.7].forEach(pos => {
        const by = -length * pos;
        const blen = length * 0.35 * (1.2 - pos);
        const angle = Math.PI / 3.5;
        
        ctx.lineWidth = size * 0.07;
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(-Math.sin(angle) * blen, by - Math.cos(angle) * blen);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(Math.sin(angle) * blen, by - Math.cos(angle) * blen);
        ctx.stroke();
      });
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      time += 0.016;

      if (Math.random() < 0.008) {
        targetWind = (Math.random() - 0.5) * 1.2;
      }
      globalWind += (targetWind - globalWind) * 0.003;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sort by layer
      const layerOrder = { back: 0, mid: 1, front: 2 };
      snowflakes.sort((a, b) => layerOrder[a.layer] - layerOrder[b.layer]);

      snowflakes.forEach(flake => {
        const windDrift = 
          Math.sin(time * flake.windPhase + flake.windOffset) * 0.6 +
          globalWind * (flake.layer === 'front' ? 1.5 : flake.layer === 'mid' ? 1 : 0.6);

        flake.y += flake.speed;
        flake.x += windDrift * 0.4;
        flake.rotation += flake.rotationSpeed;

        if (flake.y > canvas.height + flake.size * 2) {
          flake.y = -flake.size * 2;
          flake.x = Math.random() * canvas.width;
        }
        if (flake.x > canvas.width + 30) flake.x = -30;
        if (flake.x < -30) flake.x = canvas.width + 30;

        drawDendriticSnowflake(
          ctx,
          flake.x,
          flake.y,
          flake.size,
          flake.rotation,
          flake.opacity,
          flake.variant,
          flake.layer === 'back'
        );
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  // Bulb colors
  const bulbColors = [
    { base: '#DC143C', glow: '#FF4444', name: 'Ruby Red' },
    { base: '#228B22', glow: '#44DD44', name: 'Emerald Green' },
    { base: '#DAA520', glow: '#FFD700', name: 'Warm Gold' },
    { base: '#1E90FF', glow: '#4DA6FF', name: 'Sapphire Blue' },
  ];

  const bulbCount = isMobile ? 12 : 24;

  return (
    <>
      {/* Dendritic Snowfall Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 9998 }}
        aria-hidden="true"
      />

      {/* Christmas Bulb Garland */}
      <div
        className="fixed top-0 left-0 right-0 pointer-events-none"
        style={{ zIndex: 9999, height: '60px' }}
        aria-hidden="true"
      >
        {/* Garland Wire SVG */}
        <svg
          className="absolute top-0 left-0 w-full"
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          style={{ height: '60px' }}
        >
          {/* Main draped wire */}
          <path
            d="M-20,8 Q100,25 200,12 Q300,0 400,18 Q500,32 600,14 Q700,0 800,20 Q900,35 1000,15 Q1100,0 1220,12"
            fill="none"
            stroke="#1a3d1a"
            strokeWidth="4"
          />
          {/* Greenery texture */}
          <path
            d="M-20,8 Q100,25 200,12 Q300,0 400,18 Q500,32 600,14 Q700,0 800,20 Q900,35 1000,15 Q1100,0 1220,12"
            fill="none"
            stroke="#2d5a2d"
            strokeWidth="6"
            strokeDasharray="8 4"
          />
        </svg>

        {/* C9 Vintage Bulbs */}
        <div className="absolute top-0 left-0 w-full flex justify-around items-start px-4">
          {Array.from({ length: bulbCount }).map((_, i) => {
            const color = bulbColors[i % bulbColors.length];
            // Calculate vertical position based on drape pattern
            const progress = i / (bulbCount - 1);
            const droopOffset = Math.sin(progress * Math.PI * 4) * 8 + 12;
            
            return (
              <motion.div
                key={i}
                className="relative flex flex-col items-center"
                style={{ marginTop: `${droopOffset}px` }}
              >
                {/* Wire connector */}
                <div 
                  className="w-0.5 bg-gradient-to-b from-[#1a3d1a] to-[#2d5a2d]"
                  style={{ height: '8px' }}
                />
                {/* Bulb socket */}
                <div 
                  className="w-3 h-2 rounded-t-sm"
                  style={{ 
                    background: 'linear-gradient(to bottom, #4a4a4a, #2a2a2a)',
                  }}
                />
                {/* C9 Bulb with glow animation */}
                <motion.div
                  className="relative"
                  animate={{
                    filter: [
                      `drop-shadow(0 0 4px ${color.glow}80)`,
                      `drop-shadow(0 0 12px ${color.glow}cc)`,
                      `drop-shadow(0 0 4px ${color.glow}80)`,
                    ],
                  }}
                  transition={{
                    duration: 2 + (i % 3) * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.15,
                  }}
                >
                  {/* C9 Bulb Shape (elongated teardrop) */}
                  <svg width="16" height="24" viewBox="0 0 16 24">
                    <defs>
                      <linearGradient id={`bulbGrad${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={color.glow} stopOpacity="1" />
                        <stop offset="40%" stopColor={color.base} stopOpacity="1" />
                        <stop offset="100%" stopColor={color.base} stopOpacity="0.8" />
                      </linearGradient>
                      <radialGradient id={`bulbShine${i}`} cx="30%" cy="20%" r="50%">
                        <stop offset="0%" stopColor="white" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    {/* Bulb body - C9 teardrop shape */}
                    <path
                      d="M8,0 C12,0 14,3 14,6 C14,10 12,16 10,20 C9,22 8,24 8,24 C8,24 7,22 6,20 C4,16 2,10 2,6 C2,3 4,0 8,0"
                      fill={`url(#bulbGrad${i})`}
                    />
                    {/* Glass shine */}
                    <ellipse cx="5" cy="7" rx="3" ry="4" fill={`url(#bulbShine${i})`} />
                  </svg>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default ChristmasDecorationOverlay;
