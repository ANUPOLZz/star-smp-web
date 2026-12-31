import { useState } from 'react';
import { type RuleCategory, RULES_LIST, SITE_COPY } from '../data/smpData';
import { filterRules } from '../utils/smpLogic';
import { ScrollReveal } from './ScrollReveal';

const RULE_TABS: Array<{ id: RuleCategory; label: string }> = [
  { id: 'general', label: 'General' },
  { id: 'survival', label: 'Survival & PvP' },
  { id: 'economy', label: 'Economy' },
  { id: 'chat', label: 'Chat & Conduct' },
];

export function RulesSection() {
  const [category, setCategory] = useState<RuleCategory>('general');
  const rules = filterRules(RULES_LIST, category);

  return (
    <section
      id="rules"
      className="border-t border-purple-500/15 py-16 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Intro & Responsive Category Navigation */}
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-amber-300">
                {SITE_COPY.rules.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                {SITE_COPY.rules.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9F96B8] sm:text-[15px]">
                {SITE_COPY.rules.subtitle}
              </p>

              <div
                role="tablist"
                aria-label="Rule categories"
                className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:mt-8 lg:flex-col lg:gap-1.5"
              >
                {RULE_TABS.map((tab) => {
                  const active = tab.id === category;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(tab.id)}
                      className={`flex min-h-[44px] items-center justify-center border px-3.5 py-2.5 text-center text-xs font-semibold transition-all duration-180 sm:px-4 sm:text-sm lg:justify-start lg:text-left whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-400 ${
                        active
                          ? 'border-amber-400/55 bg-purple-600/24 text-amber-300 shadow-[0_0_16px_rgba(147,51,234,0.2)]'
                          : 'border-purple-500/18 bg-[#120B21]/65 text-[#9F96B8] hover:border-purple-400/40 hover:text-white'
                      }`}
                    >
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Rules List */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-purple-500/15 border-y border-purple-500/20">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className="grid grid-cols-1 gap-2.5 py-5 transition-colors hover:bg-purple-500/[0.04] sm:grid-cols-12 sm:items-start sm:gap-5 sm:px-3 sm:py-6"
                  >
                    <div className="flex items-center justify-between sm:block sm:col-span-1">
                      <span className="font-mono text-sm font-semibold text-amber-300 tabular-nums">
                        {rule.number}.
                      </span>
                      <span
                        className={`text-xs font-semibold sm:hidden ${
                          rule.severity === 'Perm Ban'
                            ? 'text-rose-300'
                            : rule.severity === 'Temp Ban'
                              ? 'text-amber-300'
                              : 'text-purple-300'
                        }`}
                      >
                        {rule.severity}
                      </span>
                    </div>

                    <div className="sm:col-span-9">
                      <h3 className="font-display text-base font-bold text-white sm:text-lg">
                        {rule.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9F96B8]">
                        {rule.description}
                      </p>
                    </div>

                    <div className="hidden sm:block sm:col-span-2 sm:text-right">
                      <span
                        className={`text-xs font-semibold whitespace-nowrap ${
                          rule.severity === 'Perm Ban'
                            ? 'text-rose-300'
                            : rule.severity === 'Temp Ban'
                              ? 'text-amber-300'
                              : 'text-purple-300'
                        }`}
                      >
                        {rule.severity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
