(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Jahr im Footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Navigation: Hintergrund beim Scrollen verstärken
  var nav = document.getElementById("nav");
  function onScroll() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 20);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Scroll-Reveal
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { observer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }

  // Rotierendes Wort in der Überschrift
  var rotator = document.getElementById("rotator");
  if (rotator && !reduceMotion) {
    var words = ["bauen", "lernen", "wachsen", "entscheiden"];
    var index = 0;
    setInterval(function () {
      rotator.classList.add("out");
      setTimeout(function () {
        index = (index + 1) % words.length;
        rotator.textContent = words[index];
        rotator.classList.remove("out");
      }, 350);
    }, 2800);
  }
})();
