(function () {
  'use strict';
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      nav.classList.toggle('is-open', !open);
      document.body.classList.toggle('nav-open', !open);
    });
    nav.addEventListener('click', function (event) {
      if (event.target && event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.classList.remove('nav-open');
      }
    });
  }
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var buttons = group.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('[data-project-category]');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var active = button.getAttribute('data-filter');
        buttons.forEach(function (item) { item.classList.toggle('is-active', item === button); item.setAttribute('aria-pressed', item === button ? 'true' : 'false'); });
        cards.forEach(function (card) {
          var categories = (card.getAttribute('data-project-category') || '').split(',');
          card.hidden = active !== 'all' && categories.indexOf(active) === -1;
        });
      });
    });
  });
})();
