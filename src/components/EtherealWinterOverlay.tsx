import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  opacity: number;
  color: 'frost' | 'gold';
  vx: number;
  vy: number;
  wanderAngle: number;
  wanderSpeed: number;
}

interface MousePosition {
  x: number;
  y: number;
}

const EtherealWinterOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<MousePosition>({ x: 0.5, y: 0.5 });
  const [showShimmer, setShowShimmer] = useState(false);

  // Mouse tracking for parallax
  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = {
      x: e.clientX / window.innerWidth,
      y: e.clientY / window.innerHeight,
    };
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // Shimmer effect every 10 seconds
  useEffect(() => {
    const triggerShimmer = () => {
      setShowShimmer(true);
      setTimeout(() => setShowShimmer(false), 2000);
    };

    // Initial shimmer after 5 seconds
    const initialTimer = setTimeout(triggerShimmer, 5000);
    
    // Repeat every 10 seconds
    const interval = setInterval(triggerShimmer, 10000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  // Particle Engine with Brownian Motion
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const particleCount = Math.min(150, Math.floor((canvas.width * canvas.height) / 15000));
      particles = [];

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const isGold = Math.random() < 0.2; // 20% gold, 80% frost

        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          size: 2 + Math.random() * 2, // 2-4px
          opacity: 0.3 + Math.random() * 0.3, // 0.3-0.6
          color: isGold ? 'gold' : 'frost',
          vx: 0,
          vy: 0,
          wanderAngle: Math.random() * Math.PI * 2,
          wanderSpeed: 0.001 + Math.random() * 0.002,
        });
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Colors
    const frostColor = { r: 255, g: 255, b: 255 };
    const goldColor = { r: 255, g: 215, b: 140 }; // Champagne gold

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Calculate parallax offset based on mouse position
      const parallaxX = (mouseRef.current.x - 0.5) * 30;
      const parallaxY = (mouseRef.current.y - 0.5) * 30;

      particles.forEach((particle) => {
        // Brownian motion - gentle random wandering
        particle.wanderAngle += (Math.random() - 0.5) * 0.3;
        
        const wanderForce = 0.15;
        particle.vx += Math.cos(particle.wanderAngle) * wanderForce;
        particle.vy += Math.sin(particle.wanderAngle) * wanderForce;

        // Apply friction/damping
        particle.vx *= 0.98;
        particle.vy *= 0.98;

        // Update base position with Brownian motion
        particle.baseX += particle.vx;
        particle.baseY += particle.vy;

        // Soft boundary wrapping
        if (particle.baseX < -20) particle.baseX = canvas.width + 20;
        if (particle.baseX > canvas.width + 20) particle.baseX = -20;
        if (particle.baseY < -20) particle.baseY = canvas.height + 20;
        if (particle.baseY > canvas.height + 20) particle.baseY = -20;

        // Apply parallax offset (particles move opposite to mouse)
        const depthFactor = particle.size / 4; // Larger = closer = more parallax
        particle.x = particle.baseX - parallaxX * depthFactor;
        particle.y = particle.baseY - parallaxY * depthFactor;

        // Draw particle with glow
        const color = particle.color === 'gold' ? goldColor : frostColor;
        
        // Outer glow
        const glowGradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        glowGradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, ${particle.opacity * 0.4})`);
        glowGradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = glowGradient;
        ctx.fill();

        // Core particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${particle.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 50 }}
      aria-hidden="true"
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Frosty Vignette Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse 80% 80% at 50% 50%,
              transparent 40%,
              rgba(220, 235, 255, 0.03) 60%,
              rgba(200, 220, 245, 0.08) 80%,
              rgba(180, 205, 235, 0.15) 100%
            )
          `,
        }}
      />

      {/* Edge Frost Blur - Top */}
      <div 
        className="absolute top-0 left-0 right-0 h-16"
        style={{
          background: 'linear-gradient(to bottom, rgba(240, 248, 255, 0.1), transparent)',
          backdropFilter: 'blur(1px)',
          WebkitBackdropFilter: 'blur(1px)',
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
        }}
      />

      {/* Edge Frost Blur - Bottom */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-20"
        style={{
          background: 'linear-gradient(to top, rgba(240, 248, 255, 0.08), transparent)',
          backdropFilter: 'blur(1.5px)',
          WebkitBackdropFilter: 'blur(1.5px)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      />

      {/* Edge Frost Blur - Left */}
      <div 
        className="absolute top-0 bottom-0 left-0 w-12"
        style={{
          background: 'linear-gradient(to right, rgba(240, 248, 255, 0.06), transparent)',
          backdropFilter: 'blur(1px)',
          WebkitBackdropFilter: 'blur(1px)',
          maskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
        }}
      />

      {/* Edge Frost Blur - Right */}
      <div 
        className="absolute top-0 bottom-0 right-0 w-12"
        style={{
          background: 'linear-gradient(to left, rgba(240, 248, 255, 0.06), transparent)',
          backdropFilter: 'blur(1px)',
          WebkitBackdropFilter: 'blur(1px)',
          maskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to left, black 0%, transparent 100%)',
        }}
      />

      {/* Corner Ice Crystals - subtle decorative frost */}
      <div 
        className="absolute top-0 left-0 w-32 h-32 opacity-30"
        style={{
          background: `
            radial-gradient(
              ellipse at 0% 0%,
              rgba(255, 255, 255, 0.15) 0%,
              transparent 70%
            )
          `,
        }}
      />
      <div 
        className="absolute top-0 right-0 w-32 h-32 opacity-30"
        style={{
          background: `
            radial-gradient(
              ellipse at 100% 0%,
              rgba(255, 255, 255, 0.15) 0%,
              transparent 70%
            )
          `,
        }}
      />
      <div 
        className="absolute bottom-0 left-0 w-40 h-40 opacity-20"
        style={{
          background: `
            radial-gradient(
              ellipse at 0% 100%,
              rgba(220, 235, 255, 0.2) 0%,
              transparent 60%
            )
          `,
        }}
      />
      <div 
        className="absolute bottom-0 right-0 w-40 h-40 opacity-20"
        style={{
          background: `
            radial-gradient(
              ellipse at 100% 100%,
              rgba(220, 235, 255, 0.2) 0%,
              transparent 60%
            )
          `,
        }}
      />

      {/* Shimmer Effect */}
      <AnimatePresence>
        {showShimmer && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="absolute w-[200%] h-[200%]"
              style={{
                background: `
                  linear-gradient(
                    135deg,
                    transparent 0%,
                    transparent 40%,
                    rgba(255, 255, 255, 0.03) 45%,
                    rgba(255, 255, 255, 0.08) 50%,
                    rgba(255, 255, 255, 0.03) 55%,
                    transparent 60%,
                    transparent 100%
                  )
                `,
                top: '-50%',
                left: '-150%',
              }}
              animate={{
                left: ['−150%', '100%'],
                top: ['-50%', '50%'],
              }}
              transition={{
                duration: 1.8,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle ambient light pulse */}
      <motion.div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.5), transparent 60%)',
        }}
        animate={{
          opacity: [0.02, 0.04, 0.02],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};

export default EtherealWinterOverlay;
