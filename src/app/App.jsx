import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from '../features/home/HomePage.jsx';
import ToolPage from '../features/tools/ToolPage.jsx';
import ArticlePage from '../features/articles/PublicArticlePage.jsx';
import ArticlesIndexPage from '../features/articles/ArticlesIndexPage.jsx';
import { toolList, toolModeLinks } from '../features/tools/toolRegistry.js';
import { apiRequest } from '../services/api/client.js';
import { usePublicSettings } from '../services/api/usePublicSettings.js';
import LegalPage from '../features/legal/LegalPage.jsx';
import ContactPage from '../features/legal/ContactPage.jsx';
export default function App() {
  const { data: publicSettings } = usePublicSettings();
  const site = publicSettings?.site;
  const seo = publicSettings?.seo;
  const ga4Id = site?.ga4MeasurementId?.trim();
  const gscToken = site?.searchConsoleCode?.trim();

  useEffect(() => {
    if (!ga4Id) return;
    if (!document.querySelector(`script[data-dt-ga4="${ga4Id}"]`)) {
      const s1 = document.createElement('script');
      s1.async = true;
      s1.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
      s1.dataset.dtGa4 = ga4Id;
      document.head.appendChild(s1);

      const s2 = document.createElement('script');
      s2.dataset.dtGa4Init = ga4Id;
      s2.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4Id}');`;
      document.head.appendChild(s2);
    }
  }, [ga4Id]);

  useEffect(() => {
    if (!gscToken) return;
    let meta = document.querySelector('meta[name="google-site-verification"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'google-site-verification';
      document.head.appendChild(meta);
    }
    meta.content = gscToken;
  }, [gscToken]);

  useEffect(() => {
    const isStagingVercel =
      typeof window !== 'undefined' && window.location.hostname.endsWith('.vercel.app');
    let robots = document.querySelector('meta[name="robots"]');
    if (isStagingVercel || seo?.robotsAllowIndexing === false) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        document.head.appendChild(robots);
      }
      robots.content = 'noindex, nofollow, noarchive';
    } else if (seo && robots && robots.content.startsWith('noindex')) {
      robots.content = 'index, follow, max-image-preview:large, max-snippet:-1';
    }
  }, [seo]);

  return (
    <>
      {site?.maintenanceMode && (
        <div
          role="status"
          className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
        >
          {site.maintenanceMessage ||
            'Scheduled maintenance is in progress. Tools remain available.'}
        </div>
      )}
      <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        {toolList.map((tool) => (
          <Route key={tool.slug} path={`/tools/${tool.slug}`} element={<ToolRoute tool={tool} />} />
        ))}
        {toolModeLinks
          .filter((m) => m.slug !== m.parentSlug)
          .map((m) => {
            const parent = toolList.find((t) => t.slug === m.parentSlug);
            return (
              <Route
                key={m.key}
                path={`/tools/${m.slug}`}
                element={
                  <ToolRoute
                    tool={parent}
                    defaultMode={m.mode}
                    defaultFormat={m.defaultFormat}
                    defaultValues={m.defaultValues}
                    modeSlug={m.slug}
                    modeSeoTitle={m.seoTitle}
                    modeSeoDescription={m.seoDescription}
                  />
                }
              />
            );
          })}
        <Route path="/articles" element={<ArticlesIndexPage />} />
        <Route path="/articles/:slug" element={<ArticlePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/:slug" element={<LegalPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
    </>
  );
}
function ToolRoute({
  tool,
  defaultMode,
  defaultFormat,
  defaultValues,
  modeSlug,
  modeSeoTitle,
  modeSeoDescription,
}) {
  const { data } = useQuery({
    queryKey: ['tools', 'public'],
    queryFn: () => apiRequest('/tools?limit=100'),
    retry: false,
    staleTime: 300000,
  });
  const items = data?.items || [];
  if (data?.pagination?.total > 0 && !items.some((item) => item.slug === tool.slug))
    return (
      <div className="container tool-page">
        <h1>This tool is currently unavailable</h1>
        <p>Browse the current tool directory to find another utility.</p>
        <a className="button" href="/#tools">
          Browse tools
        </a>
      </div>
    );
  const record = items.find((item) => item.slug === tool.slug);
  return (
    <ToolPage
      key={tool.slug}
      defaultMode={defaultMode}
      defaultFormat={defaultFormat}
      defaultValues={defaultValues}
      modeSlug={modeSlug}
      modeSeoTitle={modeSeoTitle}
      modeSeoDescription={modeSeoDescription}
      tool={
        record
          ? {
              ...tool,
              name: record.name,
              description: record.description,
              seo: record.seo?.description || tool.seo,
            }
          : tool
      }
    />
  );
}
