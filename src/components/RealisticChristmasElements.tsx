import { useEffect, useRef, memo } from 'react';

// ================== SNOW SYSTEM ==================
interface Snowflake {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  blur: number;
  wobblePhase: number;
  wobbleSpeed: number;
}

// ================== MAIN COMPONENT ==================
const RealisticChristmasElements = memo(() => {
  const snowCanvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const snowflakesRef = useRef<Snowflake[]>([]);

  // Snow animation system
  useEffect(() => {
    const canvas = snowCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initSnowflakes();
    };

    const initSnowflakes = () => {
      const flakes: Snowflake[] = [];
      const count = window.innerWidth < 768 ? 60 : 100;

      for (let i = 0; i < count; i++) {
        // Create depth layers: small/blurred = far, large/sharp = close
        const depthLayer = Math.random();
        const isClose = depthLayer > 0.7;
        const isMid = depthLayer > 0.3 && depthLayer <= 0.7;

        flakes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: isClose ? 3 + Math.random() * 3 : isMid ? 2 + Math.random() * 2 : 1 + Math.random() * 1.5,
          speed: isClose ? 1.2 + Math.random() * 0.8 : isMid ? 0.8 + Math.random() * 0.5 : 0.4 + Math.random() * 0.4,
          opacity: isClose ? 0.9 : isMid ? 0.6 : 0.35,
          blur: isClose ? 0 : isMid ? 0.5 : 1.5,
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.5 + Math.random() * 0.5,
        });
      }
      snowflakesRef.current = flakes;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let time = 0;

    const animate = () => {
      time += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      snowflakesRef.current.forEach(flake => {
        // Update position
        flake.y += flake.speed;
        flake.x += Math.sin(time * flake.wobbleSpeed + flake.wobblePhase) * 0.3;

        // Wrap around
        if (flake.y > canvas.height + flake.size) {
          flake.y = -flake.size;
          flake.x = Math.random() * canvas.width;
        }
        if (flake.x < -flake.size) flake.x = canvas.width + flake.size;
        if (flake.x > canvas.width + flake.size) flake.x = -flake.size;

        // Draw snowflake
        ctx.save();
        
        if (flake.blur > 0) {
          ctx.filter = `blur(${flake.blur}px)`;
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        ctx.restore();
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
      style={{ zIndex: 9998 }}
      aria-hidden="true"
    >
      {/* Snow Layer */}
      <canvas
        ref={snowCanvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Frost vignette - corners */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 50% 50% at 0% 0%, rgba(200, 220, 255, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 100% 0%, rgba(200, 220, 255, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 0% 100%, rgba(200, 220, 255, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 100% 100%, rgba(200, 220, 255, 0.05) 0%, transparent 50%)
          `,
        }}
      />
    </div>
  );
});

export default RealisticChristmasElements;
