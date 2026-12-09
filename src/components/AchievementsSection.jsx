import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Sparkles } from 'lucide-react';

export function AchievementsSection({ achievements, theme }) {
  const isDark = theme === 'dark';

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <span
          className={`font-mono text-xs uppercase tracking-[0.28em] ${
            isDark ? 'text-[#D4AF37]' : 'text-zinc-500'
          }`}
        >
          // HONORS & RECOGNITION
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          Achievements & Leadership
        </h2>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className={`relative overflow-hidden rounded-3xl border p-7 transition-all ${
              idx === 0
                ? isDark
                  ? 'border-[#F3D060] bg-gradient-to-br from-[#17140C] to-[#0D0D10] shadow-[0_12px_40px_rgba(212,175,55,0.16)]'
                  : 'border-[#0F0F10] bg-white shadow-xl'
                : isDark
                ? 'border-white/10 bg-[#0F1014] hover:border-[#D4AF37]/40'
                : 'border-[#0F0F10]/15 bg-white hover:border-[#0F0F10]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wider ${
                  isDark
                    ? 'bg-[#D4AF37] text-black'
                    : 'bg-[#0F0F10] text-white'
                }`}
              >
                {idx === 0 ? <Trophy className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                {item.rank}
              </span>
              <span className="font-mono text-xs opacity-65">{item.year}</span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold sm:text-2xl">{item.title}</h3>
            <p
              className={`mt-2.5 text-sm leading-relaxed ${
                isDark ? 'text-zinc-300' : 'text-zinc-700'
              }`}
            >
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
