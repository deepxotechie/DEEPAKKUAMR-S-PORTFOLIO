import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Infinity as InfinityIcon } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'personal', label: 'Personal' },
  { id: 'about', label: 'About Me' },
  { id: 'education', label: 'Education' },
  { id: 'internship', label: 'Internship' },
  { id: 'projects', label: 'Projects' },
  { id: 'skillsets', label: 'Skillsets' },
  { id: 'publications', label: 'Publications' },
  { id: 'achievements', label: 'Achievements' },
];

export function Navbar({ activeTab, onSelectTab, theme, onToggleTheme, brandName = 'DEEPX' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleNav = (id) => {
    setMobileOpen(false);
    onSelectTab(id);
  };

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4 sm:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl transition-all duration-500 ${
          isDark
            ? 'border-[#D4AF37]/25 bg-[#0F1014]/80 text-[#F5F5F7] shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            : 'border-[#0F0F10]/15 bg-[#EFEFEF]/85 text-[#0F0F10] shadow-[0_10px_30px_rgba(0,0,0,0.06)]'
        }`}
      >
        {/* Brand Emblem */}
        <button
          onClick={() => handleNav('personal')}
          data-cursor="ORIGIN"
          className="group flex items-center gap-2.5 pl-1 text-left focus:outline-none"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-500 group-hover:rotate-180 ${
              isDark
                ? 'border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#F3D060]'
                : 'border-[#0F0F10]/30 bg-[#0F0F10] text-[#EFEFEF]'
            }`}
          >
            <InfinityIcon className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-bold tracking-[0.22em] uppercase">
            {brandName}
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                data-cursor="NODE"
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? isDark
                      ? 'text-black'
                      : 'text-[#EFEFEF]'
                    : isDark
                    ? 'text-zinc-300 hover:text-[#F3D060]'
                    : 'text-zinc-700 hover:text-black'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activePillNav"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 -z-10 rounded-full ${
                      isDark ? 'bg-[#D4AF37]' : 'bg-[#0F0F10]'
                    }`}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Theme Shift Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            data-cursor="SHIFT"
            aria-label="Toggle Light and Dark Theme"
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
              isDark
                ? 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#F3D060] hover:bg-[#D4AF37]/20'
                : 'border-[#0F0F10]/25 bg-white text-[#0F0F10] hover:bg-black hover:text-white'
            }`}
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isDark ? 'Light World' : 'Dark World'}</span>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className={`flex h-8 w-8 items-center justify-center rounded-full border lg:hidden ${
              isDark ? 'border-white/15 text-white' : 'border-black/15 text-black'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className={`mx-auto mt-2 max-w-6xl rounded-2xl border p-4 backdrop-blur-xl lg:hidden ${
              isDark
                ? 'border-[#D4AF37]/25 bg-[#0F1014]/95 text-white'
                : 'border-black/15 bg-[#EFEFEF]/95 text-black'
            }`}
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                      active
                        ? isDark
                          ? 'bg-[#D4AF37] font-semibold text-black'
                          : 'bg-[#0F0F10] font-semibold text-white'
                        : isDark
                        ? 'bg-white/5 text-zinc-300 hover:bg-white/10'
                        : 'bg-black/5 text-zinc-800 hover:bg-black/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
