/* ============================================================
   小煌鸭的小站 · 交互脚本
   - 深浅色切换（localStorage + prefers-color-scheme）
   - 移动端导航
   - 首页打字机轮播
   - 站内全文搜索（/search.json）
   - 鼠标粒子特效（Canvas，可开关）
   - 代码块一键复制
   - 回到顶部
   - 博客列表前端筛选
   - Giscus 懒加载与主题同步
   ============================================================ */

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. 主题切换 ---------- */

const themeButtons = Array.from(
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'),
);
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function readStoredTheme(): string | null {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function updateGiscusTheme(theme: string): void {
  const giscusTheme = theme === 'dark' ? 'dark' : 'light';
  document
    .querySelectorAll<HTMLIFrameElement>('iframe.giscus-frame')
    .forEach((frame) => {
      frame.contentWindow?.postMessage(
        { giscus: { setConfig: { theme: giscusTheme } } },
        'https://giscus.app',
      );
    });
}

function applyTheme(theme: 'light' | 'dark', persist: boolean): void {
  root.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* 忽略存储失败（隐私模式等） */
    }
  }
  const isDark = theme === 'dark';
  themeButtons.forEach((button) => {
    button.setAttribute('aria-label', isDark ? '切换到亮色模式' : '切换到暗色模式');
    button.setAttribute('title', isDark ? '切换到亮色模式' : '切换到暗色模式');
    button.setAttribute('aria-pressed', String(isDark));
  });
  updateGiscusTheme(theme);
}

const initialTheme =
  readStoredTheme() === 'dark' || readStoredTheme() === 'light'
    ? (readStoredTheme() as 'light' | 'dark')
    : systemDark.matches
      ? 'dark'
      : 'light';
applyTheme(initialTheme, false);

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  });
});

systemDark.addEventListener('change', (event) => {
  if (readStoredTheme() === null) {
    applyTheme(event.matches ? 'dark' : 'light', false);
  }
});

/* ---------- 2. 移动端导航 ---------- */

const header = document.querySelector<HTMLElement>('[data-site-header]');
const navToggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const navDropItems = Array.from(
  document.querySelectorAll<HTMLElement>('.nav-item--has-children'),
);

function closeNavDrops(except?: HTMLElement): void {
  navDropItems.forEach((item) => {
    if (item === except) return;
    item.dataset.open = 'false';
    item
      .querySelector<HTMLButtonElement>('[data-nav-drop-toggle]')
      ?.setAttribute('aria-expanded', 'false');
  });
}

function setNavOpen(open: boolean): void {
  if (!header || !navToggle) return;
  header.dataset.navOpen = String(open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  if (!open) closeNavDrops();
}

navToggle?.addEventListener('click', () => {
  const open = header?.dataset.navOpen === 'true';
  setNavOpen(!open);
});

navDropItems.forEach((item) => {
  const button = item.querySelector<HTMLButtonElement>('[data-nav-drop-toggle]');
  button?.addEventListener('click', (event) => {
    event.stopPropagation();
    const open = item.dataset.open === 'true';
    closeNavDrops(item);
    item.dataset.open = String(!open);
    button.setAttribute('aria-expanded', String(!open));
  });
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    setNavOpen(false);
    closeNavDrops();
  });
});

document.addEventListener('click', (event) => {
  if (!header) return;
  const target = event.target as Node;
  if (!header.contains(target)) {
    closeNavDrops();
    if (header.dataset.navOpen === 'true') setNavOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (header?.dataset.navOpen === 'true') {
    setNavOpen(false);
    navToggle?.focus();
  } else if (navDropItems.some((item) => item.dataset.open === 'true')) {
    closeNavDrops();
  }
});

/* ---------- 3. 首页打字机 ---------- */

const typeLine = document.querySelector<HTMLElement>('[data-typewriter]');

if (typeLine) {
  let phrases: string[] = [];
  try {
    phrases = JSON.parse(typeLine.dataset.phrases ?? '[]') as string[];
  } catch {
    phrases = [];
  }

  if (phrases.length > 0) {
    if (reduceMotion) {
      typeLine.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const tick = (): void => {
        const phrase = phrases[phraseIndex] ?? '';
        if (!deleting) {
          charIndex++;
          typeLine.textContent = phrase.slice(0, charIndex);
          if (charIndex >= phrase.length) {
            deleting = true;
            window.setTimeout(tick, 2200);
            return;
          }
          window.setTimeout(tick, 95);
        } else {
          charIndex--;
          typeLine.textContent = phrase.slice(0, Math.max(charIndex, 0));
          if (charIndex <= 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            window.setTimeout(tick, 420);
            return;
          }
          window.setTimeout(tick, 42);
        }
      };

      typeLine.textContent = '';
      window.setTimeout(tick, 620);
    }
  }
}

/* ---------- 4. 站内搜索 ---------- */

interface SearchEntry {
  title: string;
  url: string;
  description: string;
  tags: string[];
  category: string;
  date: string;
  content: string;
}

const searchDialog = document.querySelector<HTMLDialogElement>('[data-search-dialog]');
const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
const searchResults = document.querySelector<HTMLElement>('[data-search-results]');

const SEARCH_HINT_HTML = `
  <p class="search-hint">
    输入关键词开始搜索，比如「建站」「Astro」<br />
    <span class="kbd">/</span> 或 <span class="kbd">Ctrl</span> +
    <span class="kbd">K</span> 快速打开
  </p>
`;

let searchIndex: SearchEntry[] | null = null;
let searchLoading: Promise<SearchEntry[]> | null = null;
let searchResultsList: HTMLAnchorElement[] = [];
let selectedResult = -1;

function loadSearchIndex(): Promise<SearchEntry[]> {
  if (searchIndex) return Promise.resolve(searchIndex);
  if (!searchLoading) {
    searchLoading = fetch('/search.json')
      .then((response) => (response.ok ? (response.json() as Promise<SearchEntry[]>) : []))
      .catch(() => [])
      .then((data) => {
        searchIndex = Array.isArray(data) ? data : [];
        return searchIndex;
      });
  }
  return searchLoading;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function appendHighlighted(parent: HTMLElement, text: string, tokens: string[]): void {
  if (tokens.length === 0) {
    parent.textContent = text;
    return;
  }
  const tokenSet = new Set(tokens);
  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'gi');
  for (const part of text.split(pattern)) {
    if (!part) continue;
    if (tokenSet.has(part.toLowerCase())) {
      const mark = document.createElement('mark');
      mark.textContent = part;
      parent.appendChild(mark);
    } else {
      parent.appendChild(document.createTextNode(part));
    }
  }
}

function makeExcerpt(entry: SearchEntry, tokens: string[]): string {
  const plain = entry.content.replace(/\s+/g, ' ').trim();
  const lower = plain.toLowerCase();
  let first = -1;
  for (const token of tokens) {
    const index = lower.indexOf(token);
    if (index !== -1 && (first === -1 || index < first)) first = index;
  }
  if (first === -1) {
    const fallback = entry.description || plain.slice(0, 120);
    return fallback.length > 130 ? `${fallback.slice(0, 130)}…` : fallback;
  }
  let excerpt = plain.slice(Math.max(0, first - 36), first + 96);
  if (first > 36) excerpt = `…${excerpt}`;
  if (first + 96 < plain.length) excerpt = `${excerpt}…`;
  return excerpt;
}

function updateSelectedResult(nextIndex: number): void {
  if (searchResultsList.length === 0) return;
  selectedResult = (nextIndex + searchResultsList.length) % searchResultsList.length;
  searchResultsList.forEach((item, index) => {
    item.classList.toggle('is-selected', index === selectedResult);
  });
  searchResultsList[selectedResult]?.scrollIntoView({ block: 'nearest' });
}

function renderSearch(rawQuery: string): void {
  if (!searchResults) return;
  const query = rawQuery.trim().toLowerCase();
  searchResults.replaceChildren();
  searchResultsList = [];
  selectedResult = -1;

  if (!query) {
    searchResults.innerHTML = SEARCH_HINT_HTML;
    return;
  }

  const tokens = Array.from(new Set(query.split(/\s+/).filter(Boolean)));
  const entries = searchIndex ?? [];
  const matches = entries
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const description = entry.description.toLowerCase();
      const tags = entry.tags.join(' ').toLowerCase();
      const category = entry.category.toLowerCase();
      const content = entry.content.toLowerCase();
      const haystack = `${title} ${description} ${tags} ${category} ${content}`;
      if (!tokens.every((token) => haystack.includes(token))) return null;
      let score = 0;
      for (const token of tokens) {
        if (title.includes(token)) score += 6;
        if (tags.includes(token)) score += 4;
        if (description.includes(token)) score += 3;
        if (category.includes(token)) score += 2;
        if (content.includes(token)) score += 1;
      }
      return { entry, score };
    })
    .filter((item): item is { entry: SearchEntry; score: number } => item !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  if (matches.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'search-hint';
    empty.textContent = `没有找到和「${rawQuery.trim()}」有关的文章，换个关键词试试吧 🦆`;
    searchResults.appendChild(empty);
    return;
  }

  for (const { entry } of matches) {
    const link = document.createElement('a');
    link.className = 'search-result';
    link.href = entry.url;

    const title = document.createElement('div');
    title.className = 'search-result-title';
    appendHighlighted(title, entry.title, tokens);
    const tag = document.createElement('span');
    tag.className = 'sr-tag';
    tag.textContent = entry.category;
    title.appendChild(tag);

    const meta = document.createElement('div');
    meta.className = 'search-result-meta';
    meta.textContent = `${entry.date}${entry.tags.length ? ` · ${entry.tags.map((tag) => `#${tag}`).join(' ')}` : ''}`;

    const excerpt = document.createElement('p');
    excerpt.className = 'search-result-excerpt';
    appendHighlighted(excerpt, makeExcerpt(entry, tokens), tokens);

    link.append(title, meta, excerpt);
    searchResults.appendChild(link);
    searchResultsList.push(link);
  }
}

function openSearch(): void {
  if (!searchDialog) return;
  if (typeof searchDialog.showModal === 'function') {
    if (!searchDialog.open) searchDialog.showModal();
  } else {
    searchDialog.setAttribute('open', '');
  }
  loadSearchIndex().then(() => {
    if (searchInput?.value.trim()) renderSearch(searchInput.value);
  });
  window.setTimeout(() => searchInput?.focus(), 40);
}

function closeSearch(): void {
  if (!searchDialog) return;
  if (typeof searchDialog.close === 'function') {
    searchDialog.close();
  } else {
    searchDialog.removeAttribute('open');
  }
}

document.querySelectorAll('[data-search-open]').forEach((trigger) => {
  trigger.addEventListener('click', openSearch);
});

document.querySelectorAll('[data-search-close]').forEach((button) => {
  button.addEventListener('click', closeSearch);
});

searchDialog?.addEventListener('click', (event) => {
  if (event.target === searchDialog) closeSearch();
});

searchInput?.addEventListener('input', () => {
  if (searchIndex) {
    renderSearch(searchInput.value);
  } else {
    loadSearchIndex().then(() => renderSearch(searchInput.value));
  }
});

searchInput?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    updateSelectedResult(selectedResult + 1);
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    updateSelectedResult(selectedResult - 1);
  } else if (event.key === 'Enter') {
    event.preventDefault();
    const target = searchResultsList[selectedResult] ?? searchResultsList[0];
    if (target) window.location.href = target.href;
  }
});

document.addEventListener('keydown', (event) => {
  const target = event.target as HTMLElement | null;
  const isTyping =
    !!target &&
    (target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT' ||
      target.isContentEditable);

  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearch();
    return;
  }

  if (event.key === '/' && !isTyping && searchDialog && !searchDialog.open) {
    event.preventDefault();
    openSearch();
  }
});

/* ---------- 5. 鼠标粒子特效 ---------- */

const fxCanvas = document.getElementById('fx-canvas') as HTMLCanvasElement | null;
const fxToggle = document.querySelector<HTMLButtonElement>('[data-effects-toggle]');
const finePointer = window.matchMedia('(pointer: fine)').matches;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
}

let effectsEnabled: boolean;
try {
  const storedEffect = localStorage.getItem('effects');
  if (storedEffect === 'on') effectsEnabled = true;
  else if (storedEffect === 'off') effectsEnabled = false;
  else effectsEnabled = finePointer && !reduceMotion;
} catch {
  effectsEnabled = finePointer && !reduceMotion;
}

const fxContext = fxCanvas ? fxCanvas.getContext('2d') : null;
const fxColors = ['#ffd166', '#ff9f43', '#f2b53c', '#ffe8a3', '#ffc27a'];
let particles: Particle[] = [];
let animationId = 0;
let lastSpawnAt = 0;

function sizeFxCanvas(): void {
  if (!fxCanvas || !fxContext) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  fxCanvas.width = Math.floor(window.innerWidth * ratio);
  fxCanvas.height = Math.floor(window.innerHeight * ratio);
  fxCanvas.style.width = `${window.innerWidth}px`;
  fxCanvas.style.height = `${window.innerHeight}px`;
  fxContext.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawParticle(context: CanvasRenderingContext2D, particle: Particle): void {
  context.save();
  context.translate(particle.x, particle.y);
  context.rotate(particle.rotation);
  context.globalAlpha = Math.max(particle.life / particle.maxLife, 0) * 0.9;
  context.fillStyle = particle.color;
  context.beginPath();
  const points = 8;
  for (let index = 0; index < points; index++) {
    const radius = index % 2 === 0 ? particle.size : particle.size * 0.36;
    const angle = (Math.PI * 2 * index) / points;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (index === 0) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  context.closePath();
  context.fill();
  context.restore();
}

function animateFx(): void {
  if (!fxCanvas || !fxContext) return;
  fxContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((particle) => {
    particle.life -= 1;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.03;
    particle.vx *= 0.99;
    particle.rotation += particle.rotationSpeed;
    if (particle.life > 0) {
      drawParticle(fxContext, particle);
      return true;
    }
    return false;
  });
  if (particles.length > 0) {
    animationId = window.requestAnimationFrame(animateFx);
  } else {
    animationId = 0;
    fxContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

function spawnParticles(x: number, y: number): void {
  if (!fxCanvas || !fxContext || !effectsEnabled) return;
  const now = performance.now();
  if (now - lastSpawnAt < 30) return;
  lastSpawnAt = now;
  if (particles.length > 44) particles.splice(0, particles.length - 44);
  for (let index = 0; index < 2; index++) {
    const maxLife = 34 + Math.random() * 28;
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 1.7,
      vy: -Math.random() * 1.3 + 0.1,
      life: maxLife,
      maxLife,
      size: 2.6 + Math.random() * 4.2,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - 0.5) * 0.16,
      color: fxColors[Math.floor(Math.random() * fxColors.length)] ?? '#ffd166',
    });
  }
  if (!animationId) animationId = window.requestAnimationFrame(animateFx);
}

function syncFxButton(): void {
  if (!fxToggle) return;
  fxToggle.setAttribute('aria-pressed', String(effectsEnabled));
  fxToggle.setAttribute('aria-label', effectsEnabled ? '关闭鼠标粒子特效' : '打开鼠标粒子特效');
  fxToggle.setAttribute('title', effectsEnabled ? '鼠标粒子特效：开' : '鼠标粒子特效：关');
}

if (fxCanvas && fxContext) {
  sizeFxCanvas();
  syncFxButton();

  window.addEventListener('resize', () => {
    sizeFxCanvas();
    if (!effectsEnabled) fxContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  });

  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      spawnParticles(event.clientX, event.clientY);
    },
    { passive: true },
  );

  fxToggle?.addEventListener('click', () => {
    effectsEnabled = !effectsEnabled;
    try {
      localStorage.setItem('effects', effectsEnabled ? 'on' : 'off');
    } catch {
      /* 忽略 */
    }
    if (!effectsEnabled) {
      particles = [];
      if (animationId) window.cancelAnimationFrame(animationId);
      animationId = 0;
      fxContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    syncFxButton();
  });
}

/* ---------- 6. 代码块一键复制 ---------- */

document.querySelectorAll<HTMLPreElement>('.prose pre').forEach((pre) => {
  const code = pre.querySelector('code');
  if (!code) return;
  pre.classList.add('has-copybar');

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'code-copy';
  button.textContent = '复制';
  button.setAttribute('aria-label', '复制代码');

  let resetTimer = 0;
  button.addEventListener('click', async () => {
    const text = code.innerText ?? code.textContent ?? '';
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        textarea.remove();
      } catch {
        copied = false;
      }
    }
    button.textContent = copied ? '已复制 ✓' : '复制失败';
    button.classList.toggle('is-copied', copied);
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      button.textContent = '复制';
      button.classList.remove('is-copied');
    }, 1600);
  });

  pre.appendChild(button);
});

/* ---------- 7. 回到顶部 ---------- */

const toTopButton = document.querySelector<HTMLButtonElement>('[data-to-top]');

function updateToTopVisibility(): void {
  toTopButton?.classList.toggle('is-visible', window.scrollY > 460);
}

if (toTopButton) {
  updateToTopVisibility();
  window.addEventListener('scroll', updateToTopVisibility, { passive: true });
  toTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
}

/* ---------- 8. 博客列表筛选 ---------- */

const filterRoot = document.querySelector<HTMLElement>('[data-blog-filter]');

if (filterRoot) {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-post-item]'));
  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter-chip]'));
  const filterInput = document.querySelector<HTMLInputElement>('[data-filter-input]');
  const emptyState = document.querySelector<HTMLElement>('[data-filter-empty]');
  let activeCategory = 'all';

  const applyFilter = (): void => {
    const query = (filterInput?.value ?? '').trim().toLowerCase();
    let visible = 0;
    for (const card of cards) {
      const category = card.dataset.category ?? '';
      const text = (
        card.dataset.filterText ??
        card.textContent ??
        ''
      ).toLowerCase();
      const matchCategory = activeCategory === 'all' || category === activeCategory;
      const matchText = query === '' || text.includes(query);
      const show = matchCategory && matchText;
      card.hidden = !show;
      if (show) visible++;
    }
    if (emptyState) emptyState.hidden = visible > 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCategory = chip.dataset.filterChip ?? 'all';
      chips.forEach((item) => item.classList.toggle('is-active', item === chip));
      chip.setAttribute('aria-pressed', 'true');
      chips.forEach((item) => {
        if (item !== chip) item.setAttribute('aria-pressed', 'false');
      });
      applyFilter();
    });
  });

  filterInput?.addEventListener('input', applyFilter);
  applyFilter();
}

/* ---------- 9. Giscus 懒加载 ---------- */

document.querySelectorAll<HTMLElement>('[data-giscus]').forEach((mount) => {
  const script = document.createElement('script');
  script.src = 'https://giscus.app/client.js';
  script.async = true;
  script.crossOrigin = 'anonymous';

  const attributes: Record<string, string | undefined> = {
    'data-repo': mount.dataset.repo,
    'data-repo-id': mount.dataset.repoId,
    'data-category': mount.dataset.category,
    'data-category-id': mount.dataset.categoryId,
    'data-mapping': mount.dataset.mapping ?? 'pathname',
    'data-strict': mount.dataset.strict ?? '0',
    'data-reactions-enabled': mount.dataset.reactionsEnabled ?? '1',
    'data-emit-metadata': '0',
    'data-input-position': mount.dataset.inputPosition ?? 'top',
    'data-theme': root.dataset.theme === 'dark' ? 'dark' : 'light',
    'data-lang': mount.dataset.lang ?? 'zh-CN',
  };

  if (mount.dataset.term) attributes['data-term'] = mount.dataset.term;

  for (const [key, value] of Object.entries(attributes)) {
    if (value) script.setAttribute(key, value);
  }

  mount.appendChild(script);
});
