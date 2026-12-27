/* Almanar Sweet - separate Firebase project (almnarsww).
   Never put administrator passwords in this file. */
const firebaseConfig = {
  apiKey: "AIzaSyDisdO3I50LvWQocRRLCGtn2oMd-xRWQpQ",
  authDomain: "almnarsww.firebaseapp.com",
  databaseURL: "https://almnarsww-default-rtdb.firebaseio.com",
  projectId: "almnarsww",
  storageBucket: "almnarsww.firebasestorage.app",
  messagingSenderId: "874981362955",
  appId: "1:874981362955:web:d3d80c3b1e17044456e60e",
  measurementId: "G-9S63Z0JJ33"
};

if (typeof firebase !== "undefined" && !firebase.apps.length) firebase.initializeApp(firebaseConfig);

// Almanar Sweets menu, transcribed from the shop's own "Menu" highlight on
// Instagram (@almanar.sweets). Each row is [id, name, price in IQD].
// The id is permanent and is also the file name in assets/menu/sweets.
const menuSections = [
  ['trends', 'ترندات المنار', [
    ['trend-kahi','ترند الكاهي',5000], ['trend-dubai-cup','ترند قدح دبي',6500],
    ['trend-lemon','ترند الليمونة',4000], ['trend-mango','ترند المنكا',5000],
    ['trend-black','ترند لابئلك الأسود',4000], ['trend-cookies-belgian','ترند كوكيز بلجيكي',6000],
    ['trend-cookies-kinder','ترند كوكيز كندر',7000], ['trend-cookies-pistachio','ترند كوكيز بيستاشيو',7000],
    ['trend-boba-ice','ترند البوبا بالآيس كريم',7000], ['trend-boba','ترند البوبا',6000],
    ['trend-banana-strawberry','ترند الموز والفراولة بالنوتيلا',6000], ['trend-kunafa','ترند الكنافة العنتابية',6000],
    ['trend-biscuit-cup','ترند قدح البسكت طباعة',6000], ['trend-rice-pudding','ترند رز باللبن',6000]
  ]],
  ['softcream', 'سوفت كريم', [
    ['soft-cone-mixed','بسكت سوفت مشكل',2500], ['soft-italian-mixed','بسكت إيطالي مشكل',3500],
    ['soft-hair-mixed','بسكت شعرية مشكل',4500], ['soft-cup-mixed-m','قدح سوفت مشكل M',3000],
    ['soft-cup-mixed-l','قدح سوفت مشكل L',4000], ['soft-cup-mixed-xl','قدح سوفت مشكل XL',5000],
    ['soft-cone-pistachio','فستق سوفت',4000], ['soft-italian-pistachio','فستق إيطالي',4500],
    ['soft-hair-pistachio','فستق بسكت شعرية',5500], ['soft-cup-pistachio-l','فستق قدح سوفت L',5000],
    ['soft-cup-pistachio-xl','فستق قدح سوفت XL',6000], ['soft-shell-mixed','قوقعة مشكل سوفت',4000],
    ['soft-shell-pistachio','قوقعة فستق سوفت',5000], ['soft-kids','سوفت أطفال',1500],
    ['soft-vimto','سوفت ڤيمتو',3000], ['soft-sky','سوفت من السما',4000], ['soft-dates','سوفت التمر',4000]
  ]],
  ['icefruit', 'آيس كريم فواكه', [
    ['ice-fruit-s','قدح آيس كريم S',1500], ['ice-fruit-m','قدح آيس كريم M',3000],
    ['ice-fruit-l','قدح آيس كريم L',4500], ['ice-fruit-xl','قدح آيس كريم XL',5500],
    ['ice-fruit-shell','قوقعة آيس كريم مشكل',4500]
  ]],
  ['icenuts', 'آيس كريم مكسرات', [
    ['ice-nuts-s','قدح آيس كريم مكسرات S',2000], ['ice-nuts-m','قدح آيس كريم مكسرات M',3500],
    ['ice-nuts-l','قدح آيس كريم مكسرات L',5500], ['ice-nuts-xl','قدح آيس كريم مكسرات XL',6500],
    ['ice-nuts-shell','قوقعة مكسرات',5500]
  ]],
  // The printed list has the two pistachio-nut weights swapped (half 18,000 /
  // kilo 9,000) and omits "فستق" on the soft half kilo; both are corrected here.
  ['weights', 'آيس كريم أوزان', [
    ['tub-soft-mixed-kilo','كيلو مشكل سوفت',16000], ['tub-soft-mixed-half','نصف كيلو مشكل سوفت',8000],
    ['tub-soft-pistachio-kilo','كيلو فستق سوفت',20000], ['tub-soft-pistachio-half','نصف كيلو فستق سوفت',10000],
    ['tub-fruit-kilo','كيلو مشكل آيس كريم فواكه',16000], ['tub-fruit-half','نصف كيلو مشكل آيس كريم فواكه',8000],
    ['tub-nuts-kilo','كيلو فستق مكسرات',18000], ['tub-nuts-half','نصف كيلو فستق مكسرات',9000],
    ['tub-choice-kilo','كيلو حسب الاختيار',20000], ['tub-choice-half','نصف كيلو حسب الاختيار',10000]
  ]],
  ['waffleice', 'وافل بالآيس كريم', [
    ['waffle-soft-mixed','وافل سوفت كريم مشكل',6500], ['waffle-soft-pistachio','وافل سوفت فستق',7500],
    ['waffle-ice-mixed','وافل آيس كريم مشكل',7500], ['waffle-ice-pistachio-nuts','وافل آيس كريم فستق ومكسرات',8500],
    ['waffle-filled-nuts','وافل بحشوة المكسرات',8500]
  ]],
  ['croissant', 'كرواسون بالآيس كريم', [
    ['croissant-ice-fruit','كرواسون بالآيس كريم الفواكه',6000], ['croissant-ice-nuts','كرواسون بالآيس كريم المكسرات',7000]
  ]],
  ['waffle', 'وافل', [
    ['waffle-classic','وافل كلاسك',6000], ['waffle-nutella','وافل نوتيلا',7000], ['waffle-lotus','وافل لوتس',6000],
    ['waffle-pistachio','وافل بيستاشيو',7000], ['waffle-oreo','وافل أوريو',6000], ['waffle-kinder','وافل كندر',6000]
  ]],
  ['crepe', 'كريب', [
    ['crepe-nutella','كريب نوتيلا',7000], ['crepe-classic','كريب كلاسك',6000], ['crepe-oreo','كريب أوريو',6000],
    ['crepe-lotus','كريب لوتس',6000], ['crepe-pistachio','كريب بيستاشيو',7000], ['crepe-fruit','كريب فواكه',7000],
    ['crepe-fettuccine','كريب فوتوشيني',6000], ['crepe-kinder','كريب كندر',6000], ['crepe-dubai','كريب شوكلاتة دبي',7500],
    ['crepe-roll-nutella','كريب رول نوتيلا',8000], ['crepe-roll-pistachio','كريب رول بيستاشيو',8500], ['crepe-brownie','كريب براونيز',7500]
  ]],
  ['pancake', 'بان كيك', [
    ['pancake-classic','بان كيك كلاسك',6000], ['pancake-nutella','بان كيك نوتيلا',6500],
    ['pancake-pistachio','بان كيك بيستاشيو',7000], ['pancake-fruit','بان كيك فواكه',7000]
  ]],
  ['milkshake', 'ميلك شيك', [
    ['shake-vanilla','فانيلا شيك',5000], ['shake-strawberry','فراولة شيك',5000], ['shake-pistachio','بيستاشيو شيك',6000],
    ['shake-lotus','لوتس شيك',5000], ['shake-oreo','أوريو شيك',5000], ['shake-caramel','كراميل شيك',5000],
    ['shake-nutella','نوتيلا شيك',5000], ['shake-banana','موز شيك',5000]
  ]],
  ['juices', 'عصائر طبيعية', [
    ['juice-orange-m','عصير برتقال M',3000], ['juice-orange-l','عصير برتقال L',4000],
    ['juice-lemon-mint-m','عصير ليمون نعناع M',3500], ['juice-lemon-mint-l','عصير ليمون نعناع L',4000],
    ['juice-banana-milk-m','موز وحليب M',3000], ['juice-banana-milk-l','موز وحليب L',4000],
    ['juice-strawberry-m','عصير فراولة M',3000], ['juice-strawberry-l','عصير فراولة L',4000],
    ['juice-mango-m','عصير منكا M',3500], ['juice-mango-l','عصير منكا L',4500],
    ['juice-watermelon-m','عصير بطيخ M',3000], ['juice-watermelon-l','عصير بطيخ L',4000],
    ['juice-banana-strawberry-m','موز وفراولة M',3500], ['juice-banana-strawberry-l','موز وفراولة L',4500],
    ['juice-banana-m','عصير موز M',3000], ['juice-banana-l','عصير موز L',4000],
    ['juice-orange-lemon-m','برتقال وليمون M',3500], ['juice-orange-lemon-l','برتقال وليمون L',4000]
  ]],
  ['smoothie', 'سموذي', [
    ['smoothie-strawberry','سموذي فراولة',5000], ['smoothie-mango-passion','سموذي منكا باشن',5000],
    ['smoothie-blueberry','سموذي بلوبيري',5000], ['smoothie-berry-mix','سموذي بيري مكس',5000],
    ['smoothie-berry-banana','سموذي بيري بنانا',5000], ['smoothie-green-mix','سموذي مكس كرين',5000]
  ]],
  ['mojito', 'موهيتو', [
    ['mojito-classic','موهيتو كلاسك',5000], ['mojito-blueberry','موهيتو بلوبيري',5000], ['mojito-strawberry','موهيتو فراولة',5000],
    ['mojito-blue-ocean','موهيتو بلو أوشن',5000], ['mojito-mango-passion','موهيتو منجا باشن',5000], ['mojito-berry','موهيتو بيري',5000]
  ]],
  ['slush', 'سلاش', [
    ['slush-s','قدح سلاش S',4000], ['slush-m','قدح سلاش M',5000],
    ['slush-s-pearls','قدح سلاش S مع بيلز',5000], ['slush-m-pearls','قدح سلاش M مع بيلز',6000]
  ]],
  ['azbery', 'أزبري', [
    ['azbery-s','قدح أزبري S',3000], ['azbery-m','قدح أزبري M',4000],
    ['azbery-s-pearls','قدح أزبري S مع بيلز',3500], ['azbery-m-pearls','قدح أزبري M مع بيلز',4500]
  ]],
  ['cold', 'مشروبات باردة', [
    ['iced-latte','آيس لاتيه',5000], ['iced-latte-caramel','آيس لاتيه كرميل',6000], ['iced-latte-vanilla','آيس لاتيه فانيلا',6000],
    ['iced-latte-hazelnut','آيس لاتيه بندق',6000], ['iced-latte-spanish','آيس سبنش لاتيه',6000],
    ['iced-mocha','آيس موكا',6000], ['iced-americano','آيس أمريكانو',5000]
  ]],
  ['hot', 'مشروبات ساخنة', [
    ['hot-espresso','أسبيرسو',4000], ['hot-americano','أمريكانو',5000], ['hot-chocolate','هوت جوكلت',5000],
    ['hot-chocolate-dark','هوت جوكلت دارك',5000], ['hot-cappuccino','كابتشينو',4000], ['hot-nescafe','نسكافيه',4000],
    ['hot-sahlab','سحلب',4000], ['hot-latte','لاتيه',4000], ['hot-latte-vanilla','لاتيه فانيلا',4000],
    ['hot-latte-caramel','لاتيه كرميل',4000], ['hot-latte-hazelnut','لاتيه بندق',4000], ['hot-mocha','كافيه موكا',4000],
    ['hot-latte-spanish','سبانش لاتيه',4000], ['hot-latte-coconut','كوكونوت لاتيه',4000]
  ]]
];

const PRINTED_MENU_REVISION = 20261227;
const categories = menuSections.map(([id, name], order) => ({ id, name, order }));
const items = menuSections.flatMap(([cat, , rows]) => rows.map(([id, name, price]) => ({
  id, cat, name, price, desc: '', badge: '',
  img: `assets/menu/sweets/${id}.svg`, hasImg: true, menuRevision: PRINTED_MENU_REVISION
})));
const initialData = { categories, items };

function reconcilePrintedMenuItem(item) {
  const printed = items.find(entry => String(entry.id) === String(item.id));
  if (!printed || Number(item.menuRevision || 0) >= PRINTED_MENU_REVISION) return item;
  return {...item, name:printed.name, price:printed.price, desc:printed.desc,
    cat:printed.cat, badge:printed.badge, menuRevision:PRINTED_MENU_REVISION};
}
const MENU_PATH = "farouj_almanar_menu";
