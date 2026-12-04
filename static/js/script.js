// Quiz countdown: counts down locally, then asks the server to confirm time is up.
(function () {
  var timer = document.getElementById('timer');
  if (!timer) return;
  var text = document.getElementById('timer-text');
  var bar = document.getElementById('timer-bar');
  var total = parseFloat(timer.dataset.total);
  var end = Date.now() + parseFloat(timer.dataset.seconds) * 1000;

  function tick() {
    var left = Math.max(0, (end - Date.now()) / 1000);
    text.textContent = Math.ceil(left) + 's';
    bar.style.width = (left / total * 100) + '%';
    if (left <= 10) timer.classList.add('urgent');
    if (left <= 0) { window.location.href = timer.dataset.timeupUrl; return; }
    setTimeout(tick, 250);
  }
  tick();
})();

// Falling snow (skipped if the visitor prefers reduced motion).
(function () {
  var canvas = document.getElementById('snow');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = canvas.getContext('2d');
  var flakes = [], w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    var count = Math.min(120, Math.floor(w / 12));
    while (flakes.length < count) flakes.push(make(true));
    flakes.length = count;
  }
  function make(anywhere) {
    return { x: Math.random() * w, y: anywhere ? Math.random() * h : -10,
             r: Math.random() * 2.6 + 0.8, s: Math.random() * 0.8 + 0.4,
             d: Math.random() * Math.PI * 2 };
  }
  function frame() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.4;
      if (f.y > h + 10) flakes[i] = make(false);
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', resize);
  resize(); frame();
})();
