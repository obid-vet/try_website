// ╔══════════════════════════════════════════════════════════════╗
// ║  COMPONENTS — Shared Navigation & Footer                    ║
// ║  These are auto-injected into every page.                   ║
// ╚══════════════════════════════════════════════════════════════╝

function getCurrentPage() {
  const path = window.location.pathname;
  if (path.includes('about'))    return 'about';
  if (path.includes('services')) return 'services';
  if (path.includes('faq'))      return 'faq';
  if (path.match(/blog-.+\.html/)) return 'blogpost';
  if (path.includes('blog'))     return 'blog';
  if (path.includes('contact'))  return 'contact';
  if (path.match(/(study|settle|migrate)-.+\.html/) || path.includes('travel')) return 'contentpage';
  return 'home';
}

function buildNav(lang) {
  const nav = CONFIG.nav[lang];
  const page = getCurrentPage();
  const site = CONFIG.site;
  const labels = CONFIG.serviceLabels[lang];
  const dest = CONFIG.serviceDestinations;

  function buildDropdown(serviceId, label, items) {
    return `<div class="nav-dropdown" id="navdrop-${serviceId}">
        <button class="nav-dropdown-trigger" onclick="toggleNavDropdown('${serviceId}', event)">
          ${label}<span class="nav-dropdown-arrow">▾</span>
        </button>
        <div class="nav-dropdown-menu" id="dropdown-${serviceId}">
          ${items.map(item => `<a href="${item.link}" onclick="closeAllDropdowns()">${item.label}</a>`).join('')}
        </div>
      </div>`;
  }

  return `
  <nav class="nav" id="main-nav">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">
        <span style="font-size:1.5rem;">🌍</span>
        <span>${site.name}</span>
      </a>

      <div class="nav-links">
        <a href="index.html" class="${page === 'home' ? 'active' : ''}">${nav.home}</a>
        <a href="about.html" class="${page === 'about' ? 'active' : ''}">${nav.about}</a>
        ${buildDropdown('study', nav.study, dest.study[lang])}
        ${buildDropdown('settle', nav.settle, dest.settle[lang])}
        ${buildDropdown('migrate', nav.migrate, dest.migrate[lang])}
        <a href="travel.html" class="${page === 'services' ? '' : ''}">${nav.travel}</a>
        <a href="blog.html" class="${page === 'blog' ? 'active' : ''}">${nav.blog}</a>
      </div>

      <div class="nav-right">
        <div class="lang-toggle">
          <button data-lang="en" class="${lang === 'en' ? 'active' : ''}" onclick="switchLang('en')">EN</button>
          <button data-lang="es" class="${lang === 'es' ? 'active' : ''}" onclick="switchLang('es')">ES</button>
          <button data-lang="pt" class="${lang === 'pt' ? 'active' : ''}" onclick="switchLang('pt')">PT</button>
          <button data-lang="fr" class="${lang === 'fr' ? 'active' : ''}" onclick="switchLang('fr')">FR</button>
        </div>
      </div>

      <button class="nav-hamburger" id="hamburger" onclick="toggleMobileMenu()" aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <div class="nav-mobile" id="mobile-menu">
      <a href="index.html" onclick="closeMobileMenu()">${nav.home}</a>
      <a href="about.html" onclick="closeMobileMenu()">${nav.about}</a>

      <div class="nav-mobile-services">
        <span class="nav-mobile-section-label">— ${nav.study} · ${nav.settle} · ${nav.migrate} · ${nav.travel} —</span>
        <div class="nav-mobile-service-grid">
          <div>
            <span class="nav-mobile-service-title">${labels.study} 🎓</span>
            ${dest.study[lang].map(d => `<a href="${d.link}" onclick="closeMobileMenu()">${d.label}</a>`).join('')}
          </div>
          <div>
            <span class="nav-mobile-service-title">${labels.settle} 🏡</span>
            ${dest.settle[lang].map(d => `<a href="${d.link}" onclick="closeMobileMenu()">${d.label}</a>`).join('')}
          </div>
          <div>
            <span class="nav-mobile-service-title">${labels.migrate} 💼</span>
            ${dest.migrate[lang].map(d => `<a href="${d.link}" onclick="closeMobileMenu()">${d.label}</a>`).join('')}
          </div>
          <div>
            <a href="travel.html" onclick="closeMobileMenu()" class="nav-mobile-service-title">${labels.travel} 🗺️</a>
          </div>
        </div>
      </div>

      <a href="blog.html" onclick="closeMobileMenu()">${nav.blog}</a>
      <a href="contact.html" onclick="closeMobileMenu()">${nav.contact}</a>
      <div class="lang-toggle" style="align-self:flex-start; margin-top:1rem;">
        <button data-lang="en" class="${lang === 'en' ? 'active' : ''}" onclick="switchLang('en')">EN</button>
        <button data-lang="es" class="${lang === 'es' ? 'active' : ''}" onclick="switchLang('es')">ES</button>
        <button data-lang="pt" class="${lang === 'pt' ? 'active' : ''}" onclick="switchLang('pt')">PT</button>
        <button data-lang="fr" class="${lang === 'fr' ? 'active' : ''}" onclick="switchLang('fr')">FR</button>
      </div>
    </div>
  </nav>`;
}

function buildFooter(lang) {
  const f = CONFIG.footer[lang];
  const nav = CONFIG.nav[lang];
  const site = CONFIG.site;
  const slogan = CONFIG.site.slogan[lang];

  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="nav-logo">
            <span style="font-size:1.5rem;">🌍</span>
            <span>${site.name}</span>
          </a>
          <p>${f.tagline}</p>
        </div>

        <div>
          <h4>${f.links}</h4>
          <div class="footer-links">
            <a href="index.html">${nav.home}</a>
            <a href="about.html">${nav.about}</a>
            <a href="services.html">Services</a>
            <a href="blog.html">${nav.blog}</a>
            <a href="contact.html">${nav.contact}</a>
          </div>
        </div>

        <div>
          <h4>${f.social}</h4>
          <div class="footer-social">
            <a href="${site.instagram}" target="_blank" rel="noopener" aria-label="Instagram">📸</a>
            <a href="mailto:${site.email}" aria-label="Email">✉️</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>${f.copyright}</span>
        <span>${f.disclaimer}</span>
      </div>
    </div>
  </footer>`;
}

// ─── Mobile Menu ───
function toggleMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
}

function closeMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger) hamburger.classList.remove('open');
  if (mobileMenu) mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Sticky Nav Shadow ───
function initNavScroll() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ─── Service Dropdown Helpers ───
function toggleNavDropdown(id, event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById(`dropdown-${id}`);
  const isOpen = menu.classList.contains('open');
  closeAllDropdowns();
  if (!isOpen) {
    menu.classList.add('open');
    document.addEventListener('click', closeDropdownOnOutside);
  }
}

function closeAllDropdowns() {
  document.querySelectorAll('.nav-dropdown-menu').forEach(d => d.classList.remove('open'));
  document.removeEventListener('click', closeDropdownOnOutside);
}

function closeDropdownOnOutside(e) {
  if (!e.target.closest('.nav-dropdown')) {
    closeAllDropdowns();
  }
}
