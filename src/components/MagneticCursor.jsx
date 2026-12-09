import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function MagneticCursor({ theme = 'dark' }) {
  const [cursorLabel, setCursorLabel] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 26, stiffness: 320, mass: 0.5 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target.closest('[data-cursor], a, button');
      if (target) {
        setIsHovered(true);
        const label = target.getAttribute('data-cursor') || '';
        setCursorLabel(label);
      } else {
        setIsHovered(false);
        setCursorLabel('');
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  const isDark = theme === 'dark';

  return (
    <>
      {/* Inner Precision Dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="pointer-events-none fixed left-0 top-0 z-[999] -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`rounded-full transition-all duration-150 ${
            isHovered ? 'h-1.5 w-1.5 opacity-0' : 'h-2 w-2 opacity-100'
          } ${isDark ? 'bg-[#F3D060]' : 'bg-[#0F0F10]'}`}
        />
      </motion.div>

      {/* Outer Magnetic Follower Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isHovered ? (cursorLabel ? 78 : 46) : 34,
          height: isHovered ? (cursorLabel ? 78 : 46) : 34,
          scale: isPressed ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className={`pointer-events-none fixed left-0 top-0 z-[998] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-[1px] ${
          isDark
            ? isHovered
              ? 'border-[#F3D060] bg-[#D4AF37]/15 text-[#F3D060]'
              : 'border-[#D4AF37]/50 bg-transparent'
            : isHovered
            ? 'border-[#0F0F10] bg-[#0F0F10]/10 text-[#0F0F10]'
            : 'border-[#0F0F10]/45 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </>
  );
}
