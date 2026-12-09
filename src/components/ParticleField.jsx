import React, { useEffect, useRef } from 'react';

export function ParticleField({ theme = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = { x: width / 2, y: height / 2, active: false };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Create sculptural harmonic torus/node particle cloud inspired by reference
    const particleCount = Math.min(280, Math.floor((width * height) / 3600));
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * Math.PI * 2;
      const lobe = Math.sin(angle * 3) * 0.28 + 1;
      const radiusBase = Math.min(width, height) * 0.28 * lobe;
      const spread = (Math.random() - 0.5) * (Math.min(width, height) * 0.18);
      return {
        angle,
        speed: 0.0012 + Math.random() * 0.0018,
        radiusOffset: radiusBase + spread,
        size: Math.random() * 1.9 + 0.7,
        alpha: Math.random() * 0.65 + 0.25,
        phase: Math.random() * Math.PI * 2,
      };
    });

    let tick = 0;

    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const isDark = theme === 'dark';

      const primaryColor = isDark ? '212, 175, 55' : '15, 15, 16';
      const secondaryColor = isDark ? '243, 208, 96' : '82, 82, 91';

      const points = particles.map((p) => {
        p.angle += p.speed;
        const wave = Math.sin(p.angle * 4 + tick) * 14;
        const r = p.radiusOffset + wave;
        let x = cx + Math.cos(p.angle) * r * 1.15;
        let y = cy + Math.sin(p.angle) * r * 0.92;

        if (mouse.active) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const force = (140 - dist) / 140;
            x += (dx / (dist || 1)) * force * 24;
            y += (dy / (dist || 1)) * force * 24;
          }
        }
        return { x, y, size: p.size, alpha: p.alpha };
      });

      // Draw delicate constellation threads between nearby particles
      for (let i = 0; i < points.length; i += 2) {
        const p1 = points[i];
        const p2 = points[(i + 7) % points.length];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${primaryColor}, ${(1 - dist / 110) * (isDark ? 0.16 : 0.09)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Draw particles
      points.forEach((pt, idx) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        const col = idx % 5 === 0 ? secondaryColor : primaryColor;
        ctx.fillStyle = `rgba(${col}, ${isDark ? pt.alpha : pt.alpha * 0.55})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      aria-hidden="true"
    />
  );
}
