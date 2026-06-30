/* ============================================================
   KEVIN SPORTS — Main Application
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initCursorGlow();
  initBackToTop();
  renderProducts();
  renderBrands();
  renderTournaments();
  renderWhyCards();
  renderReviews();
  renderInstagram();
  renderFAQ();
  initHeroParticles();
  try { if (typeof initHeroScene === 'function') initHeroScene(); } catch(e) { console.warn('3D scene error:', e); }
  setTimeout(() => { try { initAnimations(); } catch(e) { console.warn('GSAP error:', e); } }, 300);
});

/* ── Loader ─────────────────────────────────────────────── */
function initLoader() {
  const bar = document.getElementById('loaderBar');
  const pct = document.getElementById('loaderPercent');
  const loader = document.getElementById('page-loader');
  if (!bar || !pct || !loader) return;
  let progress = 0;
  const iv = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(iv);
      setTimeout(() => loader.classList.add('loaded'), 400);
    }
    if (bar) bar.style.width = progress + '%';
    if (pct) pct.textContent = Math.round(progress) + '%';
  }, 150);
  // Failsafe: force dismiss after 3 seconds
  setTimeout(() => { clearInterval(iv); loader.classList.add('loaded'); }, 3000);
}

/* ── Navigation ─────────────────────────────────────────── */
function initNav() {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  });

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    links.classList.toggle('open');
  });

  links.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      links.classList.remove('open');
    });
  });
}

/* ── Cursor Glow ────────────────────────────────────────── */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.innerWidth < 768) return;
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

/* ── Back To Top ────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Hero Particles ─────────────────────────────────────── */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'hero__particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.width = p.style.height = (Math.random() * 3 + 2) + 'px';
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.opacity = Math.random() * 0.3 + 0.1;
    container.appendChild(p);
  }
}

/* ── Products ───────────────────────────────────────────── */
const products = [
  { name: 'Adidas Copa Pure II', brand: 'Adidas', price: 8999, original: 12999, rating: 4.8, reviews: 124, category: 'football', badge: 'SALE', stock: true, img: 'assets/images/football.png' },
  { name: 'SG English Willow Bat', brand: 'SG', price: 15499, original: 19999, rating: 4.9, reviews: 89, category: 'cricket', badge: 'BEST', stock: true, img: 'assets/images/cricket.png' },
  { name: 'Yonex Astrox 88D Pro', brand: 'Yonex', price: 12999, original: 16999, rating: 4.7, reviews: 67, category: 'badminton', badge: 'NEW', stock: true, img: 'assets/images/badminton.png' },
  { name: 'Nike Mercurial Vapor 15', brand: 'Nike', price: 14999, original: 19999, rating: 4.9, reviews: 203, category: 'shoes', badge: 'HOT', stock: true, img: 'assets/images/shoes.png' },
  { name: 'DSC Intense Pro Bat', brand: 'DSC', price: 7999, original: 11999, rating: 4.6, reviews: 156, category: 'cricket', badge: 'SALE', stock: true, img: 'assets/images/cricket.png' },
  { name: 'Nivia Pro Football', brand: 'Nivia', price: 1299, original: 1999, rating: 4.5, reviews: 312, category: 'football', badge: '', stock: true, img: 'assets/images/football.png' },
  { name: 'Puma Ultra Play FG', brand: 'Puma', price: 6499, original: 8999, rating: 4.7, reviews: 98, category: 'shoes', badge: 'NEW', stock: true, img: 'assets/images/shoes.png' },
  { name: 'Cosco Hi-Power Volley', brand: 'Cosco', price: 899, original: 1499, rating: 4.3, reviews: 78, category: 'volleyball', badge: '', stock: true, img: 'assets/images/accessories.png' },
];

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = products.map((p, i) => `
    <div class="product-card" data-category="${p.category}" style="--delay:${i * 0.1}s">
      <div class="product-card__image">
        ${p.badge ? `<span class="product-card__badge product-card__badge--${p.badge === 'NEW' ? 'new' : 'sale'}">${p.badge}</span>` : ''}
        <div class="product-card__actions">
          <button class="product-card__action-btn" title="Wishlist">♡</button>
          <button class="product-card__action-btn" title="Quick View">👁</button>
        </div>
        <img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;">
      </div>
      <div class="product-card__body">
        <div class="product-card__brand">${p.brand}</div>
        <h3 class="product-card__name">${p.name}</h3>
        <div class="product-card__rating">
          <span class="product-card__stars">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 ? '☆' : ''}</span>
          <span class="product-card__reviews">(${p.reviews})</span>
        </div>
        <div class="product-card__price">
          <span class="product-card__price-current">₹${p.price.toLocaleString()}</span>
          ${p.original ? `<span class="product-card__price-original">₹${p.original.toLocaleString()}</span>` : ''}
        </div>
        ${p.stock ? '<div class="product-card__stock">✓ In Stock</div>' : ''}
      </div>
    </div>
  `).join('');

  // Tab filtering
  document.querySelectorAll('.bestsellers__tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.bestsellers__tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      document.querySelectorAll('.product-card').forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
      });
    });
  });
}

/* ── Brands ─────────────────────────────────────────────── */
function renderBrands() {
  const brands = ['NIKE', 'ADIDAS', 'PUMA', 'MRF', 'SG', 'SS', 'DSC', 'YONEX', 'COSCO', 'NIVIA', 'VECTOR X'];
  const track = document.getElementById('brandsTrack');
  const items = brands.concat(brands).map(b => `<div class="brands__item">${b}</div>`).join('');
  track.innerHTML = items;
}


/* ── Tournaments ────────────────────────────────────────── */
function renderTournaments() {
  const events = [
    { type: 'Football', title: 'Kevin Sports Premier League', month: 'JUL', day: '15', venue: 'Kevin Sports Turf', prize: '₹50,000', target: new Date('2026-07-15') },
    { type: 'Cricket', title: 'T10 Night Cricket Bash', month: 'AUG', day: '05', venue: 'Local Stadium', prize: '₹30,000', target: new Date('2026-08-05') },
    { type: 'Football', title: 'School Championship Cup', month: 'AUG', day: '20', venue: 'Kevin Sports Turf', prize: 'Trophies + Medals', target: new Date('2026-08-20') },
    { type: 'Multi-Sport', title: 'College Inter-Sports Fest', month: 'SEP', day: '10', venue: 'Multiple Venues', prize: '₹1,00,000', target: new Date('2026-09-10') },
  ];

  document.getElementById('tournamentsGrid').innerHTML = events.map(e => {
    const diff = e.target - new Date();
    const days = Math.max(0, Math.floor(diff / 86400000));
    const hours = Math.max(0, Math.floor((diff % 86400000) / 3600000));
    return `
    <div class="tournament-card reveal">
      <div class="tournament-card__date"><span class="tournament-card__date-month">${e.month}</span><span class="tournament-card__date-day">${e.day}</span></div>
      <div class="tournament-card__body">
        <div class="tournament-card__type">${e.type}</div>
        <h3 class="tournament-card__title">${e.title}</h3>
        <div class="tournament-card__meta"><span>📍 ${e.venue}</span><span>🏆 ${e.prize}</span></div>
        <div class="tournament-card__countdown">
          <div class="countdown-unit"><div class="countdown-unit__value">${days}</div><div class="countdown-unit__label">Days</div></div>
          <div class="countdown-unit"><div class="countdown-unit__value">${hours}</div><div class="countdown-unit__label">Hours</div></div>
        </div>
      </div>
    </div>
  `}).join('');
}

/* ── Why Cards ──────────────────────────────────────────── */
function renderWhyCards() {
  const cards = [
    { icon: '🏪', title: 'Largest Collection', desc: 'Over 500+ premium products from top brands all under one roof.', counter: '500+', label: 'Products' },
    { icon: '✅', title: '100% Authentic', desc: 'Every product is sourced directly from authorized brand distributors.', counter: '100%', label: 'Genuine' },
    { icon: '⚡', title: 'Same Day Delivery', desc: 'Order before 2 PM and get your gear delivered the same day locally.', counter: '2HR', label: 'Delivery' },
    { icon: '💰', title: 'Best Prices', desc: 'Price match guarantee. Found cheaper? We\'ll beat it.', counter: '₹0', label: 'Extra Cost' },
  ];
  document.getElementById('whyGrid').innerHTML = cards.map(c => `
    <div class="why-card reveal">
      <div class="why-card__icon">${c.icon}</div>
      <div class="why-card__counter" data-counter="${c.counter}">${c.counter}</div>
      <h3 class="why-card__title">${c.title}</h3>
      <p class="why-card__desc">${c.desc}</p>
    </div>
  `).join('');
}

/* ── Reviews ────────────────────────────────────────────── */
function renderReviews() {
  const reviews = [
    { name: 'Rahul M.', role: 'Football Player', text: 'Best sports store in the area! The quality of football boots I got here is unmatched. Plus the turf is absolutely world-class.', stars: 5, initials: 'RM' },
    { name: 'Priya S.', role: 'Badminton Coach', text: 'I bulk-order all my academy equipment from Kevin Sports. Great prices, genuine products, and fantastic customer service every time.', stars: 5, initials: 'PS' },
    { name: 'Arjun K.', role: 'Cricket Captain', text: 'Got my SG English Willow from here. The staff really knows their cricket gear and helped me pick the perfect bat for my playing style.', stars: 5, initials: 'AK' },
    { name: 'Sneha R.', role: 'Fitness Enthusiast', text: 'The gym accessories section is amazing. From resistance bands to skipping ropes — everything is premium quality at reasonable prices.', stars: 4, initials: 'SR' },
    { name: 'Vikram T.', role: 'School Coach', text: 'We ordered team jerseys and cricket kits for our school. Kevin Sports handled the entire bulk order flawlessly. Highly recommended!', stars: 5, initials: 'VT' },
    { name: 'Anita D.', role: 'Parent', text: 'Bought my son his first cricket kit here. The staff was so patient and helpful with kids. My son loves everything!', stars: 5, initials: 'AD' },
  ];
  document.getElementById('reviewsTrack').innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-card__stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-card__text">"${r.text}"</p>
      <div class="review-card__author">
        <div class="review-card__avatar">${r.initials}</div>
        <div><div class="review-card__name">${r.name}</div><div class="review-card__role">${r.role}</div></div>
      </div>
    </div>
  `).join('');
}

/* ── Instagram ──────────────────────────────────────────── */
function renderInstagram() {
  const images = [
    'https://images.unsplash.com/photo-1518605368461-1ee7e163b27b?q=80&w=600&auto=format&fit=crop', // Football turf
    'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop', // Stadium
    'https://images.unsplash.com/photo-1624880357913-a853bfb20920?q=80&w=600&auto=format&fit=crop', // Badminton
    'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?q=80&w=600&auto=format&fit=crop', // Cricket
    'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=600&auto=format&fit=crop', // Football action
    'https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=600&auto=format&fit=crop', // Basketball
    'https://images.unsplash.com/photo-1606130095817-48f5223e7bce?q=80&w=600&auto=format&fit=crop', // Sports gear
    'https://images.unsplash.com/photo-1628779261073-1991d303af62?q=80&w=600&auto=format&fit=crop'  // Turf night
  ];
  
  document.getElementById('instaGrid').innerHTML = images.map(img => `
    <a href="#" class="instagram__item" style="background: url('${img}') center/cover;">
      <div class="instagram__overlay">
        <div class="instagram__stats">
          <span>❤️ ${Math.floor(Math.random() * 500) + 100}</span>
          <span>💬 ${Math.floor(Math.random() * 50) + 10}</span>
        </div>
        <div class="instagram__icon">📸</div>
      </div>
    </a>
  `).join('');
}

/* ── FAQ ─────────────────────────────────────────────────── */
function renderFAQ() {
  const faqs = [
    { q: 'What brands do you carry?', a: 'We stock Nike, Adidas, Puma, SG, SS, DSC, MRF, Yonex, Cosco, Nivia, Vector X, and many more top sports brands. All products are 100% genuine.' },
    { q: 'How do I book the football turf?', a: 'You can book via WhatsApp, phone call, or visit our store. We recommend booking at least a day in advance for evening and weekend slots.' },
    { q: 'Do you offer bulk/school orders?', a: 'Yes! We offer special discounts for schools, colleges, academies, and corporate bulk orders. Contact us for custom quotes.' },
    { q: 'What are the turf timings?', a: 'The turf is open from 6:00 AM to 11:00 PM, all 7 days a week. Night matches under floodlights are available.' },
    { q: 'Do you deliver across India?', a: 'We offer same-day local delivery and ship across India via trusted courier partners. Most orders arrive within 3-5 business days.' },
    { q: 'Can you customize jerseys?', a: 'Absolutely! We offer custom jersey printing with your team name, player names, and numbers. Minimum order of 10 jerseys required.' },
    { q: 'What is your return policy?', a: 'We accept returns within 7 days of purchase for unused, unaltered products with original tags. Footwear can be exchanged for sizing issues.' },
    { q: 'Do you host tournaments?', a: 'Yes! We regularly organize football leagues, cricket tournaments, and inter-school competitions. Follow our social media for announcements.' },
  ];
  const accordion = document.getElementById('faqAccordion');
  accordion.innerHTML = faqs.map((f, i) => `
    <div class="accordion-item reveal">
      <button class="accordion-trigger" data-index="${i}">${f.q}<span class="icon">+</span></button>
      <div class="accordion-content"><div class="accordion-content__inner">${f.a}</div></div>
    </div>
  `).join('');

  accordion.addEventListener('click', e => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;
    const item = trigger.parentElement;
    const content = item.querySelector('.accordion-content');
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.accordion-item').forEach(el => {
      el.classList.remove('active');
      el.querySelector('.accordion-content').style.maxHeight = '0';
    });
    if (!isActive) {
      item.classList.add('active');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
}

/* ── GSAP Animations ────────────────────────────────────── */
function initAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Reveal elements on scroll
  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        delay: parseFloat(el.style.getPropertyValue('--delay') || '0')
      }
    );
  });

  // Hero title staggered reveal
  gsap.from('.hero__title span', {
    opacity: 0, y: 80, rotationX: 20,
    stagger: 0.2, duration: 1.2, ease: 'power4.out', delay: 1.5
  });

  gsap.from('.hero__badge', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', delay: 1 });
  gsap.from('.hero__subtitle', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', delay: 2 });
  gsap.from('.hero__actions', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', delay: 2.3 });

  // Parallax for sections
  gsap.utils.toArray('.section').forEach(section => {
    const bg = section.querySelector('.glow-dot');
    if (bg) {
      gsap.to(bg, {
        y: -100,
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    }
  });

  // Category cards stagger
  gsap.fromTo('.category-card',
    { scale: 0.9, opacity: 0, y: 40 },
    { scale: 1, opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.categories__grid', start: 'top 80%' } }
  );

  // Product cards stagger
  gsap.fromTo('.product-card',
    { y: 60, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.bestsellers__grid', start: 'top 80%' } }
  );

  // Brands marquee speed
  gsap.from('.brands__track', {
    x: -100, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '.brands', start: 'top 85%' }
  });

  // Turf hero parallax
  gsap.fromTo('.turf__hero', 
    { scale: 0.95, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.turf__hero', start: 'top 80%' } }
  );

  // Why cards counter animation
  document.querySelectorAll('.why-card__counter').forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        el.style.transform = 'scale(1.1)';
        setTimeout(() => el.style.transform = 'scale(1)', 300);
      }
    });
  });
}
