// ==================== شاشة اللودينج ====================
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader-screen');
    if (loader) loader.classList.add('hidden');
  }, 1000);
});

// ==================== مؤشر الأقسام (Side Dots) ====================
const sections = document.querySelectorAll('.snap-section[data-section]');
const indicators = document.querySelectorAll('.indicator-dot');

const observerOptions = {
  threshold: 0.5,
  root: null,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('data-section');
      // إزالة active من الكل
      indicators.forEach(dot => dot.classList.remove('active'));
      // تفعيل النقطة المطابقة
      const activeDot = document.querySelector(`.indicator-dot[data-target="${id}"]`);
      if (activeDot) activeDot.classList.add('active');
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// النقاط: ضغط ينقل للقسم
indicators.forEach(dot => {
  dot.addEventListener('click', () => {
    const target = dot.getAttribute('data-target');
    const targetSection = document.querySelector(`[data-section="${target}"]`);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ==================== Header - تأثير عند التمرير ====================
const header = document.querySelector('.main-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.background = 'rgba(5, 10, 24, 0.92)';
    header.style.padding = '0.875rem 0';
  } else {
    header.style.background = 'rgba(5, 10, 24, 0.7)';
    header.style.padding = '1.25rem 0';
  }
});

// ==================== قائمة الموبايل ====================
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // إغلاق القائمة عند الضغط على رابط
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}

// ==================== تنعيم سكرول الروابط الداخلية ====================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ==================== فلتر المشاريع ====================
const projectFilters = document.querySelectorAll('.project-filter');
const projectCards = document.querySelectorAll('.project-card-filterable');

projectFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    // تحديث الزر النشط
    projectFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // فلترة الكروت
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
        setTimeout(() => card.style.opacity = '1', 10);
      } else {
        card.style.opacity = '0';
        setTimeout(() => card.style.display = 'none', 200);
      }
    });
  });
});
