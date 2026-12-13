/* ZC Flevo · Homepage: wisselende hero-foto's.
   Alle content is ook zonder JavaScript zichtbaar. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Hero: foto wisselt elke 7 seconden met een zachte overgang.
     Niet bij "beperkte beweging", en gepauzeerd als het tabblad niet zichtbaar is. */
  (function () {
    var slides = [].slice.call(document.querySelectorAll('.hp-hero-slide'));
    var dots = [].slice.call(document.querySelectorAll('.hp-hero-dot'));
    if (slides.length < 2) return;
    var current = 0, timer = null, DELAY = 7000;

    function show(i) {
      slides[current].classList.remove('is-active');
      slides[current].setAttribute('aria-hidden', 'true');
      if (dots[current]) dots[current].removeAttribute('aria-current');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      slides[current].removeAttribute('aria-hidden');
      if (dots[current]) dots[current].setAttribute('aria-current', 'true');
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() {
      stop();
      if (reduce || document.hidden) return;
      timer = setInterval(function () { show(current + 1); }, DELAY);
    }
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { show(i); start(); });
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
    start();
  })();
})();
