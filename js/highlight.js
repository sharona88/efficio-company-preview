/* Scroll-triggered card highlight: when a tile is in the center of the viewport it lifts and glows. */
(function () {
  var cards = [].slice.call(document.querySelectorAll(".hx-card, .hx-steps li"));
  if (!cards.length) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) document.documentElement.classList.add("hx-reduce");
  if (!("IntersectionObserver" in window)) return;

  /* Middle band of the viewport — roughly the center third. */
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (en) {
        en.target.classList.toggle("is-hot", en.isIntersecting);
      });
    },
    { root: null, rootMargin: "-32% 0px -32% 0px", threshold: 0 }
  );
  cards.forEach(function (c) { io.observe(c); });
})();
