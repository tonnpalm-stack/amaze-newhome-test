/* Commerce items (ODM/ND, MKP, E-Voucher) for the Point+Cash prototype · mock data */
(function () {
  var C = PC.C, E = 'ev/', I = '../img/';
  var BU = {
    odm711: { label: '7-Eleven Delivery', img: '../v3/oa/bu711.png', store: '7 Delivery', branch: 'สาขา เนชั่นทาวเวอร์', logo: '../v3/oa/bu711.png' },
    lotus: { label: 'Lotus’s', img: I + '01a871681eb6ffe3148a597219bc5700.png', store: 'Lotus’s ส่งทันที', branch: 'สาขา พระราม 4', logo: I + '01a871681eb6ffe3148a597219bc5700.png' },
    mall: { label: 'Amaze Mall', img: I + 'f8c6a37cbcb52d67e886c7feb221836e.png', store: 'Amaze Mall Official', branch: 'Official shop', logo: I + 'f8c6a37cbcb52d67e886c7feb221836e.png' },
    evmall: { label: 'Amaze Mall', img: I + 'f8c6a37cbcb52d67e886c7feb221836e.png', store: 'E-Voucher Official', branch: 'Official shop', logo: I + 'f8c6a37cbcb52d67e886c7feb221836e.png' }
  };
  // special Point+Cash rate (mock): 1,000 พอยท์ = ฿50 · normal rate 100 พอยท์ = ฿1 (unconfirmed)
  function tiers(price, list) { return (list || []).filter(function (p) { return p / 20 < price; }).map(function (p) { return { p: p, d: p / 20 }; }); }
  function autoTiers(price) { if (price < 40) return []; if (price < 100) return tiers(price, [500]); if (price < 500) return tiers(price, [1000]); return tiers(price, [1000, 3000]); }
  function add(id, o) {
    o.kind = o.kind || 'odm';
    o.pc = o.pc || [];
    o.earn = Math.floor(o.price * 0.28);
    if (o.kind !== 'odm' && o.pb == null) o.pb = Math.min(Math.floor(o.price * 0.2), 500);
    C[id] = o;
  }
  /* ODM / ND (spinach-style PDP) */
  add('haribo', { kind: 'odm', bu: BU.odm711, n: 'ฮาริโบ้ชาร์ลมาโลว์ปาร์ตี้ 150 กรัม', img: I + '2cf0ac3e41545baf402c17741da97d60.png', price: 69, sku: '0200871', chips: [], pc: tiers(69, [500]),
    desc: 'มาร์ชเมลโลว์รสผลไม้ นุ่มหนึบ ขนาด 150 กรัม เหมาะสำหรับปาร์ตี้และแบ่งกันทาน', promo: 'สินค้านี้มีจำหน่ายเฉพาะที่ 7-ELEVEN เท่านั้น' });
  add('haribo2', { kind: 'odm', bu: BU.odm711, n: 'ฮาริโบ้ชาร์ลมาโลว์ปาร์ตี้ 150 กรัม', img: I + '915de1c31e9e9d0630bf6221ba03b12f.png', price: 100, was: 110, sku: '0200872', chips: ['รสผลไม้', 'รสโคล่า'], pc: tiers(100, [500, 1000]),
    desc: 'มาร์ชเมลโลว์รสผลไม้ นุ่มหนึบ ขนาด 150 กรัม เหมาะสำหรับปาร์ตี้และแบ่งกันทาน', promo: 'สินค้านี้มีจำหน่ายเฉพาะที่ 7-ELEVEN เท่านั้น' });
  add('dentyne', { kind: 'odm', bu: BU.odm711, n: 'เดนทีน แบบเม็ด กลิ่นสเปียร์มินต์ 50 กรัม', img: I + 'd374c4a566a603cfe025e57998ae9947.png', price: 85, sku: '0201120', desc: 'หมากฝรั่งชูการ์ฟรี ลมหายใจหอมสดชื่น' });
  add('mkvita', { kind: 'odm', bu: BU.odm711, n: 'เอ็มเค วิตามิน เครื่องดื่ม 250 มล.', img: I + '71ac3b99da6351ae87db4f3427e32602.png', price: 29, sku: '0201733', desc: 'เครื่องดื่มผสมวิตามิน' });
  add('halls', { kind: 'odm', bu: BU.odm711, n: 'ฮอลล์ มินท์', img: I + '7d4076993a3dc387ad7ee725213f3368.png', price: 27, was: 30, sku: '0200455', desc: 'ลูกอมรสมินท์ เย็นสดชื่น' });
  add('moodaeng', { kind: 'odm', bu: BU.lotus, n: 'หมูแดงสไตล์ฮ่องกง รสต้นตำรับ 600 กรัม', img: I + 'f25c55a4f045eed1174bf7c6b230c7b9.png', price: 249, was: 285, sku: '7712005', desc: 'หมูแดงสูตรฮ่องกง พร้อมน้ำราด ขนาด 600 กรัม' });
  add('dentyne2', { kind: 'odm', bu: BU.odm711, n: 'เดนทีนไอซ์ชูการ์ฟรี เมนโทลิปตัส 11.2 กรัม', img: I + '17e038d26c3955d47330f19dd80d068c.png', price: 15, sku: '0201121', desc: 'หมากฝรั่งชูการ์ฟรี กลิ่นเมนโทลิปตัส' });
  /* MKP (Jergens-style PDP) */
  add('switch', { kind: 'mkp', bu: BU.mall, n: 'นินเทนโด้ Switch รุ่น OLED สีขาว', img: I + '130e055afcd8081b267b8dee4391d970.png', price: 100, was: 110, sku: '1031107583-1', chips: ['สีขาว', 'สีนีออน'], pc: tiers(100, [1000]),
    desc: 'Nintendo Switch รุ่น OLED จอ 7 นิ้ว สีสดใส ลำโพงเสียงดีขึ้น พื้นที่ 64GB รับประกันศูนย์ 1 ปี' });
  add('switch2', { kind: 'mkp', bu: BU.mall, n: 'นินเทนโด้ Switch รุ่น OLED สีขาว', img: I + 'fee194e07b491079433ad0e40535c885.png', price: 14100, sku: '1031107583-2', chips: ['สีขาว', 'สีนีออน'], pc: tiers(14100, [2000, 5000]),
    desc: 'Nintendo Switch รุ่น OLED จอ 7 นิ้ว สีสดใส ลำโพงเสียงดีขึ้น พื้นที่ 64GB รับประกันศูนย์ 1 ปี' });
  add('airpods', { kind: 'mkp', bu: BU.mall, n: 'AirPods Pro 2', img: I + '729682371f7566b448763730b6f9ca6d.png', price: 8900, sku: '1031200101-1', chips: ['USB-C'], pc: tiers(8900, [2000, 5000]), desc: 'ตัดเสียงรบกวนแบบแอ็กทีฟ เสียงรอบทิศทาง เคสชาร์จ USB-C' });
  add('dryer', { kind: 'mkp', bu: BU.mall, n: 'Hair Dryer 200 W', img: I + '9749af4816a447ef536f49400b3cb038.png', price: 1300, was: 1449, sku: '1031300222-1', chips: ['สีชมพู', 'สีขาว'], pc: tiers(1300, [1000, 3000]), desc: 'ไดร์เป่าผม ลมแรง พับเก็บได้ พกพาสะดวก' });
  add('garmin', { kind: 'mkp', bu: BU.mall, n: 'Garmin fenix 8', img: I + '15b1fbbc46b5d7b7426d9fe910910b51.png', price: 35900, was: 39900, sku: '1031400333-1', chips: ['47 มม.', '51 มม.'], desc: 'สมาร์ทวอทช์สายแอดเวนเจอร์ จอ AMOLED แบตอึด' });
  add('garmin2', { kind: 'mkp', bu: BU.mall, n: 'Garmin fenix 8', img: I + 'e04379597819b3116bd9291454de477c.png', price: 35900, was: 39900, sku: '1031400333-2', chips: ['47 มม.', '51 มม.'], desc: 'สมาร์ทวอทช์สายแอดเวนเจอร์ จอ AMOLED แบตอึด' });
  /* E-Voucher / Digital goods (Chester's-style PDP) */
  var EV = [
    ['ev-potato', 'E-Voucher 1แถม1 เมก้าไก่ป๊อป ฟรี เมก้าฟรายส์ โปเตโต้ คอร์เนอร์', 'potato.jpg', 204, 0, 'food'],
    ['ev-dunkin', '[E-voucher] Dunkin’ โดนัท Smile 1 ชิ้น', 'dunkin.jpg', 22, 32, 'food'],
    ['ev-chester', '[E-Voucher] 1แถม1 ชุดข้าวเชสเตอร์ + โค้ก 22 Oz. แถมฟรี! ชุดข้าวเชสเตอร์ + โค้ก 22 Oz.', 'chester.jpg', 189, 292, 'food'],
    ['ev-taobin', '[E-Voucher] เต่าบิน โค้ดเครดิตเติมเงินมูลค่า 500 บาท', 'taobin.jpg', 500, 0, 'drink'],
    ['ev-sbux', '[E-Voucher] Starbucks card บัตรสตาร์บัค มูลค่า 1,000 บาท', 'sbux1000.jpg', 970, 1000, 'card'],
    ['ev-grab', '[E-voucher] GrabGifts 500THB คูปองแกร็บกิฟ มูลค่า 500 บาท', 'grab500.jpg', 467, 500, 'card'],
    ['ev-fs0', '[E-Voucher] TP Tea 3Q TGY Milk Tea (Size L)', 'fs0.jpg', 129, 150, 'drink'],
    ['ev-fs1', '[E-Voucher] Chester’s ชุดข้าวไก่ย่าง + เครื่องดื่ม', 'fs1.jpg', 109, 146, 'food'],
    ['ev-fs2', '[E-Voucher] Starbucks Card มูลค่า 500 บาท', 'fs2.jpg', 457, 500, 'card'],
    ['ev-food0', '[E-Voucher] Chester’s ชุดข้าวไก่ทอดซอส + เครื่องดื่ม', 'food0.jpg', 159, 186, 'food'],
    ['ev-food1', '[E-Voucher] Yolé Soft Reset Mango Kiwi Yuzu Honey', 'food1.jpg', 179, 199, 'food'],
    ['ev-food2', '[E-Voucher] Pizza Hut Melts อิ่มเดียว + เฟรนช์ฟรายส์', 'food2.jpg', 99, 119, 'food'],
    ['ev-drink0', '[E-Voucher] True Coffee มัทฉะลาเต้ เย็น', 'drink0.jpg', 105, 135, 'drink'],
    ['ev-drink1', '[E-Voucher] D’ORO นอร์เทิร์นเบลนด์ 2 แก้ว', 'drink1.jpg', 125, 150, 'drink'],
    ['ev-drink2', '[E-Voucher] Arigato เอสเพรสโซ่เย็น 1 แถม 1', 'drink2.jpg', 55, 110, 'drink'],
    ['ev-card0', '[e-Voucher ส่งรหัสทางแชท] บัตรสตาร์บัคส์ มูลค่า 4,000 บาท', 'card0.jpg', 3800, 4000, 'card'],
    ['ev-card1', '[E-voucher] GrabGifts มูลค่า 500 บาท', 'card1.jpg', 500, 0, 'card'],
    ['ev-card2', '[e-Voucher ส่งรหัสทางแชท] บัตรสตาร์บัคส์ มูลค่า 2,500 บาท', 'card2.jpg', 2381, 2500, 'card'],
    ['ev-svc0', '[E-Voucher] The Skin Clinic ทรีตเมนต์ผิวหน้า 1 ครั้ง', 'svc0.jpg', 399, 1500, 'svc'],
    ['ev-svc1', '[Potico E-VOUCHER] คูปองเงินสดมูลค่า 500 บาท', 'svc1.jpg', 200, 500, 'svc'],
    ['ev-svc2', 'Cash Voucher นวดแผนไทย มูลค่า 500 บาท', 'svc2.jpg', 485, 500, 'svc']
  ];
  EV.forEach(function (r) {
    add(r[0], { kind: 'ev', bu: BU.evmall, n: r[1], img: E + r[2], price: r[3], was: r[4] || 0, sku: '69317' + String(10000 + r[0].length * 731).slice(0, 5), pc: autoTiers(r[3]), cat: r[5],
      desc: 'สามารถใช้สิทธิ์ได้ที่หน้าร้านที่เข้าร่วมรายการ หรือตามช่องทางที่ระบุในคูปอง · E-Voucher มีอายุการใช้งาน 30 วันหลังจากวันที่ซื้อ' });
  });
  PC.EVLIST = EV.map(function (r) { return r[0]; });
})();
