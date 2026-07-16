// ==========================================================================
// Anchor — vanilla JS only (no frameworks/libraries)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      primaryNav.classList.toggle('is-open', !isOpen);
    });

    // Close the menu after choosing a link (mobile only)
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          navToggle.setAttribute('aria-expanded', 'false');
          primaryNav.classList.remove('is-open');
        }
      });
    });

    // Reset nav state if the viewport grows past mobile
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
      }
    });
  }

  /* ---- Sidebar: simple compound-growth projection ---- */
  const monthlyRange = document.getElementById('monthlyRange');
  const monthlyValue = document.getElementById('monthlyValue');
  const projectionTotal = document.getElementById('projectionTotal');

  const YEARS = 10;
  const ANNUAL_RATE = 0.05;

  function formatCurrency(value) {
    return value.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    });
  }

  function calculateFutureValue(monthlyAmount) {
    const monthlyRate = ANNUAL_RATE / 12;
    const months = YEARS * 12;
    // Future value of a monthly contribution series (ordinary annuity)
    const futureValue =
      monthlyAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    return futureValue;
  }

  function updateProjection() {
    if (!monthlyRange || !monthlyValue || !projectionTotal) return;
    const amount = Number(monthlyRange.value);
    monthlyValue.textContent = amount.toString();
    projectionTotal.textContent = formatCurrency(calculateFutureValue(amount));
  }

  if (monthlyRange) {
    monthlyRange.addEventListener('input', updateProjection);
    updateProjection(); // set initial value on load
  }

  /* ---- Footer year ---- */
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ---- Gentle reveal-on-scroll for cards (respects reduced motion) ---- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = document.querySelectorAll('.card');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && cards.length) {
    cards.forEach((card) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(12px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));
  }

});
