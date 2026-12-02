/* ==========================================================
   Bakuena Mohapi Portfolio - JavaScript (vanilla, no libraries)
   ========================================================== */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var EMAIL = 'mohapibakuena6@gmail.com';

  /* ---- Toast message ---- */
  var toast = $('#toast'), toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3500);
  }

  /* ---- Mobile menu ---- */
  var burger = $('#burger'), menu = $('#menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---- Scroll: sticky nav style, back-to-top, active link ---- */
  var nav = $('#nav'), totop = $('#totop');
  var sections = $$('main section[id]');
  var links = $$('a', menu);
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('scrolled', y > 20);
    totop.classList.toggle('show', y > 500);
    var current = 'home';
    sections.forEach(function (s) { if (y + 140 >= s.offsetTop) current = s.id; });
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---- Typing animation ---- */
  var words = ['Software Developer', 'Web Developer', 'Technology Enthusiast', 'Problem Solver'];
  var typed = $('#typed'), w = 0, c = 0, del = false;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function type() {
    var word = words[w];
    typed.textContent = word.slice(0, c);
    var delay = del ? 45 : 90;
    if (!del && c === word.length) { del = true; delay = 1400; }
    else if (del && c === 0) { del = false; w = (w + 1) % words.length; delay = 350; }
    else { c += del ? -1 : 1; }
    setTimeout(type, delay);
  }
  if (reduce) { typed.textContent = words[0]; } else { type(); }

  /* ---- Reveal on scroll (hidden only when JS runs, so no-JS stays visible) ---- */
  var items = $$('.card, .proj, .timeline li, .photo, .form, blockquote');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  /* ---- Placeholder links (projects + social) ---- */
  $$('.proj-link').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.getAttribute('href') === '#') { e.preventDefault(); showToast('Project link not added yet. Edit index.html to add it.'); }
    });
  });
  $$('.soc-link').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.getAttribute('href') === '#') { e.preventDefault(); showToast('Profile link not added yet. Edit index.html to add it.'); }
    });
  });

  /* ---- Contact form: validation + mailto fallback ---- */
  var form = $('#form');
  var rules = {
    name: function (v) { return v.length >= 2 ? '' : 'Enter your name (at least 2 characters).'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.'; },
    subject: function (v) { return v.length >= 3 ? '' : 'Enter a subject (at least 3 characters).'; },
    message: function (v) { return v.length >= 10 ? '' : 'Write a message of at least 10 characters.'; }
  };
  function check(field) {
    var el = form.elements[field], msg = rules[field](el.value.trim());
    $('#e-' + field).textContent = msg;
    el.classList.toggle('bad', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  Object.keys(rules).forEach(function (f) {
    form.elements[f].addEventListener('blur', function () { check(f); });
    form.elements[f].addEventListener('input', function () { if (form.elements[f].classList.contains('bad')) check(f); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) { showToast('Please fix the highlighted fields.'); return; }
    var body = 'Name: ' + form.elements.name.value.trim() + '\nEmail: ' + form.elements.email.value.trim() + '\n\n' + form.elements.message.value.trim();
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(form.elements.subject.value.trim()) + '&body=' + encodeURIComponent(body);
    showToast('Opening your email app. Press send there to deliver the message.');
    form.reset();
  });

  $('#year').textContent = new Date().getFullYear();
})();
