import { useState } from 'react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { PROFILE_PHOTO_URL } from '../data/defaultPortfolio';
import { ProfileSettings } from '../types/portfolio';

interface HeroSectionProps {
  profile: ProfileSettings;
  onOpenCv: () => void;
}

export function HeroSection({ profile, onOpenCv }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="pt-14 pb-16 md:pt-20 md:pb-24 border-b border-slate-200 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-600 mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                  {profile.location}
                </span>
                <span aria-hidden="true">·</span>
                <span>{profile.availabilityText}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-slate-900 leading-[1.08] mb-6">
                {profile.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
                {profile.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-100/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Download className="w-4 h-4 text-slate-600" aria-hidden="true" />
                Curriculum Vitae (PDF)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200 relative">
              {!imgError ? (
                <img
                  src={PROFILE_PHOTO_URL}
                  alt={`${profile.fullName} — Data Architect and GeoAI Practitioner`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white p-8 text-center">
                  <span className="font-display text-4xl font-semibold tracking-tight mb-2">
                    EN
                  </span>
                  <span className="text-sm text-slate-300">{profile.fullName}</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-6">
                <p className="font-display text-lg font-semibold text-white">
                  {profile.fullName}
                </p>
                <p className="text-xs text-slate-200 mt-0.5">
                  MSc Information Technology · Carnegie Mellon University Africa
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
