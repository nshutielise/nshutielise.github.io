import { CORE_EXPERTISE } from '../data/defaultPortfolio';
import { ProfileSettings } from '../types/portfolio';

interface AboutExpertiseSectionProps {
  profile: ProfileSettings;
}

export function AboutExpertiseSection({ profile }: AboutExpertiseSectionProps) {
  return (
    <section id="about" className="py-20 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-blue-700 tracking-wide mb-4">
              Profile &amp; Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight mb-6">
              From power lines to governed data platforms.
            </h2>
            <p className="text-base text-slate-600 leading-[1.75] whitespace-pre-line">
              {profile.aboutMe}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-slate-500 mb-4">
              Core Areas of Expertise
            </p>
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {CORE_EXPERTISE.map((item) => (
                <div
                  key={item.index}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-blue-700 tabular-nums shrink-0">
                      {item.index}
                    </span>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
