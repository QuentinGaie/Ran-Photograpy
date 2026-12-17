(() => {
  // Le français est écrit dans index.html : on le mémorise avant toute traduction.
  // Pour ajouter un texte : data-i18n="ma.cle" dans le HTML, puis la même clé ci-dessous.
  const LANGS = { fr: 'fr', en: 'en', zh: 'zh-Hans' };

  const T = {
    en: {
      title: 'Ran, portrait, fashion and brand photographer in Paris',
      description: 'Portfolio of Ran, a photographer in Paris: portrait, brand advertising, marketing, fashion and personal stories.',
      'nav.label': 'Main navigation',
      'nav.menu': 'Menu',
      'nav.portfolio': 'Portfolio',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'lang.group': 'Language',
      'hero.tagline': 'Fashion, portrait and style',
      'about.title': 'About',
      'about.bio': "I'm Ran, a photographer based in Paris. I work in portrait, brand advertising and marketing, with a taste for fashion, travel and personal stories. Welcome to my portfolio.",
      'info.based': 'Based in',
      'info.place': 'Paris, France',
      'info.email': 'Email',
      'info.profile': 'My profile',
      statement: 'I passed the pictures around of all the years that we stood there on the sidelines wishing for right now.',
      'portfolio.title': 'Portfolio',
      'contact.title': 'A project, a shoot, a collaboration?',
      'lb.label': 'Photo viewer',
      'lb.close': 'Close',
      'lb.prev': 'Previous photo',
      'lb.next': 'Next photo'
    },
    zh: {
      title: 'Ran｜巴黎人像、时尚与品牌摄影师',
      description: 'Ran 的作品集：巴黎摄影师，擅长人像、品牌广告、营销、时尚与个人故事。',
      'nav.label': '主导航',
      'nav.menu': '菜单',
      'nav.portfolio': '作品集',
      'nav.about': '关于我',
      'nav.contact': '联系',
      'lang.group': '语言',
      'hero.tagline': '时尚、人像与风格',
      'about.title': '关于我',
      'about.bio': '我是 Ran，常驻巴黎的摄影师，专注于人像、品牌广告与营销摄影，也热爱时尚、旅行和个人故事。欢迎浏览我的作品集。',
      'info.based': '所在地',
      'info.place': '法国巴黎',
      'info.email': '邮箱',
      'info.profile': '我的主页',
      statement: 'I passed the pictures around of all the years that we stood there on the sidelines wishing for right now.',
      'portfolio.title': '作品集',
      'contact.title': '有项目、拍摄或合作想法吗？',
      'lb.label': '照片查看器',
      'lb.close': '关闭',
      'lb.prev': '上一张照片',
      'lb.next': '下一张照片'
    }
  };

  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')];
  const description = document.querySelector('meta[name="description"]');
  const pairs = (node) => node.dataset.i18nAttr.split(';').map((p) => p.split(':'));

  const FR = { title: document.title, description: description.getAttribute('content') };
  textNodes.forEach((n) => { FR[n.dataset.i18n] = n.textContent; });
  attrNodes.forEach((n) => pairs(n).forEach(([attr, key]) => { FR[key] = n.getAttribute(attr); }));

  const t = (lang, key) => ((lang === 'fr' ? FR : T[lang]) || {})[key] ?? FR[key];

  const setLang = (lang, remember) => {
    document.documentElement.lang = LANGS[lang];
    textNodes.forEach((n) => { n.textContent = t(lang, n.dataset.i18n); });
    attrNodes.forEach((n) => pairs(n).forEach(([attr, key]) => n.setAttribute(attr, t(lang, key))));
    document.title = t(lang, 'title');
    description.setAttribute('content', t(lang, 'description'));
    document.querySelectorAll('.lang-switch button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    if (remember) { try { localStorage.setItem('lang', lang); } catch (e) { /* stockage indisponible */ } }
  };

  // Priorité : lien ?lang=en, puis dernier choix du visiteur, sinon français
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* stockage indisponible */ }
  const asked = new URLSearchParams(window.location.search).get('lang');
  const start = LANGS[asked] ? asked : (LANGS[saved] ? saved : 'fr');
  if (start !== 'fr') setLang(start, false);

  document.querySelector('.lang-switch').addEventListener('click', (e) => {
    const button = e.target.closest('button[data-lang]');
    if (button) setLang(button.dataset.lang, true);
  });
})();
