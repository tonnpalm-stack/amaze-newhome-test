/* Top status strip colour + kiosk mode (?kiosk=1) for the AS-IS prototype */
(function () {
  var BLUE = '#0067FF', K = window.__K;
  var STATUS_IMG = 'v3/st-white.png', STATUS_DARK = 'v3/st-dark.png'; // transparent 8:41 status bars from Figma
  var cache = {};

  var strips = {};
  // แถบบนสุดของภาพหน้าปลายทาง (สูง 1px) ยืดขึ้นไปเป็นพื้นหลังแถบเวลา ให้สี/ไล่เฉดต่อกันพอดี
  function topStrip(img) {
    var key = img.getAttribute('src');
    if (strips[key]) return strips[key];
    try {
      var c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = 1;
      c.getContext('2d').drawImage(img, 0, 1, img.naturalWidth, 1, 0, 0, img.naturalWidth, 1);
      return (strips[key] = c.toDataURL('image/png'));
    } catch (e) { return null; }
  }
  function topColor(img) {
    var key = img.getAttribute('src');
    if (cache[key]) return cache[key];
    try {
      var c = document.createElement('canvas'), w = img.naturalWidth, h = 6;
      c.width = w; c.height = h;
      var x = c.getContext('2d');
      x.drawImage(img, 0, 0, w, h, 0, 0, w, h);
      var d = x.getImageData(0, 0, w, h).data, r = 0, g = 0, b = 0, n = 0;
      for (var i = 0; i < d.length; i += 16) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
      return (cache[key] = 'rgb(' + Math.round(r / n) + ',' + Math.round(g / n) + ',' + Math.round(b / n) + ')');
    } catch (e) { return '#FFFFFF'; }
  }
  function isLight(col) {
    var m = String(col).match(/\d+/g);
    if (!m) return /fff/i.test(col);
    return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) > 150;
  }
  // colour of the open destination page (null when none)
  function destColor(p) {
    var im = p.querySelector('.pimg img');
    if (im) return im.complete && im.naturalWidth ? topColor(im) : null;
    return '#FFFFFF'; // placeholder pages with a white back bar
  }
  function current() {
    var p = document.querySelector('.app .pdest.on');
    if (p) return destColor(p) || '#FFFFFF';
    var m = document.querySelector('.app .mini');
    if (m && getComputedStyle(m).visibility === 'visible') return '#FFFFFF';
    return BLUE;
  }

  function update() {
    var col = current();
    if (!K) {
      var b = document.getElementById('sbar');
      if (b) b.style.backgroundColor = col;
      return;
    }
    // kiosk: each destination page gets its own fake status bar above it
    document.querySelectorAll('.app .pdest').forEach(function (p) {
      var s = p.querySelector(':scope > .pksb');
      if (!s) {
        s = document.createElement('div');
        s.className = 'pksb';
        s.innerHTML = '<img src="' + STATUS_IMG + '" alt="">';
        p.insertBefore(s, p.firstChild);
      }
      var c = destColor(p) || '#FFFFFF';
      s.style.backgroundColor = c;
      var pim = p.querySelector('.pimg img'), st = pim && pim.complete && pim.naturalWidth ? topStrip(pim) : null;
      s.style.backgroundImage = st ? 'url(' + st + ')' : 'none'; s.style.backgroundSize = '100% 100%';
      var lt = isLight(c); s.classList.toggle('dark', lt); var im = s.querySelector('img'), want = lt ? STATUS_DARK : STATUS_IMG; if (im && im.getAttribute('src') !== want) im.setAttribute('src', want);
    });
  }

  function start() {
    var app = document.querySelector('.app');
    if (!app) return setTimeout(start, 150);
    var q=0;function sched(){if(q)return;q=requestAnimationFrame(function(){q=0;update();});}
    new MutationObserver(sched).observe(app, { subtree: true, attributes: true, attributeFilter: ['class', 'style'], childList: true });
    document.addEventListener('scroll', sched, true);
    document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG') update(); }, true);
    update();
  }
  start();
})();
