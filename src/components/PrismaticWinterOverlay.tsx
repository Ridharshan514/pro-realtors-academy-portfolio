import { useEffect, useRef, memo } from 'react';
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
  spriteIndex: number;
  layer: 'back' | 'mid' | 'front';
}

interface SnowflakeSprite {
  canvas: HTMLCanvasElement;
  size: number;
}

// Pre-render a detailed dendritic snowflake with prismatic glow
const createSnowflakeSprite = (size: number, variant: number): SnowflakeSprite => {
  const padding = 4;
  const canvasSize = size + padding * 2;
  const canvas = document.createElement('canvas');
  canvas.width = canvasSize;
  canvas.height = canvasSize;
  const ctx = canvas.getContext('2d')!;
  
  const cx = canvasSize / 2;
  const cy = canvasSize / 2;
  
  // Prismatic colors for the glow
  const prismaticColors = [
    'rgba(180, 220, 255, 0.6)',  // Icy cyan
    'rgba(200, 180, 255, 0.5)',  // Pale purple
    'rgba(255, 240, 200, 0.4)',  // Soft gold
  ];
  
  // Outer glow layer
  const glowGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, size / 2);
  glowGradient.addColorStop(0, prismaticColors[variant % 3]);
  glowGradient.addColorStop(0.5, 'rgba(200, 230, 255, 0.15)');
  glowGradient.addColorStop(1, 'transparent');
  ctx.fillStyle = glowGradient;
  ctx.beginPath();
  ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw dendritic crystal
  ctx.save();
  ctx.translate(cx, cy);
  
  const arms = 6;
  const armLength = size * 0.42;
  
  // Main crystal color with subtle gradient
  const crystalGradient = ctx.createLinearGradient(0, -armLength, 0, armLength);
  crystalGradient.addColorStop(0, 'rgba(240, 250, 255, 0.95)');
  crystalGradient.addColorStop(0.5, 'rgba(220, 240, 255, 0.85)');
  crystalGradient.addColorStop(1, 'rgba(200, 225, 255, 0.9)');
  
  ctx.strokeStyle = crystalGradient;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  for (let i = 0; i < arms; i++) {
    const angle = (i / arms) * Math.PI * 2;
    ctx.save();
    ctx.rotate(angle);
    
    // Main arm with tapered effect
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -armLength);
    ctx.stroke();
    
    // Primary branches (dendritic pattern)
    const branchPositions = [0.35, 0.55, 0.75];
    branchPositions.forEach((pos, idx) => {
      const by = -armLength * pos;
      const blen = armLength * (0.4 - idx * 0.08);
      const branchAngle = Math.PI / 5;
      
      ctx.lineWidth = 1.5 - idx * 0.3;
      ctx.beginPath();
      ctx.moveTo(0, by);
      ctx.lineTo(-Math.sin(branchAngle) * blen, by - Math.cos(branchAngle) * blen);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(0, by);
      ctx.lineTo(Math.sin(branchAngle) * blen, by - Math.cos(branchAngle) * blen);
      ctx.stroke();
      
      // Sub-branches for more detail (variant-based)
      if (variant % 2 === 0 && idx < 2) {
        const subLen = blen * 0.5;
        ctx.lineWidth = 0.8;
        
        // Left sub-branch
        ctx.beginPath();
        ctx.moveTo(-Math.sin(branchAngle) * blen * 0.6, by - Math.cos(branchAngle) * blen * 0.6);
        ctx.lineTo(-Math.sin(branchAngle) * blen * 0.6 - subLen * 0.4, by - Math.cos(branchAngle) * blen * 0.6 - subLen * 0.3);
        ctx.stroke();
        
        // Right sub-branch
        ctx.beginPath();
        ctx.moveTo(Math.sin(branchAngle) * blen * 0.6, by - Math.cos(branchAngle) * blen * 0.6);
        ctx.lineTo(Math.sin(branchAngle) * blen * 0.6 + subLen * 0.4, by - Math.cos(branchAngle) * blen * 0.6 - subLen * 0.3);
        ctx.stroke();
      }
    });
    
    // Tip detail
    ctx.lineWidth = 1;
    const tipLen = armLength * 0.15;
    ctx.beginPath();
    ctx.moveTo(0, -armLength);
    ctx.lineTo(-tipLen * 0.5, -armLength + tipLen * 0.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -armLength);
    ctx.lineTo(tipLen * 0.5, -armLength + tipLen * 0.3);
    ctx.stroke();
    
    ctx.restore();
  }
  
  // Center crystal hub with prismatic highlight
  const centerGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.1);
  centerGradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  centerGradient.addColorStop(0.5, prismaticColors[variant % 3]);
  centerGradient.addColorStop(1, 'rgba(200, 230, 255, 0.6)');
  ctx.fillStyle = centerGradient;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
  
  return { canvas, size: canvasSize };
};

const PrismaticWinterOverlay = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const snowflakesRef = useRef<Snowflake[]>([]);
  const spritesRef = useRef<SnowflakeSprite[]>([]);
  const isMobile = useRef(window.innerWidth < 768);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let time = 0;
    let globalWind = 0;
    let targetWind = 0;

    // Pre-render sprite variants at different sizes
    const createSprites = () => {
      const sprites: SnowflakeSprite[] = [];
      const sizes = [12, 16, 20, 26, 32, 40];
      sizes.forEach((size, idx) => {
        sprites.push(createSnowflakeSprite(size, idx));
      });
      spritesRef.current = sprites;
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initSnowflakes();
    };

    const initSnowflakes = () => {
      const snowflakes: Snowflake[] = [];
      // Higher count since we're using sprites
      const count = isMobile.current ? 60 : 120;

      for (let i = 0; i < count; i++) {
        const rand = Math.random();
        const layer = rand < 0.4 ? 'back' : rand < 0.75 ? 'mid' : 'front';
        snowflakes.push(createSnowflake(layer, canvas.width, canvas.height));
      }
      snowflakesRef.current = snowflakes;
    };

    const createSnowflake = (layer: 'back' | 'mid' | 'front', width: number, height: number): Snowflake => {
      const configs = {
        back: { sizeRange: [0, 1], speedRange: [0.4, 0.7], opacityRange: [0.3, 0.5] },
        mid: { sizeRange: [2, 3], speedRange: [0.7, 1.0], opacityRange: [0.5, 0.7] },
        front: { sizeRange: [4, 5], speedRange: [1.0, 1.5], opacityRange: [0.7, 0.9] },
      };
      const config = configs[layer];

      return {
        x: Math.random() * width,
        y: Math.random() * height * 1.5 - height * 0.5,
        size: 1,
        speed: config.speedRange[0] + Math.random() * (config.speedRange[1] - config.speedRange[0]),
        opacity: config.opacityRange[0] + Math.random() * (config.opacityRange[1] - config.opacityRange[0]),
        windOffset: Math.random() * Math.PI * 2,
        windPhase: 0.3 + Math.random() * 0.6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        spriteIndex: config.sizeRange[0] + Math.floor(Math.random() * (config.sizeRange[1] - config.sizeRange[0] + 1)),
        layer,
      };
    };

    createSprites();
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      time += 0.016;

      // Gentle wind variation
      if (Math.random() < 0.008) {
        targetWind = (Math.random() - 0.5) * 1.2;
      }
      globalWind += (targetWind - globalWind) * 0.005;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const snowflakes = snowflakesRef.current;
      const sprites = spritesRef.current;

      snowflakes.forEach(flake => {
        const windDrift = 
          Math.sin(time * flake.windPhase + flake.windOffset) * 0.8 +
          globalWind * (flake.layer === 'front' ? 1.5 : flake.layer === 'mid' ? 1 : 0.6);

        flake.y += flake.speed;
        flake.x += windDrift * 0.4;
        flake.rotation += flake.rotationSpeed;

        // Wrap around screen
        if (flake.y > canvas.height + 50) {
          flake.y = -50;
          flake.x = Math.random() * canvas.width;
        }
        if (flake.x > canvas.width + 50) flake.x = -50;
        if (flake.x < -50) flake.x = canvas.width + 50;

        // Draw using pre-rendered sprite
        const sprite = sprites[flake.spriteIndex];
        if (sprite) {
          ctx.save();
          ctx.globalAlpha = flake.opacity;
          ctx.translate(flake.x, flake.y);
          ctx.rotate(flake.rotation);
          ctx.drawImage(
            sprite.canvas,
            -sprite.size / 2,
            -sprite.size / 2
          );
          ctx.restore();
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 9999 }}
      aria-hidden="true"
    >
      {/* Northern Lights Background - Static for performance */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: 0.05 }}
        animate={{
          background: [
            'radial-gradient(ellipse 120% 80% at 20% 10%, rgba(0, 100, 70, 0.8) 0%, rgba(30, 60, 120, 0.6) 40%, transparent 70%)',
            'radial-gradient(ellipse 100% 90% at 60% 15%, rgba(0, 80, 60, 0.7) 0%, rgba(40, 70, 130, 0.5) 45%, transparent 75%)',
            'radial-gradient(ellipse 130% 70% at 80% 5%, rgba(0, 90, 65, 0.75) 0%, rgba(25, 55, 115, 0.55) 35%, transparent 65%)',
            'radial-gradient(ellipse 120% 80% at 20% 10%, rgba(0, 100, 70, 0.8) 0%, rgba(30, 60, 120, 0.6) 40%, transparent 70%)',
          ],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Snow Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Frost Vignette - Top Left (Pure CSS, zero performance cost) */}
      <div
        className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96"
        style={{
          background: `
            radial-gradient(ellipse 100% 100% at 0% 0%,
              rgba(200, 235, 255, 0.3) 0%,
              rgba(180, 220, 250, 0.18) 15%,
              rgba(160, 205, 245, 0.1) 30%,
              rgba(140, 195, 240, 0.04) 50%,
              transparent 70%
            )
          `,
          filter: 'blur(1px)',
        }}
      />

      {/* Frost Vignette - Top Right (Pure CSS) */}
      <div
        className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96"
        style={{
          background: `
            radial-gradient(ellipse 100% 100% at 100% 0%,
              rgba(200, 235, 255, 0.3) 0%,
              rgba(180, 220, 250, 0.18) 15%,
              rgba(160, 205, 245, 0.1) 30%,
              rgba(140, 195, 240, 0.04) 50%,
              transparent 70%
            )
          `,
          filter: 'blur(1px)',
        }}
      />

      {/* Subtle top edge frost glow */}
      <div 
        className="absolute top-0 left-0 right-0 h-20"
        style={{
          background: 'linear-gradient(to bottom, rgba(210, 235, 255, 0.08), transparent)',
        }}
      />
    </div>
  );
});

export default PrismaticWinterOverlay;
