import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code2, Terminal } from 'lucide-react';

export function SkillsetsSection({ skills, theme }) {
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
          // TECHNICAL MATRIX
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">Skillsets & Coding</h2>
        <p className={`mt-3 max-w-2xl text-sm sm:text-base ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
          Hardware boards, industrial & automotive buses, embedded toolchains, and algorithmic coding benchmarks.
        </p>
      </motion.div>

      {/* Skill Categories Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.categories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.07 }}
            className={`rounded-2xl border p-6 transition-all ${
              isDark
                ? 'border-white/10 bg-[#0F1014] hover:border-[#D4AF37]/50'
                : 'border-[#0F0F10]/15 bg-white hover:border-[#0F0F10]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`font-mono text-[11px] uppercase tracking-wider ${
                  isDark ? 'text-[#D4AF37]' : 'text-zinc-500'
                }`}
              >
                {cat.subtitle}
              </span>
              <Cpu className={`h-4 w-4 ${isDark ? 'text-[#D4AF37]' : 'text-[#0F0F10]'}`} />
            </div>
            <h3 className="mt-2 font-display text-xl font-bold">{cat.title}</h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {cat.items.map((skill) => (
                <span
                  key={skill}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium ${
                    isDark
                      ? 'border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#F3D060]'
                      : 'border-black/15 bg-[#EFEFEF] text-[#0F0F10]'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Coding Platforms Telemetry */}
      <div className="mt-12">
        <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em]">
          <Terminal className={`h-4 w-4 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
          Competitive & Algorithmic Coding Platforms
        </h3>

        <div className="mt-4 grid gap-5 sm:grid-cols-3">
          {skills.codingPlatforms.map((cp, idx) => (
            <motion.div
              key={cp.platform}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.08 }}
              className={`rounded-2xl border p-6 ${
                isDark
                  ? 'border-[#D4AF37]/30 bg-gradient-to-br from-[#121318] to-[#0A0A0D]'
                  : 'border-[#0F0F10] bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold">{cp.platform}</span>
                <Code2 className={`h-5 w-5 ${isDark ? 'text-[#F3D060]' : 'text-black'}`} />
              </div>

              <div className="mt-4 flex items-baseline gap-4">
                <div>
                  <span
                    className={`font-display text-3xl font-bold ${
                      isDark ? 'text-[#F3D060]' : 'text-black'
                    }`}
                  >
                    {cp.solved}
                  </span>
                  <span className="ml-1.5 font-mono text-xs opacity-70">Solved</span>
                </div>
                <div className="border-l border-current/20 pl-4">
                  <span className="font-mono text-sm font-semibold">{cp.rating}</span>
                  <span className="ml-1 font-mono text-[11px] opacity-65">Rating</span>
                </div>
              </div>

              <p className="mt-3 font-mono text-[11px] opacity-70">{cp.badge}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
