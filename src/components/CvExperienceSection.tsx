import { useState } from 'react';
import { FileText } from 'lucide-react';
import {
  EDUCATION_ITEMS,
  LEADERSHIP_ITEMS,
  TECHNICAL_SKILL_GROUPS,
} from '../data/defaultPortfolio';
import { ExperienceItem } from '../types/portfolio';

interface CvExperienceSectionProps {
  experiences: ExperienceItem[];
  onOpenCv: () => void;
}

type FilterMode = 'all' | 'professional' | 'research';

export function CvExperienceSection({
  experiences,
  onOpenCv,
}: CvExperienceSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const visibleExperiences = experiences.filter((exp) =>
    filter === 'all' ? true : exp.section === filter
  );

  return (
    <section id="experience" className="py-20 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-blue-700 mb-2">
              Curriculum Vitae
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Experience, Research &amp; Technical Stack
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
              role="tablist"
              aria-label="Filter experience by track"
            >
              {[
                { id: 'all', label: 'All Roles' },
                { id: 'professional', label: 'Industry & Advisory' },
                { id: 'research', label: 'Research & Utility' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id as FilterMode)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
              Full CV PDF
            </button>
          </div>
        </div>

        {/* Chronological Experience List */}
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-2xl border px-6 sm:px-8">
          {visibleExperiences.map((exp) => (
            <article
              key={exp.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-slate-500 tabular-nums mb-1.5">
                  {exp.period}
                  <span aria-hidden="true"> · </span>
                  <span>
                    {exp.section === 'research' ? 'Research' : 'Professional'}
                  </span>
                </p>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-blue-700 mt-1">
                  {exp.organization}
                </p>
                {exp.summary && (
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {exp.summary}
                  </p>
                )}
              </div>

              <div className="lg:col-span-8">
                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {exp.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Education, Leadership & Technical Stack */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-900 mb-4">
                Education
              </h3>
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {EDUCATION_ITEMS.map((edu) => (
                  <div
                    key={edu.degree}
                    className="py-4 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                      {edu.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-slate-900 mb-4">
                Leadership &amp; Service
              </h3>
              <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                {LEADERSHIP_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-700 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-slate-900 mb-4">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TECHNICAL_SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="bg-white border border-slate-200 rounded-xl p-5"
                >
                  <h4 className="font-display text-sm font-semibold text-slate-900 mb-3">
                    {group.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {group.items.join(' · ')}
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
