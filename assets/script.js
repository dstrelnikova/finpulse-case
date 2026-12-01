(() => {
  const nav = document.querySelector('.nav-links');
  const links = [...(nav?.querySelectorAll('a[href^="#"]') ?? [])];
  const homeLink = document.querySelector('.nav-home');
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter((section) => section instanceof HTMLElement);
  const progress = document.querySelector('.read-progress i');

  const setCurrent = (id) => {
    for (const link of links) {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const updatePosition = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progress) progress.style.width = `${ratio * 100}%`;

    const activationLine = (document.querySelector('.case-nav')?.getBoundingClientRect().bottom ?? 0) + 56;
    const active = sections.filter((section) => section.getBoundingClientRect().top <= activationLine).at(-1);
    if (active) {
      setCurrent(active.id);
      homeLink?.removeAttribute('aria-current');
    } else {
      links.forEach((link) => link.removeAttribute('aria-current'));
      homeLink?.setAttribute('aria-current', 'location');
    }
  };

  window.addEventListener('scroll', updatePosition, { passive: true });
  window.addEventListener('resize', updatePosition);
  window.addEventListener('hashchange', updatePosition);
  for (const link of links) link.addEventListener('click', () => setCurrent(link.hash.slice(1)));
  updatePosition();

  const scriptUrl = new URL(document.currentScript.src, window.location.href);
  const manifestUrl = new URL('./screenshots/manifest.json', scriptUrl);
  const validImageName = (name) => typeof name === 'string' && /^[a-z0-9_-]+\.(webp|png)$/i.test(name);
  const availableImageUrl = async (name) => {
    if (!validImageName(name)) return null;
    const url = new URL(`./screenshots/${name}`, manifestUrl);
    try {
      const response = await fetch(url, { method: 'HEAD', cache: 'no-store' });
      return response.ok ? url.href : null;
    } catch {
      return null;
    }
  };
  const loadScreenshotManifest = async () => {
    try {
      const response = await fetch(manifestUrl, { cache: 'no-store' });
      if (!response.ok) return;
      const manifest = await response.json();
      const heroName = manifest?.hero;
      const heroUrl = await availableImageUrl(heroName);
      if (heroUrl) {
        const hero = document.querySelector('#hero-visual');
        if (hero) {
          const image = document.createElement('img');
          image.className = 'hero-screenshot';
          image.src = heroUrl;
          image.alt = 'Экран FinPulse: пользовательский сценарий';
          hero.replaceChildren(image);
        }
      }
      const gallery = manifest?.gallery && typeof manifest.gallery === 'object' ? manifest.gallery : {};
      for (const card of document.querySelectorAll('.experience-card[data-screenshot]')) {
        const slot = card.dataset.screenshot;
        const imageUrl = await availableImageUrl(gallery[slot]);
        if (!imageUrl) continue;
        const image = document.createElement('img');
        image.className = 'screen-image';
        image.src = imageUrl;
        image.alt = `Экран FinPulse: ${card.querySelector('h4')?.textContent?.trim() ?? slot}`;
        image.loading = 'lazy';
        const link = document.createElement('a');
        link.className = 'screen-link';
        link.href = imageUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', `${image.alt}; открыть изображение полностью`);
        link.append(image);
        const figure = document.createElement('figure');
        figure.className = 'screen-figure';
        figure.append(link);
        const caption = document.createElement('figcaption');
        caption.textContent = 'Открыть изображение в полном размере';
        figure.append(caption);
        card.append(figure);
        card.hidden = false;
      }
    } catch {
      // Text-only scenario cards remain useful if the optional local manifest is unavailable.
    }
  };
  void loadScreenshotManifest();
})();
