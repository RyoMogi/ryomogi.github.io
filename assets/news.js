/*
 * Homepage news manager.
 * Edit /data/news.json on GitHub (new-website branch); no HTML editing required.
 * A static three-item fallback remains in each page for resilience.
 */
(async function () {
  const section = document.querySelector('.home-news');
  if (!section) return;
  const container = section.querySelector('.section-head + div');
  if (!container) return;
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ja';
  try {
    const response = await fetch('/data/news.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('News file could not be loaded');
    const data = await response.json();
    if (!Array.isArray(data[lang])) throw new Error('Invalid news format');
    const entries = data[lang]
      .filter(x => x && typeof x.date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(x.date) &&
        typeof x.title === 'string' && x.title.trim())
      .sort((a,b) => b.date.localeCompare(a.date))
      .slice(0,5);
    if (!entries.length) return;
    const fragment = document.createDocumentFragment();
    for (const entry of entries) {
      const row = document.createElement('div');
      row.className = 'news-row';
      const date = document.createElement('span');
      date.className = 'news-date';
      date.textContent = entry.date.replace(/-/g,'.');
      const type = document.createElement('span');
      type.className = 'news-type';
      type.textContent = String(entry.type || '');
      const title = document.createElement('span');
      title.className = 'news-title';
      if (typeof entry.url === 'string' && /^https?:\/\//i.test(entry.url)) {
        const link = document.createElement('a');
        link.href = entry.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = entry.title;
        link.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:3px';
        title.appendChild(link);
      } else {
        title.textContent = entry.title;
      }
      row.append(date,type,title);
      fragment.appendChild(row);
    }
    container.replaceChildren(fragment);
  } catch (error) {
    // Preserve the static news items already included in the HTML.
    console.warn('Using embedded news as fallback:', error);
  }
})();
