import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Home, ArrowRight, BookOpen } from 'lucide-react';
import Seo from '../../components/seo/Seo.jsx';
import { AdInArticle } from '../../components/ads/AdSlot.jsx';
import { apiRequest } from '../../services/api/client.js';
import { articles } from './articles.js';
import { toolList, toolModeLinks } from '../tools/toolRegistry.js';

function parseMarkdownSections(body = '') {
  const lines = String(body || '').split(/\r?\n/);
  const sections = [];
  let current = { heading: 'Guide', paragraphs: [] };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('## ')) {
      if (current.paragraphs.length) sections.push(current);
      current = { heading: line.slice(3).trim(), paragraphs: [] };
    } else {
      current.paragraphs.push(line);
    }
  }
  if (current.paragraphs.length) sections.push(current);
  return sections;
}

function resolveToolLinks(relatedTools = []) {
  return (relatedTools || [])
    .map((slug) => {
      const tool = toolList.find((t) => t.slug === slug);
      if (tool) return [tool.name, `/tools/${tool.slug}`];
      const mode = toolModeLinks.find((m) => m.slug === slug);
      if (mode) return [mode.name, mode.to];
      return [slug.replace(/-/g, ' '), `/tools/${slug}`];
    })
    .filter(Boolean);
}

export default function PublicArticlePage() {
  const { slug } = useParams();
  const { data: remote } = useQuery({
    queryKey: ['article', slug],
    queryFn: () => apiRequest(`/articles/${slug}`),
    retry: false,
    staleTime: 300000,
  });
  const fallback = articles.find((item) => item.slug === slug);
  const article = remote || fallback;
  if (!article) {
    return (
      <div className="mx-auto w-full max-w-[760px] px-4 py-12">
        <h1 className="text-[28px] font-extrabold text-slate-900 dark:text-white">
          Article not found
        </h1>
        <Link
          to="/"
          title="Return home"
          className="mt-3 inline-block text-[14px] font-semibold text-brand-600 hover:underline dark:text-blue-400"
        >
          Return home
        </Link>
      </div>
    );
  }

  const parsedRemoteSections = remote ? parseMarkdownSections(remote.body) : [];
  const remoteWordCount = (remote?.body || '').split(/\s+/).filter(Boolean).length;
  const content = remote
    ? {
        ...remote,
        description: remote.excerpt || fallback?.description,
        category: remote.category || fallback?.category || 'DailyTools guide',
        readTime: `${Math.max(1, Math.ceil(remoteWordCount / 200))} min read`,
        sections:
          parsedRemoteSections.length > 1 || remoteWordCount >= 180
            ? parsedRemoteSections
            : fallback?.sections || parsedRemoteSections,
        related:
          remote.relatedTools?.length
            ? resolveToolLinks(remote.relatedTools)
            : fallback?.related || [],
      }
    : article;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: content.title,
    description: content.description || content.excerpt,
    dateModified: content.updated || content.updatedAt || content.publishedAt,
    author: { '@type': 'Organization', name: 'DailyTools Hub' },
    publisher: { '@type': 'Organization', name: 'DailyTools Hub' },
    mainEntityOfPage: `${location.origin}/articles/${content.slug}`,
  };

  return (
    <>
      <Seo
        title={`${content.seo?.title || content.title} | DailyTools Hub`}
        description={content.seo?.description || content.description || content.excerpt}
        keywords={`${content.title.toLowerCase()}, ${content.category.toLowerCase()}, dailytools hub guide`}
        path={`/articles/${content.slug}`}
        structuredData={structuredData}
      />
      <div className="mx-auto w-full max-w-[1160px] px-3 pb-16 pt-4 sm:px-4 sm:pt-7">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-[12px] text-slate-500 dark:text-slate-400"
        >
          <Link
            to="/"
            title="DailyTools Hub Home"
            className="inline-flex items-center gap-1 font-medium text-brand-600 hover:underline dark:text-blue-400"
          >
            <Home size={13} /> Home
          </Link>
          <span>/</span>
          <Link to="/articles" title="All Guides" className="hover:underline">
            Guides
          </Link>
          <span>/</span>
          <b className="truncate font-semibold text-slate-800 dark:text-slate-200">
            {content.title}
          </b>
        </nav>

        <article className="mx-auto max-w-[760px]">
          <header className="mb-8 text-center">
            <div className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-blue-500/20 dark:text-blue-400">
              <BookOpen size={21} />
            </div>
            <div className="text-[11px] font-extrabold uppercase tracking-[1px] text-brand-600 dark:text-blue-400">
              {content.category.toUpperCase()} · {content.readTime.toUpperCase()}
            </div>
            <h1 className="my-3 text-[28px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[42px] dark:text-white">
              {content.title}
            </h1>
            <p className="text-[15px] leading-relaxed text-slate-600 sm:text-[16px] dark:text-slate-300">
              {content.description || content.excerpt}
            </p>
            <small className="mt-2 block text-[11.5px] text-slate-500 dark:text-slate-400">
              {content.updated
                ? `Updated ${new Date(`${content.updated}T00:00:00`).toLocaleDateString()}`
                : content.publishedAt
                  ? `Published ${new Date(content.publishedAt).toLocaleDateString()}`
                  : ''}
            </small>
          </header>

          {content.sections.map((section, index) => (
            <section className="my-7" key={section.heading}>
              <h2 className="mb-2.5 text-[20px] font-bold text-slate-900 sm:text-[22px] dark:text-white">
                {section.heading}
              </h2>
              <div className="space-y-3 text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px] dark:text-slate-300">
                {section.paragraphs.map((text, i) => (
                  <p key={`${i}-${text}`}>{text}</p>
                ))}
              </div>
              {index === 0 && (
                <div className="my-6">
                  <AdInArticle />
                </div>
              )}
            </section>
          ))}

          {content.related?.length > 0 && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-2.5 text-[16px] font-extrabold text-slate-900 dark:text-white">
                Try the related tools
              </h2>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {content.related.map(([name, path]) => (
                  <Link
                    to={path}
                    title={name}
                    key={path}
                    className="flex items-center justify-between py-2.5 text-[13.5px] font-semibold text-brand-600 hover:underline dark:text-blue-400"
                  >
                    <span>{name}</span>
                    <ArrowRight size={15} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </>
  );
}
