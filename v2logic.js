
class DCLogic { constructor(){ this.props = {}; this.state = {}; } setState(p){ Object.assign(this.state, typeof p === 'function' ? p(this.state) : p); } forceUpdate(){} }

class Component extends DCLogic {
componentDidMount() {
  // เต็มจอ: ขยายแอป 362 ตามความกว้างจอ · จอกว้าง (คอม/แนวนอน) ขยายตามความสูงแล้ววางกลาง
  this._fit = () => {
    const f = document.querySelector('[data-fit]'); if (!f) return;
    const W = f.clientWidth || window.innerWidth || 390, H = f.clientHeight || window.innerHeight || 844, SB = (window.__K ? 0 : 42); // SB = แถบสถานะปลอม (8:41) ซ่อนไว้ เพราะมือถือจริงมีแถบของเครื่องอยู่แล้ว
    let s = W / 362;
    if (W > 600 && W / H > 0.62) s = H / (783.4 - SB); // มือถือ (กว้าง ≤ 600) เต็มความกว้างเสมอ แม้พื้นที่จะเตี้ยเพราะแถบของ Safari / Claude
    const h = H / s + SB, x = Math.max(0, (W - 362 * s) / 2);
    f.style.setProperty('--s', s.toFixed(5)); f.style.setProperty('--h', h.toFixed(1) + 'px'); f.style.setProperty('--x', x.toFixed(1) + 'px'); f.style.setProperty('--y', (-SB * s).toFixed(2) + 'px'); const sa = document.getElementById('sa'); f.style.setProperty('--bi', ((sa ? sa.offsetHeight : 0) / s).toFixed(1) + 'px');
  };
  this._fit(); window.addEventListener('resize', this._fit);
}
componentWillUnmount() { if (this._fit) window.removeEventListener('resize', this._fit); }
renderVals() {
const st = this;
const toast = (el, t) => { const a = el.closest('.app') || el.closest('.pframe'), x = a && a.querySelector('.toast'); if (!x) return; x.textContent = t; x.classList.add('on'); clearTimeout(st._tt); st._tt = setTimeout(() => x.classList.remove('on'), 1400); };
return {

onRow: (e) => { const r = e.currentTarget, f = r.parentNode, m = r.scrollWidth - r.clientWidth, sl = r.scrollLeft, W = 460;
  f.style.setProperty('--p', m > 0 ? (sl / m).toFixed(3) : 0);
  f.querySelectorAll('.lp').forEach((el) => { const bx = +el.dataset.bx, x = (((bx - sl * +el.dataset.sp + 50) % W) + W) % W - 50; const y = el.classList.contains('coin') ? Math.sin((bx * 1.7 - sl * 0.5) / 70) * 9 : 0; el.style.translate = (x - bx).toFixed(1) + 'px ' + y.toFixed(1) + 'px'; });
  f.classList.add('sliding'); clearTimeout(st._t); st._t = setTimeout(() => f.classList.remove('sliding'), 350); },
dDown: (e) => { if (e.pointerType !== 'mouse') return; st._d = { x: e.clientX, s: e.currentTarget.scrollLeft }; e.currentTarget.classList.add('drag'); },
dMove: (e) => { if (!st._d) return; e.currentTarget.scrollLeft = st._d.s - (e.clientX - st._d.x); },
dUp: (e) => { if (!st._d) return; st._d = null; e.currentTarget.classList.remove('drag'); },
goAll: () => {},

onScr: (e) => { const sc = e.currentTarget; if (st._raf) return; st._raf = requestAnimationFrame(() => { st._raf = null; const app = sc.parentNode, mini = app.querySelector('[data-mini]'); if (!mini) return; const y = sc.scrollTop; mini.style.visibility = y >= 27.5 ? 'visible' : 'hidden'; const pr = Math.max(0, Math.min(1, (y - 120) / 50)); mini.querySelector('[data-mwrap]').style.height = (40 * pr).toFixed(1) + 'px'; mini.querySelector('[data-mrow]').style.transform = 'translateY(' + (-40 * (1 - pr)).toFixed(1) + 'px)'; mini.querySelector('.mtop').style.boxShadow = pr > 0 ? 'none' : (y >= 27.5 ? '0 2px 10px rgba(0,40,120,.22)' : 'none'); }); },
gateScroll: (e) => { const r = e.currentTarget, box = r.getBoundingClientRect(), mid = (box.left + box.right) / 2; const cards = [...r.querySelectorAll('.gc')]; let pick = null, best = 1e9; cards.forEach((c) => { const b = c.getBoundingClientRect(), d = Math.abs((b.left + b.right) / 2 - mid); if (d < best) { best = d; pick = c; } }); cards.forEach((c) => { c.querySelector('.go').style.transform = r.scrollLeft > 4 && c === pick ? 'translateY(-5px) scale(1.22)' : ''; }); clearTimeout(st._gt); st._gt = setTimeout(() => cards.forEach((c) => { if (c !== pick) c.querySelector('.go').style.transform = ''; }), 120); },

goTo: (e) => { const t = e.currentTarget.dataset.to, app = e.currentTarget.closest('.app'); const pg = app && app.querySelector('.pg[data-pg="' + t + '"]'); if (pg) pg.classList.add('on'); else toast(e.currentTarget, 'ไปหน้า ' + t); },
goAll: (e) => { const app = e.currentTarget.closest('.app'), pg = app && app.querySelector('.pg[data-pg="flash"]'); if (pg) pg.classList.add('on'); },
goReward: (e) => { const app = e.currentTarget.closest('.app'), pg = app && app.querySelector('.pg[data-pg="reward"]'); if (pg) pg.classList.add('on'); else toast(e.currentTarget, 'ไปหน้าแลกดีลร้านดัง'); },
goPoints: (e) => { const app = e.currentTarget.closest('.app'), pg = app && app.querySelector('.pg[data-pg="reward"]'); if (pg) pg.classList.add('on'); },
goOdm: (e) => { const app = e.currentTarget.closest('.app'), sc = app && app.querySelector('.scr'), f = app && app.querySelector('[data-feed]'); if (!sc || !f) { toast(e.currentTarget, 'ไปแท็บส่งทันทีในฟีด'); return; } const b = f.querySelector('.ft[data-k="t1"]'); f.querySelectorAll('.ft').forEach((x) => x.classList.toggle('on', x === b)); f.querySelectorAll('.fp').forEach((x) => x.classList.toggle('on', x.dataset.k === 't1')); if (window.__toFeedTab) window.__toFeedTab('t1'); },
pickTab: (e) => { const b = e.currentTarget, f = b.closest('[data-feed]'), k = b.dataset.k; f.querySelectorAll('.ft').forEach((x) => x.classList.toggle('on', x === b)); f.querySelectorAll('.fp').forEach((x) => x.classList.toggle('on', x.dataset.k === k)); const sc = b.closest('.scr'), tb = f.querySelector('.ftabs'), lim = 118 * innerWidth / 375; if (sc && tb.getBoundingClientRect().top - sc.getBoundingClientRect().top < lim + 1) sc.scrollTop += tb.getBoundingClientRect().top - sc.getBoundingClientRect().top - lim; },
pickSv: (e) => { const b = e.currentTarget, k = b.dataset.sv, pn = b.closest('.fp'); b.parentNode.querySelectorAll('.sch').forEach((x) => x.classList.toggle('on', x === b)); let n = 0; pn.querySelectorAll('[data-sv]:not(.sch)').forEach((c) => { c.hidden = !(k === 'all' || c.dataset.sv === k); if (!c.hidden) n++; }); const em = pn.querySelector('.xe'); if (em) em.hidden = n > 0; },
gateScroll: (e) => { const r = e.currentTarget, box = r.getBoundingClientRect(); const cards = [...r.querySelectorAll('.gc')]; let pick = null; cards.forEach((c) => { const b = c.getBoundingClientRect(), vis = Math.min(b.right, box.right) - Math.max(b.left, box.left); if (!pick && vis >= b.width * 0.5) pick = c; }); cards.forEach((c) => { c.querySelector('.go').style.transform = r.scrollLeft > 4 && c === pick ? 'translateY(-5px) scale(1.22)' : ''; }); },
back: (e) => { const p = e.currentTarget.closest('.pg'); if (p && !p.classList.contains('static')) p.classList.remove('on'); },
goAd: (e) => { const w = e.currentTarget.closest('.bnw'); toast(e.currentTarget, 'ไปหน้าโฆษณา ' + w.querySelector('[data-bnt]').textContent); },
bnScroll: (e) => { const r = e.currentTarget, ss = [...r.querySelectorAll('.bns')], w = ss[0].offsetWidth + 8, i = Math.max(0, Math.min(ss.length - 1, Math.round(r.scrollLeft / w))), w2 = r.closest('.bnw'), t = w2 && w2.querySelector('[data-bnt]'), c = w2 && w2.querySelector('[data-bnc]'); if (t) t.textContent = ss[i].dataset.t; if (c) c.textContent = (i + 1) + '/' + ss.length; w2 && w2.querySelectorAll('.bndots i').forEach((d, k) => d.classList.toggle('on', k === i)); },
vbScroll: (e) => { const r = e.currentTarget, i = Math.round(r.scrollLeft / r.clientWidth); r.parentNode.querySelectorAll('.vdots i').forEach((d, k) => d.classList.toggle('on', k === i)); },
say: (e) => { toast(e.currentTarget, e.currentTarget.dataset.msg || ''); },
pickStore: (e) => { const b = e.currentTarget, s = b.closest('.sec'), k = b.dataset.k; s.querySelectorAll('.ot').forEach((x) => x.classList.toggle('on', x === b)); s.querySelectorAll('.op').forEach((x) => x.classList.toggle('on', x.dataset.k === k)); },
pickCp: (e) => { const b = e.currentTarget, k = b.dataset.sv, pg = b.closest('.pgs'); b.parentNode.querySelectorAll('.ch').forEach((x) => x.classList.toggle('on', x === b)); pg.querySelectorAll('.cp').forEach((c) => { c.hidden = !(k === 'all' || c.dataset.sv === k); }); },
collect: (e) => { const b = e.currentTarget; if (b.classList.contains('done')) { toast(b, 'ไปใช้คูปองที่ร้าน'); return; } b.textContent = 'ใช้เลย'; b.classList.add('done'); toast(b, 'เก็บคูปองแล้ว'); },
collectAll: (e) => { const pg = e.currentTarget.closest('.pgs'); pg.querySelectorAll('.cp button').forEach((b) => { b.textContent = 'ใช้เลย'; b.classList.add('done'); }); toast(e.currentTarget, 'เก็บคูปองครบทุกใบแล้ว'); },
redeem: (e) => { const b = e.currentTarget; b.textContent = 'แลกแล้ว ✓'; b.classList.add('done'); toast(b, 'แลกสำเร็จ · ดูในคูปองของฉัน'); },
checkin: (e) => { const b = e.currentTarget; if (b.classList.contains('done')) return; b.textContent = 'เช็คอินแล้ว · พรุ่งนี้ +5'; b.classList.add('done'); const t = b.closest('.card').querySelector('.dy.today'); if (t) t.classList.add('done'); toast(b, '+5 พอยท์'); },
mission: (e) => { const b = e.currentTarget; if (b.classList.contains('claim')) { b.textContent = 'รับแล้ว ✓'; b.classList.add('done'); b.classList.remove('claim'); toast(b, '+20 พอยท์'); } else toast(b, 'ไปทำภารกิจ'); },
buyNow: (e) => { toast(e.currentTarget, 'ไปหน้าสินค้า'); },
pickFs: (e) => { const b = e.currentTarget; if (b.classList.contains('end')) return; b.parentNode.querySelectorAll('.fsl').forEach((x) => x.classList.toggle('on', x === b)); },
pickSlot: (e) => { const b = e.currentTarget, s = b.closest('.sec'), k = b.dataset.k; s.querySelectorAll('.tt').forEach((x) => x.classList.toggle('on', x === b)); s.querySelectorAll('.tp').forEach((x) => x.classList.toggle('on', x.dataset.k === k)); },
pickChip: (e) => { const b = e.currentTarget; b.parentNode.querySelectorAll('.ch').forEach((x) => x.classList.toggle('on', x === b)); },
addCart: (e) => { e.stopPropagation(); toast(e.currentTarget, 'เพิ่มลงตะกร้าแล้ว'); },
reorder: (e) => { const b = e.currentTarget; b.textContent = 'ลงตะกร้าแล้ว ✓'; b.classList.add('done'); toast(b, 'เพิ่มของเดิมลงตะกร้าแล้ว'); }
};
}
}

(function(){
  const c = new Component(); const v = c.renderVals();
  document.querySelectorAll('*').forEach((el) => {
    for (const a of Array.from(el.attributes)) {
      if (!a.name.startsWith('data-ev-')) continue;
      const ev = a.name.slice(8), fn = v[a.value];
      if (typeof fn === 'function') el.addEventListener(ev, fn, ev === 'scroll' ? { passive: true } : false);
    }
  });
  if (c.componentDidMount) c.componentDidMount();
  const refit = () => c._fit && c._fit();
  [100, 400, 1000, 2000].forEach((t) => setTimeout(refit, t));
  window.addEventListener('load', refit); window.addEventListener('orientationchange', () => setTimeout(refit, 300));
  if (window.visualViewport) window.visualViewport.addEventListener('resize', refit);
  
})();
