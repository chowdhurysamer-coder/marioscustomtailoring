// Mario's Custom Tailoring — one animation (the timeline draw) + today's hours row.
document.documentElement.classList.replace('no-js', 'js');

// Draw the chalk rule when the timeline scrolls into view. Once.
(function () {
  var timelines = document.querySelectorAll('.timeline');
  if (!timelines.length) return;
  if (!('IntersectionObserver' in window)) {
    timelines.forEach(function (t) { t.classList.add('drawn'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('drawn');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });
  timelines.forEach(function (t) { io.observe(t); });
})();

// Emphasize today's row in any hours table. Sunday = 0.
(function () {
  var today = new Date().getDay();
  document.querySelectorAll('[data-day]').forEach(function (row) {
    if (row.getAttribute('data-day').split(',').indexOf(String(today)) !== -1) {
      row.classList.add('today');
    }
  });
})();
