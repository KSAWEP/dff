// ==================== ترتيب الصفحات ====================
const PAGES_ORDER = [
  { url: 'index.html',    label: 'الرئيسية' },
  { url: 'about.html',    label: 'عن الشركة' },
  { url: 'services.html', label: 'خدماتنا' },
  { url: 'projects.html', label: 'مشاريعنا' },
  { url: 'partners.html', label: 'شركاؤنا' },
  { url: 'contact.html',  label: 'تواصل معنا' },
];

// ==================== شاشة اللودينج ====================
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader-screen');
    if (loader) loader.classList.add('hidden');
  }, 1000);
});

// ==================== Header Scroll ====================
const header = document.querySelector('.main-header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.background = 'rgba(5, 10, 24, 0.92)';
      header.style.padding = '0.875rem 0';
    } else {
      header.style.background = 'rgba(5, 10, 24, 0.7)';
      header.style.padding = '1.25rem 0';
    }
  });
}

// ==================== قائمة الموبايل ====================
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// ==================== الانتقال بأنيميشن نزولي ====================
let isTransitioning = false;

function navigateTo(url) {
  if (isTransitioning) return;
  if (!url || url === '#') return;

  // الروابط الخارجية والاتصال - بدون انتقال
  if (url.startsWith('http') || url.startsWith('tel:') || url.startsWith('mailto:')) {
    window.location.href = url;
    return;
  }

  isTransitioning = true;

  // 1. المحتوى يطلع لتحت
  const pageContent = document.querySelector('.page-content');
  if (pageContent) {
    pageContent.classList.add('leaving');
  }

  // 2. الستار ينزل من فوق
  setTimeout(() => {
    const curtain = document.getElementById('page-curtain');
    if (curtain) {
      curtain.classList.add('dropping');
    }
  }, 200);

  // 3. تحميل الصفحة الجديدة
  setTimeout(() => {
    window.location.href = url;
  }, 700);
}

// ==================== أزرار التنقل (السابق/التالي) ====================
const currentPage = document.body.dataset.page || 'home';
const currentIndex = PAGES_ORDER.findIndex(p => {
  const slug = p.url.replace('.html', '');
  return slug === currentPage || (currentPage === 'home' && p.url === 'index.html');
});
const nextPage = currentIndex >= 0 && currentIndex < PAGES_ORDER.length - 1 ? PAGES_ORDER[currentIndex + 1] : null;
const prevPage = currentIndex > 0 ? PAGES_ORDER[currentIndex - 1] : null;

// تحديث أزرار التنقل
const prevBtn = document.querySelector('.page-nav-btn.prev');
const nextBtn = document.querySelector('.page-nav-btn.next');

if (prevBtn) {
  if (prevPage) {
    prevBtn.querySelector('.label-main').textContent = prevPage.label;
    prevBtn.addEventListener('click', () => navigateTo(prevPage.url));
  } else {
    prevBtn.classList.add('disabled');
    prevBtn.querySelector('.label-main').textContent = '—';
  }
}

if (nextBtn) {
  if (nextPage) {
    nextBtn.querySelector('.label-main').textContent = nextPage.label;
    nextBtn.addEventListener('click', () => navigateTo(nextPage.url));
  } else {
    nextBtn.classList.add('disabled');
    nextBtn.querySelector('.label-main').textContent = '—';
  }
}

// ==================== مؤشر الترتيب الجانبي - الضغط ====================
document.querySelectorAll('.progress-dot').forEach((dot, index) => {
  dot.addEventListener('click', () => {
    const target = PAGES_ORDER[index];
    if (target && index !== currentIndex) {
      navigateTo(target.url);
    }
  });
});

// ==================== انتقال عند الضغط على روابط الناف ====================
document.querySelectorAll('a[data-nav]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href !== '#' && !href.startsWith('http') && !href.startsWith('tel:') && !href.startsWith('mailto:')) {
      e.preventDefault();
      // إغلاق قائمة الموبايل لو مفتوحة
      if (mobileMenu) mobileMenu.classList.remove('open');
      navigateTo(href);
    }
  });
});
