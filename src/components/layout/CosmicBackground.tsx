import React, { useEffect, useRef } from 'react';

export const CosmicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth lag interpolation for the cursor spotlight
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      // Soft warm ivory / pure white ambient aura for the Cream canvas
      const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 480);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
      gradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.35)');
      gradient.addColorStop(1, 'transparent');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background canvas for soft cursor-following ambient glow */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {/* Subtle fine editorial architectural dot grid */}
      <div className="absolute inset-0 cosmic-grid opacity-80" />
      {/* Soft gradient edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_90%_at_50%_10%,transparent_50%,rgba(0,0,0,0.02)_100%)]" />
    </div>
  );
};
