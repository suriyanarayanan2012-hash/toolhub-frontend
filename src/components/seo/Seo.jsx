import { useEffect } from 'react';
export default function Seo({ title, description, path, structuredData }) {
  useEffect(() => {
    document.title = title;
    const set = (selector, attr, value, keyName, keyValue) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(keyName, keyValue);
        document.head.append(el);
      }
      el.setAttribute(attr, value);
    };
    set('meta[name="description"]', 'content', description, 'name', 'description');
    set('meta[property="og:title"]', 'content', title, 'property', 'og:title');
    set('meta[property="og:description"]', 'content', description, 'property', 'og:description');
    set('meta[property="og:type"]', 'content', 'website', 'property', 'og:type');
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.append(link);
    }
    link.href = `${location.origin}${path}`;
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
  }, [title, description, path, structuredData]);
  return null;
}
