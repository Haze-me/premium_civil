import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { site } from '../data/site';

const set = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value);

export const HOME_TITLE = 'Apex Engineering & Construction | Civil Engineering & Infrastructure';
export const HOME_DESCRIPTION =
  'Discover professional civil engineering, structural engineering, construction and infrastructure development solutions.';

/** Per-page title, description and canonical address. */
export function usePageMeta({ title, description = HOME_DESCRIPTION, noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | Apex Engineering & Construction` : HOME_TITLE;
    const url = `${site.url}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
    document.title = fullTitle;
    set('meta[name="description"]', 'content', description);
    set('link[rel="canonical"]', 'href', url);
    set('meta[property="og:url"]', 'content', url);
    set('meta[property="og:title"]', 'content', fullTitle);
    set('meta[property="og:description"]', 'content', description);
    set('meta[name="twitter:title"]', 'content', fullTitle);
    set('meta[name="twitter:description"]', 'content', description);

    if (!noindex) return undefined;
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [title, description, noindex, pathname]);
}
