import React, { useEffect, useState } from 'react';
import { InfinityLoader } from './components/InfinityLoader';
import { MagneticCursor } from './components/MagneticCursor';
import { Navbar } from './components/Navbar';
import { HeroPersonal } from './components/HeroPersonal';
import { AboutSection } from './components/AboutSection';
import { TemporalTimeline } from './components/TemporalTimeline';
import { SkillsetsSection } from './components/SkillsetsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { AchievementsSection } from './components/AchievementsSection';

export default function App() {
  const [portfolioData, setPortfolioData] = useState(null);
  const [activeTab, setActiveTab] = useState('personal');
  const [theme, setTheme] = useState('dark');
  const [initialLoading, setInitialLoading] = useState(true);
  const [tabTransitioning, setTabTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState('');

  // Fetch dynamic JSON content from /data/portfolio.json (zero-code GitHub update architecture)
  useEffect(() => {
    let mounted = true;
    fetch('/data/portfolio.json')
      .then((res) => res.json())
      .then((json) => {
        if (mounted) setPortfolioData(json);
      })
      .catch((err) => console.error('Failed to load portfolio.json:', err));

    const timer = setTimeout(() => {
      if (mounted) setInitialLoading(false);
    }, 1550);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, []);

  // Apply Dark / Light world classes
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.style.backgroundColor = '#08080A';
      document.body.style.color = '#F5F5F7';
    } else {
      root.classList.remove('dark');
      document.body.style.backgroundColor = '#EFEFEF';
      document.body.style.color = '#0F0F10';
    }
  }, [theme]);

  // Trigger Infinity (∞) transition animation between tabs
  const handleSelectTab = (nextTab) => {
    if (nextTab === activeTab) return;
    setTransitionTarget(nextTab.toUpperCase());
    setTabTransitioning(true);

    setTimeout(() => {
      setActiveTab(nextTab);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 340);

    setTimeout(() => {
      setTabTransitioning(false);
    }, 760);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDark ? 'film-grain bg-[#08080A] text-[#F5F5F7]' : 'editorial-grid bg-[#EFEFEF] text-[#0F0F10]'
      }`}
    >
      {/* Custom Dual-Layer Magnetic Cursor */}
      <MagneticCursor theme={theme} />

      {/* Infinity (∞) Loader for Initial Page Load */}
      <InfinityLoader isVisible={initialLoading} mode="initial" theme={theme} />

      {/* Infinity (∞) Loader for Page / Tab Transitions */}
      <InfinityLoader
        isVisible={!initialLoading && tabTransitioning}
        mode="transition"
        targetLabel={transitionTarget}
        theme={theme}
      />

      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        brandName={portfolioData?.meta?.brandName || 'DEEPX'}
      />

      {/* Active Section Viewport */}
      {portfolioData && (
        <main>
          {activeTab === 'personal' && (
            <HeroPersonal
              data={portfolioData}
              theme={theme}
              onNavigate={handleSelectTab}
            />
          )}

          {activeTab === 'about' && (
            <AboutSection data={portfolioData} theme={theme} />
          )}

          {activeTab === 'education' && (
            <TemporalTimeline
              title="Education Timeline"
              subtitle="Academic foundation in Electronics, Advanced Communication Technology, and Embedded Systems."
              eraTag="ACADEMIC CHRONOLOGY"
              items={portfolioData.education}
              type="education"
              theme={theme}
            />
          )}

          {activeTab === 'internship' && (
            <TemporalTimeline
              title="Internship Timeline"
              subtitle="Industrial engineering, railway electrical systems, EV powertrain maintenance, and IoT research."
              eraTag="INDUSTRIAL & RESEARCH TRACK"
              items={portfolioData.internships}
              type="internships"
              theme={theme}
            />
          )}

          {activeTab === 'projects' && (
            <TemporalTimeline
              title="Projects Timeline"
              subtitle="Chronological engineering archive spanning embedded hardware, edge ML, computer vision, and cloud observability."
              eraTag="2024 — 2026 BUILD ARCHIVE"
              items={portfolioData.projects}
              type="projects"
              theme={theme}
            />
          )}

          {activeTab === 'skillsets' && (
            <SkillsetsSection skills={portfolioData.skills} theme={theme} />
          )}

          {activeTab === 'publications' && (
            <PublicationsSection
              publications={portfolioData.publications}
              certifications={portfolioData.certifications}
              theme={theme}
            />
          )}

          {activeTab === 'achievements' && (
            <AchievementsSection
              achievements={portfolioData.achievements}
              theme={theme}
            />
          )}
        </main>
      )}

      {/* Minimal Temporal Footer */}
      {portfolioData && (
        <footer
          className={`border-t py-8 text-center font-mono text-xs ${
            isDark
              ? 'border-white/10 text-zinc-500'
              : 'border-black/15 text-zinc-600'
          }`}
        >
          <p>
            © {new Date().getFullYear()} {portfolioData.meta.fullName} ({portfolioData.meta.brandName}) • Everything is Connected ∞
          </p>
        </footer>
      )}
    </div>
  );
}
