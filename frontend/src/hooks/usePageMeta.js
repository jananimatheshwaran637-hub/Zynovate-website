import { useEffect } from 'react';

function setMeta(name, content) {
  let el = document.head.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute('content');
  el.setAttribute('content', content);
  return previous;
}

/**
 * Sets the document title and robots directive for a route and restores the previous
 * values on unmount. Used so admin/login/404 pages are never indexed while the public
 * homepage keeps the tags from index.html.
 */
export default function usePageMeta({ title, robots } = {}) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) document.title = title;
    const prevRobots = robots ? setMeta('robots', robots) : null;
    return () => {
      document.title = prevTitle;
      if (robots && prevRobots != null) setMeta('robots', prevRobots);
    };
  }, [title, robots]);
}
