// アプリごとの紹介ページ（/batting-log/ など）の共通スクリプト。
// スクリーンショットを順に切り替える（[data-rotator]）。動きを減らす設定の端末では切り替えない。
(function () {
  var INTERVAL = 3200;
  Array.prototype.forEach.call(document.querySelectorAll('[data-rotator]'), function (root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll('img'));
    var dots = root.querySelector('.rotator-dots');
    var toggle = root.querySelector('.rotator-toggle');
    if (slides.length < 2 || !dots || !toggle) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var index = 0, timer = null, stopped = reduce, hovering = false;

    function load(img) { if (img && img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); } }
    function go(next) {
      next = (next + slides.length) % slides.length;
      load(slides[next]);
      slides[index].classList.remove('is-active'); slides[index].setAttribute('aria-hidden', 'true');
      dots.children[index].removeAttribute('aria-current');
      index = next;
      slides[index].classList.add('is-active'); slides[index].removeAttribute('aria-hidden');
      dots.children[index].setAttribute('aria-current', 'true');
      load(slides[(index + 1) % slides.length]); // 次の1枚を先に読み込む
    }
    function schedule() {
      clearTimeout(timer);
      if (stopped || hovering || document.hidden) return;
      timer = setTimeout(function () { go(index + 1); schedule(); }, INTERVAL);
    }
    function setStopped(value) {
      stopped = value;
      toggle.setAttribute('aria-pressed', String(stopped));
      toggle.setAttribute('aria-label', stopped ? '切り替えを再開する' : '切り替えを止める');
      root.classList.toggle('is-stopped', stopped);
      schedule();
    }
    slides.forEach(function (img, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', (i + 1) + '枚目を表示');
      dot.addEventListener('click', function () { go(i); schedule(); });
      dots.appendChild(dot);
    });
    dots.children[0].setAttribute('aria-current', 'true');
    toggle.addEventListener('click', function () { setStopped(!stopped); });
    root.addEventListener('mouseenter', function () { hovering = true; schedule(); });
    root.addEventListener('mouseleave', function () { hovering = false; schedule(); });
    document.addEventListener('visibilitychange', schedule);
    setStopped(stopped);
    window.addEventListener('load', function () { load(slides[1]); });
  });
})();
