import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, FileCheck2 } from 'lucide-react';

export function PublicationsSection({ publications, certifications, theme }) {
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
          // RESEARCH & CREDENTIALS
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          Publications & Certifications
        </h2>
      </motion.div>

      {/* IEEE Research Papers */}
      <div className="space-y-5">
        <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]">
          <BookOpen className={`h-4 w-4 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
          Peer-Reviewed IEEE Conference Publications
        </h3>

        <div className="grid gap-6 md:grid-cols-2">
          {publications.map((pub, idx) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col justify-between rounded-3xl border p-7 ${
                isDark
                  ? 'border-[#D4AF37]/30 bg-[#0F1014]'
                  : 'border-[#0F0F10]/20 bg-white'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                      isDark
                        ? 'bg-[#D4AF37] text-black'
                        : 'bg-[#0F0F10] text-white'
                    }`}
                  >
                    IEEE • {pub.date}
                  </span>
                  <span className="font-mono text-xs opacity-70">{pub.domain}</span>
                </div>

                <h4 className="mt-4 font-display text-xl font-bold leading-snug sm:text-2xl">
                  “{pub.title}”
                </h4>

                <p
                  className={`mt-2 text-sm font-medium ${
                    isDark ? 'text-[#F3D060]' : 'text-zinc-800'
                  }`}
                >
                  {pub.venue}
                </p>
                <p className="mt-0.5 font-mono text-xs opacity-70">{pub.organizer}</p>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  {pub.abstract}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certifications Matrix */}
      <div className="mt-14">
        <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]">
          <FileCheck2 className={`h-4 w-4 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
          Verified Technical Certifications (NPTEL IITs, Cisco, UiPath, NIELIT)
        </h3>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + idx * 0.06 }}
              className={`rounded-2xl border p-5 ${
                isDark
                  ? 'border-white/10 bg-[#0F1014]'
                  : 'border-[#0F0F10]/15 bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold uppercase ${
                    isDark ? 'text-[#D4AF37]' : 'text-zinc-600'
                  }`}
                >
                  {cert.issuer}
                </span>
                <Award className={`h-4 w-4 shrink-0 ${isDark ? 'text-[#F3D060]' : 'text-black'}`} />
              </div>
              <h4 className="mt-2.5 font-display text-base font-bold leading-snug">
                {cert.title}
              </h4>
              <p className="mt-3 font-mono text-xs opacity-75">{cert.score}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
