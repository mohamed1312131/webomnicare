// Runs before the first paint on every page after the first one (BaseLayout loads it in the
// head without blocking, from an address browsers keep for a year). In two cases the page stays blank for a few
// moments, so it never shows the wrong position or the plain layout first.
(function () {
  var root = document.documentElement;
  var hold = function (name, limit) {
    var show = function () { root.removeAttribute(name); };
    root.setAttribute(name, '');
    // The page scripts remove the attribute themselves. These two are safety nets if they never run.
    addEventListener('load', function () { setTimeout(show, 400); });
    setTimeout(show, limit);
  };

  // 1. The visitor changed language in the middle of a page: src/scripts/language-place.ts puts
  //    the new page at the same place, then shows it. Until then the old page stays on screen
  //    (src/styles/base.css holds its picture during the page transition), and the first frame
  //    waits for the whole page to be read (the link below; this script runs in the head).
  try {
    var place = JSON.parse(sessionStorage.getItem('oc-place') || 'null');
    if (place && place.to === location.pathname && Date.now() - place.at < 15000) {
      hold('data-place-pending', 1500);
      // Only possible while the body has not started (the usual case: this file is in memory).
      if (!document.body) {
        var wait = document.createElement('link');
        wait.rel = 'expect';
        wait.href = '#page-end';
        wait.setAttribute('blocking', 'render');
        document.head.appendChild(wait);
      }
    }
  } catch (error) { /* Storage is blocked: the page opens at the top. */ }

  // 2. Pages with scroll motion (the script tag carries data-motion), on a desktop screen, when
  //    the browser is about to restore a scroll position (reload, back, or a link to an anchor):
  //    blank until the motion layout is ready. A normal visit that starts at the top is never
  //    held back.
  if (!document.currentScript || !document.currentScript.hasAttribute('data-motion')) return;
  if (!matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return;
  var entry = performance.getEntriesByType('navigation')[0];
  var restored = (entry && (entry.type === 'reload' || entry.type === 'back_forward')) || location.hash.length > 1;
  if (restored) hold('data-motion-pending', 2500);
})();
