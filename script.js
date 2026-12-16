/* =========================================================
   NEW ZAM ZAM SWEET & BAKERY — script.js
   Catalogue rendering, filtering, search, WhatsApp enquiries,
   bulk order form, navigation and UI behaviour.
   ========================================================= */
(function () {
  'use strict';

  var SHOP = window.SHOP_INFO;
  var PRODUCTS = (window.PRODUCTS || []).filter(function (p) { return p.visible !== false; });

  /* ---------- helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function waLink(message) {
    return 'https://wa.me/' + SHOP.phoneIntl + '?text=' + encodeURIComponent(message);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function formatPrice(p) {
    if (typeof p.price === 'number' && p.price > 0) {
      return '₹' + p.price.toLocaleString('en-IN') + (p.priceUnit ? ' ' + p.priceUnit : '');
    }
    return 'Price on enquiry';
  }

  function availabilityLine(p) {
    if (p.available === true) return 'Available today';
    if (p.available === false) return 'Currently unavailable';
    return 'Availability on enquiry';
  }

  var WA_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9a11.6 11.6 0 0 0 4.5 4.3c1.7.8 2.4.9 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.2z"/></svg>';

  function productEnquiryMessage(p) {
    return 'Hello ' + SHOP.name + '!\n\n' +
      'I would like to enquire about:\n\n' +
      'Product: ' + p.name + '\n\n' +
      'Please share the current price, available quantities and details.\n\n' +
      'Thank you!';
  }

  /* ---------- product card ---------- */
  function cardHTML(p) {
    return '' +
      '<article class="card reveal" data-id="' + esc(p.id) + '">' +
        '<div class="card-media">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" width="640" height="480">' +
          '<span class="card-tag">' + esc(p.category) + '</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p class="desc">' + esc(p.description) + '</p>' +
          '<div class="card-foot">' +
            '<div class="price">' + esc(formatPrice(p)) +
              '<small>' + esc(availabilityLine(p)) + '</small>' +
            '</div>' +
            '<button type="button" class="btn-enquire" data-enquire="' + esc(p.id) + '" ' +
              'aria-label="Enquire about ' + esc(p.name) + ' on WhatsApp">' +
              WA_ICON + '<span>Enquire</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------- featured products ---------- */
  var FEATURED_IDS = ['gulab-jamun', 'kaju-katli', 'rasmalai', 'motichoor-laddu', 'jalebi', 'nankhatai'];
  function renderFeatured() {
    var mount = $('#featuredGrid');
    if (!mount) return;
    var html = FEATURED_IDS.map(function (id) {
      var p = PRODUCTS.find(function (x) { return x.id === id; });
      return p ? cardHTML(p) : '';
    }).join('');
    mount.innerHTML = html;
  }

  /* ---------- catalogue: filter + search ---------- */
  var state = { category: 'All Products', query: '' };

  function renderCatalogue() {
    var mount = $('#catalogueGrid');
    var empty = $('#emptyState');
    var count = $('#resultsCount');
    if (!mount) return;

    var q = state.query.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      var inCat = state.category === 'All Products' || p.category === state.category;
      var inQuery = q === '' || p.name.toLowerCase().indexOf(q) !== -1;
      return inCat && inQuery;
    });

    mount.innerHTML = list.map(cardHTML).join('');
    if (count) {
      count.innerHTML = 'Showing <b>' + list.length + '</b> of ' + PRODUCTS.length + ' products';
    }
    if (empty) empty.classList.toggle('show', list.length === 0);
    observeReveals(mount);
  }

  function bindToolbar() {
    var chips = $all('.chip[data-filter]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.category = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        renderCatalogue();
      });
    });

    var search = $('#productSearch');
    var timer = null;
    if (search) {
      search.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          state.query = search.value;
          renderCatalogue();
        }, 160);
      });
    }

    // nav links that point at a specific category
    $all('[data-filter-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        var target = link.getAttribute('data-filter-link');
        var chip = $('.chip[data-filter="' + target + '"]');
        if (chip) chip.click();
      });
    });
  }

  /* ---------- WhatsApp enquiries (event delegation) ---------- */
  function bindEnquiries() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-enquire]') : null;
      if (!btn) return;
      var p = PRODUCTS.find(function (x) { return x.id === btn.getAttribute('data-enquire'); });
      if (!p) return;
      window.open(waLink(productEnquiryMessage(p)), '_blank', 'noopener');
    });
  }

  /* ---------- bulk order form ---------- */
  function normalisePhone(raw) {
    var digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
    if (digits.length === 11 && digits.charAt(0) === '0') digits = digits.slice(1);
    return digits;
  }

  function validateBulkForm(form) {
    var ok = true;
    function flag(id, valid) {
      var field = $('#' + id);
      if (field) field.closest('.field').classList.toggle('invalid', !valid);
      if (!valid) ok = false;
      return valid;
    }
    var name = form.elements.bulkName.value.trim();
    flag('bulkName', name.length >= 2);

    var phoneDigits = normalisePhone(form.elements.bulkPhone.value);
    flag('bulkPhone', /^[6-9]\d{9}$/.test(phoneDigits));

    flag('bulkOccasion', form.elements.bulkOccasion.value !== '');
    flag('bulkProducts', form.elements.bulkProducts.value.trim().length >= 2);
    flag('bulkQuantity', form.elements.bulkQuantity.value.trim() !== '');
    flag('bulkUnit', form.elements.bulkUnit.value !== '');
    return ok;
  }

  function bulkMessage(form) {
    var get = function (n) { return form.elements[n].value.trim(); };
    var dateVal = get('bulkDate');
    var dateLine = '';
    if (dateVal) {
      var d = new Date(dateVal + 'T00:00:00');
      dateLine = 'Event Date: ' + d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) + '\n';
    }
    return 'Hello ' + SHOP.name + '!\n\n' +
      'I would like to enquire about a bulk order.\n\n' +
      'Name: ' + get('bulkName') + '\n' +
      'Phone: ' + get('bulkPhone') + '\n' +
      'Occasion: ' + get('bulkOccasion') + '\n' +
      dateLine +
      'Products Required: ' + get('bulkProducts') + '\n' +
      'Estimated Quantity: ' + get('bulkQuantity') + '\n' +
      'Quantity Unit: ' + get('bulkUnit') + '\n' +
      (get('bulkMessage') ? 'Additional Requirements: ' + get('bulkMessage') + '\n' : '') +
      '\nPlease share your availability and pricing.\n\nThank you!';
  }

  function bindBulkForm() {
    var form = $('#bulkForm');
    if (!form) return;

    // clear error state as the user types
    form.addEventListener('input', function (e) {
      var field = e.target.closest('.field');
      if (field) field.classList.remove('invalid');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = $('#formStatus');
      if (!validateBulkForm(form)) {
        var firstInvalid = $('.field.invalid input, .field.invalid select, .field.invalid textarea', form);
        if (firstInvalid) firstInvalid.focus();
        if (status) status.classList.remove('show');
        return;
      }
      var btn = $('button[type="submit"]', form);
      btn.disabled = true;
      btn.style.opacity = '.7';
      window.open(waLink(bulkMessage(form)), '_blank', 'noopener');
      if (status) {
        status.textContent = 'WhatsApp has been opened with your enquiry pre-filled. Nothing is booked yet — the shop will confirm availability and pricing with you directly on WhatsApp or phone.';
        status.classList.add('show');
      }
      btn.disabled = false;
      btn.style.opacity = '';
    });
  }

  /* ---------- header, mobile menu, back-to-top ---------- */
  function bindNavigation() {
    var header = $('.site-header');
    var toTop = $('.to-top');
    var waFloat = $('.wa-float');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('scrolled', y > 8);
      if (toTop) toTop.classList.toggle('show', y > 600);
      if (waFloat) waFloat.classList.toggle('show', y > 600);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var burger = $('.hamburger');
    var menu = $('.mobile-menu');
    if (burger && menu) {
      burger.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('menu-locked', open);
      });
      $all('a', menu).forEach(function (a) {
        a.addEventListener('click', function () {
          menu.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('menu-locked');
        });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
          menu.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('menu-locked');
          burger.focus();
        }
      });
    }
  }

  /* ---------- active nav link on scroll ---------- */
  function bindScrollSpy() {
    var links = $all('.main-nav a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var sections = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('active'); });
          var a = map[en.target.id];
          if (a) a.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealObserver = null;
  function observeReveals(scope) {
    var items = $all('.reveal:not(.in)', scope);
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            revealObserver.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    }
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min((i % 4) * 60, 240) + 'ms';
      revealObserver.observe(el);
    });
  }

  /* ---------- dynamic bits ---------- */
  function fillDynamicText() {
    $all('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
    $all('[data-shop-name]').forEach(function (el) { el.textContent = SHOP.name; });
    $all('[data-phone-display]').forEach(function (el) { el.textContent = SHOP.phoneDisplay; });
  }

  /* ---------- init ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    fillDynamicText();
    renderFeatured();
    renderCatalogue();
    bindToolbar();
    bindEnquiries();
    bindBulkForm();
    bindNavigation();
    bindScrollSpy();
    observeReveals(document);
  });
})();
