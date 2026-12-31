import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StoreCtaSection } from './components/StoreCtaSection';
import { RulesSection } from './components/RulesSection';
import { CommunityFooterSection } from './components/CommunityFooterSection';
import { HowToPlayModal } from './components/HowToPlayModal';
import { SERVER_INFO } from './data/smpData';
import { resolveActiveSection } from './utils/smpLogic';

const SECTION_IDS = ['home', 'store', 'rules', 'community'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);
  const [ipCopied, setIpCopied] = useState(false);

  // Brief click lock prevents scroll spy flicker during smooth anchor scrolling
  const clickLockUntilRef = useRef<number>(0);

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    clickLockUntilRef.current = Date.now() + 700;
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      if (Date.now() < clickLockUntilRef.current) return;

      const measured = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return {
          id,
          top: el.offsetTop,
          height: el.offsetHeight,
        };
      }).filter((item): item is { id: string; top: number; height: number } => item !== null);

      const headerHeight = window.innerWidth >= 1024 ? 78 : 64;
      const next = resolveActiveSection(
        measured,
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight,
        headerHeight
      );
      setActiveSection((prev) => (prev === next ? prev : next));
    };

    const onScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateActive();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const handleCopyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_INFO.ip);
    } catch {
      // Clipboard API may be unavailable in restricted iframes
    }
    setIpCopied(true);
    window.setTimeout(() => setIpCopied(false), 2000);
  };

  return (
    <div className="smp-grid-lines min-h-screen w-full overflow-x-clip bg-[#0B0714] text-[#F5F2FF]">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenHowToPlay={() => setHowToPlayOpen(true)}
      />

      <main>
        <HeroSection
          copied={ipCopied}
          onCopyIp={handleCopyIp}
          onScrollToStore={() => handleNavigate('store')}
        />

        <StoreCtaSection />

        <RulesSection />

        <CommunityFooterSection
          copied={ipCopied}
          onCopyIp={handleCopyIp}
          onOpenHowToPlay={() => setHowToPlayOpen(true)}
          onNavigate={handleNavigate}
        />
      </main>

      <HowToPlayModal
        open={howToPlayOpen}
        onClose={() => setHowToPlayOpen(false)}
      />
    </div>
  );
}
