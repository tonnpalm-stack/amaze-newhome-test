/* Prototype router · VERSION = 'asis' | 'revamp' (set before this script) */
(function () {
  const V = window.PROTO_VERSION || 'asis';
  const B = [0, 0, 140, 120], X = [740, 0, 868, 130];
  const PCS = { sel: 1, last: 1 }; // Point+Cash flow state
  const P = (z) => z.map(([r, a]) => [[r[0] * 3, (r[1] - 52) * 3, r[2] * 3, (r[3] - 52) * 3], a]);
  const IMG = {
    rewardsAsis: { src: 'dest/asis-rewards.jpg',  w: 868, h: 1774, zones: [[X, 'back']], title: 'Amaze Rewards' },
    rewards:  { src: 'dest/pc/home.jpg', w: 1125, h: 2280, zones: P([[[333, 72, 365, 108], 'back'], [[16, 408, 146, 640], 'pc:detail'], [[154, 408, 284, 640], 'pc:detail'], [[292, 408, 375, 640], 'pc:detail'], [[232, 128, 360, 167], 'pc:myc']]), title: 'Amaze Rewards' },
    pcDetail: { src: () => 'dest/pc/detail' + PCS.sel + '.jpg', w: 1125, h: 2280, zones: P([[[10, 60, 50, 100], 'back'], [[22, 427, 352, 479], 'pc:sel1'], [[22, 515, 352, 563], 'pc:sel2'], [[22, 571, 352, 619], 'pc:sel3'], [[16, 718, 359, 768], 'pc:redeem']]), title: 'รายละเอียดรีวอร์ด' },
    pcCfp: { src: 'dest/pc/cfp.jpg', w: 1125, h: 2280, sheet: true, zones: P([[[0, 52, 375, 595], 'back'], [[16, 722, 359, 770], 'img:pcPin']]), title: 'ยืนยันการแลก' },
    pcCfc: { src: 'dest/pc/cfc.jpg', w: 1125, h: 2280, sheet: true, zones: P([[[0, 52, 375, 425], 'back'], [[16, 722, 359, 770], 'img:pcPin']]), title: 'ยืนยันการแลก' },
    pcPin: { src: 'dest/pc/pin.jpg', w: 1125, h: 2280, zones: P([[[6, 60, 50, 100], 'back'], [[80, 425, 300, 780], 'pc:key']]), title: 'PIN' },
    pcTmn: { src: 'dest/pc/tmn.jpg', w: 1125, h: 2277, zones: P([[[15, 40, 55, 80], 'back'], [[15, 593, 360, 635], 'pc:paid']]), title: 'ชำระเงิน' },
    pcOkc: { src: 'dest/pc/okc.jpg', w: 1125, h: 2280, zones: P([[[328, 60, 368, 100], 'pc:close'], [[24, 688, 351, 736], 'pc:myc'], [[120, 752, 255, 790], 'pc:cd']]), title: 'แลกสำเร็จ' },
    pcOkp: { src: 'dest/pc/okp.jpg', w: 1125, h: 2280, zones: P([[[328, 60, 368, 100], 'pc:close'], [[24, 688, 351, 736], 'pc:myc'], [[120, 752, 255, 790], 'pc:cd']]), title: 'แลกสำเร็จ' },
    pcMyc: { src: 'dest/pc/myc.jpg', w: 1125, h: 2280, zones: P([[[8, 60, 50, 100], 'back'], [[15, 202, 360, 287], 'pc:cd'], [[16, 720, 359, 768], 'pc:close']]), title: 'คูปองของฉัน' },
    pcCdc: { src: 'dest/pc/cdc.jpg', w: 1125, h: 2526, foot: 'dest/pc/cdc-foot.jpg', zones: P([[[8, 60, 50, 100], 'back']]), title: 'รายละเอียดคูปอง' },
    pcCdp: { src: 'dest/pc/cdp.jpg', w: 1125, h: 2526, foot: 'dest/pc/cdp-foot.jpg', zones: P([[[8, 60, 50, 100], 'back']]), title: 'รายละเอียดคูปอง' },
    wallet:   { src: 'dest/asis-wallet.jpg',   w: 868, h: 1774, zones: [[B, 'back']], title: 'Point Wallet' },
    coupon:   { src: 'dest/asis-coupon.jpg',   w: 868, h: 1774, zones: [[B, 'back']], title: 'คูปองของฉัน' },
    couponSpecial: { src: 'dest/asis-coupon-special.jpg', w: 868, h: 1774, zones: [[B, 'back']], title: 'คูปองส่วนลดทั้งแอป' },
    qr: { src: 'dest/asis-qr.jpg', w: 868, h: 1774, zones: [[[0,0,150,150], 'back']], title: 'QR สมาชิก' },
    transfer: { src: 'dest/asis-transfer.jpg', w: 868, h: 1774, zones: [[[0,0,150,150], 'back']], title: 'ช่องทางการโอนพอยท์' },
    earn:     { src: 'dest/asis-earn.jpg',     w: 868, h: 1768, zones: [[B, 'back']], title: 'รวมกิจกรรมรับพอยท์' },
    flash:    { src: 'dest/asis-flash.jpg',    w: 868, h: 1768, zones: [[B, 'back']], title: 'Flash Sale' },
    services: { src: 'dest/asis-services.jpg', w: 868, h: 1768, zones: [[B, 'back']], title: 'บริการทั้งหมด' },
    search:   { src: 'dest/asis-search.jpg',   w: 868, h: 1774, zones: [[B, 'back']], title: 'ค้นหา' },
    noti:     { src: 'dest/asis-noti.jpg',     w: 868, h: 1774, zones: [[B, 'back']], title: 'กล่องข้อความ' },
    cart:     { src: 'dest/asis-cart.jpg',     w: 868, h: 1774, zones: [[B, 'back']], title: 'รถเข็น' },
    eservicePop: { src: 'dest/asis-eservice-pop.jpg', w: 868, h: 1774, zones: [[[730, 295, 815, 380], 'img:eservice'], [[300, 1220, 570, 1315], 'img:eservice'], [X, 'back']], title: 'Amaze E-Service' },
    eservice: { src: 'dest/asis-eservice.jpg', w: 868, h: 1774, zones: [[X, 'back']], title: 'Amaze E-Service' },
    orders:   { src: 'dest/asis-orders.jpg',   w: 868, h: 1774, zones: [[B, 'back']], title: 'รายการสั่งซื้อของฉัน' },
    live:     { src: 'dest/asis-live.jpg',     w: 868, h: 1774, zones: [[X, 'back'], [[440, 625, 630, 705], 'img:video']], title: 'Amaze LIVE & VIDEO' },
    video:    { src: 'dest/asis-video.jpg',    w: 868, h: 1774, zones: [[X, 'back'], [[240, 625, 430, 705], 'img:live']], title: 'Amaze LIVE & VIDEO' },
    accountAsis: { src: 'dest/asis-account.jpg', w: 868, h: 1532, zones: [], title: 'บัญชี' },
    account:  { src: 'dest/revamp-account.jpg', w: 750, h: 1880, zones: [[[575,60,630,112],'ph:ตั้งค่า'],[[640,55,715,115],'cart'],[[28,290,282,345],'pcurl:pointcash/pdp.html?id=ev-chester&v=myc'],[[288,290,502,345],'pcurl:pointcash/pdp.html?id=fries&v=myc'],[[508,290,724,345],'ph:Amaze Eat'],[[24,388,726,548],'ph:สมัครสมาชิก Amaze'],[[540,598,710,648],'orders'],[[48,662,702,868],'orders'],[[48,998,362,1124],'ph:เพื่อนชวนเพื่อน'],[[388,998,702,1124],'ph:Affiliate'],[[24,1257,726,1352],'ph:ติดต่อเรา'],[[24,1352,726,1447],'ph:แชทกับร้านค้า'],[[24,1447,726,1542],'ph:ร้านค้าของฉัน'],[[24,1542,726,1637],'ph:คำถามที่พบบ่อย']], html: '<div class="acc-ov" style="position:absolute;left:17.6%;top:3.35%;width:52%;height:4.9%;background:#0068FF;color:#fff;display:flex;flex-direction:column;justify-content:center;line-height:1.1"><b style="font-size:16px;font-weight:700">คุณสมใจ ใจดี</b><span style="font-size:12.5px;white-space:nowrap"><b style="font-size:21px" data-hbal>6,000</b> พอยท์ <span data-hbaht>≈ ฿60.00</span></span></div>', title: 'บัญชี', revamp: true }
  };
  const PG = { rewards: 'reward', coupon: 'coupon', earn: 'mission', flash: 'flash' }; // หน้า Revamp ที่มีในหน้าแรกแล้ว
  const NAVKEY = ['home', 'orders', 'wallet', 'live', 'account'];
  const PH = {
    orders: 'คำสั่งซื้อ', live: 'Live & Video', account: 'บัญชี',
    transferNote: 'โอนพอยท์อยู่ในหมวด "โอนพอยท์จากพาร์ทเนอร์"'
  };
  let app, dest, toastT, cur = null, stack = [];

  function el(h) { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function toast(t) {
    let x = app.querySelector('.ptoast'); if (!x) { x = el('<div class="ptoast"></div>'); app.appendChild(x); }
    x.textContent = t; x.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => x.classList.remove('on'), 1800);
  }
  function setNav(i) { app.querySelectorAll('.nav .nv').forEach((n, k) => n.classList.toggle('on', k === i)); }
  function closeAll() {
    stack = []; cur = null;
    if (dest) { dest.remove(); dest = null; }
    app.querySelectorAll('.pg.on').forEach((p) => p.classList.remove('on'));
    setNav(0);
  }
  function open(html, withNav, navIdx, instant) {
    if (dest) dest.remove();
    app.querySelectorAll('.pg.on').forEach((p) => p.classList.remove('on'));
    dest = el('<div class="pdest' + (withNav ? ' wnav' : '') + '">' + html + '</div>');
    app.appendChild(dest);
    setNav(withNav ? navIdx : 0);
    if (instant) dest.classList.add('on'); else requestAnimationFrame(() => dest.classList.add('on'));
  }
  function backBar(title) {
    return '<div class="pbar"><button class="pback" aria-label="ย้อนกลับ"><svg width="11" height="18" viewBox="0 0 11 18"><path d="M9 2 2 9l7 7" fill="none" stroke="#1B1F2A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><b>' + title + '</b></div>';
  }
  function showImg(key, navIdx, note, isBack) {
    const m = IMG[key], withNav = navIdx != null;
    if (!isBack && dest && cur && cur !== key && !withNav) stack.push(cur);
    if (withNav) stack = [];
    cur = key;
    const src = typeof m.src === 'function' ? m.src() : m.src;
    const hit = (m.zones || []).map(([r, act]) => '<button class="phit' + (act === 'back' ? ' pback' : '') + '" data-act="' + act + '" aria-label="' + (act === 'back' ? 'ย้อนกลับ' : 'ไปต่อ') + '" style="left:' + (r[0] / m.w * 100) + '%;top:' + (r[1] / m.h * 100) + '%;width:' + ((r[2] - r[0]) / m.w * 100) + '%;height:' + ((r[3] - r[1]) / m.h * 100) + '%"></button>').join('');
    const tag = (V === 'revamp' && !m.revamp) ? '<span class="ptag">AS-IS · หน้านี้ยังไม่ revamp</span>' : '';
    const keepNav = dest && dest.classList.contains('wnav') && withNav;
    const foot = m.foot ? '<div class="pfoot"><img src="' + m.foot + '" alt=""><button class="phit" data-act="pc:slide" aria-label="เลื่อนเพื่อใช้คูปอง" style="left:0;top:0;width:100%;height:100%"></button></div>' : '';
    open('<div class="pscr"><div class="pimg"><img src="' + src + '" alt="' + m.title + '">' + (m.html || '') + hit + '</div></div>' + foot + tag, withNav, navIdx, keepNav || isBack || m.sheet);
    dest.dataset.nav = withNav ? navIdx : '';
    if (!(m.zones || []).some((z) => z[1] === 'back' || z[1] === 'pc:close') && !withNav) dest.insertAdjacentHTML('afterbegin', backBar(m.title));
    if (note) setTimeout(() => toast(note), 350);
  }
  function goBack() {
    const prev = stack.pop();
    if (!prev) return closeAll();
    showImg(prev, null, null, true);
  }
  function pcAct(a) {
    if (a === 'detail') { PCS.sel = 1; return showImg('pcDetail'); }
    if (a.startsWith('sel')) { PCS.sel = +a.slice(3); const im = dest && dest.querySelector('.pimg img'); if (im) im.src = IMG.pcDetail.src(); return; }
    if (a === 'redeem') return showImg(PCS.sel === 1 ? 'pcCfp' : 'pcCfc');
    if (a === 'key') {
      const n = +(dest.dataset.pin || 0); if (n >= 6) return;
      dest.dataset.pin = n + 1;
      dest.querySelector('.pimg').insertAdjacentHTML('beforeend', '<i class="pdot" style="left:' + ((262.5 + 120 * n) / 1125 * 100) + '%;top:' + (614 / 2280 * 100) + '%"></i>');
      if (n + 1 === 6) setTimeout(() => { PCS.last = PCS.sel === 1 ? 1 : 2; if (PCS.sel === 1) { stack = []; cur = null; showImg('pcOkp'); } else showImg('pcTmn'); }, 280);
      return;
    }
    if (a === 'paid') { stack = []; cur = null; return showImg('pcOkc'); }
    if (a === 'close') { stack = []; cur = null; return showImg('rewards', null, null, true); }
    if (a === 'myc') return showImg('pcMyc');
    if (a === 'cd') return showImg(PCS.last === 1 ? 'pcCdp' : 'pcCdc');
    if (a === 'slide') { const f = dest.querySelector('.pfoot'); if (f && !f.classList.contains('done')) { f.classList.add('done'); toast('ใช้คูปองแล้ว (จำลอง)'); } }
  }
  function showPh(title, navIdx) {
    const withNav = navIdx != null;
    open((withNav ? '<div class="pbar"><b>' + title + '</b></div>' : backBar(title)) +
      '<div class="pph"><div class="pphi"><svg width="44" height="44" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3" fill="none" stroke="#0067FF" stroke-width="1.8"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#0067FF" stroke-width="1.8" stroke-linecap="round"/></svg></div><b>' + title + '</b><p>หน้านี้ยังไม่มีในต้นแบบ<br>' + (withNav ? 'แตะ หน้าหลัก เพื่อกลับ' : 'แตะ ‹ เพื่อกลับหน้าแรก') + '</p></div>', withNav, navIdx);
  }
  function go(key, navIdx) {
    if (key.startsWith('pcitem:')) { if (window.PCOPEN) window.PCOPEN('pointcash/pdp.html?id=' + encodeURIComponent(key.slice(7))); else window.location.href = 'pointcash/pdp.html?id=' + encodeURIComponent(key.slice(7)); return; }
    if (key === 'pcev') { if (window.PCOPEN) window.PCOPEN('pointcash/ev.html'); else window.location.href = 'pointcash/ev.html'; return; }
    if (key === 'pointcash') { if (window.PCOPEN) window.PCOPEN(); else window.location.href = 'pointcash/rewards.html'; return; }
    if (key === 'home') return closeAll();
    if (key === 'back') return goBack();
    if (key.startsWith('pc:')) return pcAct(key.slice(3));
    if (key === 'img:eservice' && cur === 'eservicePop') return showImg('eservice', null, null, true); // ปิดโฆษณา = แทนที่หน้าเดิม ไม่สไลด์
    if (key.startsWith('img:')) { const n = dest && dest.dataset.nav !== '' && dest ? +dest.dataset.nav : null; return showImg(key.slice(4), isNaN(n) ? null : n); }
    if (V === 'revamp' && PG[key]) {
      const p = app.querySelector('.pg[data-pg="' + PG[key] + '"]');
      if (p) { if (dest) { dest.remove(); dest = null; } p.classList.add('on'); return; }
    }
    if (key === 'account') { showImg('account', 4); try { window.hbal && hbal(); } catch (e) {} return; }
    if (key.startsWith('pcurl:')) return window.PCOPEN && window.PCOPEN(key.slice(6));
    if (key === 'eservice') return showImg('eservicePop', null);
    if (key === 'orders') return showImg('orders', navIdx != null ? 1 : null);
    if (key === 'wallet') return showImg('wallet', navIdx != null ? navIdx : null);
    if (key === 'live') return showImg('live', null);
    if (IMG[key]) return showImg(key, navIdx);
    if (key.startsWith('ph:')) return showPh(key.slice(3), null);
  }
  function idx(x, sel, root) { return Array.from((root || app).querySelectorAll(sel)).indexOf(x); }
  function resolve(t) {
    let x;
    if ((x = t.closest('.pdest .phit'))) return x.dataset.act;
    if (t.closest('.pdest .pback')) return 'back';
    if ((x = t.closest('.nav .nv'))) return NAVKEY[idx(x, '.nav .nv')];
    if (t.closest('.pdest')) return null;
    if (t.closest('.pg')) return null;
    if (t.closest('.mrow2 button')) return 'pointcash';
    if (t.closest('.pts')) return 'wallet';
    if (t.closest('.mrow2')) return 'pointcash';
    if (t.closest('.lact')) return 'orders';
    if (t.closest('.loc')) return 'ph:เลือกที่อยู่จัดส่ง';
    if (t.closest('.srch') || t.closest('.msr')) return 'search';
    if ((x = t.closest('.cb'))) return ['noti', 'cart'][idx(x, '.top .cb')];
    if ((x = t.closest('.mcb'))) return ['noti', 'cart'][idx(x, '.mcb')];
    if ((x = t.closest('.top .ac'))) return ['transfer', 'coupon', 'pointcash', 'qr'][idx(x, '.top .ac')];
    if ((x = t.closest('.top .acl'))) return ['transfer', 'coupon', 'pointcash', 'qr'][idx(x, '.top .acl')];
    const ICON = ['earn', 'ph:7-Delivery', "ph:Lotus's", 'ph:Makro', 'ph:Amaze Mall', 'pointcash', 'eservice', 'ph:Happitat', 'pcev', 'services'];
    if ((x = t.closest('.top .tl'))) return ICON[idx(x, '.top .tl')];
    if ((x = t.closest('.top .tlb'))) return ICON[idx(x, '.top .tlb')];
    if ((x = t.closest('.bns'))) return ["ph:Lotus's Petopia", 'pointcash', 'ph:Amaze Mall ผ่อน 0%'][idx(x, '.bns')];
    if ((x = t.closest('.gc'))) return ({ reward: 'pointcash', coupon: 'couponSpecial', travel: 'ph:Amaze Travel · จองเที่ยวบิน', delivery: 'ph:ส่งทันที ภายใน 1-3 ชม.', mission: 'earn' })[x.dataset.to] || null;
    if (t.closest('.fsgo') || t.closest('.xf') || t.closest('.fsh') || t.closest('.hfc') || t.closest('.hfh')) return 'flash';
    if (t.closest('.xa') || t.closest('.oa button') || t.closest('.ft') || t.closest('.sch')) return null;
    if (t.closest('.rws .xhg')) return 'pointcash';
    if ((x = t.closest('[data-pcid]'))) return 'pcitem:' + x.dataset.pcid;
    if (t.closest('.xw') || t.closest('.ffb') || t.closest('.mgc')) return 'pointcash';
    if (t.closest('.xhg')) return 'ph:เช้านี้ทานอะไรดี';
    if (t.closest('.xl')) return 'live';
    if (t.closest('.xvb')) return 'ph:Samsung · โฆษณา';
    if (t.closest('.xc')) return 'ph:หน้าสินค้า';
    if (t.closest('.lk')) return 'orders';
    return null;
  }
  function init() {
    app = document.querySelector('.app'); if (!app) return;
    document.addEventListener('click', (e) => {
      const key = resolve(e.target); if (!key) return;
      e.preventDefault(); e.stopPropagation();
      const nv = e.target.closest('.nav .nv');
      go(key, nv ? idx(nv, '.nav .nv') : null);
    }, true);
    // revamp: ปุ่มย้อนกลับในหน้า .pg ทำงานเดิมอยู่แล้ว
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
