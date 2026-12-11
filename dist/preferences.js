(() => {
  const root = document.documentElement;
  const labels = new Map(englishLabels.trim().split('\n').map(line => line.split('|')));
  const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const phrases = [...labels.keys()].sort((a, b) => b.length - a.length);
  const match = new RegExp(
    '(?<![\\u0600-\\u06ff\\u200c])(?:' + phrases.map(escapeRegex).join('|') +
    ')(?![\\u0600-\\u06ff\\u200c])', 'gu'
  );
  const attributes = ['aria-label', 'title', 'placeholder'];
  const originals = new WeakMap();

  function read(key, fallback) {
    try { return localStorage.getItem('rackform.' + key) || fallback; }
    catch { return fallback; }
  }

  function remember(key, value) {
    try { localStorage.setItem('rackform.' + key, value); }
    catch { /* Preferences still work for this session. */ }
  }

  let lang = read('language', 'fa') === 'en' ? 'en' : 'fa';
  let theme = read('theme', 'dark') === 'light' ? 'light' : 'dark';
  function translate(node, key, value, set) {
    const saved = originals.get(node) || {};
    const source = saved[key]?.rendered === value ? saved[key].source : value;
    if (!source) return;
    const rendered = lang === 'en'
      ? source
        .replace(/زمان B حدود ([\d.]+)٪ (کمتر|بیشتر) از A است/g,
          (_, percent, change) => `Scenario B takes about ${percent}% ${change === 'کمتر' ? 'less' : 'more'} time than A`)
        .replace(match, phrase => labels.get(phrase))
        .replace(/[۰-۹]/g, digit => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)).replace(/،/g, ',').replace(/؟/g, '?').replace(/٪/g, '%')
      : source;
    saved[key] = { source, rendered };
    originals.set(node, saved);
    if (rendered !== value) set(rendered);
  }

  function localize(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement?.closest('style, script, textarea, #preferences')) return;
      translate(node, 'text', node.data, value => { node.data = value; });
    } else if (node.nodeType === Node.ELEMENT_NODE && !node.closest('style, script, textarea, #preferences')) {
      for (const attr of attributes) {
        translate(node, attr, node.getAttribute(attr), value => node.setAttribute(attr, value));
      }
      for (const child of node.childNodes) localize(child);
    }
  }

  const languageButton = document.querySelector('#languageChoice');
  const themeButton = document.querySelector('#themeChoice');
  function applyPreferences() {
    root.lang = lang;
    root.dataset.theme = theme;
    document.title = lang === 'en' ? 'Rackform — Server Room Simulator' : 'Rackform — شبیه‌ساز اتاق سرور';
    document.querySelector('[name=theme-color]').content = theme === 'light' ? '#f5f8fa' : '#11161b';
    languageButton.textContent = lang === 'en' ? 'فارسی' : 'EN';
    languageButton.title = lang === 'en' ? 'تغییر زبان به فارسی' : 'Switch to English';
    themeButton.textContent = theme === 'dark' ? '☀' : '☾';
    themeButton.title = lang === 'fa'
      ? (theme === 'dark' ? 'حالت روشن' : 'حالت تیره')
      : (theme === 'dark' ? 'Light mode' : 'Dark mode');
    for (const button of [languageButton, themeButton]) button.setAttribute('aria-label', button.title);
    localize(document.body);
  }

  languageButton.addEventListener('click', () => {
    lang = lang === 'fa' ? 'en' : 'fa';
    remember('language', lang);
    applyPreferences();
  });
  themeButton.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    remember('theme', theme);
    applyPreferences();
  });

  applyPreferences();
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'childList') for (const child of record.addedNodes) localize(child);
      else if (record.type === 'attributes') {
        const node = record.target;
        if (!node.closest('#preferences')) {
          const attr = record.attributeName;
          translate(node, attr, node.getAttribute(attr), value => node.setAttribute(attr, value));
        }
      } else localize(record.target);
    }
  });
  observer.observe(document.body, {subtree: true, childList: true, characterData: true,
    attributes: true, attributeFilter: attributes});
})();
