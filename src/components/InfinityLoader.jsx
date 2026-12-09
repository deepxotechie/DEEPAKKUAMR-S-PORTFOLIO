import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function InfinityLoader({ isVisible, mode = 'initial', targetLabel = '', theme = 'dark' }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setProgress(0);
      return;
    }
    if (mode === 'initial') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return Math.min(100, prev + Math.floor(Math.random() * 14) + 6);
        });
      }, 95);
      return () => clearInterval(interval);
    }
  }, [isVisible, mode]);

  const isDark = theme === 'dark';

  // Precision SVG Lemniscate (Infinity ∞) path centered in 240x110 viewBox
  const infinityPath =
    'M 120 55 C 148 16, 206 16, 206 55 C 206 94, 148 94, 120 55 C 92 16, 34 16, 34 55 C 34 94, 92 94, 120 55 Z';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={mode + targetLabel}
          initial={{ opacity: mode === 'initial' ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center backdrop-blur-xl ${
            isDark ? 'bg-[#08080A]/95 text-[#F5F5F7]' : 'bg-[#EFEFEF]/95 text-[#0F0F10]'
          }`}
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl opacity-25"
            style={{
              background: isDark
                ? 'radial-gradient(circle, #D4AF37 0%, transparent 70%)'
                : 'radial-gradient(circle, #111111 0%, transparent 70%)',
            }}
          />

          {/* Infinity Symbol SVG */}
          <div className="relative flex items-center justify-center">
            <svg
              width="240"
              height="110"
              viewBox="0 0 240 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible"
            >
              <defs>
                <linearGradient id="infinityGradDark" x1="20" y1="20" x2="220" y2="90" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8A7020" />
                  <stop offset="50%" stopColor="#F3D060" />
                  <stop offset="100%" stopColor="#D4AF37" />
                </linearGradient>
                <linearGradient id="infinityGradLight" x1="20" y1="20" x2="220" y2="90" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#52525B" />
                  <stop offset="50%" stopColor="#09090B" />
                  <stop offset="100%" stopColor="#3F3F46" />
                </linearGradient>
                <filter id="glowInfinity" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base faint track */}
              <path
                d={infinityPath}
                stroke={isDark ? 'rgba(212, 175, 55, 0.16)' : 'rgba(15, 15, 16, 0.14)'}
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Animated infinity stroke */}
              <motion.path
                d={infinityPath}
                stroke={isDark ? 'url(#infinityGradDark)' : 'url(#infinityGradLight)'}
                strokeWidth="3.5"
                strokeLinecap="round"
                filter={isDark ? 'url(#glowInfinity)' : undefined}
                initial={{ pathLength: 0.15, pathOffset: 0 }}
                animate={{
                  pathLength: [0.25, 0.85, 0.25],
                  pathOffset: [0, 1],
                }}
                transition={{
                  duration: mode === 'initial' ? 1.5 : 0.85,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </svg>
          </div>

          {/* Temporal metadata / loading status */}
          <div className="mt-4 flex flex-col items-center gap-2 text-center">
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.32em] ${
                isDark ? 'text-[#D4AF37]' : 'text-[#0F0F10]'
              }`}
            >
              {mode === 'initial'
                ? 'INITIALIZING TEMPORAL ARCHIVE'
                : `SHIFTING NODE // ${targetLabel || 'NEXT'}`}
            </span>

            {mode === 'initial' && (
              <div className="mt-1 flex items-center gap-3">
                <div
                  className={`h-[2px] w-36 overflow-hidden rounded-full ${
                    isDark ? 'bg-white/10' : 'bg-black/15'
                  }`}
                >
                  <motion.div
                    className={isDark ? 'h-full bg-[#D4AF37]' : 'h-full bg-[#0F0F10]'}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="font-mono text-xs opacity-75">{progress}%</span>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
