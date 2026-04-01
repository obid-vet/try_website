// ╔══════════════════════════════════════════════════════════════╗
// ║  APP.JS — Main application logic                            ║
// ║  Language switching, content rendering, animations           ║
// ╚══════════════════════════════════════════════════════════════╝

let currentLang = localStorage.getItem('ypa-lang') || CONFIG.site.defaultLang || 'en';

// ─── Language Switching ───
function switchLang(lang) {
  currentLang = lang;
  localStorage.setItem('ypa-lang', lang);
  document.documentElement.lang = lang;
  renderPage();
}

// ─── Master Render ───
function renderPage() {
  // Inject nav & footer
  const navContainer = document.getElementById('nav-container');
  const footerContainer = document.getElementById('footer-container');
  if (navContainer) navContainer.innerHTML = buildNav(currentLang);
  if (footerContainer) footerContainer.innerHTML = buildFooter(currentLang);
  initNavScroll();

  // Determine page and render content
  const page = getCurrentPage();
  switch (page) {
    case 'home':     renderHome(); break;
    case 'about':    renderAbout(); break;
    case 'services': renderServices(); break;
    case 'faq':      renderFaq(); break;
    case 'blog':     renderBlog(); break;
    case 'blogpost': renderBlogPost(); break;
    case 'contact':  renderContact(); break;
    case 'contentpage': renderContentPage(); break;
  }

  // Re-init scroll animations
  initScrollAnimations();

  // Translate common elements on content pages
  translateContentPage();
}

// ─── HOME PAGE ───
function renderHome() {
  const hero = CONFIG.hero[currentLang];
  const so = CONFIG.servicesOverview[currentLang];
  const hiw = CONFIG.howItWorks[currentLang];

  // Hero
  setText('hero-title', hero.title);
  setText('hero-subtitle', hero.subtitle);
  setText('hero-cta1', hero.cta1);
  setText('hero-cta2', hero.cta2);

  // Slogan (used naturally as tagline, no quotation marks)
  const sloganEl = document.getElementById('hero-slogan');
  if (sloganEl) {
    sloganEl.textContent = CONFIG.site.slogan[currentLang];
  }

  // Stats
  const statsGrid = document.getElementById('stats-grid');
  if (statsGrid) {
    statsGrid.innerHTML = CONFIG.stats.map(s => `
      <div class="stat-item">
        <span class="stat-emoji">${s.emoji}</span>
        <span class="stat-number">${s.number}</span>
        <span class="stat-label">${s[currentLang]}</span>
      </div>
    `).join('');
  }

  // Services overview
  setText('services-title', so.sectionTitle);
  setText('services-subtitle', so.sectionSubtitle);

  const servicesGrid = document.getElementById('services-grid');
  if (servicesGrid) {
    const ui = CONFIG.ui[currentLang];
    servicesGrid.innerHTML = CONFIG.services.map((svc, i) => `
      <div class="service-card animate-on-scroll delay-${i + 1}">
        <span class="service-card-emoji">${svc.emoji}</span>
        <h3>${svc[currentLang].title}</h3>
        <p>${svc[currentLang].shortDesc}</p>
        <span class="price-tag">💰 ${svc.price}</span>
        <a href="services.html#${svc.id}" class="btn btn-secondary btn-sm mt-1">
          ${ui.learnMore} →
        </a>
      </div>
    `).join('');
  }

  // How it works
  setText('hiw-title', hiw.sectionTitle);
  const stepsGrid = document.getElementById('steps-grid');
  if (stepsGrid) {
    stepsGrid.innerHTML = hiw.steps.map((step, i) => `
      <div class="step-card animate-on-scroll delay-${i + 1}">
        <div class="step-number">${i + 1}</div>
        <span class="step-emoji">${step.emoji}</span>
        <h3>${step.title}</h3>
        <p>${step.desc}</p>
      </div>
    `).join('');
  }

  // Testimonials
  renderTestimonials();

  // CTA
  const ui = CONFIG.ui[currentLang];
  setText('cta-title', ui.ctaTitle);
  setText('cta-subtitle', ui.ctaSubtitle);
  setText('cta-button', ui.ctaButton);
}

// ─── ABOUT PAGE ───
function renderAbout() {
  const about = CONFIG.about[currentLang];
  const ui = CONFIG.ui[currentLang];

  setText('about-hero-title', about.heroTitle);
  setText('about-hero-subtitle', about.heroSubtitle);

  const storyEl = document.getElementById('about-story');
  if (storyEl) {
    storyEl.innerHTML = about.story.map(p => `<p>${p}</p>`).join('');
  }

  setText('values-title', about.valuesTitle);
  const valuesGrid = document.getElementById('values-grid');
  if (valuesGrid) {
    valuesGrid.innerHTML = about.values.map(v => `
      <div class="value-card animate-on-scroll">
        <span class="value-emoji">${v.emoji}</span>
        <h4>${v.title}</h4>
        <p>${v.desc}</p>
      </div>
    `).join('');
  }

  setText('languages-title', about.languagesTitle);
  setText('languages-list', about.languages);

  // Testimonials on about page
  setText('about-testimonials-title', ui.testimonialsTitle);
  renderAboutTestimonials();

  // FAQ on about page
  setText('about-faq-title', ui.faqTitle);
  const faqList = document.getElementById('about-faq-list');
  if (faqList) {
    faqList.innerHTML = CONFIG.faq.map(faqItem => `
      <div class="faq-item animate-on-scroll">
        <button class="faq-question" onclick="toggleFaq(this)">
          <span>${faqItem[currentLang].q}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer">
          <div class="faq-answer-inner">${faqItem[currentLang].a}</div>
        </div>
      </div>
    `).join('');
  }

  // CTA
  setText('about-cta-title', ui.aboutCta);
  setText('about-cta-subtitle', ui.aboutCtaSubtitle);
}

// ─── ABOUT PAGE TESTIMONIALS ───
function renderAboutTestimonials() {
  const wrapper = document.getElementById('about-testimonials-wrapper');
  if (!wrapper) return;

  const testimonials = CONFIG.testimonials;

  let cardsHtml = testimonials.map((t, i) => `
    <div class="testimonial-card ${i === 0 ? 'active' : ''}" data-index="${i}">
      <div class="testimonial-quote">${t[currentLang].quote}</div>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.emoji}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-context">${t[currentLang].context}</div>
        </div>
      </div>
    </div>
  `).join('');

  let dotsHtml = testimonials.map((_, i) => `
    <button class="testimonial-dot ${i === 0 ? 'active' : ''}" data-index="${i}" onclick="goToAboutTestimonial(${i})"></button>
  `).join('');

  wrapper.innerHTML = cardsHtml + `<div class="testimonial-dots">${dotsHtml}</div>`;

  // Auto-rotate for about page
  clearInterval(aboutTestimonialInterval);
  aboutTestimonialInterval = setInterval(() => {
    goToAboutTestimonial((aboutTestimonialIndex + 1) % testimonials.length);
  }, 5000);
}

let aboutTestimonialIndex = 0;
let aboutTestimonialInterval;

function goToAboutTestimonial(index) {
  aboutTestimonialIndex = index;
  const wrapper = document.getElementById('about-testimonials-wrapper');
  if (!wrapper) return;
  const cards = wrapper.querySelectorAll('.testimonial-card');
  const dots = wrapper.querySelectorAll('.testimonial-dot');

  cards.forEach((card, i) => {
    card.classList.toggle('active', i === index);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

// ─── SERVICES PAGE ───
function renderServices() {
  // Hero text
  const ui = CONFIG.ui[currentLang];
  setText('services-hero-title', ui.servicesTitle);
  setText('services-hero-subtitle', ui.servicesSubtitle);

  const servicesContainer = document.getElementById('services-details');
  if (!servicesContainer) return;

  const ss = CONFIG.strategySession;
  const ssLang = ss[currentLang];

  let html = CONFIG.services.map(svc => {
    const s = svc[currentLang];
    return `
    <section class="service-detail" id="${svc.id}">
      <div class="container">
        <div class="service-detail-header animate-on-scroll">
          <span class="service-detail-emoji">${svc.emoji}</span>
          <div>
            <h2>${s.title}</h2>
            <span class="price-tag">💰 ${svc.price} &nbsp;·&nbsp; ⏱️ ${s.duration}</span>
          </div>
        </div>
        <p class="desc animate-on-scroll">${s.longDesc}</p>
        <div class="service-columns">
          <div>
            <h4 style="margin-bottom:1rem; color: var(--text);">
              📋 ${ui.included}
            </h4>
            <div class="modules-list">
              ${s.modules.map(m => `
                <div class="module-item animate-on-scroll">
                  <span class="module-check">✓</span>
                  <span>${m}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div>
            <div class="deliverables-box animate-on-scroll">
              <h4>📄 ${ui.youllReceive}</h4>
              <ul class="deliverables-list">
                ${s.deliverables.map(d => `<li>${d}</li>`).join('')}
              </ul>
              <div class="duration-badge mt-2">⏱️ ${s.duration}</div>
            </div>
            <a href="contact.html" class="btn btn-primary mt-2" style="width:100%">
              ${ui.bookCall} →
            </a>
          </div>
        </div>
      </div>
    </section>`;
  }).join('');

  // Strategy session card
  html += `
  <div class="container">
    <div class="strategy-card animate-on-scroll">
      <h3>⚡ ${ssLang.title}</h3>
      <p>${ssLang.desc}</p>
      <div class="strategy-features">
        ${ssLang.features.map(f => `<span>✅ ${f}</span>`).join('')}
      </div>
      <div class="strategy-price">${ss.price}</div>
      <a href="contact.html" class="btn btn-primary">
        ${ui.bookStrategy} →
      </a>
    </div>
  </div>`;

  servicesContainer.innerHTML = html;
}

// ─── FAQ PAGE ───
function renderFaq() {
  const faqList = document.getElementById('faq-full-list');
  if (!faqList) return;
  const ui = CONFIG.ui[currentLang];
  setText('faq-hero-title', ui.faqTitle);
  setText('faq-hero-subtitle', ui.faqSubtitle);

  faqList.innerHTML = CONFIG.faq.map(faqItem => `
    <div class="faq-item animate-on-scroll">
      <button class="faq-question" onclick="toggleFaq(this)">
        <span>${faqItem[currentLang].q}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">${faqItem[currentLang].a}</div>
      </div>
    </div>
  `).join('');
}

// ─── CONTACT PAGE ───
function renderContact() {
  const c = CONFIG.contact[currentLang];
  const site = CONFIG.site;

  setText('contact-hero-title', c.heroTitle);
  setText('contact-hero-subtitle', c.heroSubtitle);

  const contactInfo = document.getElementById('contact-info');
  if (contactInfo) {
    contactInfo.innerHTML = `
      <p style="font-weight:600; margin-bottom:0.5rem;">${c.emailLabel}</p>
      <a href="mailto:${site.email}" class="contact-item">
        <span class="contact-icon email-icon">✉️</span>
        <span>${site.email}</span>
      </a>

      <p style="font-weight:600; margin-bottom:0.5rem; margin-top:1rem;">${c.socialLabel}</p>
      <a href="${site.instagram}" target="_blank" class="contact-item">
        <span class="contact-icon ig-icon">📸</span>
        <span>Instagram</span>
      </a>

      <div class="contact-disclaimer mt-2">
        ⚖️ ${c.disclaimer}
      </div>
    `;
  }

  // Calendly embed
  const ui = CONFIG.ui[currentLang];
  const calendlyEl = document.getElementById('calendly-embed');
  if (calendlyEl) {
    calendlyEl.innerHTML = `
      <div class="calendly-placeholder">
        <span class="emoji">📅</span>
        <h3>${ui.scheduleCall}</h3>
        <p style="margin: 1rem 0; color: var(--text-secondary);">${ui.scheduleHint}</p>
        <a href="${site.calendlyUrl}" target="_blank" class="btn btn-primary">
          ${ui.openScheduling} →
        </a>
        <p style="margin-top: 1.5rem; font-size: 0.85rem; color: var(--text-light);">${ui.calendlyTip}</p>
      </div>
    `;
  }
}

// ─── TESTIMONIALS CAROUSEL ───
let testimonialIndex = 0;
let testimonialInterval;

function renderTestimonials() {
  const wrapper = document.getElementById('testimonials-wrapper');
  if (!wrapper) return;

  const testimonials = CONFIG.testimonials;

  let cardsHtml = testimonials.map((t, i) => `
    <div class="testimonial-card ${i === 0 ? 'active' : ''}" data-index="${i}">
      <div class="testimonial-quote">${t[currentLang].quote}</div>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.emoji}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-context">${t[currentLang].context}</div>
        </div>
      </div>
    </div>
  `).join('');

  let dotsHtml = testimonials.map((_, i) => `
    <button class="testimonial-dot ${i === 0 ? 'active' : ''}" data-index="${i}" onclick="goToTestimonial(${i})"></button>
  `).join('');

  wrapper.innerHTML = cardsHtml + `<div class="testimonial-dots">${dotsHtml}</div>`;

  // Auto-rotate
  clearInterval(testimonialInterval);
  testimonialInterval = setInterval(() => {
    goToTestimonial((testimonialIndex + 1) % testimonials.length);
  }, 5000);
}

function goToTestimonial(index) {
  testimonialIndex = index;
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.testimonial-dot');

  cards.forEach((card, i) => {
    card.classList.toggle('active', i === index);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

// ─── BLOG PAGE ───
function renderBlog() {
  const ui = CONFIG.ui[currentLang];
  setText('blog-hero-title', ui.blogTitle);
  setText('blog-hero-subtitle', ui.blogSubtitle);

  const blogGrid = document.getElementById('blog-grid');
  if (!blogGrid) return;

  const posts = CONFIG.blogPosts || [];
  if (posts.length === 0) {
    blogGrid.innerHTML = `
      <div class="blog-coming-soon">
        <span class="emoji">📝</span>
        <h3>${ui.blogTitle}</h3>
        <p>${ui.blogComingSoon}</p>
      </div>
    `;
  } else {
    blogGrid.innerHTML = posts.map((post, i) => {
      const p = post[currentLang] || post['en'];
      const hasContent = (p.content && p.content.length > 0) || (post['en'] && post['en'].content && post['en'].content.length > 0);
      return `
      <article class="blog-article animate-on-scroll" id="blog-${post.slug}">
        <div class="blog-article-meta">
          <span class="blog-date">${post.date}</span>
        </div>
        <h2 class="blog-article-title">${p.title}</h2>
        <p class="blog-excerpt">${p.excerpt}</p>
        ${hasContent ? '<a href="blog-' + post.slug + '.html" class="btn btn-secondary btn-sm blog-read-more">' + (ui.readMore || 'Read More') + ' →</a>' : ''}
      </article>`;
    }).join('');
  }
}

// ─── BLOG POST PAGE ───
function renderBlogPost() {
  const ui = CONFIG.ui[currentLang];
  const slug = document.body.getAttribute('data-blog-slug');
  if (!slug) return;

  const post = (CONFIG.blogPosts || []).find(p => p.slug === slug);
  if (!post) return;

  const p = post[currentLang] || post['en'];

  setText('blog-post-title', p.title);
  setText('blog-post-date', post.date);

  const bodyEl = document.getElementById('blog-post-body');
  const content = p.content || (post['en'] && post['en'].content);
  if (bodyEl && content) {
    bodyEl.innerHTML = content;
  }
}

// ─── CONTENT PAGE (study/settle/migrate/travel) ───
let originalPageContent = {};

function renderContentPage() {
  const lang = currentLang;
  const slug = window.location.pathname.split('/').pop().replace('.html', '');

  const container = document.querySelector('.content-page .container');
  if (!container) return;

  // Save original English content on first call
  if (!originalPageContent[slug]) {
    originalPageContent[slug] = container.innerHTML;
  }

  // Swap body if translation available for non-English languages
  if (lang !== 'en' && CONFIG.pageContent && CONFIG.pageContent[slug] && CONFIG.pageContent[slug][lang]) {
    container.innerHTML = CONFIG.pageContent[slug][lang];
  } else if (originalPageContent[slug]) {
    container.innerHTML = originalPageContent[slug];
  }
}

// ─── FAQ ACCORDION ───
function toggleFaq(button) {
  const item = button.closest('.faq-item');
  const wasOpen = item.classList.contains('open');

  // Close all in same container
  item.parentElement.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
  });

  // Toggle clicked
  if (!wasOpen) {
    item.classList.add('open');
  }
}

// ─── SCROLL ANIMATIONS ───
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// ─── HELPERS ───
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ─── TRANSLATE CONTENT PAGES ───
// Translates common structural elements (section labels, CTAs) on all pages
function translateContentPage() {
  const lang = currentLang;
  const labels = CONFIG.pageLabels[lang];
  const cta = CONFIG.pageCta[lang];
  const blogCta = CONFIG.blogCta[lang];
  const blogPostCta = CONFIG.blogPostCta ? CONFIG.blogPostCta[lang] : cta;
  const blogPostNav = CONFIG.blogPostNav ? CONFIG.blogPostNav[lang] : null;

  // Translate section labels
  document.querySelectorAll('.section-label').forEach(el => {
    const text = el.textContent.trim().toLowerCase();
    if (labels[text]) el.textContent = labels[text];
  });

  // Translate CTA sections on content pages
  document.querySelectorAll('.cta-section').forEach(section => {
    const h2 = section.querySelector('h2');
    const p = section.querySelector('p');
    const a = section.querySelector('a.btn');

    // Determine if this is a blog CTA, blog post CTA, or generic CTA
    const page = getCurrentPage();
    let ctaData = cta;
    if (page === 'blog') ctaData = blogCta;
    else if (page === 'blogpost') ctaData = blogPostCta;

    if (h2 && ctaData.title) h2.textContent = ctaData.title;
    if (p && ctaData.subtitle) p.textContent = ctaData.subtitle;
    if (a && ctaData.button) a.textContent = ctaData.button;
  });

  // Translate back-to-blog link on blog post pages
  if (blogPostNav) {
    document.querySelectorAll('a.btn.btn-secondary').forEach(a => {
      if (a.getAttribute('href') === 'blog.html') {
        a.textContent = blogPostNav.back;
      }
    });
  }

  // ─── Translate content page body (titles, headings, facts) ───
  translateContentPageBody(lang);
}

// ─── TRANSLATE CONTENT PAGE BODY ───
// Translates titles, subtitles, headings, fact labels on content/destination pages
function translateContentPageBody(lang) {
  const translations = CONFIG.contentTranslations;
  if (!translations) return;

  // Determine page slug from URL
  const slug = window.location.pathname.split('/').pop().replace('.html', '');
  const pageData = translations[slug];
  if (!pageData) return;

  const t = pageData[lang] || pageData['en'];
  if (!t) return;

  // Hero title & subtitle
  const heroH1 = document.querySelector('.page-hero h1');
  const heroP = document.querySelector('.page-hero p:not(.section-label)');
  if (heroH1 && t.title) heroH1.textContent = t.title;
  if (heroP && t.subtitle) heroP.textContent = t.subtitle;

  // Content intro
  const intro = document.querySelector('.content-intro');
  if (intro && t.intro) intro.textContent = t.intro;

  // Section headings
  if (t.headings) {
    const headings = document.querySelectorAll('.content-section h2');
    headings.forEach((h, i) => {
      if (t.headings[i]) h.textContent = t.headings[i];
    });
  }

  // Fact labels
  if (t.facts) {
    const facts = document.querySelectorAll('.fact-label');
    facts.forEach((f, i) => {
      if (t.facts[i]) f.textContent = t.facts[i];
    });
  }

  // Content highlight
  const highlight = document.querySelector('.content-highlight p');
  if (highlight && t.highlight) highlight.innerHTML = t.highlight;

  // Travel page: country names and taglines
  if (t.countries) {
    const countryHeaders = document.querySelectorAll('.travel-country-header h3');
    const countryTaglines = document.querySelectorAll('.travel-country-tagline');
    countryHeaders.forEach((h, i) => {
      if (t.countries[i] && t.countries[i].name) h.textContent = t.countries[i].name;
    });
    countryTaglines.forEach((p, i) => {
      if (t.countries[i] && t.countries[i].tagline) p.textContent = t.countries[i].tagline;
    });
  }

  // Travel page: intro
  const travelIntro = document.querySelector('.travel-intro');
  if (travelIntro && t.travelIntro) {
    const paragraphs = travelIntro.querySelectorAll('p');
    t.travelIntro.forEach((text, i) => {
      if (paragraphs[i]) paragraphs[i].textContent = text;
    });
  }

  // ─── Extended content translations ───

  // Section body paragraphs
  if (t.sections) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach((section, i) => {
      if (t.sections[i]) {
        const paras = section.querySelectorAll(':scope > p');
        paras.forEach((p, j) => {
          if (t.sections[i][j] != null) p.innerHTML = t.sections[i][j];
        });
      }
    });
  }

  // List items in content sections
  if (t.lists) {
    const allLists = document.querySelectorAll('.content-section ul, .content-section ol');
    allLists.forEach((list, i) => {
      if (t.lists[i]) {
        const items = list.querySelectorAll('li');
        items.forEach((li, j) => {
          if (t.lists[i][j]) li.innerHTML = t.lists[i][j];
        });
      }
    });
  }

  // Info cards
  if (t.infoCards) {
    const cards = document.querySelectorAll('.info-card');
    cards.forEach((card, i) => {
      if (t.infoCards[i]) {
        const h = card.querySelector('h4');
        const p = card.querySelector('p');
        if (h && t.infoCards[i].title) h.textContent = t.infoCards[i].title;
        if (p && t.infoCards[i].text) p.textContent = t.infoCards[i].text;
      }
    });
  }

  // Travel country body paragraphs
  if (t.countryBodies) {
    const bodies = document.querySelectorAll('.travel-country-body');
    bodies.forEach((body, i) => {
      if (t.countryBodies[i]) {
        const paras = body.querySelectorAll('p');
        paras.forEach((p, j) => {
          if (t.countryBodies[i][j]) p.innerHTML = t.countryBodies[i][j];
        });
      }
    });
  }

  // Travel highlight tags
  if (t.highlightTags) {
    const tags = document.querySelectorAll('.travel-highlight-tag');
    tags.forEach((tag, i) => {
      if (t.highlightTags[i]) tag.textContent = t.highlightTags[i];
    });
  }

  // Travel service note
  if (t.serviceNote) {
    const note = document.querySelector('.travel-service-note p');
    if (note) note.innerHTML = t.serviceNote;
  }
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.lang = currentLang;
  renderPage();

  // Smooth scroll to hash on services page
  if (window.location.hash) {
    setTimeout(() => {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 300);
  }
});
