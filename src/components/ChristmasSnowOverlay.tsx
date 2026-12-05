import { useEffect, useRef, useState } from 'react';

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
  layer: 'background' | 'midground' | 'foreground';
  type: 'dot' | 'crystal';
}

const ChristmasSnowOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let snowflakes: Snowflake[] = [];
    let time = 0;

    // Global wind that shifts over time
    let globalWind = 0;
    let targetWind = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initSnowflakes();
    };

    const initSnowflakes = () => {
      snowflakes = [];
      
      // Calculate counts based on screen size - medium density
      const area = canvas.width * canvas.height;
      const baseDensity = isMobile ? 0.00004 : 0.00006;
      const totalCount = Math.floor(area * baseDensity);

      // Layer distribution: 40% background, 35% midground, 25% foreground
      const bgCount = Math.floor(totalCount * 0.4);
      const midCount = Math.floor(totalCount * 0.35);
      const fgCount = Math.floor(totalCount * 0.25);

      // Background layer - small, blurred dots, slow
      for (let i = 0; i < bgCount; i++) {
        snowflakes.push(createSnowflake('background', canvas.width, canvas.height));
      }

      // Midground layer - medium dots
      for (let i = 0; i < midCount; i++) {
        snowflakes.push(createSnowflake('midground', canvas.width, canvas.height));
      }

      // Foreground layer - large crystal shapes, faster
      for (let i = 0; i < fgCount; i++) {
        snowflakes.push(createSnowflake('foreground', canvas.width, canvas.height));
      }
    };

    const createSnowflake = (
      layer: 'background' | 'midground' | 'foreground',
      width: number,
      height: number
    ): Snowflake => {
      const configs = {
        background: {
          sizeRange: [1.5, 3],
          speedRange: [0.3, 0.6],
          opacityRange: [0.2, 0.4],
          type: 'dot' as const,
        },
        midground: {
          sizeRange: [3, 5],
          speedRange: [0.6, 1],
          opacityRange: [0.4, 0.6],
          type: 'dot' as const,
        },
        foreground: {
          sizeRange: [6, 12],
          speedRange: [0.8, 1.4],
          opacityRange: [0.5, 0.8],
          type: 'crystal' as const,
        },
      };

      const config = configs[layer];

      return {
        x: Math.random() * width,
        y: Math.random() * height - height, // Start above screen for natural entry
        size: config.sizeRange[0] + Math.random() * (config.sizeRange[1] - config.sizeRange[0]),
        speed: config.speedRange[0] + Math.random() * (config.speedRange[1] - config.speedRange[0]),
        opacity: config.opacityRange[0] + Math.random() * (config.opacityRange[1] - config.opacityRange[0]),
        windOffset: Math.random() * Math.PI * 2,
        windPhase: 0.5 + Math.random() * 1.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        layer,
        type: config.type,
      };
    };

    // Draw geometric crystal snowflake
    const drawCrystal = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;

      const arms = 6;
      const armLength = size;

      for (let i = 0; i < arms; i++) {
        const angle = (i / arms) * Math.PI * 2;
        
        ctx.save();
        ctx.rotate(angle);

        // Main arm
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -armLength);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = size * 0.12;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Side branches
        const branchPositions = [0.4, 0.7];
        branchPositions.forEach((pos) => {
          const branchY = -armLength * pos;
          const branchLength = armLength * 0.35 * (1 - pos * 0.3);

          // Left branch
          ctx.beginPath();
          ctx.moveTo(0, branchY);
          ctx.lineTo(-branchLength * 0.7, branchY - branchLength * 0.7);
          ctx.lineWidth = size * 0.08;
          ctx.stroke();

          // Right branch
          ctx.beginPath();
          ctx.moveTo(0, branchY);
          ctx.lineTo(branchLength * 0.7, branchY - branchLength * 0.7);
          ctx.stroke();
        });

        ctx.restore();
      }

      // Center dot
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.15, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.fill();

      // Outer glow
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.5);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.3})`);
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.globalAlpha = 1;
      ctx.fill();

      ctx.restore();
    };

    // Draw simple dot snowflake with blur effect
    const drawDot = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      opacity: number,
      blur: number
    ) => {
      if (blur > 0) {
        // Create soft glow for background particles
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 2);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        gradient.addColorStop(0.5, `rgba(255, 255, 255, ${opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.beginPath();
        ctx.arc(x, y, size * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      } else {
        // Crisp dot for midground
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        // Subtle glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 1.5);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.3})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.beginPath();
        ctx.arc(x, y, size * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      time += 0.016; // ~60fps timestep

      // Update global wind slowly
      if (Math.random() < 0.01) {
        targetWind = (Math.random() - 0.5) * 1.5;
      }
      globalWind += (targetWind - globalWind) * 0.005;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sort by layer for proper depth rendering
      const layerOrder = { background: 0, midground: 1, foreground: 2 };
      snowflakes.sort((a, b) => layerOrder[a.layer] - layerOrder[b.layer]);

      snowflakes.forEach((flake) => {
        // Natural wind drift using sine waves
        const windDrift = 
          Math.sin(time * flake.windPhase + flake.windOffset) * 0.8 +
          globalWind * (flake.layer === 'foreground' ? 1.5 : flake.layer === 'midground' ? 1 : 0.5);

        // Update position
        flake.y += flake.speed;
        flake.x += windDrift * 0.5;
        flake.rotation += flake.rotationSpeed;

        // Reset when below screen
        if (flake.y > canvas.height + flake.size * 2) {
          flake.y = -flake.size * 2;
          flake.x = Math.random() * canvas.width;
        }

        // Wrap horizontally
        if (flake.x > canvas.width + 20) flake.x = -20;
        if (flake.x < -20) flake.x = canvas.width + 20;

        // Draw based on type
        if (flake.type === 'crystal') {
          drawCrystal(ctx, flake.x, flake.y, flake.size, flake.rotation, flake.opacity);
        } else {
          const blur = flake.layer === 'background' ? 2 : 0;
          drawDot(ctx, flake.x, flake.y, flake.size, flake.opacity, blur);
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999 }}
      aria-hidden="true"
    />
  );
};

export default ChristmasSnowOverlay;
