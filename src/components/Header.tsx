import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Play, X } from 'lucide-react';
import { SERVER_INFO, SITE_COPY } from '../data/smpData';
import { DiscordIcon, YouTubeIcon } from './SocialIcons';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenHowToPlay: () => void;
}

export function Header({
  activeSection,
  onNavigate,
  onOpenHowToPlay,
}: HeaderProps) {
  const [otherOpen, setOtherOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const otherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (otherRef.current && !otherRef.current.contains(event.target as Node)) {
        setOtherOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOtherOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const navItems = [
    { id: 'home', label: SITE_COPY.nav.home, href: '#home' },
    { id: 'store', label: SITE_COPY.nav.store, href: '#store' },
    { id: 'rules', label: SITE_COPY.nav.rules, href: '#rules' },
  ];

  const otherItems = [
    { label: SITE_COPY.nav.vote, href: '#vote', sectionId: 'community' },
    { label: SITE_COPY.nav.staff, href: '#staff', sectionId: 'community' },
    { label: SITE_COPY.nav.faq, href: '#faq', sectionId: 'community' },
    { label: SITE_COPY.nav.community, href: '#community', sectionId: 'community' },
  ];

  const isOtherActive = activeSection === 'community';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-purple-500/18 bg-[#0B0714]/96">
      <div className="relative mx-auto flex h-16 w-full max-w-[1600px] items-stretch lg:h-[78px]">
        {/* Left Mosaic Brand Block on wide screens; centered text-only on small screens */}
        <a
          href="#home"
          onClick={() => onNavigate('home')}
          className="brand-tile-mosaic absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 shrink-0 items-center justify-center px-3 transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 lg:static lg:translate-x-0 lg:translate-y-0 lg:px-7 lg:w-[216px] xl:w-[244px] lg:focus-visible:outline-offset-[-2px]"
        >
          <span className="font-display text-[23px] sm:text-[25px] lg:text-[27px] font-black tracking-[0.015em] text-white whitespace-nowrap shrink-0 drop-shadow-[0_2px_12px_rgba(245,183,0,0.4)]">
            STAR <span className="text-amber-300">SMP</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center flex-1 pl-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`relative flex h-full items-center px-6 xl:px-7 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[#9F96B8] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-4 bottom-0 h-[2px] bg-gradient-to-r from-purple-500 via-amber-400 to-purple-500 shadow-[0_0_12px_rgba(245,183,0,0.65)] transition-all duration-200 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                  }`}
                />
              </a>
            );
          })}

          {/* Other Dropdown */}
          <div ref={otherRef} className="relative flex h-full items-center">
            <button
              type="button"
              onClick={() => setOtherOpen((prev) => !prev)}
              aria-expanded={otherOpen}
              aria-haspopup="menu"
              className={`relative flex h-full items-center gap-1.5 px-6 xl:px-7 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                isOtherActive
                  ? 'text-white font-semibold'
                  : 'text-[#9F96B8] hover:text-white'
              }`}
            >
              <span>{SITE_COPY.nav.other}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  otherOpen ? 'rotate-180 text-amber-300' : ''
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-0 h-[2px] bg-gradient-to-r from-purple-500 via-amber-400 to-purple-500 shadow-[0_0_12px_rgba(245,183,0,0.65)] transition-all duration-200 ${
                  isOtherActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                }`}
              />
            </button>

            {otherOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full w-48 border border-purple-500/25 bg-[#120B21] py-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
              >
                {otherItems.map((entry) => (
                  <a
                    key={entry.href}
                    href={entry.href}
                    role="menuitem"
                    onClick={() => {
                      onNavigate(entry.sectionId);
                      setOtherOpen(false);
                    }}
                    className="block px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-purple-500/15 hover:text-amber-300 whitespace-nowrap"
                  >
                    {entry.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Spacer on mobile/tablet */}
        <div className="flex-1 lg:hidden" />

        {/* Glowing HOW TO PLAY ? Action (wide screens; small screens access it inside the menu drawer) */}
        <div className="hidden lg:flex items-center px-4 xl:px-6">
          <button
            type="button"
            onClick={onOpenHowToPlay}
            className="group flex items-center gap-3.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 rounded"
          >
            <span className="play-guide-icon flex h-9 w-9 items-center justify-center rounded-[4px] border border-purple-300/30 transition-transform duration-150 group-hover:scale-105">
              <Play className="h-3.5 w-3.5 translate-x-[1px] text-amber-300" />
            </span>
            <span className="font-display text-xs font-bold tracking-[0.08em] text-white border-b border-purple-400/60 pb-0.5 transition-colors group-hover:border-amber-300 group-hover:text-amber-200">
              {SITE_COPY.nav.howToPlay}
            </span>
          </button>
        </div>

        {/* Social Icons (Discord & YouTube only) + Mobile Menu Button */}
        <div className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 lg:border-l lg:border-purple-500/14">
          <div className="hidden sm:flex items-center gap-4 text-zinc-200">
            <a
              href={SERVER_INFO.discordUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="STAR SMP Discord"
              className="flex h-9 w-9 items-center justify-center rounded border border-purple-500/20 bg-purple-950/30 transition-all duration-150 hover:scale-105 hover:border-amber-400/60 hover:text-amber-300"
            >
              <DiscordIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={SERVER_INFO.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="STAR SMP YouTube"
              className="flex h-9 w-9 items-center justify-center rounded border border-purple-500/20 bg-purple-950/30 transition-all duration-150 hover:scale-105 hover:border-amber-400/60 hover:text-amber-300"
            >
              <YouTubeIcon className="h-[18px] w-[18px]" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded border border-purple-500/28 bg-purple-950/35 text-zinc-100 lg:hidden transition-colors hover:border-amber-400/60"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-purple-500/22 bg-[#0E091A] px-5 py-5 shadow-[0_18px_40px_rgba(0,0,0,0.7)] lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-between py-3 text-base font-semibold border-b border-purple-500/12 transition-colors ${
                    isActive ? 'text-amber-300' : 'text-zinc-100 hover:text-amber-300'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,183,0,0.8)]" />
                  )}
                </a>
              );
            })}

            <div className="mt-2 grid grid-cols-2 gap-2 pt-2">
              {otherItems.map((entry) => (
                <a
                  key={entry.href}
                  href={entry.href}
                  onClick={() => {
                    onNavigate(entry.sectionId);
                    setMobileOpen(false);
                  }}
                  className="rounded border border-purple-500/18 bg-[#140D24] px-3 py-2.5 text-center text-sm font-medium text-[#C7BFE0] transition-colors hover:border-amber-400/50 hover:text-amber-200"
                >
                  {entry.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-purple-500/18 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenHowToPlay();
              }}
              className="flex min-h-[44px] items-center gap-2.5 text-xs font-bold tracking-[0.08em] text-amber-300"
            >
              <span className="play-guide-icon flex h-8 w-8 items-center justify-center rounded-[4px]">
                <Play className="h-3.5 w-3.5 translate-x-[1px] text-amber-300" />
              </span>
              {SITE_COPY.nav.howToPlay}
            </button>

            <div className="flex items-center gap-2.5">
              <a
                href={SERVER_INFO.discordUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="STAR SMP Discord"
                className="flex h-10 w-10 items-center justify-center rounded border border-purple-500/25 bg-purple-950/40 text-zinc-200 hover:border-amber-400/60 hover:text-amber-300"
              >
                <DiscordIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={SERVER_INFO.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="STAR SMP YouTube"
                className="flex h-10 w-10 items-center justify-center rounded border border-purple-500/25 bg-purple-950/40 text-zinc-200 hover:border-amber-400/60 hover:text-amber-300"
              >
                <YouTubeIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
