/* =========================================================
   BetOnU — Landing Page · vanilla JS, no libs
   NOTE: Static page, no backend. The Readiness-Check form
   validates client-side and shows a success state only.
   Wire it to a real endpoint / mailto before going live.
   ========================================================= */
(function () {
  'use strict';

  /* ---- Current year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- Nav: scrolled state ---- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  var burger = document.getElementById('navBurger');
  var mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    if (!burger || !mobileMenu) return;
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Menü öffnen');
    mobileMenu.hidden = true;
  }
  function toggleMenu() {
    if (!burger || !mobileMenu) return;
    var open = burger.getAttribute('aria-expanded') === 'true';
    if (open) {
      closeMenu();
    } else {
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Menü schließen');
      mobileMenu.hidden = false;
    }
  }
  if (burger) burger.addEventListener('click', toggleMenu);
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }
  // Close menu on resize to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980) closeMenu();
  });

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---- FAQ: single-open accordion ---- */
  var faqItems = document.querySelectorAll('#faqList details');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---- Form validation + success ---- */
  var form = document.getElementById('checkForm');
  if (form) {
    var submitBtn = document.getElementById('submitBtn');
    var success = document.getElementById('formSuccess');
    var successName = document.getElementById('successName');

    function setError(field, msg) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.toggle('has-error', !!msg);
      var errEl = wrap.querySelector('.field__error');
      if (errEl) errEl.textContent = msg || '';
    }

    function validateField(field) {
      var val = (field.value || '').trim();
      if (!val) {
        setError(field, 'Bitte ausfüllen.');
        return false;
      }
      if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setError(field, 'Bitte eine gültige E-Mail eingeben.');
        return false;
      }
      setError(field, '');
      return true;
    }

    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select'));

    // Validate on blur (not on every keystroke)
    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      field.addEventListener('input', function () {
        var wrap = field.closest('.field');
        if (wrap && wrap.classList.contains('has-error')) validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var firstInvalid = null;
      var allValid = true;
      fields.forEach(function (field) {
        var ok = validateField(field);
        if (!ok && !firstInvalid) firstInvalid = field;
        if (!ok) allValid = false;
      });

      if (!allValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Simulate async submit (no backend on a static page)
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;

      var nameVal = (form.querySelector('#f-name').value || 'du').trim().split(' ')[0];

      window.setTimeout(function () {
        if (successName) successName.textContent = nameVal;
        if (success) success.hidden = false;
        submitBtn.classList.remove('is-loading');
      }, 850);
    });
  }
})();
