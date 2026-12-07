import { useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { MEDIUM_PROFILE_URL } from '../data/defaultPortfolio';
import { ArticleItem } from '../types/portfolio';

interface WritingSectionProps {
  articles: ArticleItem[];
}

function ArticleCover({ src, alt, title }: { src?: string; alt: string; title: string }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className="w-full h-full bg-slate-900 text-white p-6 flex flex-col justify-between">
        <BookOpen className="w-6 h-6 text-blue-400" aria-hidden="true" />
        <p className="font-display text-sm font-medium text-slate-200 line-clamp-2">
          {title}
        </p>
      </div>
    );
  }

  const isDiagram = src.includes('image_2307a84d');

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
        isDiagram ? 'object-contain bg-white p-2' : 'object-cover'
      }`}
    />
  );
}

export function WritingSection({ articles }: WritingSectionProps) {
  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const secondaryArticles = articles.filter((a) => a.id !== featuredArticle?.id);

  return (
    <section id="writing" className="py-20 md:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-blue-700 mb-2">
              Publications &amp; Essays
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Medium Articles &amp; Policy Briefs
            </h2>
          </div>

          <a
            href={MEDIUM_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Follow on Medium (@enshuti)
            <ArrowUpRight className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
          </a>
        </div>

        {/* Featured Medium Story Spotlight */}
        {featuredArticle && (
          <article className="bg-slate-900 text-white rounded-2xl p-8 md:p-10 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-blue-300 mb-3 tracking-wide">
                {featuredArticle.platform}
                <span aria-hidden="true"> · </span>
                <span>{featuredArticle.category}</span>
                <span aria-hidden="true"> · </span>
                <span>{featuredArticle.publishedLabel}</span>
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-white mb-4">
                {featuredArticle.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mb-6">
                {featuredArticle.summary}
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={featuredArticle.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                >
                  Read Featured Medium Story
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={MEDIUM_PROFILE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-slate-300 hover:text-white underline underline-offset-4"
                >
                  Browse all articles on medium.com/@enshuti
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-800 pt-6 lg:pt-0 lg:pl-8 space-y-4">
              <div>
                <p className="font-mono text-xs text-slate-400">Author Profile</p>
                <p className="font-display text-lg font-semibold text-white mt-1">
                  Nshuti Elisé, MSc
                </p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Writing on Medium about transitioning from 6 years on Rwanda’s power grid to Data Architecture, Applied AI, and Geospatial Systems.
                </p>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {secondaryArticles.map((article) => (
            <article
              key={article.id}
              className="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <ArticleCover
                    src={article.imageUrl}
                    alt={article.title}
                    title={article.title}
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-xs text-slate-500 mb-2">
                    {article.platform}
                    <span aria-hidden="true"> · </span>
                    <span>{article.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{article.publishedLabel}</span>
                  </p>
                  <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug mb-2.5">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
                >
                  Read Publication
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
