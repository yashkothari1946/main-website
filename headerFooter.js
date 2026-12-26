(function initGlobalBoot() {
  try {
    const theme = localStorage.getItem('vybtek-theme') === 'dark' ? 'dark' : 'light';
    const lang = localStorage.getItem('vybtek-lang') || 'en';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  } catch (_) {}

  if (typeof document !== 'undefined' && !document.querySelector('script[src*="/global.js"]') && !window.VybtekGlobal) {
    const gs = document.createElement('script');
    gs.src = '/global.js';
    gs.defer = true;
    document.head.appendChild(gs);
  }
})();

window.__ENV__ = {
  NEXT_PUBLIC_API_URL: (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? 'http://localhost:7001'
    : 'https://api.vybtek.com'
};
window.VYBTEK_API = window.__ENV__.NEXT_PUBLIC_API_URL + '/api/vybtek';

window.vybtekTrack = function (eventName, params) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...(params || {}) });
};

function normalizePathKey(hrefOrPath) {
  if (!hrefOrPath) return '/';
  const cleaned = hrefOrPath
    .split('#')[0]
    .split('?')[0]
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/\.html$/i, '');
  if (!cleaned || cleaned === '/index' || cleaned === 'index') return '/';
  return cleaned.startsWith('/') ? cleaned.replace(/\/+$/, '') || '/' : '/' + cleaned.replace(/^\/+/, '');
}

const SEGMENT_HUB_MAP = {
  services: '/services',
  'ai-dev': '/services/ai-development',
  'software-dev': '/services/software-development',
  'web-dev': '/services/website-development',
  'app-dev': '/services/app-development',
  branding: '/services/branding',
  'digital-marketing': '/services/digital-marketing',
  products: '/products',
  legal: null,
};

function getHeaderMarkup() {
  return `
    <header class="fixed top-0 left-0 w-full z-[100] backdrop-blur-xl border-b border-white/10 bg-[#060B18]/95 text-[#F6F9FE] transition-all duration-300 header-main">
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-10 py-2.5 md:py-3.5 flex items-center justify-between gap-2 sm:gap-3">
        <a href="/" class="flex items-center shrink-0 bg-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-sm" aria-label="Vybtek Home">
          <img src="/images/logo.png" alt="Vybtek IT Solutions Logo" width="144" height="28" class="h-5 sm:h-6 md:h-7 w-auto object-contain" />
        </a>

        <!-- Compact Mobile/Tablet Controls + Menu Trigger -->
        <div class="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
          <button id="vt-theme-toggle-mob" type="button" data-vt-theme-btn="true" aria-label="Switch to Dark Mode" aria-pressed="false" title="Switch Day / Night Mode" class="vt-sky-switch vt-sky-switch--mob shrink-0">
            <span class="vt-sky-track" aria-hidden="true">
              <span class="vt-sky-stars"><i></i><i></i><i></i><i></i><i></i></span>
              <span class="vt-sky-clouds"><i></i><i></i><i></i></span>
              <span class="vt-sky-thumb">
                <span class="vt-orb-sun"></span>
                <span class="vt-orb-moon"><i></i><i></i><i></i></span>
              </span>
            </span>
          </button>
          <button id="vt-global-btn-mob" type="button" data-vt-global-trigger="true" aria-haspopup="dialog" aria-expanded="false" aria-label="Language, Currency and Global Hubs" class="vt-hdr-control min-h-[44px] h-11 px-2.5 sm:px-3 rounded-full inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap">
            <i class="fas fa-globe text-[#00C8FF] text-xs" aria-hidden="true"></i>
            <span data-vt-global-badge>EN · $</span>
          </button>
          <button id="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" class="text-[#F6F9FE] hover:text-[#00C8FF] text-xl sm:text-2xl min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg focus:outline-none">
            <i class="fas fa-bars" aria-hidden="true"></i>
          </button>
        </div>

        <nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-4 xl:gap-5 shrink-0">
          <ul class="flex gap-4 xl:gap-5 items-center text-[11px] font-bold uppercase tracking-wider text-slate-200 nav-list whitespace-nowrap font-mono">
            <li class="relative nav-dropdown-item shrink-0">
              <a href="/services" class="flex items-center gap-1.5 hover:text-[#00C8FF] transition-colors nav-link whitespace-nowrap" aria-haspopup="true" aria-expanded="false">
                What We Do <i class="fas fa-chevron-down text-[9px]" aria-hidden="true"></i>
              </a>
              <div class="nav-dropdown-panel absolute left-0 top-[calc(100%+12px)] w-64 bg-[#121622] border border-white/15 shadow-2xl rounded-2xl p-2.5 hidden font-sans normal-case before:content-[''] before:absolute before:-top-[16px] before:left-0 before:w-full before:h-[20px]">
                <a href="/services" class="block px-3.5 py-2.5 hover:bg-white/10 rounded-xl text-[#00C8FF] font-extrabold text-xs tracking-wide uppercase transition-colors border-b border-white/10 mb-1">All Services Hub</a>
                <a href="/services/branding" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Branding &amp; Creative Studio</a>
                <a href="/services/digital-marketing" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Digital Marketing &amp; GEO</a>
                <a href="/services/ai-development" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">AI Agents &amp; Automation</a>
                <a href="/services/website-development" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Website Engineering</a>
                <a href="/services/app-development" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Mobile Apps</a>
                <a href="/services/software-development" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Custom ERP &amp; Software</a>
                <a href="/products" class="block px-3.5 py-2.5 hover:bg-white/10 rounded-xl text-[#00C8FF] font-extrabold text-xs tracking-wide uppercase transition-colors border-t border-white/10 mt-1">Vybtek Products</a>
              </div>
            </li>

            <li class="shrink-0"><a href="/industries" class="nav-link hover:text-[#00C8FF] transition-colors whitespace-nowrap">Industries</a></li>

            <li class="relative nav-dropdown-item shrink-0">
              <button type="button" class="flex items-center gap-1.5 hover:text-[#00C8FF] transition-colors cursor-pointer nav-link bg-transparent border-0 p-0 font-bold uppercase tracking-wider text-[11px] whitespace-nowrap font-mono" aria-haspopup="true" aria-expanded="false">
                Agency <i class="fas fa-chevron-down text-[9px]" aria-hidden="true"></i>
              </button>
              <div class="nav-dropdown-panel absolute left-0 top-[calc(100%+12px)] w-48 bg-[#121622] border border-white/15 shadow-2xl rounded-2xl p-2.5 hidden font-sans normal-case before:content-[''] before:absolute before:-top-[16px] before:left-0 before:w-full before:h-[20px]">
                <a href="/about" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">About Us</a>
                <a href="/portfolio" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Case Work</a>
                <a href="/careers" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Careers</a>
                <a href="/contact" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Contact Us</a>
              </div>
            </li>

            <li class="relative nav-dropdown-item shrink-0">
              <button type="button" class="flex items-center gap-1.5 hover:text-[#00C8FF] transition-colors cursor-pointer nav-link bg-transparent border-0 p-0 font-bold uppercase tracking-wider text-[11px] whitespace-nowrap font-mono" aria-haspopup="true" aria-expanded="false">
                Insights <i class="fas fa-chevron-down text-[9px]" aria-hidden="true"></i>
              </button>
              <div class="nav-dropdown-panel absolute left-0 top-[calc(100%+12px)] w-52 bg-[#121622] border border-white/15 shadow-2xl rounded-2xl p-2.5 hidden font-sans normal-case before:content-[''] before:absolute before:-top-[16px] before:left-0 before:w-full before:h-[20px]">
                <a href="/blog" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Insights Journal</a>
                <a href="/resources" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">Guides &amp; Playbooks</a>
                <a href="/faq" class="block px-3.5 py-2 hover:bg-white/10 rounded-xl text-white font-semibold text-sm transition-colors">FAQ</a>
              </div>
            </li>

            <li class="shrink-0"><a href="/contact" class="nav-link hover:text-[#00C8FF] transition-colors text-slate-200 font-bold whitespace-nowrap">Contact Us</a></li>
            <li class="shrink-0"><a href="/contact#consultation" data-cta="header_consult" class="bg-[#0052CC] text-white px-4 xl:px-5 py-2.5 rounded-full font-extrabold text-[11px] uppercase tracking-wider hover:bg-[#003B99] transition-all shadow-lg inline-block whitespace-nowrap">Book Free Call</a></li>
          </ul>

          <!-- Desktop Theme & Global Language/Currency Cluster -->
          <div class="flex items-center gap-2.5 shrink-0 pl-2.5 border-l border-white/15">
            <button id="vt-theme-toggle" type="button" data-vt-theme-btn="true" aria-label="Switch to Dark Mode" aria-pressed="false" title="Switch Day / Night Mode" class="vt-sky-switch shrink-0">
              <span class="vt-sky-track" aria-hidden="true">
                <span class="vt-sky-stars"><i></i><i></i><i></i><i></i><i></i></span>
                <span class="vt-sky-clouds"><i></i><i></i><i></i></span>
                <span class="vt-sky-thumb">
                  <span class="vt-orb-sun"></span>
                  <span class="vt-orb-moon"><i></i><i></i><i></i></span>
                </span>
              </span>
            </button>
            <button id="vt-global-btn" type="button" data-vt-global-trigger="true" aria-haspopup="dialog" aria-expanded="false" aria-label="Global Language, Currency and Studios" class="vt-hdr-control h-11 px-3.5 rounded-full inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0">
              <i class="fas fa-globe text-[#00C8FF] text-xs" aria-hidden="true"></i>
              <span data-vt-global-badge>EN · $</span>
              <i class="fas fa-chevron-down text-[9px] opacity-75" aria-hidden="true"></i>
            </button>
          </div>
        </nav>
      </div>
    </header>
  `;
}

function getFooterMarkup() {
  return `
    <footer class="bg-[#060B18] text-[#F6F9FE] relative overflow-hidden border-t border-white/10 pt-20">
      <div class="max-w-7xl mx-auto px-6 md:px-10 mb-20 relative z-10">
        <div class="p-8 md:p-14 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-10 bg-[#121622] border border-white/15 relative overflow-hidden">
          <div class="relative z-10 text-center md:text-left">
            <span class="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#00C8FF] block mb-3">Launch Your Growth Sprint</span>
            <h2 class="font-display text-3xl md:text-5xl font-extrabold mb-3 tracking-tight text-white">Ready to Command <span class="text-[#00C8FF]">Attention?</span></h2>
            <p class="text-slate-300 font-medium max-w-lg text-sm md:text-base">Partner with Vybtek brand strategists, growth marketers, and AI engineers to capture organic search, paid pipeline, and category authority.</p>
          </div>
          <div class="relative z-10 flex flex-wrap justify-center gap-3">
            <a href="/contact#consultation" data-cta="footer_consult" class="bg-[#0052CC] text-white px-7 py-4 rounded-full font-bold uppercase text-[11px] tracking-wider hover:bg-[#003B99] transition-all shadow-lg">Book Free Strategy Call</a>
            <a href="/contact#quote" data-cta="footer_quote" class="bg-white/10 border border-white/25 text-white px-7 py-4 rounded-full font-bold uppercase text-[11px] tracking-wider hover:bg-white hover:text-[#060B18] transition-all">Request Quote</a>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-y-14 gap-x-8 pb-16 relative z-10">
        <div class="lg:col-span-4 space-y-6">
          <a href="/" class="inline-block bg-white px-4 py-2 rounded-xl shadow-sm" aria-label="Vybtek Home">
            <img src="/images/logo.png" alt="Vybtek IT Solutions" width="150" height="29" class="h-7 w-auto object-contain" />
          </a>
          <p class="text-slate-300 text-sm leading-relaxed font-medium max-w-sm">
            AI-first creative agency, full-funnel growth marketing partner, and custom software engineering studio building high-converting brands.
          </p>
          <div class="space-y-2.5 text-slate-300 text-xs font-medium">
            <p class="flex items-start gap-3"><i class="fas fa-envelope text-[#00C8FF] mt-0.5" aria-hidden="true"></i> <a href="mailto:support@vybtek.com" class="hover:text-white">support@vybtek.com</a></p>
            <p class="flex items-start gap-3"><i class="fas fa-phone text-[#00C8FF] mt-0.5" aria-hidden="true"></i> <a href="tel:+918000530501" class="hover:text-white">+91 80005 30501</a></p>
            <p class="flex items-start gap-3"><i class="fas fa-location-dot text-[#00C8FF] mt-0.5" aria-hidden="true"></i> <span>319, Amritshree, Ashok Nagar, Udaipur, Rajasthan 313001</span></p>
            <p class="flex items-start gap-3"><i class="fas fa-clock text-[#00C8FF] mt-0.5" aria-hidden="true"></i> <span>Mon – Fri: 9:00 AM – 6:00 PM IST</span></p>
          </div>
          <form class="footer-subscribe-form pt-2 max-w-sm" novalidate>
            <label for="footer-newsletter-email" class="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C8FF] mb-2">Growth &amp; AI Playbook Briefing</label>
            <div class="flex gap-2">
              <input id="footer-newsletter-email" type="email" required placeholder="Work email address" class="flex-1 min-w-0 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#121622] border border-white/20 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-[#00C8FF]" />
              <button type="submit" class="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0052CC] hover:bg-[#003B99] text-white text-xs font-extrabold uppercase tracking-wider transition-colors shrink-0">Join</button>
            </div>
            <p class="footer-subscribe-msg text-[11px] mt-1.5 text-slate-300 hidden" aria-live="polite"></p>
          </form>
        </div>

        <div class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
          <div>
            <h3 class="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C8FF] mb-5">Agency</h3>
            <ul class="space-y-3">
              <li><a href="/about" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">About Us</a></li>
              <li><a href="/careers" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Careers</a></li>
              <li><a href="/portfolio" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Portfolio</a></li>
              <li><a href="/projects" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Case Studies</a></li>
              <li><a href="/contact" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C8FF] mb-5">Services</h3>
            <ul class="space-y-3">
              <li><a href="/services/branding" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Branding Studio</a></li>
              <li><a href="/services/digital-marketing" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Marketing &amp; GEO</a></li>
              <li><a href="/services/ai-development" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">AI Development</a></li>
              <li><a href="/services/website-development" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Web Design &amp; Dev</a></li>
              <li><a href="/services/app-development" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">App Development</a></li>
              <li><a href="/services/software-development" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Custom Software</a></li>
              <li><a href="/services/ui-ux" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">UI/UX Systems</a></li>
              <li><a href="/services/cloud-infrastructure" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Cloud DevOps</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C8FF] mb-5">Products</h3>
            <ul class="space-y-3">
              <li><a href="/products" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">All Products</a></li>
              <li><a href="/products/erp" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">VybCore ERP</a></li>
              <li><a href="/products/crm" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Enterprise CRM</a></li>
              <li><a href="/products/ai-chatbot" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">AI Chatbots</a></li>
              <li><a href="/products/ai-transcription" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">AI Transcription</a></li>
              <li><a href="https://sargam.vybtek.com" target="_blank" rel="noopener" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Sargam (Song Studio)</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C8FF] mb-5">Industries</h3>
            <ul class="space-y-3">
              <li><a href="/industries#healthcare" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Healthcare</a></li>
              <li><a href="/industries#education" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Education</a></li>
              <li><a href="/industries#real-estate" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Real Estate</a></li>
              <li><a href="/industries#ecommerce" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">E-Commerce</a></li>
              <li><a href="/industries#manufacturing" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Manufacturing</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00C8FF] mb-5">Resources</h3>
            <ul class="space-y-3">
              <li><a href="/blog" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Insights Journal</a></li>
              <li><a href="/faq" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">FAQ</a></li>
              <li><a href="/resources" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Guides &amp; Playbooks</a></li>
              <li><a href="/consultation" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Consultation</a></li>
              <li><a href="/sitemap" class="footer-link text-slate-300 hover:text-white transition-colors text-xs font-semibold">Site Directory</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="border-t border-white/10 py-5 bg-[#0D1018]">
        <div class="max-w-7xl mx-auto px-6 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-mono text-slate-300" data-no-i18n="true">
            <span class="inline-flex items-center gap-1.5 text-[#00C8FF] font-bold uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></span> Global Delivery
            </span>
            <span>Udaipur <strong class="text-white vt-clock-val" data-vt-clock="ist">--:--</strong></span>
            <span>New York <strong class="text-white vt-clock-val" data-vt-clock="est">--:--</strong></span>
            <span>London <strong class="text-white vt-clock-val" data-vt-clock="gmt">--:--</strong></span>
            <span>Dubai <strong class="text-white vt-clock-val" data-vt-clock="gst">--:--</strong></span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-vt-theme-btn="true" aria-label="Switch Day or Night Mode" aria-pressed="false" class="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-white/10 border border-white/15 hover:border-[#00C8FF] font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200 min-h-[36px] transition-colors">
              <span class="vt-sky-switch vt-sky-switch--mini" aria-hidden="true">
                <span class="vt-sky-track">
                  <span class="vt-sky-stars"><i></i><i></i><i></i></span>
                  <span class="vt-sky-clouds"><i></i><i></i></span>
                  <span class="vt-sky-thumb">
                    <span class="vt-orb-sun"></span>
                    <span class="vt-orb-moon"><i></i><i></i></span>
                  </span>
                </span>
              </span>
              <span data-vt-theme-label>Day</span>
            </button>
            <button type="button" data-vt-global-trigger="true" class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 hover:border-[#00C8FF] font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200 min-h-[34px] transition-colors">
              <i class="fas fa-globe text-[#00C8FF]" aria-hidden="true"></i>
              <span data-vt-global-badge>EN · $</span>
            </button>
          </div>
        </div>
      </div>

      <div class="border-t border-white/10 py-8 bg-black/30">
        <div class="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div class="flex flex-col md:flex-row items-center gap-5 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-slate-300">
            <p>&copy; 2026 Vybtek IT Solutions. All Rights Reserved.</p>
            <div class="flex flex-wrap justify-center gap-4 border-t md:border-t-0 md:border-l border-white/15 pt-4 md:pt-0 md:pl-5">
              <a href="/legal/privacy" class="hover:text-white transition-colors">Privacy</a>
              <a href="/legal/terms" class="hover:text-white transition-colors">Terms</a>
              <a href="/legal/refund" class="hover:text-white transition-colors">Refund Policy</a>
              <a href="/legal/cookie" class="hover:text-white transition-colors">Cookie Policy</a>
              <a href="/legal/disclaimer" class="hover:text-white transition-colors">Disclaimer</a>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <a href="https://www.linkedin.com/company/vybtek" target="_blank" rel="noopener noreferrer" aria-label="Vybtek on LinkedIn" class="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-[#0052CC] hover:border-[#0052CC] transition-all text-slate-200 hover:text-white"><i class="fab fa-linkedin-in text-xs" aria-hidden="true"></i></a>
            <a href="https://www.instagram.com/vybtek_it/" target="_blank" rel="noopener noreferrer" aria-label="Vybtek on Instagram" class="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-[#0052CC] hover:border-[#0052CC] transition-all text-slate-200 hover:text-white"><i class="fab fa-instagram text-xs" aria-hidden="true"></i></a>
            <a href="https://www.facebook.com/p/VybTek-It-Solutions-61572940687826/" target="_blank" rel="noopener noreferrer" aria-label="Vybtek on Facebook" class="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-[#0052CC] hover:border-[#0052CC] transition-all text-slate-200 hover:text-white"><i class="fab fa-facebook-f text-xs" aria-hidden="true"></i></a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

class SpecialHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = getHeaderMarkup();
    this.activateCurrentNavLink();
    this.setupDropdownAccessibility();
    this.setupMobileMenu();
    if (window.VybtekGlobal && typeof window.VybtekGlobal.refresh === "function") {
      window.VybtekGlobal.refresh();
    }
  }

  activateCurrentNavLink() {
    const currentKey = normalizePathKey(window.location.pathname);
    this.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const key = normalizePathKey(href);
      if (key === currentKey || (key !== "/" && currentKey.startsWith(key + "/"))) {
        link.classList.add("active-link");
        link.classList.remove("inactive-link");
      } else {
        link.classList.remove("active-link");
        link.classList.add("inactive-link");
      }
    });
  }

  setupDropdownAccessibility() {
    const nav = this.querySelector("nav");
    const dropdowns = Array.from(this.querySelectorAll(".nav-dropdown-item"));
    let closeTimer = null;

    const closeAll = (exceptItem = null, clearFocus = false) => {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      dropdowns.forEach((other) => {
        if (other === exceptItem) return;
        const tr = other.querySelector(".nav-link");
        const pn = other.querySelector(".nav-dropdown-panel");
        other.classList.remove("vt-dropdown-open");
        other.dataset.openSource = "";
        if (tr) {
          tr.setAttribute("aria-expanded", "false");
          if (clearFocus && document.activeElement === tr) tr.blur();
        }
        if (pn) {
          pn.classList.add("hidden");
          if (clearFocus && pn.contains(document.activeElement)) {
            document.activeElement.blur();
          }
        }
      });
    };

    if (nav) {
      nav.querySelectorAll(".nav-list > li:not(.nav-dropdown-item)").forEach((li) => {
        li.addEventListener("mouseenter", () => closeAll(null, true));
      });
      nav.addEventListener("mouseleave", () => {
        closeTimer = window.setTimeout(() => closeAll(null, false), 140);
      });
    }

    dropdowns.forEach((item) => {
      const trigger = item.querySelector(".nav-link");
      const panel = item.querySelector(".nav-dropdown-panel");
      if (!trigger || !panel) return;

      const setOpen = (isOpen, source = "script") => {
        if (isOpen) closeAll(item, true);
        item.classList.toggle("vt-dropdown-open", isOpen);
        item.dataset.openSource = isOpen ? source : "";
        trigger.setAttribute("aria-expanded", String(isOpen));
        panel.classList.toggle("hidden", !isOpen);
      };

      item.addEventListener("mouseenter", () => {
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
        }
        setOpen(true, item.dataset.openSource === "click" ? "click" : "hover");
      });

      item.addEventListener("mouseleave", (e) => {
        const intoSibling = e.relatedTarget && dropdowns.some((d) => d !== item && d.contains(e.relatedTarget));
        if (intoSibling) {
          setOpen(false);
        } else {
          closeTimer = window.setTimeout(() => setOpen(false), 120);
        }
      });

      trigger.addEventListener("click", (e) => {
        if (trigger.tagName === "BUTTON") {
          e.preventDefault();
          const isOpen = item.classList.contains("vt-dropdown-open");
          // If hovered open first, first click locks it cleanly instead of flashing closed; second click closes
          if (isOpen && item.dataset.openSource === "hover") {
            setOpen(true, "click");
          } else {
            setOpen(!isOpen, !isOpen ? "click" : "");
          }
        }
      });

      item.addEventListener("focusin", () => {
        if (!item.classList.contains("vt-dropdown-open")) {
          setOpen(true, "focus");
        }
      });
      item.addEventListener("focusout", (e) => {
        if (!e.relatedTarget || !item.contains(e.relatedTarget)) {
          setOpen(false);
        }
      });
    });

    if (document.documentElement.dataset.vtNavDropdownBound !== "1") {
      document.documentElement.dataset.vtNavDropdownBound = "1";
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          document.querySelectorAll(".nav-dropdown-item.vt-dropdown-open").forEach((item) => {
            item.classList.remove("vt-dropdown-open");
            item.dataset.openSource = "";
            const tr = item.querySelector(".nav-link");
            const pn = item.querySelector(".nav-dropdown-panel");
            if (tr) tr.setAttribute("aria-expanded", "false");
            if (pn) pn.classList.add("hidden");
          });
        }
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest(".nav-dropdown-item")) {
          document.querySelectorAll(".nav-dropdown-item.vt-dropdown-open").forEach((item) => {
            item.classList.remove("vt-dropdown-open");
            item.dataset.openSource = "";
            const tr = item.querySelector(".nav-link");
            const pn = item.querySelector(".nav-dropdown-panel");
            if (tr) tr.setAttribute("aria-expanded", "false");
            if (pn) pn.classList.add("hidden");
          });
        }
      });
    }
  }

  setupMobileMenu() {
    const toggleBtn = this.querySelector("#menu-toggle");
    if (!toggleBtn || document.getElementById("vybtek-mobile-drawer")) return;

    const DRAWER_ROUTES = [
      { title: "Full-Spectrum SEO · AEO · GEO · AIO · SXO", desc: "Rank on Google, Snippets & ChatGPT", href: "/services/digital-marketing/seo", kw: "seo aeo geo aio sxo search google chatgpt perplexity ranking audit", tag: "Search" },
      { title: "Digital Marketing & Paid Growth", desc: "PPC, Meta Ads, Content & Revenue Funnels", href: "/services/digital-marketing", kw: "digital marketing ads ppc meta growth leads funnel", tag: "Growth" },
      { title: "Branding & Creative Studio", desc: "Visual Identity, Positioning & Rebrands", href: "/services/branding", kw: "branding design identity logo creative studio", tag: "Brand" },
      { title: "Commercial & AI Video Reels", desc: "High-converting ads & motion reels", href: "/services/digital-marketing/ai-video", kw: "video reels commercial ad youtube motion", tag: "Video" },
      { title: "Paid Search (Google & Bing PPC)", desc: "High-intent search campaigns & CRO", href: "/services/digital-marketing/paid-search", kw: "paid search ppc google ads cpc leads", tag: "Ads" },
      { title: "Website Engineering & Speed UX", desc: "Fast conversion-ready websites & funnels", href: "/services/website-development", kw: "website development web design landing page speed", tag: "Web" },
      { title: "AI Agents & Lead Automation", desc: "24/7 WhatsApp, voice & workflow bots", href: "/services/ai-development", kw: "ai agent chatbot voicebot automation workflow rag", tag: "AI" },
      { title: "Sattva Yoga Case (+30–40% Growth)", desc: "Website + GMB + Ads driving global guests", href: "/project-sattvayoga", kw: "sattva yoga case study udaipur gmb website ads growth", tag: "Case" },
      { title: "PatientXpress Case (20K+ AI Calls)", desc: "Healthcare marketing & patient AI triage", href: "/project-patientxpress", kw: "patientxpress healthcare dental ai calls case study", tag: "Case" },
      { title: "ListItNow Case (107 Cities)", desc: "Programmatic local SEO & PropTech portal", href: "/project-listitnow", kw: "listitnow proptech local seo cities real estate", tag: "Case" },
      { title: "Portfolio & All 8 Case Studies", desc: "Verified revenue & growth outcomes", href: "/portfolio", kw: "portfolio work projects case studies clients results", tag: "Work" },
      { title: "Custom Software, ERP & CRM", desc: "Tailored business operations platforms", href: "/services/software-development", kw: "software erp crm custom app mobile", tag: "Build" },
      { title: "Industries We Serve", desc: "Healthcare, EdTech, PropTech, Wellness, FinTech", href: "/industries", kw: "industries healthcare education real estate ecommerce manufacturing", tag: "Sector" },
      { title: "Book Free Consultation / Pricing Quote", desc: "Talk to a growth strategist today", href: "/contact#consultation", kw: "contact book call consultation pricing quote cost estimate", tag: "Call" },
      { title: "FAQ & Insights Journal", desc: "Playbooks, comparisons & direct answers", href: "/faq", kw: "faq questions blog insights guide answers pricing", tag: "Info" },
    ];

    const overlay = document.createElement("div");
    overlay.id = "vybtek-mobile-overlay";
    overlay.className = "fixed inset-0 bg-black/70 z-[240] opacity-0 pointer-events-none transition-opacity duration-300";
    overlay.style.backdropFilter = "blur(8px)";

    const mobileMenu = document.createElement("div");
    mobileMenu.id = "vybtek-mobile-drawer";
    mobileMenu.setAttribute("role", "dialog");
    mobileMenu.setAttribute("aria-modal", "true");
    mobileMenu.setAttribute("aria-label", "Smart Navigation Drawer");
    mobileMenu.className = "fixed top-0 right-0 h-full w-[90vw] max-w-[390px] bg-[#060B18] text-[#F6F9FE] border-l border-white/15 shadow-2xl z-[250] translate-x-full transition-transform duration-300 ease-out flex flex-col";
    mobileMenu.innerHTML = `
      <!-- Top App Drawer Header -->
      <div class="px-5 pt-4 pb-3.5 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
        <div class="flex items-center gap-3 min-w-0">
          <a href="/" class="bg-white px-2.5 py-1 rounded-lg shadow-sm shrink-0" aria-label="Vybtek Home">
            <img src="/images/logo.png" alt="Vybtek" width="120" height="24" class="h-5 w-auto object-contain" />
          </a>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] font-bold text-emerald-300 whitespace-nowrap vt-drawer-live">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Studio Live
          </span>
        </div>
        <button id="menu-close" type="button" aria-label="Close navigation menu" class="w-11 h-11 rounded-full bg-white/10 border border-white/15 text-slate-200 hover:text-[#00C8FF] hover:border-[#00C8FF] inline-flex items-center justify-center transition-colors shrink-0">
          <i class="fas fa-times text-base" aria-hidden="true"></i>
        </button>
      </div>

      <!-- Smart Instant Route Search Bar -->
      <div class="px-5 pt-3.5 pb-3 border-b border-white/10 shrink-0 vt-drawer-search-wrap" data-no-i18n="true">
        <div class="relative">
          <i class="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none" aria-hidden="true"></i>
          <input id="vt-drawer-search" type="search" placeholder="Find SEO, AEO, Ads, Yoga case, Web..." autocomplete="off" aria-label="Search Vybtek services and pages" class="w-full min-h-[44px] pl-9 pr-9 py-2.5 rounded-2xl bg-[#121622] border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00C8FF]" />
          <button type="button" id="vt-drawer-search-clear" aria-label="Clear search" class="hidden absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full text-slate-400 hover:text-white inline-flex items-center justify-center">
            <i class="fas fa-times-circle text-sm" aria-hidden="true"></i>
          </button>
        </div>
        <div id="vt-drawer-intents" class="flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 mt-2.5 pb-0.5">
          <button type="button" data-drawer-q="seo" class="vt-drawer-intent shrink-0">Rank #1 &amp; AI</button>
          <button type="button" data-drawer-q="ads" class="vt-drawer-intent shrink-0">Paid Ads ROI</button>
          <button type="button" data-drawer-q="case" class="vt-drawer-intent shrink-0">Client Proof</button>
          <button type="button" data-drawer-q="web" class="vt-drawer-intent shrink-0">Web &amp; AI</button>
          <button type="button" data-drawer-q="quote" class="vt-drawer-intent shrink-0">Pricing</button>
        </div>
      </div>

      <!-- Scrollable Command Body -->
      <div class="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        <!-- Live Filtered Results Container (Shown when typing/filtering) -->
        <div id="vt-drawer-results" class="hidden space-y-2" aria-live="polite"></div>

        <!-- Default Smart Command View -->
        <div id="vt-drawer-default" class="space-y-4">
          <!-- 2x2 Featured Growth Bento Tiles -->
          <div>
            <div class="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 vt-drawer-kicker">Start Fast</div>
            <div class="grid grid-cols-2 gap-2.5">
              <a href="/services/digital-marketing/seo" class="vt-drawer-tile vt-drawer-tile--accent">
                <span class="vt-tile-icon text-[#00C8FF]"><i class="fas fa-magnifying-glass-chart" aria-hidden="true"></i></span>
                <span class="vt-tile-title">SEO · AEO · GEO</span>
                <span class="vt-tile-sub">+ AIO &amp; SXO Ranking</span>
              </a>
              <a href="/services/digital-marketing" class="vt-drawer-tile">
                <span class="vt-tile-icon text-[#60A5FA]"><i class="fas fa-rocket" aria-hidden="true"></i></span>
                <span class="vt-tile-title">Growth Ads</span>
                <span class="vt-tile-sub">Google, Meta &amp; Reels</span>
              </a>
              <a href="/services/branding" class="vt-drawer-tile">
                <span class="vt-tile-icon text-[#00C8FF]"><i class="fas fa-wand-magic-sparkles" aria-hidden="true"></i></span>
                <span class="vt-tile-title">Brand Studio</span>
                <span class="vt-tile-sub">Identity &amp; Creative</span>
              </a>
              <a href="/portfolio" class="vt-drawer-tile">
                <span class="vt-tile-icon text-[#60A5FA]"><i class="fas fa-trophy" aria-hidden="true"></i></span>
                <span class="vt-tile-title">8 Case Studies</span>
                <span class="vt-tile-sub">Sattva Yoga +40%</span>
              </a>
            </div>
          </div>

          <!-- Accordion Groups -->
          <nav aria-label="Mobile Menu Links" class="space-y-2">
            <div class="vt-drawer-acc mobile-accordion">
              <button type="button" aria-expanded="false" class="vt-drawer-acc-btn mobile-accordion-btn">
                <span class="flex items-center gap-2.5">
                  <span class="vt-acc-badge"><i class="fas fa-layer-group" aria-hidden="true"></i></span>
                  <span>What We Do</span>
                </span>
                <i class="fas fa-chevron-down text-xs transition-transform duration-300" aria-hidden="true"></i>
              </button>
              <div class="vt-drawer-acc-body mobile-accordion-content hidden">
                <a href="/services" class="vt-drawer-link"><span>All Services Hub</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/services/digital-marketing/seo" class="vt-drawer-link"><span>Search &amp; AI (SEO·AEO·GEO·AIO·SXO)</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/services/digital-marketing" class="vt-drawer-link"><span>Digital Marketing &amp; Paid Ads</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/services/branding" class="vt-drawer-link"><span>Branding &amp; Commercial Video</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/services/website-development" class="vt-drawer-link"><span>Website &amp; Conversion Funnels</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/services/ai-development" class="vt-drawer-link"><span>AI Agents &amp; Automation</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/services/software-development" class="vt-drawer-link"><span>Custom ERP, CRM &amp; Apps</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/products" class="vt-drawer-link vt-drawer-link--cyan"><span>Vybtek Software Products</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
              </div>
            </div>

            <div class="vt-drawer-acc mobile-accordion">
              <button type="button" aria-expanded="false" class="vt-drawer-acc-btn mobile-accordion-btn">
                <span class="flex items-center gap-2.5">
                  <span class="vt-acc-badge"><i class="fas fa-building" aria-hidden="true"></i></span>
                  <span>Agency &amp; Industries</span>
                </span>
                <i class="fas fa-chevron-down text-xs transition-transform duration-300" aria-hidden="true"></i>
              </button>
              <div class="vt-drawer-acc-body mobile-accordion-content hidden">
                <a href="/industries" class="vt-drawer-link"><span>Industries We Transform</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/project-sattvayoga" class="vt-drawer-link"><span>Sattva Yoga (+30–40% Growth)</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/about" class="vt-drawer-link"><span>About Vybtek</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/careers" class="vt-drawer-link"><span>Careers</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/contact" class="vt-drawer-link"><span>Contact Us</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
              </div>
            </div>

            <div class="vt-drawer-acc mobile-accordion">
              <button type="button" aria-expanded="false" class="vt-drawer-acc-btn mobile-accordion-btn">
                <span class="flex items-center gap-2.5">
                  <span class="vt-acc-badge"><i class="fas fa-book-open" aria-hidden="true"></i></span>
                  <span>Insights &amp; Guides</span>
                </span>
                <i class="fas fa-chevron-down text-xs transition-transform duration-300" aria-hidden="true"></i>
              </button>
              <div class="vt-drawer-acc-body mobile-accordion-content hidden">
                <a href="/blog" class="vt-drawer-link"><span>Insights Journal</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/resources" class="vt-drawer-link"><span>Guides &amp; Playbooks</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
                <a href="/faq" class="vt-drawer-link"><span>FAQ &amp; Pricing Basics</span><i class="fas fa-arrow-right text-[10px]" aria-hidden="true"></i></a>
              </div>
            </div>

            <!-- Compact Collapsible Global Controls (Keeps menu super clean!) -->
            <div class="vt-drawer-acc mobile-accordion" data-no-i18n="true">
              <button type="button" aria-expanded="false" class="vt-drawer-acc-btn mobile-accordion-btn">
                <span class="flex items-center gap-2.5">
                  <span class="vt-acc-badge"><i class="fas fa-sliders" aria-hidden="true"></i></span>
                  <span>Language, Currency &amp; Theme</span>
                </span>
                <i class="fas fa-chevron-down text-xs transition-transform duration-300" aria-hidden="true"></i>
              </button>
              <div class="vt-drawer-acc-body mobile-accordion-content hidden space-y-3 pt-2">
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" data-vt-set-theme="light" class="vt-pref-pill px-3 py-2 rounded-xl font-mono text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 min-h-[40px]">
                    <i class="fas fa-sun text-[#0052CC]" aria-hidden="true"></i> Day
                  </button>
                  <button type="button" data-vt-set-theme="dark" class="vt-pref-pill px-3 py-2 rounded-xl font-mono text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 min-h-[40px]">
                    <i class="fas fa-moon text-[#00C8FF]" aria-hidden="true"></i> Night
                  </button>
                </div>
                <div class="grid grid-cols-4 gap-1.5">
                  <button type="button" data-vt-set-lang="en" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">EN</button>
                  <button type="button" data-vt-set-lang="hi" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">हिन्दी</button>
                  <button type="button" data-vt-set-lang="es" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">ES</button>
                  <button type="button" data-vt-set-lang="fr" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">FR</button>
                  <button type="button" data-vt-set-lang="de" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">DE</button>
                  <button type="button" data-vt-set-lang="ar" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">عربي</button>
                  <button type="button" data-vt-set-lang="ja" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">日本語</button>
                </div>
                <div class="grid grid-cols-5 gap-1.5">
                  <button type="button" data-vt-set-currency="USD" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">$</button>
                  <button type="button" data-vt-set-currency="INR" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">₹</button>
                  <button type="button" data-vt-set-currency="EUR" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">€</button>
                  <button type="button" data-vt-set-currency="GBP" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">£</button>
                  <button type="button" data-vt-set-currency="AED" class="vt-pref-pill py-2 rounded-lg font-mono text-[10px] font-bold min-h-[38px]">AED</button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      <!-- Sticky Bottom Drawer Conversion Bar -->
      <div class="px-5 py-4 border-t border-white/10 space-y-2.5 shrink-0">
        <div class="flex items-center gap-2">
          <a href="/contact#consultation" class="flex-1 text-center bg-[#0052CC] text-white px-4 py-3 rounded-full font-extrabold text-xs uppercase tracking-wider hover:bg-[#003B99] transition-colors shadow-lg min-h-[44px] inline-flex items-center justify-center gap-2">
            <i class="fas fa-calendar-check" aria-hidden="true"></i>
            <span>Book Free Consultation</span>
          </a>
          <a href="tel:+918000530501" aria-label="Call Vybtek Desk" class="w-11 h-11 rounded-full bg-white/10 border border-white/15 text-white hover:border-[#00C8FF] inline-flex items-center justify-center shrink-0 vt-drawer-call">
            <i class="fas fa-phone-alt text-xs" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(mobileMenu);

    const searchInput = mobileMenu.querySelector("#vt-drawer-search");
    const clearBtn = mobileMenu.querySelector("#vt-drawer-search-clear");
    const resultsBox = mobileMenu.querySelector("#vt-drawer-results");
    const defaultBox = mobileMenu.querySelector("#vt-drawer-default");

    const closeBtn = mobileMenu.querySelector("#menu-close");
    const openMenu = () => {
      overlay.classList.remove("opacity-0", "pointer-events-none");
      mobileMenu.classList.remove("translate-x-full");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      document.body.classList.add("vybtek-menu-open");
    };
    const closeMenu = () => {
      overlay.classList.add("opacity-0", "pointer-events-none");
      mobileMenu.classList.add("translate-x-full");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      document.body.classList.remove("vybtek-menu-open");
    };

    const renderSearchResults = (rawQ) => {
      const q = (rawQ || "").trim().toLowerCase();
      if (clearBtn) clearBtn.classList.toggle("hidden", !q);
      if (!q) {
        resultsBox.classList.add("hidden");
        resultsBox.innerHTML = "";
        defaultBox.classList.remove("hidden");
        return;
      }
      const words = q.split(/\s+/).filter(Boolean);
      const hits = DRAWER_ROUTES.filter((item) => {
        const hay = `${item.title} ${item.desc} ${item.kw} ${item.tag}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      });
      defaultBox.classList.add("hidden");
      resultsBox.classList.remove("hidden");
      if (!hits.length) {
        resultsBox.innerHTML = `<div class="p-4 rounded-2xl border border-white/10 text-xs text-slate-300 vt-drawer-empty">No direct route found for "<strong>${q.replace(/</g, "&lt;")}</strong>". <a href="/contact#consultation" class="text-[#00C8FF] font-bold underline ml-1">Ask our team &rarr;</a></div>`;
        return;
      }
      resultsBox.innerHTML = `<div class="font-mono text-[10px] font-bold uppercase tracking-widest text-[#00C8FF] mb-1">${hits.length} Matching Destination${hits.length > 1 ? "s" : ""}</div>` +
        hits.slice(0, 7).map((item) => `
          <a href="${item.href}" class="vt-drawer-result">
            <div class="min-w-0">
              <div class="font-display font-bold text-sm leading-snug">${item.title}</div>
              <div class="text-xs opacity-75 truncate mt-0.5">${item.desc}</div>
            </div>
            <span class="vt-drawer-tag shrink-0">${item.tag}</span>
          </a>
        `).join("");
      resultsBox.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    };

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        mobileMenu.querySelectorAll("[data-drawer-q]").forEach((c) => c.classList.remove("is-active"));
        renderSearchResults(searchInput.value);
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        mobileMenu.querySelectorAll("[data-drawer-q]").forEach((c) => c.classList.remove("is-active"));
        renderSearchResults("");
        searchInput.focus();
      });
    }
    mobileMenu.querySelectorAll("[data-drawer-q]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const kw = chip.getAttribute("data-drawer-q") || "";
        const nextVal = searchInput.value.trim().toLowerCase() === kw ? "" : kw;
        searchInput.value = nextVal;
        mobileMenu.querySelectorAll("[data-drawer-q]").forEach((c) => c.classList.toggle("is-active", nextVal && c === chip));
        renderSearchResults(nextVal);
      });
    });

    // Mark current page link active inside drawer
    const curPath = normalizePathKey(window.location.pathname);
    mobileMenu.querySelectorAll("a.vt-drawer-link, a.vt-drawer-tile").forEach((a) => {
      const k = normalizePathKey(a.getAttribute("href"));
      if (k === curPath) a.classList.add("is-current");
    });

    toggleBtn.addEventListener("click", openMenu);
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.classList.contains("translate-x-full")) closeMenu();
    });
    mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

    const accButtons = Array.from(mobileMenu.querySelectorAll(".mobile-accordion-btn"));
    accButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const content = btn.nextElementSibling;
        const icon = btn.querySelector(".fa-chevron-down");
        const opening = content.classList.contains("hidden");
        // Mutual exclusion: collapse sibling accordions cleanly so menu stays compact
        accButtons.forEach((other) => {
          if (other === btn) return;
          const oc = other.nextElementSibling;
          const oi = other.querySelector(".fa-chevron-down");
          if (oc) oc.classList.add("hidden");
          other.setAttribute("aria-expanded", "false");
          if (oi) oi.style.transform = "rotate(0deg)";
        });
        content.classList.toggle("hidden", !opening);
        btn.setAttribute("aria-expanded", String(opening));
        if (icon) icon.style.transform = opening ? "rotate(180deg)" : "rotate(0deg)";
      });
    });
  }
}

class SpecialFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = getFooterMarkup();
    this.activateCurrentFooterLink();
    this.setupNewsletterForm();
    if (window.VybtekGlobal && typeof window.VybtekGlobal.refresh === "function") {
      window.VybtekGlobal.refresh();
    }
  }

  activateCurrentFooterLink() {
    const currentKey = normalizePathKey(window.location.pathname);
    this.querySelectorAll(".footer-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;
      if (normalizePathKey(href) === currentKey) {
        link.classList.add("active-footer-link", "text-[#00C8FF]");
      }
    });
  }

  setupNewsletterForm() {
    const form = this.querySelector(".footer-subscribe-form");
    if (!form) return;
    const input = form.querySelector('input[type="email"]');
    const msg = form.querySelector(".footer-subscribe-msg");
    const btn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = (input?.value || "").trim();
      if (!email || !email.includes("@")) {
        if (msg) {
          msg.textContent = "Please enter a valid work email address.";
          msg.className = "footer-subscribe-msg text-[11px] mt-1.5 text-amber-300";
        }
        return;
      }
      if (btn) btn.disabled = true;
      try {
        const res = await fetch(`${window.VYBTEK_API}/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok || res.status === 409) {
          if (msg) {
            msg.textContent = res.status === 409 ? "You're already subscribed to Vybtek insights." : "Subscribed! Watch your inbox for our next briefing.";
            msg.className = "footer-subscribe-msg text-[11px] mt-1.5 text-[#00C8FF]";
          }
          if (input) input.value = "";
          window.vybtekTrack("newsletter_subscribe", { source: "footer", status: res.status });
        } else {
          if (msg) {
            msg.textContent = data.message || "Could not subscribe right now.";
            msg.className = "footer-subscribe-msg text-[11px] mt-1.5 text-rose-300";
          }
        }
      } catch (_) {
        if (msg) {
          msg.textContent = "Network error — please try again shortly.";
          msg.className = "footer-subscribe-msg text-[11px] mt-1.5 text-rose-300";
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }
}

class SpecialBreadcrumb extends HTMLElement {
  connectedCallback() {
    const path = normalizePathKey(window.location.pathname);
    if (path === "/") return;
    if (document.querySelector('nav[aria-label="Breadcrumb"]')) return;

    // Match the adjacent hero section backdrop so the breadcrumb strip integrates with zero awkward light/dark seam
    const mainEl = this.closest("main");
    const nextSec = this.nextElementSibling && this.nextElementSibling.matches("section")
      ? this.nextElementSibling
      : mainEl?.querySelector("section");
    const nextCls = nextSec ? nextSec.className : "";
    const isLightHero = /\bs-cream\b|\bbg-\[#F6F9FE\]\b|\bbg-\[#F6F9FE\]\b|\bbg-\[#EEF3FB\]\b|\bbg-white\b|\bvt-hero\b(?!-obsidian)/.test(nextCls) &&
      !/bg-\[#060B18\]|bg-\[#060B18\]|bg-\[#121622\]/.test(nextCls);

    const segments = path.split("/").filter(Boolean);
    let html = `
      <div class="vt-bc-strip ${isLightHero ? "vt-bc-light" : "vt-bc-dark"} breadcrumb-container">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full flex justify-start">
          <nav aria-label="Breadcrumb" class="inline-flex flex-wrap items-center font-mono text-[11px] font-bold uppercase tracking-[0.14em] rounded-full breadcrumb-nav">
            <a href="/" class="hover:text-[#0052CC] transition-colors inline-flex items-center gap-1.5 home-link"><i class="fas fa-house-chimney text-[10px]" aria-hidden="true"></i> Home</a>
    `;

    let accum = "";
    segments.forEach((seg, idx) => {
      const label = seg
        .replace(/-/g, " ")
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      accum += "/" + seg;
      html += `<span class="vt-bc-sep" aria-hidden="true">/</span>`;
      if (idx === segments.length - 1) {
        html += `<span class="vt-bc-current" aria-current="page">${label}</span>`;
      } else if (Object.prototype.hasOwnProperty.call(SEGMENT_HUB_MAP, seg)) {
        const mapped = SEGMENT_HUB_MAP[seg];
        html += mapped
          ? `<a href="${mapped}" class="hover:text-[#0052CC] transition-colors">${label}</a>`
          : `<span>${label}</span>`;
      } else {
        html += `<a href="${accum}" class="hover:text-[#0052CC] transition-colors">${label}</a>`;
      }
    });

    html += `</nav></div></div>`;
    this.innerHTML = html;
    if (window.VybtekGlobal && typeof window.VybtekGlobal.refresh === "function") {
      window.VybtekGlobal.refresh();
    }
  }
}

customElements.define("special-header", SpecialHeader);
customElements.define("special-footer", SpecialFooter);
customElements.define("special-breadcrumb", SpecialBreadcrumb);

document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  const path = normalizePathKey(window.location.pathname);
  if (main && path !== "/" && !main.querySelector("special-breadcrumb") && !main.querySelector('nav[aria-label="Breadcrumb"]')) {
    main.prepend(document.createElement("special-breadcrumb"));
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (href.startsWith("tel:")) window.vybtekTrack("phone_click", { phone: href.replace("tel:", ""), page_path: path });
    else if (href.startsWith("mailto:")) window.vybtekTrack("email_click", { email: href.replace("mailto:", ""), page_path: path });
    else if (href.includes("wa.me")) window.vybtekTrack("whatsapp_link_click", { page_path: path });
    else if (link.dataset.cta) window.vybtekTrack("cta_click", { cta_name: link.dataset.cta, page_path: path });
  });
});
