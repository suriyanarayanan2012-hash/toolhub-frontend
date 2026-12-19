import { useEffect } from 'react';

export default function Seo({ title, description, keywords, path, structuredData }) {
  useEffect(() => {
    document.title = title;
    const set = (selector, attr, value, keyName, keyValue) => {
      if (!value) return;
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(keyName, keyValue);
        document.head.append(el);
      }
      el.setAttribute(attr, value);
    };

    const canonicalUrl = `${location.origin}${path}`;
    const keywordsStr = Array.isArray(keywords) ? keywords.join(', ') : keywords;

    set('meta[name="description"]', 'content', description, 'name', 'description');
    set('meta[name="keywords"]', 'content', keywordsStr, 'name', 'keywords');
    set('meta[name="author"]', 'content', 'DailyTools Hub', 'name', 'author');
    set('meta[name="publisher"]', 'content', 'DailyTools Hub', 'name', 'publisher');
    const existingRobots = document.head.querySelector('meta[name="robots"]');
    if (!existingRobots) {
      set(
        'meta[name="robots"]',
        'content',
        'index, follow, max-image-preview:large, max-snippet:-1',
        'name',
        'robots',
      );
    }
    set('meta[property="og:title"]', 'content', title, 'property', 'og:title');
    set('meta[property="og:description"]', 'content', description, 'property', 'og:description');
    set('meta[property="og:url"]', 'content', canonicalUrl, 'property', 'og:url');
    set('meta[property="og:type"]', 'content', 'website', 'property', 'og:type');
    set('meta[name="twitter:title"]', 'content', title, 'name', 'twitter:title');
    set('meta[name="twitter:description"]', 'content', description, 'name', 'twitter:description');

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.append(link);
    }
    link.href = canonicalUrl;

    const id = 'dailytools-structured-data';
    document.getElementById(id)?.remove();
    if (structuredData) {
      const script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.append(script);
    }
    return () => document.getElementById(id)?.remove();
  }, [title, description, keywords, path, structuredData]);
  return null;
}
