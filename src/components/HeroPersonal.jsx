import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Sparkles, Terminal } from 'lucide-react';
import { ParticleField } from './ParticleField';

export function HeroPersonal({ data, theme, onNavigate }) {
  const isDark = theme === 'dark';
  const { meta, stats } = data;

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6">
      {isDark ? (
        /* ================= DARK THEME HERO (dark.netflix.io + Golden Particle Sanctuary) ================= */
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[#D4AF37]/25 bg-[#0C0C0F] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        >
          {/* Interactive Golden Particle Mesh Background */}
          <div className="absolute inset-0 z-0 opacity-90">
            <ParticleField theme="dark" />
          </div>

          {/* Subtle Radial Vignette */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                'radial-gradient(circle at center, transparent 25%, rgba(8, 8, 10, 0.88) 100%)',
            }}
          />

          <div className="relative z-10 flex min-h-[560px] flex-col justify-between p-7 sm:p-12">
            {/* Top-Left Motto & Status */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-serif text-lg tracking-[0.22em] text-[#E5E5E5] uppercase sm:text-2xl">
                  {meta.tagline}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-black/50 px-3.5 py-1 backdrop-blur-md">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#F3D060]" />
                  <span className="font-mono text-[11px] tracking-wider text-[#D4AF37]">
                    {meta.availability}
                  </span>
                </div>
              </div>

              {/* Quick Social Links */}
              <div className="flex items-center gap-2.5">
                <a
                  href={meta.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GITHUB"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-black/60 text-[#F3D060] transition hover:border-[#F3D060] hover:bg-[#D4AF37] hover:text-black"
                  title="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={meta.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LINKEDIN"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-black/60 text-[#F3D060] transition hover:border-[#F3D060] hover:bg-[#D4AF37] hover:text-black"
                  title="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={meta.socials.email}
                  data-cursor="MAIL"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-black/60 text-[#F3D060] transition hover:border-[#F3D060] hover:bg-[#D4AF37] hover:text-black"
                  title="Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Center Identity */}
            <div className="my-12 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#D4AF37]">
                // TEMPORAL PORTFOLIO ARCHIVE
              </span>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
                {meta.fullName}
              </h1>
              <p className="mt-3 text-base text-zinc-300 sm:text-lg">
                {meta.rolePrimary} — <span className="text-[#F3D060]">{meta.roleSecondary}</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {meta.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {meta.phone}
                </span>
              </div>
            </div>

            {/* Bottom Corner Metadata & Explore CTA (matching reference layout) */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="font-mono text-xs tracking-wider text-zinc-400">
                {meta.subTagline}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('about')}
                  data-cursor="DOSSIER"
                  className="rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-white transition hover:border-[#D4AF37] hover:text-[#F3D060]"
                >
                  About Me
                </button>
                <button
                  onClick={() => onNavigate('projects')}
                  data-cursor="EXPLORE"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-5 py-2 font-mono text-xs font-semibold text-black transition hover:bg-[#F3D060]"
                >
                  Explore Timelines <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        /* ================= LIGHT THEME HERO (Swiss Editorial Overlapping Typography Reference) ================= */
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden border border-[#0F0F10]/20 bg-[#EFEFEF] p-6 sm:p-10"
        >
          {/* Editorial Top Hairline Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0F0F10] pb-3 font-mono text-xs text-[#0F0F10]">
            <span>© {meta.brandName} Engineering</span>
            <span>{meta.location}</span>
            <span>B.E. ECE (ACT) — CIT</span>
          </div>

          {/* Central Monochrome Frame + Giant Overlapping Typography with Mix-Blend-Difference */}
          <div className="relative my-10 flex min-h-[430px] flex-col items-center justify-center sm:min-h-[480px]">
            {/* Central High-Contrast Monochrome Card */}
            <div className="relative h-[340px] w-[260px] overflow-hidden bg-[#0B0B0C] shadow-2xl sm:h-[410px] sm:w-[320px]">
              {meta.portraitUrl ? (
                <img
                  src={meta.portraitUrl}
                  alt={meta.fullName}
                  className="h-full w-full object-cover grayscale contrast-125"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-between p-6 text-white">
                  <div className="absolute inset-0 opacity-75">
                    <ParticleField theme="dark" />
                  </div>
                  <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.25em] text-[#D4AF37]">
                    NODE // 001
                  </span>
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-sm">
                    <Terminal className="h-9 w-9 text-[#F3D060]" />
                  </div>
                  <span className="relative z-10 font-mono text-[10px] tracking-widest text-zinc-400">
                    {meta.brandName} // PORTRAIT SLOT
                  </span>
                </div>
              )}
            </div>

            {/* Giant Overlapping Display Typography with mix-blend-difference */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center mix-blend-difference">
              <h1 className="font-display text-5xl font-bold leading-[0.92] tracking-tighter text-white sm:text-7xl md:text-8xl">
                {meta.firstName}
                <br />
                {meta.lastName}
              </h1>
            </div>

            {/* Bottom-Left Social Checklist Links (matching reference) */}
            <div className="mt-8 flex w-full flex-wrap items-end justify-between gap-6 sm:mt-0">
              <div className="flex flex-col gap-2 font-mono text-xs text-[#0F0F10] sm:absolute sm:bottom-2 sm:left-2">
                <a
                  href={meta.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LINKEDIN"
                  className="group inline-flex items-center gap-2 hover:underline"
                >
                  <span className="inline-block h-3 w-3 border border-[#0F0F10] transition group-hover:bg-[#0F0F10]" />
                  LinkedIn
                </a>
                <a
                  href={meta.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GITHUB"
                  className="group inline-flex items-center gap-2 hover:underline"
                >
                  <span className="inline-block h-3 w-3 border border-[#0F0F10] transition group-hover:bg-[#0F0F10]" />
                  GitHub (deepxotechie)
                </a>
                <a
                  href={meta.socials.email}
                  data-cursor="EMAIL"
                  className="group inline-flex items-center gap-2 hover:underline"
                >
                  <span className="inline-block h-3 w-3 border border-[#0F0F10] transition group-hover:bg-[#0F0F10]" />
                  {meta.email}
                </a>
              </div>

              {/* Bottom-Right Role Tagline (matching reference) */}
              <div className="text-left sm:absolute sm:bottom-2 sm:right-2 sm:text-right">
                <p className="font-display text-xl font-bold leading-tight text-[#0F0F10] sm:text-2xl">
                  // {meta.rolePrimary}
                  <br />
                  {meta.roleSecondary}
                </p>
                <button
                  onClick={() => onNavigate('projects')}
                  data-cursor="EXPLORE"
                  className="mt-3 inline-flex items-center gap-1.5 bg-[#0F0F10] px-4 py-2 font-mono text-xs text-[#EFEFEF] transition hover:bg-zinc-800"
                >
                  Explore Timelines <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Key Metrics Strip */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 * idx, duration: 0.5 }}
            className={`rounded-2xl border p-5 transition-all ${
              isDark
                ? 'border-[#D4AF37]/20 bg-[#0F1014]/90 hover:border-[#D4AF37]/50'
                : 'border-[#0F0F10]/15 bg-white hover:border-[#0F0F10]'
            }`}
          >
            <div
              className={`font-display text-3xl font-bold sm:text-4xl ${
                isDark ? 'text-[#F3D060]' : 'text-[#0F0F10]'
              }`}
            >
              {stat.value}
              <span>{stat.suffix}</span>
            </div>
            <p
              className={`mt-1 font-mono text-xs ${
                isDark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Quick Timeline Portal Cards */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          {
            tab: 'education',
            code: 'TIMELINE 01',
            title: 'Education Track',
            desc: 'B.E. ECE (Advanced Communication Technology) at Chennai Institute of Technology.',
          },
          {
            tab: 'internship',
            code: 'TIMELINE 02',
            title: 'Industrial Internships',
            desc: 'Hyundai Motors India, Integral Coach Factory (ICF), OTOMATIKS & IoT Research.',
          },
          {
            tab: 'projects',
            code: 'TIMELINE 03',
            title: 'Engineering Projects',
            desc: '8+ systems across STM32 Edge ML, GrowBot (Patent Applied), CNN Rover & Cloud APIs.',
          },
        ].map((portal) => (
          <button
            key={portal.tab}
            onClick={() => onNavigate(portal.tab)}
            data-cursor="OPEN"
            className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-all ${
              isDark
                ? 'border-white/10 bg-[#0F1014] hover:border-[#D4AF37]/60 hover:bg-[#14151B]'
                : 'border-[#0F0F10]/15 bg-white hover:border-[#0F0F10] hover:shadow-lg'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[11px] tracking-[0.2em] ${
                    isDark ? 'text-[#D4AF37]' : 'text-zinc-500'
                  }`}
                >
                  {portal.code}
                </span>
                <Sparkles
                  className={`h-4 w-4 transition-transform duration-300 group-hover:rotate-45 ${
                    isDark ? 'text-[#D4AF37]' : 'text-[#0F0F10]'
                  }`}
                />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold">{portal.title}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                {portal.desc}
              </p>
            </div>
            <div
              className={`mt-5 inline-flex items-center gap-1 font-mono text-xs font-medium ${
                isDark ? 'text-[#F3D060]' : 'text-[#0F0F10]'
              }`}
            >
              Enter Timeline <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
