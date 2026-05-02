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

// ==================== Page Transition ====================
function navigateTo(url) {
  const transition = document.getElementById('page-transition');
  if (transition) {
    transition.classList.add('active');
    setTimeout(() => {
      window.location.href = url;
    }, 500);
  } else {
    window.location.href = url;
  }
}

// ==================== Sequential Page Navigation ====================
const currentPage = document.body.dataset.page || 'home';
const currentIndex = PAGES_ORDER.findIndex(p => p.url.replace('.html','') === currentPage || (currentPage === 'home' && p.url === 'index.html'));
const nextPage = currentIndex < PAGES_ORDER.length - 1 ? PAGES_ORDER[currentIndex + 1] : null;
const prevPage = currentIndex > 0 ? PAGES_ORDER[currentIndex - 1] : null;

let isTransitioning = false;
let scrollLockReleased = false;

// عرض المؤشرات
const nextHint = document.querySelector('.next-page-hint');
const prevHint = document.querySelector('.prev-page-hint');
const nextHintLabel = document.querySelector('.next-page-hint-label');
const prevHintLabel = document.querySelector('.prev-page-hint-label');

if (nextPage && nextHintLabel) {
  nextHintLabel.textContent = `التالي: ${nextPage.label}`;
}
if (prevPage && prevHintLabel) {
  prevHintLabel.textContent = `السابق: ${prevPage.label}`;
}

// ==================== كشف وصول النهاية ====================
function checkScrollEdges() {
  if (isTransitioning) return;

  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const distanceFromBottom = documentHeight - (scrollY + windowHeight);
  const distanceFromTop = scrollY;

  // إظهار/إخفاء المؤشرات بناءً على القرب من الحواف
  if (nextPage && nextHint) {
    if (distanceFromBottom < 200) {
      nextHint.classList.add('visible');
    } else {
      nextHint.classList.remove('visible');
    }
  }

  if (prevPage && prevHint) {
    if (distanceFromTop < 100 && scrollY > 0) {
      prevHint.classList.add('visible');
    } else {
      prevHint.classList.remove('visible');
    }
  }
}

window.addEventListener('scroll', checkScrollEdges);
checkScrollEdges();

// ==================== الانتقال التلقائي بالعجلة ====================
let wheelAccumulator = 0;
let wheelTimeout = null;
const WHEEL_THRESHOLD = 150; // كمية السكرول المطلوبة للتحفيز

window.addEventListener('wheel', (e) => {
  if (isTransitioning) {
    e.preventDefault();
    return;
  }

  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const distanceFromBottom = documentHeight - (scrollY + windowHeight);
  const distanceFromTop = scrollY;

  // النزول للأسفل في أسفل الصفحة → الصفحة التالية
  if (e.deltaY > 0 && distanceFromBottom < 5 && nextPage) {
    wheelAccumulator += e.deltaY;
    clearTimeout(wheelTimeout);
    wheelTimeout = setTimeout(() => { wheelAccumulator = 0; }, 300);

    if (wheelAccumulator > WHEEL_THRESHOLD) {
      isTransitioning = true;
      e.preventDefault();
      navigateTo(nextPage.url);
    }
  }
  // الطلوع للأعلى في أعلى الصفحة → الصفحة السابقة
  else if (e.deltaY < 0 && distanceFromTop < 5 && prevPage) {
    wheelAccumulator += Math.abs(e.deltaY);
    clearTimeout(wheelTimeout);
    wheelTimeout = setTimeout(() => { wheelAccumulator = 0; }, 300);

    if (wheelAccumulator > WHEEL_THRESHOLD) {
      isTransitioning = true;
      e.preventDefault();
      // عند الانتقال للصفحة السابقة، نفتحها في الأسفل
      sessionStorage.setItem('scrollToBottom', 'true');
      navigateTo(prevPage.url);
    }
  }
}, { passive: false });

// ==================== دعم اللمس (Touch) ====================
let touchStartY = 0;
let touchAccumulator = 0;
let touchTimeout = null;

window.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (isTransitioning) return;

  const touchY = e.touches[0].clientY;
  const delta = touchStartY - touchY;
  touchStartY = touchY;

  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const distanceFromBottom = documentHeight - (scrollY + windowHeight);
  const distanceFromTop = scrollY;

  if (delta > 0 && distanceFromBottom < 5 && nextPage) {
    touchAccumulator += delta;
    clearTimeout(touchTimeout);
    touchTimeout = setTimeout(() => { touchAccumulator = 0; }, 400);

    if (touchAccumulator > 100) {
      isTransitioning = true;
      navigateTo(nextPage.url);
    }
  } else if (delta < 0 && distanceFromTop < 5 && prevPage) {
    touchAccumulator += Math.abs(delta);
    clearTimeout(touchTimeout);
    touchTimeout = setTimeout(() => { touchAccumulator = 0; }, 400);

    if (touchAccumulator > 100) {
      isTransitioning = true;
      sessionStorage.setItem('scrollToBottom', 'true');
      navigateTo(prevPage.url);
    }
  }
}, { passive: true });

// ==================== فتح الصفحة من الأسفل (عند الرجوع) ====================
window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('scrollToBottom') === 'true') {
    sessionStorage.removeItem('scrollToBottom');
    setTimeout(() => {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'instant'
      });
    }, 100);
  }
});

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
      navigateTo(href);
    }
  });
});
