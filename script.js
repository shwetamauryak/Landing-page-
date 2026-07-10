/* ==========================================================
   TravelNest — Script
   Handles: navbar scroll state, hamburger menu, smooth scroll,
   scroll fade-in animations, and back-to-top button.
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Navbar background on scroll ---------- */
  const navbar = document.getElementById('navbar');

  function updateNavbar(){
    if(window.scrollY > 40){
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  updateNavbar(); // run once in case page loads mid-scroll
  window.addEventListener('scroll', updateNavbar);

  /* ---------- 2. Hamburger menu (mobile) ---------- */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  function closeMenu(){
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the mobile menu whenever a nav link is tapped
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* ---------- 3. Smooth scrolling for in-page links ---------- */
  // (CSS `scroll-behavior: smooth` already handles most of this,
  // but we add an offset here so the fixed navbar never covers the target)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const targetId = this.getAttribute('href');
      if(targetId.length <= 1) return; // ignore bare "#"
      const target = document.querySelector(targetId);
      if(!target) return;

      e.preventDefault();
      const navHeight = navbar.offsetHeight + 20;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  /* ---------- 4. Fade-in animation on scroll ---------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if('IntersectionObserver' in window){
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          // stagger children slightly for a nicer group reveal
          entry.target.style.transitionDelay = `${(entry.target.dataset.delay || 0)}ms`;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything if IntersectionObserver isn't supported
    fadeEls.forEach(el => el.classList.add('is-visible'));
  }

  // Add a small staggered delay to cards that sit inside the same grid row
  ['.destinations__grid', '.why-us__grid', '.packages__grid', '.testimonials__grid'].forEach(selector => {
    const grid = document.querySelector(selector);
    if(!grid) return;
    [...grid.children].forEach((card, i) => {
      card.dataset.delay = i * 90;
    });
  });

  /* ---------- 5. Back-to-top button ---------- */
  const backToTop = document.getElementById('backToTop');

  function toggleBackToTop(){
    if(window.scrollY > 500){
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop);

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 6. Auto-update footer copyright year ---------- */
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

});
