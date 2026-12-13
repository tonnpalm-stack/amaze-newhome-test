/* Point+Cash prototype · catalog + state + redeem flow (Rewards Flow Template) */
(function () {
  var A = 'a/';
  var IMG = {
    fries: A + 'c0ad0b3b8d1c96a4cccd96e764bcb507.jpg', friesB: A + '585b7167cd66e9466b21a913ff9e2e95.jpg',
    donut: A + '6c7521ec37cc2c73cc1427bb542feed3.jpg', sf: A + 'a471623050b20b992fa0efe73bbb50d4.png',
    swen: A + 'e7c0df3b08df35729819c719ff188c1d.jpg', water: A + '81ea1c3e9de360b4d73732492542a35b.jpg',
    magsafe: A + '498d22281a5033a7ea24da189ee5f5e5.png', coffee: A + 'f221d6d3223f54903608c964feae3225.png',
    popcorn: A + 'faef282b41e18473a83dc06a11f9659d.png', abp: A + '7e2c4ea97939688dc7228c921b8566d4.jpg',
    doro: A + '81855f9eaae9825ff91f4f7558815c00.jpg', coin: A + 'f4f0dce29ab3ce40fadfd5d6bb126581.png',
    head: A + 'c328b1235c37e76b76c0f519b1323e33.jpg'
  };
  // opts: p = points, c = cash (฿). best = แนะนำ
  var C = {
    fries: { n: 'แลกรับฟรีเฟรนช์ฟรายส์ XL มูลค่า 109.-', m: 'McDonald’s ทุกสาขา · ใช้ที่หน้าร้าน', img: IMG.fries, banner: IMG.friesB, v: 109,
      opts: [{ p: 800, c: 0 }, { p: 500, c: 60, best: 1 }, { p: 100, c: 80 }] },
    donut: { n: 'มิสเตอร์โดนัท 1 ชิ้น มูลค่า 29.-', m: 'Mister Donut ทุกสาขา · ใช้ที่หน้าร้าน', img: IMG.donut, v: 29, opts: [{ p: 1000, c: 9 }] },
    donutpt: { n: 'แลกรับฟรีมิสเตอร์โดนัท มูลค่า 29.-', m: 'Mister Donut ทุกสาขา · ใช้ที่หน้าร้าน', img: IMG.donut, v: 29, opts: [{ p: 2500, c: 0 }] },
    sf: { n: 'ตั๋วหนัง SF 1 ที่นั่ง (Standard)', m: 'SF Cinema ทุกสาขา · แลกรหัสที่ตู้/เคาน์เตอร์', img: IMG.sf, v: 220, opts: [{ p: 2000, c: 69 }] },
    popcorn: { n: 'ป๊อปคอร์นคอมโบ มูลค่า 80.-', m: 'SF Cinema ทุกสาขา · ใช้ที่เคาน์เตอร์', img: IMG.popcorn, v: 80,
      opts: [{ p: 1500, c: 40, best: 1 }, { p: 500, c: 60 }] },
    swen: { n: 'ไอศกรีม Swensen’s 1 สกู๊ป มูลค่า 69.-', m: 'Swensen’s ทุกสาขา · ใช้ที่หน้าร้าน', img: IMG.swen, v: 69, opts: [{ p: 5900, c: 0 }] },
    water: { n: 'น้ำเปล่า 7-Select 600 มล. มูลค่า 6.-', m: '7-Eleven ทุกสาขา · ใช้ที่หน้าร้าน', img: IMG.water, v: 6, opts: [{ p: 1, c: 0 }] },
    magsafe: { n: 'แท่นชาร์จ MagSafe 3 in 1', m: 'True Store ที่ Amaze Mall · ส่งถึงบ้าน', img: IMG.magsafe, v: 2490, opts: [{ p: 10000, c: 1290 }] },
    coffee: { n: 'เครื่องชงกาแฟ 1.25 ลิตร', m: 'True Store ที่ Amaze Mall · ส่งถึงบ้าน', img: IMG.coffee, v: 1890,
      opts: [{ p: 8000, c: 990, best: 1 }, { p: 3000, c: 1490 }] },
    'fl-abp': { n: 'au bon pain เบเกิลครีมชีส 85.-', m: 'au bon pain ทุกสาขา · Flash Sale', img: IMG.abp, v: 85, opts: [{ p: 2950, c: 0 }], flash: 1 },
    'fl-doro': { n: 'D’ORO เครื่องดื่ม 95.- (เลือกได้ 3 เมนู)', m: 'D’ORO ทุกสาขา · Flash Sale', img: IMG.doro, v: 95, opts: [{ p: 2650, c: 0 }], flash: 1 },
    'fl-swen': { n: 'Swensen’s ไอศกรีม 1 สกู๊ป 69.-', m: 'Swensen’s ทุกสาขา · Flash Sale', img: IMG.swen, v: 69, opts: [{ p: 3500, c: 0 }], flash: 1 },
    'fl-fries': { n: 'McDonald’s เฟรนช์ฟรายส์ XL 109.-', m: 'McDonald’s ทุกสาขา · Flash Sale', img: IMG.fries, v: 109, opts: [{ p: 2950, c: 0 }], flash: 1 },
    'fl-donut': { n: 'Mister Donut โดนัท 1 ชิ้น 29.-', m: 'Mister Donut ทุกสาขา · Flash Sale', img: IMG.donut, v: 29, opts: [{ p: 1600, c: 0 }], flash: 1 }
  };
  var START = 6000;
  var mem = {};
  function get(k, d) { try { var v = sessionStorage.getItem('pc_' + k); return v == null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } }
  function set(k, v) { mem[k] = v; try { sessionStorage.setItem('pc_' + k, JSON.stringify(v)); } catch (e) {} }
  var S = {
    bal: function () { return get('bal', START); },
    spend: function (p) { set('bal', S.bal() - p); },
    coupons: function () { return get('cp', []); },
    add: function (c) { var l = S.coupons(); l.unshift(c); set('cp', l); },
    reset: function () { set('bal', START); set('cp', []); }
  };
  function f(n) { return Number(n).toLocaleString('en-US'); }
  window.PC = { C: C, IMG: IMG, S: S, f: f };

  // keep every "6,000 พอยท์" balance on the page in step with the session
  document.addEventListener('DOMContentLoaded', function () {
    var b = f(S.bal());
    document.querySelectorAll('[data-bal]').forEach(function (e) { e.textContent = b; });
  });
})();
