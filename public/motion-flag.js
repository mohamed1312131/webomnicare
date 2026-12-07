// Runs before the first paint on pages with scroll motion. When the browser is about to
// restore a scroll position (reload, back, or a link to an anchor) on a desktop screen, the
// page stays blank until the motion layout is ready, instead of flashing the plain layout
// first. A normal visit that starts at the top is never held back.
(function () {
  var root = document.documentElement;
  if (!matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return;
  var entry = performance.getEntriesByType('navigation')[0];
  var restored = (entry && (entry.type === 'reload' || entry.type === 'back_forward')) || location.hash.length > 1;
  if (!restored) return;
  root.setAttribute('data-motion-pending', '');
  var show = function () { root.removeAttribute('data-motion-pending'); };
  // The motion script removes the attribute itself. These two are safety nets if it never runs.
  addEventListener('load', function () { setTimeout(show, 400); });
  setTimeout(show, 2500);
})();
