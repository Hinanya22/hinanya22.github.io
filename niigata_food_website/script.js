if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('pageshow', () => {
  window.scrollTo(0, 0);
}, { once: true });

// スクロールで要素をふわっと表示
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// PC向けオリジナルカーソル
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (finePointer && dot && ring) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  const follow = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(follow);
  };
  follow();

  document.querySelectorAll('a, button, .food-card').forEach(target => {
    target.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
    target.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
  });
}

// スマートフォン用ナビゲーション
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('is-open', !isOpen);
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    });
  });
}

// 料理カードの紹介文を開閉
document.querySelectorAll('.food-detail-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const detail = document.getElementById(button.getAttribute('aria-controls'));
    if (!detail) return;

    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isExpanded));
    button.setAttribute('aria-label', `${button.closest('.food-card').querySelector('h3').textContent.replace(/\s+/g, ' ')}の紹介文を${isExpanded ? '表示' : '閉じる'}`);
    button.closest('.food-photo').classList.toggle('is-detail-open', !isExpanded);
    detail.hidden = isExpanded;
  });
});

