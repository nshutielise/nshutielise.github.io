import { useForm, ValidationError } from '@formspree/react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import {
  GITHUB_PROFILE_URL,
  LINKEDIN_PROFILE_URL,
  MEDIUM_PROFILE_URL,
} from '../data/defaultPortfolio';
import { ProfileSettings } from '../types/portfolio';

interface ContactSectionProps {
  profile: ProfileSettings;
}

const ENGAGEMENT_OPTIONS = [
  'Data Architecture & Engineering',
  'Data Governance & AI-Ready Data',
  'Geospatial Intelligence (GeoAI)',
  'Applied Research & Policy Advisory',
  'General Inquiry',
];

export function ContactSection({ profile }: ContactSectionProps) {
  const [state, handleSubmit, reset] = useForm('maejwnvo');

  return (
    <section id="contact" className="py-20 md:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-blue-700 mb-2">
              Client &amp; Research Inquiries
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
              Let’s build governed, reliable systems together.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
              Available for consulting engagements, data governance architecture, geospatial analytics, and applied AI advisory across government, energy utilities, and development finance.
            </p>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200 mb-8">
              <div className="py-4 flex items-center gap-3.5">
                <Mail className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <a
                    href={`mailto:${profile.publicEmail}`}
                    className="text-sm font-medium text-slate-900 hover:text-blue-700"
                  >
                    {profile.publicEmail}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">Phone</p>
                  <a
                    href={`tel:${profile.publicPhone.replace(/\s+/g, '')}`}
                    className="text-sm font-medium text-slate-900 hover:text-blue-700 tabular-nums"
                  >
                    {profile.publicPhone}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-center gap-3.5">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="text-sm font-medium text-slate-900">
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-700">
              <a
                href={LINKEDIN_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-blue-700"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-blue-700"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={MEDIUM_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-blue-700"
              >
                Medium
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Formspree React Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            {state.succeeded ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <CheckCircle2
                  className="w-10 h-10 text-emerald-600 mx-auto mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-semibold text-slate-900 mb-2">
                  Message Received
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Thank you for reaching out. Your inquiry has been delivered and Elisé will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                      className="mt-1 text-xs text-red-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      placeholder="you@organization.org"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="mt-1 text-xs text-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Organization (Optional)
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      name="organization"
                      placeholder="Institution or company"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Engagement Focus
                    </label>
                    <select
                      id="contact-topic"
                      name="engagementType"
                      defaultValue={ENGAGEMENT_OPTIONS[0]}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    >
                      {ENGAGEMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Project Brief or Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Share context on your data architecture, GeoAI, governance, or research goals..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700 resize-y"
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="mt-1 text-xs text-red-600"
                  />
                </div>

                <ValidationError
                  errors={state.errors}
                  className="text-xs text-red-600"
                />

                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-500">
                    Direct delivery to {profile.publicEmail}
                  </p>
                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {state.submitting ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
