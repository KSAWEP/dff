// ==================== القوالب المشتركة ====================

const SVG_LOGO = `
<svg viewBox="0 0 100 100" width="42" height="42">
  <g transform="translate(50,50)" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none">
    <line x1="0" y1="-40" x2="0" y2="40"/>
    <line x1="-35" y1="-20" x2="35" y2="20"/>
    <line x1="-35" y1="20" x2="35" y2="-20"/>
    <g stroke-width="3">
      <path d="M0,-40 L-7,-32 M0,-40 L7,-32"/>
      <path d="M0,40 L-7,32 M0,40 L7,32"/>
      <path d="M-35,-20 L-30,-28 M-35,-20 L-30,-12"/>
      <path d="M35,20 L30,12 M35,20 L30,28"/>
      <path d="M-35,20 L-30,12 M-35,20 L-30,28"/>
      <path d="M35,-20 L30,-28 M35,-20 L30,-12"/>
    </g>
  </g>
</svg>`;

const SVG_LOGO_LOADER = `
<svg class="loader-snowflake" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(50,50)" stroke="white" stroke-width="3" stroke-linecap="round" fill="none">
    <line x1="0" y1="-40" x2="0" y2="40"/>
    <line x1="-35" y1="-20" x2="35" y2="20"/>
    <line x1="-35" y1="20" x2="35" y2="-20"/>
    <path d="M0,-40 L-7,-32 M0,-40 L7,-32"/>
    <path d="M0,40 L-7,32 M0,40 L7,32"/>
    <path d="M-35,-20 L-30,-28 M-35,-20 L-30,-12"/>
    <path d="M35,20 L30,12 M35,20 L30,28"/>
    <path d="M-35,20 L-30,12 M-35,20 L-30,28"/>
    <path d="M35,-20 L30,-28 M35,-20 L30,-12"/>
  </g>
</svg>`;

const TEMPLATES = {

  loader: `
<div id="loader-screen">
  ${SVG_LOGO_LOADER}
  <div class="loader-wrapper">
    <span class="loader-letter">ا</span>
    <span class="loader-letter">ل</span>
    <span class="loader-letter">ع</span>
    <span class="loader-letter">و</span>
    <span class="loader-letter">ا</span>
    <span class="loader-letter">د</span>
    <span class="loader-letter"> </span>
    <span class="loader-letter">ل</span>
    <span class="loader-letter">ل</span>
    <span class="loader-letter">تكييف</span>
    <div class="loader"></div>
  </div>
</div>`,

  // ستار الانتقال - ينزل من فوق
  curtain: `
<div id="page-curtain">
  <svg class="curtain-snowflake" viewBox="0 0 100 100">
    <g transform="translate(50,50)" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none">
      <line x1="0" y1="-40" x2="0" y2="40"/>
      <line x1="-35" y1="-20" x2="35" y2="20"/>
      <line x1="-35" y1="20" x2="35" y2="-20"/>
      <g stroke-width="3">
        <path d="M0,-40 L-7,-32 M0,-40 L7,-32"/>
        <path d="M0,40 L-7,32 M0,40 L7,32"/>
        <path d="M-35,-20 L-30,-28 M-35,-20 L-30,-12"/>
        <path d="M35,20 L30,12 M35,20 L30,28"/>
        <path d="M-35,20 L-30,12 M-35,20 L-30,28"/>
        <path d="M35,-20 L30,-28 M35,-20 L30,-12"/>
      </g>
    </g>
  </svg>
  <div class="curtain-text">جاري الانتقال...</div>
</div>`,

  header: function(activePage) {
    const isActive = (p) => p === activePage ? 'active' : '';
    return `
<header class="main-header">
  <div class="header-container">
    <a href="index.html" data-nav class="logo-block">
      <div class="logo-icon">${SVG_LOGO}</div>
      <div>
        <div class="logo-text-ar">العواد للتكييف</div>
        <div class="logo-text-en">AL AWAD AIR CONDITIONING</div>
      </div>
    </a>

    <nav class="main-nav">
      <a href="index.html"    data-nav class="nav-link ${isActive('home')}">الرئيسية</a>
      <a href="about.html"    data-nav class="nav-link ${isActive('about')}">عن الشركة</a>
      <a href="services.html" data-nav class="nav-link ${isActive('services')}">خدماتنا</a>
      <a href="projects.html" data-nav class="nav-link ${isActive('projects')}">مشاريعنا</a>
      <a href="partners.html" data-nav class="nav-link ${isActive('partners')}">شركاؤنا</a>
      <a href="contact.html"  data-nav class="nav-link ${isActive('contact')}">تواصل معنا</a>
    </nav>

    <div class="header-actions">
      <a href="contact.html" data-nav class="btn-primary">
        <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        طلب عرض سعر
      </a>
      <button class="menu-toggle" aria-label="القائمة">
        <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  </div>

  <div class="mobile-menu">
    <a href="index.html"    data-nav class="${isActive('home')}">الرئيسية</a>
    <a href="about.html"    data-nav class="${isActive('about')}">عن الشركة</a>
    <a href="services.html" data-nav class="${isActive('services')}">خدماتنا</a>
    <a href="projects.html" data-nav class="${isActive('projects')}">مشاريعنا</a>
    <a href="partners.html" data-nav class="${isActive('partners')}">شركاؤنا</a>
    <a href="contact.html"  data-nav class="${isActive('contact')}">تواصل معنا</a>
  </div>
</header>`;
  },

  progressBar: function(activeIndex) {
    const labels = ['الرئيسية', 'عن الشركة', 'خدماتنا', 'مشاريعنا', 'شركاؤنا', 'تواصل معنا'];
    let dots = '';
    labels.forEach((label, i) => {
      const active = i === activeIndex ? 'active' : '';
      dots += `<div class="progress-dot ${active}" data-label="${label}"></div>`;
    });
    return `<div class="page-progress">${dots}</div>`;
  },

  // أزرار السابق والتالي في الزاوية اليمنى السفلى
  navButtons: `
<div class="page-nav-buttons">
  <button class="page-nav-btn prev" type="button">
    <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" fill="none">
      <path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <div class="label">
      <span class="label-small">الصفحة السابقة</span>
      <span class="label-main">—</span>
    </div>
  </button>
  <button class="page-nav-btn next" type="button">
    <div class="label">
      <span class="label-small">الصفحة التالية</span>
      <span class="label-main">—</span>
    </div>
    <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" fill="none">
      <path d="M15 19l-7-7 7-7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>
</div>`,

  whatsapp: `
<a href="https://wa.me/966555808224" target="_blank" class="whatsapp-float" aria-label="WhatsApp">
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
</a>`,
};

// حقن القوالب
document.addEventListener('DOMContentLoaded', () => {
  const activePage = document.body.dataset.page || 'home';
  const pageOrder = ['home', 'about', 'services', 'projects', 'partners', 'contact'];
  const activeIndex = pageOrder.indexOf(activePage);

  const slots = {
    'slot-loader': TEMPLATES.loader,
    'slot-curtain': TEMPLATES.curtain,
    'slot-header': TEMPLATES.header(activePage),
    'slot-progress': TEMPLATES.progressBar(activeIndex),
    'slot-nav-buttons': TEMPLATES.navButtons,
    'slot-whatsapp': TEMPLATES.whatsapp,
  };

  Object.entries(slots).forEach(([id, html]) => {
    const slot = document.getElementById(id);
    if (slot) slot.outerHTML = html;
  });
});
