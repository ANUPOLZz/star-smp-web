import { ArrowRight, Check, ChevronDown, Copy, Disc } from 'lucide-react';
import { SERVER_INFO, SITE_COPY } from '../data/smpData';
import { FloatingParticles } from './FloatingParticles';

interface HeroSectionProps {
  copied: boolean;
  onCopyIp: () => void;
  onScrollToStore: () => void;
}

export function HeroSection({
  copied,
  onCopyIp,
  onScrollToStore,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-64px)] lg:min-h-[calc(100vh-78px)] flex-col justify-between overflow-x-clip"
    >
      {/* Subtle floating purple & gold particles */}
      <FloatingParticles />

      {/* Main Split Focal Area — Clean dark canvas, responsive spacing */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 px-5 pt-9 pb-8 sm:px-8 sm:pt-12 md:gap-10 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:pt-14 lg:pb-8">
        {/* Left Column: Headline, Copy, Voxel Play Now Button, Online Counter */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="font-display text-[clamp(2.2rem,5.2vw,4rem)] font-bold leading-[1.06] tracking-[-0.02em] text-white [text-wrap:balance]">
            <span className="block">{SITE_COPY.hero.headlineLine1}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-amber-400">
              {SITE_COPY.hero.headlineLine2}
            </span>
          </h1>

          <p className="mt-4 max-w-[460px] text-sm leading-[1.68] text-[#B4ABC9] sm:mt-5 sm:text-[15px]">
            {SITE_COPY.hero.subtitle}
          </p>

          {/* Signature Pixel-Notched PLAY NOW Button */}
          <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4 lg:justify-start">
            <button
              type="button"
              onClick={onCopyIp}
              aria-label={`Copy server IP ${SERVER_INFO.ip} to play`}
              className="voxel-cta group relative inline-flex h-[54px] w-full sm:w-auto sm:min-w-[238px] items-center justify-center gap-4 rounded-[3px] px-7 font-display text-xs font-bold tracking-[0.12em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -left-2 top-2 h-2.5 w-2.5 bg-[#1B1130] border border-purple-400/45 transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -left-1.5 bottom-1.5 h-2 w-2 bg-[#140B26] border border-amber-400/40 transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -right-2 top-3 h-2.5 w-2.5 bg-[#1B1130] border border-amber-400/45 transition-transform duration-200 group-hover:translate-x-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -right-1.5 bottom-1 h-2 w-2 bg-[#140B26] border border-purple-400/45 transition-transform duration-200 group-hover:translate-x-0.5"
              />

              <span>{copied ? SITE_COPY.hero.copied : SITE_COPY.hero.playNow}</span>
              {copied ? (
                <Check className="h-4 w-4 text-amber-300" />
              ) : (
                <ArrowRight className="h-4 w-4 text-amber-300 transition-transform duration-150 group-hover:translate-x-1" />
              )}
            </button>

            <button
              type="button"
              onClick={onCopyIp}
              className="inline-flex h-11 sm:h-[54px] items-center justify-center gap-2.5 rounded-[3px] border border-purple-500/20 bg-purple-950/25 px-4 font-mono text-xs text-[#C7BFE0] transition-colors hover:border-amber-400/45 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 sm:border-transparent sm:bg-transparent"
            >
              <Copy className="h-3.5 w-3.5 text-purple-400" />
              <span>{SERVER_INFO.ip}</span>
            </button>
          </div>

          {/* Players Online Concentric Glowing Radar Indicator */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-9 lg:justify-start">
            <span
              aria-hidden="true"
              className="radar-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-purple-400/45 bg-purple-600/25"
            >
              <Disc className="h-4 w-4 text-amber-300" />
            </span>
            <p className="text-sm text-[#B4ABC9]">
              {SITE_COPY.hero.playersOnline}{' '}
              <span className="ml-1.5 font-display text-base font-bold text-white tabular-nums">
                {SERVER_INFO.playersOnline.toLocaleString()}
              </span>
              <span className="mx-2.5 text-purple-500/60" aria-hidden="true"> · </span>
              <span className="font-mono text-xs text-amber-300/90">{SERVER_INFO.javaVersion}</span>
            </p>
          </div>
        </div>

        {/* Right Column (top on mobile): Provided STAR SMP Logo with breathing glow aura */}
        <div className="order-1 lg:order-2 lg:col-span-6 flex items-center justify-center">
          <div className="relative flex w-full max-w-[270px] sm:max-w-[360px] lg:max-w-[490px] items-center justify-center py-2 sm:py-4">
            <div
              aria-hidden="true"
              className="animate-aura-breath pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.26)_0%,rgba(245,183,0,0.11)_40%,transparent_70%)]"
            />
            <img
              src={SERVER_INFO.logoPath}
              alt="STAR SMP official crown and star emblem"
              referrerPolicy="no-referrer"
              className="logo-halo animate-emblem-float relative z-10 h-auto w-full max-w-[240px] sm:max-w-[330px] lg:max-w-[445px] object-contain select-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Feature / Stats Strip + Scroll Cue */}
      <div className="relative z-10 w-full">
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-8 pt-4 sm:px-8 lg:px-16 lg:pt-6">
          <div className="grid grid-cols-1 gap-6 border-t border-purple-500/15 pt-7 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-10 lg:pt-8">
            {SITE_COPY.stats.map((stat, idx) => (
              <div
                key={stat.value}
                className="flex flex-col gap-1.5 sm:gap-2 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span
                  className={`font-display text-2xl font-bold leading-none tracking-tight tabular-nums sm:text-[30px] lg:text-[32px] ${
                    idx % 2 === 1 ? 'text-amber-300' : 'text-white'
                  }`}
                >
                  {stat.value}
                </span>
                <p className="max-w-[280px] text-[13px] leading-[1.55] text-[#9F96B8]">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

          {/* Scroll Down Indicator */}
          <div className="mt-7 flex items-center justify-center lg:mt-8 lg:justify-start">
            <a
              href="#store"
              onClick={onScrollToStore}
              className="group inline-flex min-h-[40px] items-center gap-2.5 font-display text-xs font-bold tracking-[0.14em] text-[#9A90B5] transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 rounded"
            >
              <ChevronDown className="animate-scroll-cue h-4 w-4 text-purple-400 transition-colors group-hover:text-amber-300" />
              <span>{SITE_COPY.hero.scrollDown}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
