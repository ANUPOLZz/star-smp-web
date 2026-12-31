import { useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Shield,
  Users,
} from 'lucide-react';
import {
  FAQ_LIST,
  SERVER_INFO,
  SITE_COPY,
  STAFF_TEAM,
  VOTE_SITES,
} from '../data/smpData';
import { DiscordIcon, YouTubeIcon } from './SocialIcons';
import { ScrollReveal } from './ScrollReveal';

interface CommunityFooterSectionProps {
  copied: boolean;
  onCopyIp: () => void;
  onOpenHowToPlay: () => void;
  onNavigate: (sectionId: string) => void;
}

export function CommunityFooterSection({
  copied,
  onCopyIp,
  onOpenHowToPlay,
  onNavigate,
}: CommunityFooterSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_LIST[0].id);

  return (
    <>
      <section
        id="community"
        className="border-t border-purple-500/15 py-16 sm:py-20 lg:py-24 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <ScrollReveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-amber-300">
                  {SITE_COPY.community.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                  {SITE_COPY.community.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9F96B8] sm:text-[15px]">
                  {SITE_COPY.community.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={onCopyIp}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[3px] border border-amber-400/50 bg-[#160F28] px-5 font-mono text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-400 hover:text-[#0B0714]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'IP COPIED' : SERVER_INFO.ip}
                </button>
                <button
                  type="button"
                  onClick={onOpenHowToPlay}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] border border-purple-500/35 px-5 text-xs font-semibold text-white transition-colors hover:border-amber-400/60 hover:text-amber-200"
                >
                  Setup Guide
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Vote Sites & Discord Row */}
          <ScrollReveal delayMs={80}>
            <div id="vote" className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12">
              <div className="smp-card lg:col-span-7 border border-purple-500/20 bg-[#120B21]/85 p-5 sm:p-8">
                <h3 className="font-display text-xl font-bold text-white">
                  Daily Vote Rewards
                </h3>
                <p className="mt-1.5 text-sm text-[#9F96B8]">
                  Vote on each directory daily to earn crate keys, coins, and extra claim blocks.
                </p>

                <div className="mt-5 divide-y divide-purple-500/12">
                  {VOTE_SITES.map((site, idx) => (
                    <div
                      key={site.id}
                      className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-amber-300">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-base font-bold text-white">
                            {site.name}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#9F96B8]">
                          {site.reward} · {site.cooldown}
                        </p>
                      </div>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[3px] border border-purple-500/30 bg-purple-950/40 px-4 text-xs font-semibold text-white transition-colors hover:border-amber-400/60 hover:text-amber-300 whitespace-nowrap shrink-0 sm:min-h-[36px]"
                      >
                        Vote
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="smp-card lg:col-span-5 flex flex-col justify-between border border-amber-400/30 bg-[#160E29] p-5 sm:p-8 shadow-[0_0_32px_rgba(147,51,234,0.12)]">
                <div>
                  <div className="flex items-center gap-3 text-amber-300">
                    <DiscordIcon className="h-6 w-6" />
                    <span className="font-display text-sm font-bold tracking-[0.08em]">
                      Official Discord
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white [text-wrap:balance]">
                    Join {SERVER_INFO.discordMembers} members in the community
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B4ABC9]">
                    Get instant event alerts, recruit members for your guild, trade safely, or open a support ticket with staff.
                  </p>

                  <div className="mt-6 space-y-2.5 text-sm text-[#D7D0EC]">
                    <div className="flex items-center gap-2.5">
                      <Users className="h-4 w-4 shrink-0 text-purple-400" />
                      <span>Guild recruitment & voice parties</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Shield className="h-4 w-4 shrink-0 text-amber-300" />
                      <span>24/7 ticket desk & ban appeals</span>
                    </div>
                  </div>
                </div>

                <a
                  href={SERVER_INFO.discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[3px] border border-amber-400/60 bg-purple-600 px-6 font-display text-xs font-bold tracking-[0.1em] text-white transition-all hover:bg-amber-400 hover:text-[#0B0714]"
                >
                  <DiscordIcon className="h-4 w-4" />
                  JOIN DISCORD SERVER
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Staff Team & FAQ Split */}
          <ScrollReveal delayMs={120}>
            <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12">
              <div id="staff" className="lg:col-span-5">
                <h3 className="font-display text-2xl font-bold text-white">
                  Staff Team
                </h3>
                <p className="mt-1.5 text-sm text-[#9F96B8]">
                  Active administrators keeping STAR SMP fair and smooth.
                </p>

                <div className="mt-5 divide-y divide-purple-500/15 border-y border-purple-500/20">
                  {STAFF_TEAM.map((member) => (
                    <div key={member.id} className="py-4 transition-colors hover:bg-purple-500/[0.04] sm:px-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-base font-bold text-white">
                          {member.name}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            member.accent === 'gold'
                              ? 'text-amber-300'
                              : 'text-purple-300'
                          }`}
                        >
                          {member.role}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#9F96B8]">
                        {member.specialty}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div id="faq" className="lg:col-span-7">
                <h3 className="font-display text-2xl font-bold text-white">
                  Frequently Asked Questions
                </h3>
                <p className="mt-1.5 text-sm text-[#9F96B8]">
                  Quick answers for new adventurers entering Season IV.
                </p>

                <div className="mt-5 divide-y divide-purple-500/15 border-y border-purple-500/20">
                  {FAQ_LIST.map((item) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold text-white transition-colors hover:text-amber-200"
                        >
                          <span>{item.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-purple-400 transition-transform duration-150 ${
                              isOpen ? 'rotate-180 text-amber-300' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="pb-4 pr-2 text-sm leading-relaxed text-[#9F96B8] sm:pr-6">
                            {item.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quiet Footer matching updated navbar links and socials (Discord & YouTube only) */}
      <footer className="border-t border-purple-500/15 bg-[#08050F]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-6 px-5 py-10 text-center sm:px-8 md:flex-row md:justify-between md:text-left lg:px-16">
          <div className="flex items-center gap-3">
            <img
              src={SERVER_INFO.logoPath}
              alt="STAR SMP"
              referrerPolicy="no-referrer"
              className="h-9 w-9 object-contain"
            />
            <div>
              <div className="font-display text-base font-black tracking-[0.015em] text-white">
                STAR <span className="text-amber-300">SMP</span>
              </div>
              <div className="text-xs text-[#8D83A8]">
                Not affiliated with Mojang AB or Microsoft.
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#9F96B8]">
            <a href="#home" onClick={() => onNavigate('home')} className="hover:text-amber-300 transition-colors">
              Home
            </a>
            <a href="#store" onClick={() => onNavigate('store')} className="hover:text-amber-300 transition-colors">
              Store
            </a>
            <a href="#rules" onClick={() => onNavigate('rules')} className="hover:text-amber-300 transition-colors">
              Rules
            </a>
            <a href="#vote" onClick={() => onNavigate('community')} className="hover:text-amber-300 transition-colors">
              Vote
            </a>
            <a href="#faq" onClick={() => onNavigate('community')} className="hover:text-amber-300 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3 text-[#B4ABC9]">
            <a
              href={SERVER_INFO.discordUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="STAR SMP Discord"
              className="flex h-9 w-9 items-center justify-center rounded border border-purple-500/22 bg-purple-950/30 transition-all hover:scale-105 hover:border-amber-400/60 hover:text-amber-300"
            >
              <DiscordIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={SERVER_INFO.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="STAR SMP YouTube"
              className="flex h-9 w-9 items-center justify-center rounded border border-purple-500/22 bg-purple-950/30 transition-all hover:scale-105 hover:border-amber-400/60 hover:text-amber-300"
            >
              <YouTubeIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
