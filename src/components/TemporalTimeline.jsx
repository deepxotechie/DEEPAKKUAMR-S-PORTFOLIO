import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Award, ExternalLink, ChevronDown, Sparkles, Layers } from 'lucide-react';

export function TemporalTimeline({
  title,
  subtitle,
  eraTag,
  items,
  type = 'projects',
  theme = 'dark',
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(items[0]?.id || null);

  const isDark = theme === 'dark';

  const categories =
    type === 'projects'
      ? ['All', ...Array.from(new Set(items.map((item) => item.category)))]
      : [];

  const filteredItems =
    type === 'projects' && selectedCategory !== 'All'
      ? items.filter((item) => item.category === selectedCategory)
      : items;

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6">
      {/* Header */}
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
          // {eraTag}
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">{title}</h2>
        <p className={`mt-3 max-w-2xl text-sm sm:text-base ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
          {subtitle}
        </p>

        {/* Category Filter Pills for Projects */}
        {categories.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  data-cursor="FILTER"
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                    active
                      ? isDark
                        ? 'border-[#D4AF37] bg-[#D4AF37] font-semibold text-black'
                        : 'border-[#0F0F10] bg-[#0F0F10] font-semibold text-white'
                      : isDark
                      ? 'border-white/15 bg-white/5 text-zinc-300 hover:border-[#D4AF37]/50'
                      : 'border-black/15 bg-white text-zinc-700 hover:border-black'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Temporal Spine & Interactive Nodes */}
      <div className="relative pl-6 sm:pl-12">
        {/* Luminous Vertical Temporal Thread */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ originY: 0 }}
          className={`absolute bottom-2 left-[11px] top-2 w-[2px] sm:left-[23px] ${
            isDark
              ? 'bg-gradient-to-b from-[#F3D060] via-[#D4AF37]/50 to-transparent'
              : 'bg-gradient-to-b from-[#0F0F10] via-[#0F0F10]/40 to-transparent'
          }`}
        />

        <div className="space-y-8">
          {filteredItems.map((item, idx) => {
            const isOpen = expandedId === item.id;
            const heading = item.title || item.role || item.degree;
            const subheading =
              item.organization || item.institution || item.badge || '';
            const bullets = item.highlights || item.details || [];
            const tags = item.tags || item.techStack || [];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="relative"
              >
                {/* Glowing Temporal Node Marker */}
                <button
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  aria-label={`Toggle node ${heading}`}
                  data-cursor="NODE"
                  className={`absolute -left-[25px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all sm:-left-[37px] ${
                    isDark
                      ? isOpen
                        ? 'scale-110 border-[#F3D060] bg-[#D4AF37] shadow-[0_0_20px_rgba(243,208,96,0.75)]'
                        : 'border-[#D4AF37] bg-[#08080A] hover:scale-110'
                      : isOpen
                      ? 'scale-110 border-[#0F0F10] bg-[#0F0F10]'
                      : 'border-[#0F0F10] bg-[#EFEFEF] hover:scale-110'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isOpen
                        ? isDark
                          ? 'bg-black'
                          : 'bg-white'
                        : isDark
                        ? 'bg-[#F3D060]'
                        : 'bg-[#0F0F10]'
                    }`}
                  />
                </button>

                {/* Node Card */}
                <div
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  data-cursor={isOpen ? 'COLLAPSE' : 'INSPECT'}
                  className={`cursor-pointer rounded-2xl border p-6 transition-all ${
                    isDark
                      ? isOpen
                        ? 'border-[#D4AF37]/60 bg-[#111217] shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
                        : 'border-white/10 bg-[#0F1014]/90 hover:border-[#D4AF37]/35'
                      : isOpen
                      ? 'border-[#0F0F10] bg-white shadow-xl'
                      : 'border-[#0F0F10]/15 bg-white/85 hover:border-[#0F0F10]/60'
                  }`}
                >
                  {/* Top Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                          isDark
                            ? 'bg-[#D4AF37]/15 text-[#F3D060]'
                            : 'bg-[#0F0F10] text-white'
                        }`}
                      >
                        <Calendar className="h-3 w-3" />
                        {item.period}
                      </span>

                      {item.category && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                            isDark
                              ? 'border-white/15 text-zinc-300'
                              : 'border-black/15 text-zinc-700'
                          }`}
                        >
                          <Layers className="h-3 w-3" />
                          {item.category}
                        </span>
                      )}

                      {item.score && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                            isDark
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-emerald-900/10 text-emerald-900'
                          }`}
                        >
                          <Award className="h-3 w-3" />
                          {item.score}
                        </span>
                      )}
                    </div>

                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      } ${isDark ? 'text-[#D4AF37]' : 'text-[#0F0F10]'}`}
                    />
                  </div>

                  {/* Title & Subheading */}
                  <h3 className="mt-3 font-display text-xl font-bold sm:text-2xl">
                    {heading}
                  </h3>

                  {subheading && (
                    <div
                      className={`mt-1 flex flex-wrap items-center gap-3 text-sm font-medium ${
                        isDark ? 'text-[#D4AF37]' : 'text-zinc-700'
                      }`}
                    >
                      <span>{subheading}</span>
                      {item.specialization && (
                        <span className="opacity-80">• {item.specialization}</span>
                      )}
                      {item.location && (
                        <span
                          className={`inline-flex items-center gap-1 font-mono text-xs ${
                            isDark ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                        >
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  )}

                  {item.summary && (
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isDark ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      {item.summary}
                    </p>
                  )}

                  {/* Expandable Dossier Details */}
                  <AnimatePresence initial={false}>
                    {isOpen && bullets.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`mt-4 border-t pt-4 ${
                            isDark ? 'border-white/10' : 'border-black/10'
                          }`}
                        >
                          <ul className="space-y-2">
                            {bullets.map((point, i) => (
                              <li
                                key={i}
                                className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                                }`}
                              >
                                <Sparkles
                                  className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                                    isDark ? 'text-[#D4AF37]' : 'text-[#0F0F10]'
                                  }`}
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          {item.repoUrl && (
                            <div className="mt-4">
                              <a
                                href={item.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                data-cursor="CODE"
                                className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline-offset-4 hover:underline ${
                                  isDark ? 'text-[#F3D060]' : 'text-[#0F0F10]'
                                }`}
                              >
                                View Source / GitHub Profile <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Tech / Domain Tags */}
                  {tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-md px-2.5 py-1 font-mono text-[11px] ${
                            isDark
                              ? 'bg-white/5 text-zinc-300'
                              : 'bg-black/5 text-zinc-800'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
