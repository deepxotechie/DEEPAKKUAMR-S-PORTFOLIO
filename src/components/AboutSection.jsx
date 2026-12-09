import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Globe, Cpu, CheckCircle2 } from 'lucide-react';

export function AboutSection({ data, theme }) {
  const isDark = theme === 'dark';
  const { meta, about } = data;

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
          // IDENTITY DOSSIER
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">About Me</h2>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Narrative Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-3xl border p-7 sm:p-9 lg:col-span-2 ${
            isDark
              ? 'border-[#D4AF37]/25 bg-[#0F1014]'
              : 'border-[#0F0F10]/15 bg-white'
          }`}
        >
          <h3
            className={`font-display text-2xl font-bold leading-snug sm:text-3xl ${
              isDark ? 'text-[#F3D060]' : 'text-[#0F0F10]'
            }`}
          >
            {about.headline}
          </h3>

          <div className="mt-6 space-y-4">
            {about.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={`text-sm leading-relaxed sm:text-base ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Core Engineering Pillars */}
          <div className="mt-8 border-t pt-6 border-current/10">
            <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]">
              <Cpu className={`h-4 w-4 ${isDark ? 'text-[#D4AF37]' : 'text-[#0F0F10]'}`} />
              Core Engineering Focus
            </h4>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {about.coreFocus.map((item) => (
                <div
                  key={item}
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs font-medium ${
                    isDark
                      ? 'border-white/10 bg-white/[0.03] text-zinc-200'
                      : 'border-black/10 bg-[#EFEFEF]/60 text-zinc-900'
                  }`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isDark ? 'text-[#D4AF37]' : 'text-[#0F0F10]'
                    }`}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact & Personal Specs Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div
            className={`rounded-3xl border p-6 ${
              isDark
                ? 'border-[#D4AF37]/25 bg-[#0F1014]'
                : 'border-[#0F0F10]/15 bg-white'
            }`}
          >
            <h4
              className={`font-mono text-xs uppercase tracking-[0.22em] ${
                isDark ? 'text-[#D4AF37]' : 'text-zinc-500'
              }`}
            >
              Direct Coordinates
            </h4>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
                <div>
                  <p className="font-mono text-[11px] opacity-60">LOCATION</p>
                  <p className="font-medium">{meta.location}</p>
                </div>
              </div>

              <a
                href={meta.socials.email}
                data-cursor="MAIL"
                className="flex items-start gap-3 hover:underline"
              >
                <Mail className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
                <div>
                  <p className="font-mono text-[11px] opacity-60">EMAIL</p>
                  <p className="font-medium break-all">{meta.email}</p>
                </div>
              </a>

              <a
                href={meta.socials.phone}
                data-cursor="CALL"
                className="flex items-start gap-3 hover:underline"
              >
                <Phone className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
                <div>
                  <p className="font-mono text-[11px] opacity-60">PHONE</p>
                  <p className="font-medium">{meta.phone}</p>
                </div>
              </a>

              <a
                href={meta.socials.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="flex items-start gap-3 hover:underline"
              >
                <Github className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
                <div>
                  <p className="font-mono text-[11px] opacity-60">GITHUB</p>
                  <p className="font-medium">github.com/deepxotechie</p>
                </div>
              </a>

              <a
                href={meta.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="LINKEDIN"
                className="flex items-start gap-3 hover:underline"
              >
                <Linkedin className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
                <div>
                  <p className="font-mono text-[11px] opacity-60">LINKEDIN</p>
                  <p className="font-medium">DEEPAKKUMAR S (deepxotechie)</p>
                </div>
              </a>
            </div>
          </div>

          {/* Languages Card */}
          <div
            className={`rounded-3xl border p-6 ${
              isDark
                ? 'border-white/10 bg-[#0F1014]'
                : 'border-[#0F0F10]/15 bg-white'
            }`}
          >
            <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em]">
              <Globe className={`h-4 w-4 ${isDark ? 'text-[#D4AF37]' : 'text-black'}`} />
              Languages
            </h4>
            <div className="mt-4 space-y-2.5">
              {about.languages.map((lang) => (
                <div
                  key={lang.name}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm ${
                    isDark ? 'bg-white/5' : 'bg-[#EFEFEF]'
                  }`}
                >
                  <span className="font-medium">{lang.name}</span>
                  <span
                    className={`font-mono text-xs ${
                      isDark ? 'text-[#D4AF37]' : 'text-zinc-600'
                    }`}
                  >
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
