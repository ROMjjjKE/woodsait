/* ЧП «ВудСайт»: меню-панель, заявка, год */
var WA_BASE = 'https://wa.me/375297422227';

document.addEventListener('DOMContentLoaded', function () {
  initDrawer();
  initForm();
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

function initDrawer() {
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  if (!burger || !drawer) return;
  var lastFocus = null;

  function focusables() {
    return Array.prototype.slice.call(drawer.querySelectorAll('a[href], button:not([disabled])'));
  }
  function open() {
    lastFocus = document.activeElement;
    drawer.hidden = false;
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    var f = focusables()[0];
    if (f) f.focus({ preventScroll: true });
  }
  function close() {
    drawer.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  burger.addEventListener('click', function () {
    if (drawer.hidden) open(); else close();
  });
  var closeBtn = document.getElementById('drawer-close');
  if (closeBtn) closeBtn.addEventListener('click', close);
  drawer.addEventListener('click', function (e) {
    if (e.target.closest('a')) { close(); return; }
    if (!e.target.closest('.drawer__inner')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (drawer.hidden) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      var items = focusables();
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1180 && !drawer.hidden) close();
  });
}

function initForm() {
  var form = document.getElementById('lead-form');
  if (!form) return;
  var ok = document.getElementById('form-ok');
  var pre = document.getElementById('order-text');
  var copy = document.getElementById('copy-order');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
    var name = v('f-name'), tel = v('f-tel');
    if (!name || !tel) {
      var bad = !name ? document.getElementById('f-name') : document.getElementById('f-tel');
      if (bad) bad.focus();
      return;
    }
    var lines = [
      'Заявка с сайта ВудСайт',
      'Имя: ' + name,
      'Телефон: ' + tel,
      'Что нужно: ' + v('f-what'),
      v('f-vol') ? 'Объём: ' + v('f-vol') + ' м³' : '',
      v('f-where') ? 'Где лежит материал: ' + v('f-where') : '',
      v('f-note') ? 'Детали: ' + v('f-note') : ''
    ].filter(Boolean);
    var text = lines.join('\n');
    if (pre) pre.textContent = text;
    var url = WA_BASE + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
    form.querySelectorAll('.field, .btn, .form__note').forEach(function (el) { el.hidden = true; });
    if (ok) ok.hidden = false;
    if (copy) {
      copy.addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(text);
      });
    }
  });
}
