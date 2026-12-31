import { ArrowUpRight, Store } from 'lucide-react';
import { SERVER_INFO, SITE_COPY } from '../data/smpData';
import { isValidStoreUrl } from '../utils/smpLogic';
import { ScrollReveal } from './ScrollReveal';

export function StoreCtaSection() {
  const safeStoreUrl = isValidStoreUrl(SERVER_INFO.storeUrl)
    ? SERVER_INFO.storeUrl
    : '#home';

  return (
    <section
      id="store"
      className="relative border-t border-purple-500/15 py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <ScrollReveal>
          <div className="relative overflow-hidden border border-amber-400/28 bg-[#120B21]/92 p-6 sm:p-10 lg:p-12 shadow-[0_18px_56px_rgba(0,0,0,0.45),0_0_38px_rgba(147,51,234,0.14)]">
            {/* Subtle corner ambient sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,183,0,0.14)_0%,rgba(147,51,234,0.12)_45%,transparent_72%)]"
            />

            <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-amber-300">
                  {SITE_COPY.store.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                  {SITE_COPY.store.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B4ABC9] sm:text-[15px]">
                  {SITE_COPY.store.subtitle}
                </p>
              </div>

              <div className="flex flex-col items-stretch sm:items-start lg:items-end shrink-0">
                <a
                  href={safeStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="store-gold-cta inline-flex min-h-[56px] w-full sm:w-auto sm:min-w-[238px] items-center justify-center gap-3 rounded-[4px] px-8 font-display text-sm font-black tracking-[0.1em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
                >
                  <Store className="h-4 w-4" aria-hidden="true" />
                  <span>{SITE_COPY.store.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="mt-2.5 text-center font-mono text-[11px] text-[#9F96B8] sm:text-left lg:text-right">
                  {SERVER_INFO.storeUrl.replace(/^https?:\/\//, '')}
                </span>
              </div>
            </div>

            {/* Highlights Row */}
            <div className="relative z-10 mt-8 grid grid-cols-1 gap-4 border-t border-purple-500/18 pt-7 sm:grid-cols-3 sm:gap-6">
              {SITE_COPY.store.highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="smp-card border border-purple-500/18 bg-[#0E0819]/80 p-5"
                >
                  <span className="font-mono text-xs font-semibold text-amber-300">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#9F96B8]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
