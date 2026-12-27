// Generates the flat menu illustrations into assets/menu/sweets.
// Run from the project root: node scripts/build-illustrations.mjs
import fs from 'node:fs/promises';

const OUT = 'assets/menu/sweets';
const f = n => Number(n.toFixed(1));

/* ── Flavours: s = sauce/main colour, bg = backdrop, t = toppings ── */
const FL = {
  classic:   { s:'#f0b23a', bg:['#fdf0d0','#f8dda0'], t:['butter'] },
  nutella:   { s:'#5a301c', bg:['#f6e4d3','#e6c3a3'], t:['hazelnut'] },
  lotus:     { s:'#b9672b', bg:['#fbe6cf','#f0c597'], t:['biscuit'] },
  pistachio: { s:'#9db54b', bg:['#eef4d6','#d3e1a4'], t:['pistachio'] },
  oreo:      { s:'#fffaf2', bg:['#dfeef5','#b5d3e1'], t:['cookie'] },
  kinder:    { s:'#fff3df', bg:['#fde3dc','#f6bcae'], t:['bar'] },
  fruit:     { s:'#d8344a', bg:['#fde4ea','#f8bccb'], t:['strawberry','blueberry','banana'] },
  dubai:     { s:'#4a2616', bg:['#e9f1cd','#c6d791'], t:['kunafa','pistachio'] },
  brownie:   { s:'#3f2114', bg:['#f3dfd2','#dcb59b'], t:['brownie'] },
  mixed:     { s:'#e58aa5', bg:['#dff2fa','#aedcee'], t:['sprinkle'] },
  nuts:      { s:'#b9672b', bg:['#fbead3','#eccb9c'], t:['almond','pistachio','hazelnut'] }
};
const BG = {
  sky:['#e3f4fb','#b3dff0'], cream:['#fdf4e3','#f3dcb5'], coffee:['#f5e6d8','#dfc0a3'], pink:['#fde6ec','#f7bfce'],
  green:['#edf5da','#cbe0a0'], orange:['#ffeed6','#ffcf94'], yellow:['#fff6d3','#fbe08c'], red:['#fde2de','#f6b3a9'],
  violet:['#ece7f8','#cabfe8'], dark:['#e6e3e8','#bdb7c2']
};

const TOP = {
  butter: () => `<rect x="-17" y="-13" width="34" height="26" rx="6" fill="#ffe58a"/><rect x="-17" y="-13" width="34" height="9" rx="4.500" fill="#fff3bd"/>`,
  hazelnut: () => `<circle r="10" fill="#a8672f"/><path d="M-8-5a10 10 0 0 1 16 0q-8 5-16 0" fill="#e2bd8a"/>`,
  biscuit: () => `<rect x="-19" y="-9" width="38" height="18" rx="6" fill="#c97f3c"/><path d="M-12 0H12M-8-5V5M0-5V5M8-5V5" stroke="#a45f25" stroke-width="2" stroke-linecap="round"/>`,
  pistachio: () => `<ellipse rx="9" ry="6" fill="#7f9c33"/><ellipse cx="-2" cy="-1.500" rx="5" ry="2.500" fill="#b5cc68"/>`,
  cookie: () => `<circle r="16" fill="#2c2a30"/><circle r="11" fill="none" stroke="#5a5661" stroke-width="2" stroke-dasharray="3 3"/><circle r="4" fill="#5a5661"/>`,
  bar: () => `<rect x="-20" y="-8" width="40" height="16" rx="4" fill="#6a3a20"/><rect x="-20" y="1" width="40" height="7" rx="3" fill="#fff6e6"/><path d="M-7-8V1M7-8V1" stroke="#4d2814" stroke-width="2"/>`,
  strawberry: () => `<path d="M0 17C-15 8-17-6-9-11Q0-15 9-11C17-6 15 8 0 17Z" fill="#e2334b"/><path d="M-9-11L-4-15 0-11 4-15 9-11 0-6Z" fill="#5b9a3f"/><path d="M-6-1v2M5-1v2M0 5v2" stroke="#ffd9a0" stroke-width="2" stroke-linecap="round"/>`,
  blueberry: () => `<circle r="9" fill="#3f4f94"/><circle cx="-2" cy="-3" r="3" fill="#7080c4"/>`,
  banana: () => `<circle r="13" fill="#fff0b8" stroke="#f1d271" stroke-width="3"/><path d="M0-4V4M-4 0H4" stroke="#d9b75a" stroke-width="2" stroke-linecap="round"/>`,
  kunafa: () => `<path d="M-14 4Q-6-10 0 2T14-4M-12-5Q-2 8 12 5M-9 9Q0-4 10-9" fill="none" stroke="#d99a35" stroke-width="3" stroke-linecap="round"/>`,
  brownie: () => `<rect x="-15" y="-13" width="30" height="27" rx="5" fill="#4b2716"/><path d="M-15-8a5 5 0 0 1 5-5H10a5 5 0 0 1 5 5v2q-8 4-15 0t-15 0Z" fill="#6e3f25"/>`,
  sprinkle: i => `<rect x="-7" y="-2" width="14" height="4" rx="2" fill="${['#e2334b','#3a9cc4','#f0b23a','#7f9c33'][i % 4]}"/>`,
  almond: () => `<path d="M-13 0Q0-11 13 0Q0 11-13 0Z" fill="#c98a4b"/><path d="M-7 0H7" stroke="#a4662c" stroke-width="2" stroke-linecap="round"/>`,
  orange: () => `<circle r="24" fill="#f28c1f"/><circle r="20" fill="#ffe3b0"/><circle r="17" fill="#fbac42"/><path d="M0-17V17M-15-8L15 8M-15 8L15-8" stroke="#ffe3b0" stroke-width="3"/>`,
  lemon: () => `<circle r="24" fill="#f3cf2e"/><circle r="20" fill="#fffbe0"/><circle r="17" fill="#f9e36a"/><path d="M0-17V17M-15-8L15 8M-15 8L15-8" stroke="#fffbe0" stroke-width="3"/>`,
  mint: () => `<path d="M0 8Q-26 6-24-16Q-4-16 0 8Q4-18 26-14Q26 6 0 8Z" fill="#4f9d4a"/><path d="M-4 3L-17-10M4 3L18-8" stroke="#8cc97f" stroke-width="2.500" stroke-linecap="round"/>`,
  watermelon: () => `<path d="M-28-10H28A28 28 0 0 1-28-10Z" fill="#3f9150"/><path d="M-23-10H23A23 23 0 0 1-23-10Z" fill="#fff"/><path d="M-20-10H20A20 20 0 0 1-20-10Z" fill="#e8475a"/><path d="M-9-4v3M0-3v3M9-4v3" stroke="#3a1c1c" stroke-width="3" stroke-linecap="round"/>`,
  mango: () => `<path d="M-22 6C-24-14 0-24 16-14C30-4 20 20 0 20C-12 20-21 16-22 6Z" fill="#f7a823"/><path d="M4-17C22-16 26 0 16 10C16-2 12-10 4-17Z" fill="#ef6f3a" opacity=".7"/><path d="M4-17Q6-26 16-26Q14-18 4-17Z" fill="#4f9d4a"/>`,
  passion: () => `<circle r="19" fill="#6a2f63"/><circle r="15" fill="#fff"/><circle r="12" fill="#f3b52c"/><path d="M-5-4v3M4-6v3M0 2v3M7 2v3M-7 5v2" stroke="#3a2a10" stroke-width="3" stroke-linecap="round"/>`,
  cherry: () => `<path d="M0-8Q4-24 14-28" fill="none" stroke="#6a8f3a" stroke-width="3" stroke-linecap="round"/><circle r="11" fill="#d8344a"/><circle cx="-4" cy="-4" r="3" fill="#fff" opacity=".6"/>`,
  bean: () => `<ellipse rx="12" ry="8.500" fill="#5a301c"/><path d="M-9-2Q0 5 9-1" fill="none" stroke="#2f170c" stroke-width="2.500" stroke-linecap="round"/>`
};
const put = (pts, tops) => pts.map(([x, y, r = 0, s = 1], i) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${TOP[tops[i % tops.length]](i)}</g>`).join('');

/* ── Shared parts ── */
const plate = `<ellipse cx="200" cy="232" rx="158" ry="26" fill="#000" opacity=".1"/><ellipse cx="200" cy="222" rx="156" ry="26" fill="#fff"/><ellipse cx="200" cy="218" rx="122" ry="17" fill="#e8f1f5"/>`;
const shadow = (w = 80, y = 246) => `<ellipse cx="200" cy="${y}" rx="${w}" ry="12" fill="#000" opacity=".12"/>`;
const wdef = `<defs><pattern id="w" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#eeb45c"/><rect x="5" y="5" width="21" height="21" rx="5" fill="#cf8a35"/><rect x="5" y="9" width="21" height="17" rx="5" fill="#dc9b44"/></pattern><pattern id="k" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="20" height="20" fill="#e6a550"/><path d="M0 0H20M0 0V20" stroke="#bd7a2f" stroke-width="5"/></pattern></defs>`;
function scoop(x, y, r, c) {
  let d = `M${x - r} ${y}`;
  for (let i = 0; i < 5; i++) d += `q${f(r / 5)} ${f(r * (i % 2 ? .46 : .32))} ${f(r * .4)} 0`;
  return `<path d="${d}A${r} ${r} 0 0 0 ${x - r} ${y}Z" fill="${c}"/><path d="M${f(x - r * .62)} ${f(y - r * .3)}A${f(r * .7)} ${f(r * .7)} 0 0 1 ${f(x - r * .1)} ${f(y - r * .74)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/>`;
}
// Soft-serve swirl; each ring alternates the given colours. Base sits at y.
function swirl(x, y, cs, k = 1) {
  const rings = [[62, 0], [50, -27], [37, -52], [23, -75]].map(([w, dy], i) =>
    `<rect x="${-w}" y="${dy - 18}" width="${w * 2}" height="34" rx="17" fill="${cs[i % cs.length]}" transform="rotate(-7 0 ${dy})"/><path d="M${-w + 18} ${dy + 9}Q0 ${dy + 17} ${w - 14} ${dy + 1}" fill="none" stroke="#000" stroke-opacity=".13" stroke-width="5" stroke-linecap="round"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${k})">${rings}<path d="M-13-86Q-6-118 14-122Q5-106 14-84Z" fill="${cs[0]}"/></g>`;
}
const whip = (y, w = 1) => swirl(200, y, ['#fffaf0'], .62 * w);

/* ── Glass with liquid layers [[colour, share], …] from top to bottom ── */
function glass(layers, o = {}) {
  const tw = o.tw || 116, bw = o.bw || 84, top = o.top || 72, bot = 246, fill = top + (o.gap ?? 16);
  const L = 200 - tw / 2, R = 200 + tw / 2, l = 200 - bw / 2, r = 200 + bw / 2;
  const body = `M${L} ${top}H${R}L${r} ${bot - 12}Q${r - 2} ${bot} ${r - 14} ${bot}H${l + 14}Q${l + 2} ${bot} ${l} ${bot - 12}Z`;
  let y = fill, bands = '';
  layers.forEach(([c, share], i) => {
    const h = (bot - fill) * share;
    bands += i ? `<path d="M100 ${f(y)}q25-9 50 0t50 0t50 0t50 0V260H100Z" fill="${c}"/>` : `<rect x="100" y="${f(y)}" width="200" height="200" fill="${c}"/>`;
    y += h;
  });
  const ice = o.ice ? [[168, 104, 14], [212, 98, -12], [184, 134, -20], [226, 132, 18], [196, 166, 8]].map(([x, yy, a]) =>
    `<rect x="${x - 13}" y="${yy - 13}" width="27" height="27" rx="6" fill="#fff" opacity=".45" transform="rotate(${a} ${x} ${yy})"/>`).join('') : '';
  const pearls = o.pearls ? [[172, 232], [190, 236], [208, 233], [226, 230], [180, 217], [199, 219], [218, 216], [236, 215], [168, 214]].map(([x, yy]) =>
    `<circle cx="${x}" cy="${yy}" r="9" fill="${o.pearls}"/><circle cx="${x - 3}" cy="${yy - 3}" r="2.500" fill="#fff" opacity=".7"/>`).join('') : '';
  const grain = o.grain ? Array.from({ length: 26 }, (_, i) => `<circle cx="${148 + (i * 37) % 104}" cy="${fill + 8 + (i * 53) % 142}" r="${3 + i % 3}" fill="#fff" opacity=".35"/>`).join('') : '';
  const straw = o.straw ? `<g transform="rotate(12 226 90)"><rect x="219" y="4" width="13" height="150" rx="4" fill="${o.straw}"/><path d="M219 22l13-8M219 46l13-8M219 70l13-8" stroke="#fff" stroke-width="5"/></g>` : '';
  const dome = o.dome ? `<path d="M${L} ${top}Q${L + 4} ${top - 58} 200 ${top - 58}T${R} ${top}Z" fill="${o.dome}"/><path d="M${L} ${top}Q${L + 4} ${top - 58} 200 ${top - 58}T${R} ${top}Z" fill="#fff" opacity=".28"/>` : '';
  return `${shadow(bw * .8)}<defs><clipPath id="g"><path d="${body}"/></clipPath></defs>${straw}${dome}
    <path d="${body}" fill="#fff" opacity=".55"/><g clip-path="url(#g)">${bands}${grain}${ice}${pearls}${o.drip ? `<path d="M130 ${fill - 4}q12 60 22 30t24 24t20-30t26 34t18-32t24 20V60H130Z" fill="${o.drip}" opacity=".85"/>` : ''}</g>
    <path d="M${L + 16} ${top + 22}L${f(l + 13)} ${bot - 34}" stroke="#fff" stroke-opacity=".55" stroke-width="8" stroke-linecap="round"/>
    <rect x="${L - 5}" y="${top - 5}" width="${tw + 10}" height="10" rx="5" fill="#fff"/>${o.over || ''}`;
}

/* ── Branded paper cup, scaled by size ── */
const SIZE = { s:.72, m:.84, l:.96, xl:1.08 };
function paperCup(k, inside, tub) {
  const w = tub ? 82 : 60, h = tub ? 82 : 92;
  return `${shadow(96 * k)}<g transform="translate(200 244) scale(${k}) translate(-200 -244)">${inside(244 - h)}
    <path d="M${200 - w - 8} ${244 - h}H${200 + w + 8}L${200 + w - 8} 236Q${200 + w - 10} 246 ${200 + w - 20} 246H${200 - w + 20}Q${200 - w + 10} 246 ${200 - w + 8} 236Z" fill="#8fcfe8"/>
    <path d="M${200 + w * .35} ${244 - h}H${200 + w + 8}L${200 + w - 8} 236Q${200 + w - 10} 246 ${200 + w - 20} 246H${200 + w * .3}Z" fill="#74bfdd"/>
    <rect x="${200 - w - 14}" y="${238 - h}" width="${w * 2 + 28}" height="13" rx="6.500" fill="#fff"/>
    <path d="M188 200q0-10 12-14q12 4 12 14zM187 204h26l-13 24z" fill="#fff"/></g>`;
}

const S = {
  waffle: ({ s, t }) => `${wdef}<defs><clipPath id="c"><circle cx="200" cy="150" r="88"/></clipPath></defs>
    <circle cx="200" cy="158" r="122" fill="#000" opacity=".09"/><circle cx="200" cy="150" r="120" fill="#fff"/><circle cx="200" cy="150" r="104" fill="#e8f1f5"/>
    <circle cx="200" cy="156" r="91" fill="#b97428"/><circle cx="200" cy="150" r="91" fill="#eeb45c"/><g clip-path="url(#c)"><rect x="110" y="60" width="180" height="180" fill="url(#w)"/></g>
    <path d="M134 118Q160 88 172 124T206 126T238 122T268 140M132 160Q158 134 170 168T206 168T240 164T266 182" fill="none" stroke="${s}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
    ${put(t[0] === 'butter' ? [[200, 146, -14, 1.5]] : [[200, 146, -12, 1.25], [156, 184, 25, 1.05], [244, 104, 40, 1.05], [240, 196, -30], [160, 106, 12, .95]], t)}`,
  pancake: ({ s, t }) => `${plate}${[0, 1, 2, 3].map(i => `<rect x="${98 + (i % 2) * 5}" y="${186 - i * 25}" width="200" height="29" rx="14.500" fill="#d48f3d"/><rect x="${98 + (i % 2) * 5}" y="${186 - i * 25}" width="200" height="16" rx="8" fill="#f0bd6b"/>`).join('')}
    <ellipse cx="203" cy="113" rx="97" ry="19" fill="#e6a955"/>
    <path d="M122 110Q128 94 203 94T284 110Q286 122 274 124V151a9 9 0 0 1-18 0V129Q246 126 240 130V172a9 9 0 0 1-18 0V132Q200 128 180 132V152a9 9 0 0 1-18 0V130Q152 126 147 128V164a8 8 0 0 1-16 0V124Q120 120 122 110Z" fill="${s}"/>
    ${put(t[0] === 'butter' ? [[203, 96, -6, 1.5]] : [[203, 88, -8, 1.35], [168, 100, 20, 1.15], [240, 100, -22, 1.15], [186, 70, 30], [222, 70, -14]], t)}`,
  crepe: ({ s, t }) => `<ellipse cx="200" cy="158" rx="152" ry="112" fill="#000" opacity=".08"/><ellipse cx="200" cy="150" rx="150" ry="110" fill="#fff"/><ellipse cx="200" cy="150" rx="130" ry="93" fill="#e8f1f5"/>
    <path d="M96 116Q200 44 304 116L212 236Q200 248 188 236Z" fill="#c98a3c"/><path d="M96 110Q200 38 304 110L212 228Q200 240 188 228Z" fill="#f3cd8a"/><path d="M200 74Q256 76 304 110L212 228Q206 234 200 234Z" fill="#e9b96c"/>
    <g fill="#d69a4c" opacity=".6"><circle cx="146" cy="112" r="7"/><circle cx="178" cy="196" r="6"/><circle cx="252" cy="104" r="8"/><circle cx="226" cy="190" r="6"/></g>
    <path d="M124 112L166 90 158 142 206 84 182 178 244 92 204 206 276 108" fill="none" stroke="${s}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    ${put(t[0] === 'butter' ? [[200, 128, -10, 1.35]] : [[200, 128, -10, 1.2], [152, 106, 20], [250, 112, -24], [202, 182, 34, .95]], t)}`,
  roll: ({ s, t }) => {
    const one = (x, y) => `<g transform="translate(${x} ${y}) rotate(-16)"><rect x="-98" y="-24" width="196" height="54" rx="27" fill="#c98a3c"/><rect x="-98" y="-29" width="196" height="54" rx="27" fill="#f3cd8a"/><ellipse cx="80" cy="-2" rx="17" ry="26" fill="#e9b96c"/><path d="M80-20a10 18 0 1 0 8 26q2-14-7-15t-7 10" fill="none" stroke="${s}" stroke-width="7" stroke-linecap="round"/><path d="M-78 4L-58-20-42 14-22-22-4 16 16-22 32 14 50-20" fill="none" stroke="${s}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return `${plate}${one(196, 178)}${one(204, 116)}${put([[136, 214, 20, 1.1], [262, 212, -20, 1.1], [150, 122, 10], [214, 100, -30]], t)}`;
  },
  fettuccine: () => {
    const rib = (d, c) => `<path d="${d}" fill="none" stroke="#c98a3c" stroke-width="19" stroke-linecap="round" transform="translate(0 4)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`;
    return `${plate}${rib('M88 206Q130 166 176 204T266 200T314 206', '#e9b96c')}${rib('M98 180Q146 136 190 180T302 180', '#f3cd8a')}${rib('M116 152Q160 112 204 154T288 152', '#e9b96c')}${rib('M138 126Q176 88 212 126T266 124', '#f3cd8a')}${rib('M166 100Q200 70 236 100', '#f7d99d')}
      <path d="M150 104L178 84 186 146 210 82 216 176 238 92 254 156M128 170L148 146 160 196M262 192L282 150" fill="none" stroke="#5a301c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${put([[202, 90, -10, 1.25], [146, 158, 20, 1.1], [250, 160, -18, 1.1]], ['strawberry', 'banana', 'banana'])}`;
  },
  waffleSoft: ({ s, t }, c) => `${wdef}${plate}<g transform="rotate(-6 200 190)"><rect x="92" y="176" width="216" height="44" rx="14" fill="#b97428"/><rect x="92" y="168" width="216" height="44" rx="14" fill="url(#w)" stroke="#eeb45c" stroke-width="6"/></g>${swirl(200, 156, c)}
    ${put([[176, 82, 30], [224, 80, -20], [166, 120, -30], [234, 112, 40], [204, 140, 10], [150, 156, 60], [250, 150, -50]], t)}`,
  waffleScoop: ({ s, t }, c) => `${wdef}${plate}<g transform="rotate(8 200 130)"><rect x="112" y="58" width="176" height="150" rx="22" fill="#b97428"/><rect x="112" y="52" width="176" height="150" rx="22" fill="url(#w)" stroke="#eeb45c" stroke-width="6"/></g>
    ${scoop(144, 192, 46, c[0])}${scoop(256, 192, 46, c[2])}${scoop(200, 172, 54, c[1])}<path d="M162 142Q178 112 200 112T240 144Q232 158 224 144T204 150T182 148T162 142Z" fill="${s}"/>
    ${put([[200, 116, 10, 1.1], [180, 134, -30, .95], [224, 132, 30, .95], [138, 160, 20, .95], [262, 160, -20, .95]], t)}`,
  waffleNuts: ({ s, t }) => {
    const slab = (y, a) => `<g transform="rotate(${a} 200 ${y})"><rect x="96" y="${y + 6}" width="208" height="40" rx="14" fill="#b97428"/><rect x="96" y="${y}" width="208" height="38" rx="14" fill="url(#w)" stroke="#eeb45c" stroke-width="6"/></g>`;
    return `${wdef}${plate}${slab(172, 0)}<path d="M96 164Q96 132 200 132T304 164Q300 184 280 176T242 182T200 178T158 182T118 176Q98 182 96 164Z" fill="#fff6e6"/>
      ${put([[120, 162, 10, 1.1], [152, 168, -20, 1.2], [186, 164, 30, 1.2], [218, 168, 0, 1.2], [250, 164, -30, 1.1], [282, 164, 20, 1.1]], t)}${slab(98, -4)}
      <path d="M122 98Q150 78 164 104T206 100T244 96T278 90" fill="none" stroke="${s}" stroke-width="11" stroke-linecap="round"/>${put([[156, 88, 20, 1.2], [202, 84, -16, 1.3], [246, 80, 26, 1.2]], t)}`;
  },
  croissant: ({ s, t }, c) => `${plate}${scoop(158, 136, 44, c[0])}${scoop(242, 136, 44, c[2])}${scoop(200, 118, 48, c[1])}
    <path d="M66 196Q74 142 126 138Q200 122 274 138Q326 142 334 196Q336 216 312 212Q292 196 262 212Q200 226 138 212Q108 196 88 212Q64 216 66 196Z" fill="#b8712a"/><path d="M66 190Q74 136 126 132Q200 116 274 132Q326 136 334 190Q336 210 312 206Q292 190 262 204Q200 216 138 204Q108 190 88 206Q64 210 66 190Z" fill="#e8a64e"/>
    <path d="M126 132Q112 164 138 204M168 125Q158 166 176 210M232 125Q242 166 224 210M274 132Q288 164 262 204" fill="none" stroke="#bf7a31" stroke-width="6" stroke-linecap="round"/><path d="M94 158Q104 148 116 147M190 140H212M288 148Q300 150 306 160" fill="none" stroke="#f8cd86" stroke-width="7" stroke-linecap="round"/>
    <path d="M164 94Q182 66 206 70T238 98Q230 112 222 98T202 106T182 100T164 94Z" fill="${s}"/>${put([[200, 74, -8, 1.2], [146, 108, 20], [256, 108, -20], [176, 104, 40, .9], [226, 112, -30, .9]], t)}`,

  /* Ice cream */
  cone: (_, c, kind) => {
    const cone = kind === 'italian'
      ? `<path d="M142 164H258L248 192H152Z" fill="#d9923e"/><path d="M154 192H246L230 262H170Z" fill="#eab264"/><path d="M178 194L184 260M200 194V260M222 194L216 260M157 214H243M163 236H237" stroke="#c9853a" stroke-width="4"/>`
      : `<path d="M140 164H260L206 270Q200 278 194 270Z" fill="url(#k)"/><path d="M140 164H260L252 180H148Z" fill="#bd7a2f"/>`;
    const hair = kind === 'hair' ? `<g fill="none" stroke="#d99a35" stroke-width="5" stroke-linecap="round">${Array.from({ length: 13 }, (_, i) => `<path d="M${134 + i * 11} ${150 + (i % 3) * 5}q${i % 2 ? 9 : -9} 16 ${i % 2 ? -3 : 5} 34"/>`).join('')}</g>` : '';
    return `${wdef}${swirl(200, 152, c)}${cone}${hair}`;
  },
  cupSoft: (_, c, size) => `${paperCup(SIZE[size], y => swirl(200, y - 6, c, 1))}`,
  cupScoop: ({ t }, c, size) => paperCup(SIZE[size], y => `${scoop(166, y, 40, c[0])}${scoop(234, y, 40, c[2])}${scoop(200, y - 26, 46, c[1])}${t[0] === 'sprinkle' ? '' : put([[200, y - 62, 0], [172, y - 30, 30, .9], [230, y - 28, -30, .9]], t)}`),
  shell: ({ t }, c, soft) => `${wdef}${shadow(84)}${soft ? swirl(200, 160, c, .98) : `${scoop(156, 170, 42, c[0])}${scoop(244, 170, 42, c[2])}${scoop(200, 146, 48, c[1])}${t[0] === 'sprinkle' ? '' : put([[200, 106, 0, 1.1], [160, 138, 20], [240, 138, -20]], t)}`}
    <path d="M104 170Q112 150 126 166Q138 148 152 166Q164 150 176 168Q188 152 200 168Q212 152 224 168Q236 150 248 166Q262 148 274 166Q288 150 296 170L258 236Q252 246 240 246H160Q148 246 142 236Z" fill="url(#k)"/><path d="M142 236L148 246H252L258 236Z" fill="#bd7a2f"/>`,
  tub: ({ t }, c, size, soft) => paperCup(size === 'half' ? .84 : 1.08, y => soft ? swirl(200, y - 4, c, 1.05) : `${scoop(150, y + 2, 44, c[0])}${scoop(250, y + 2, 44, c[2])}${scoop(200, y - 12, 52, c[1])}${t[0] === 'sprinkle' ? '' : put([[200, y - 54, 0, 1.1], [152, y - 28, 20], [248, y - 28, -20]], t)}`, true),

  /* Drinks */
  hot: (_, c, foam, extra = '') => `<ellipse cx="200" cy="226" rx="128" ry="22" fill="#000" opacity=".1"/><ellipse cx="200" cy="218" rx="126" ry="22" fill="#fff"/><ellipse cx="200" cy="214" rx="86" ry="12" fill="#dcebf2"/>
    <path d="M282 122Q330 116 328 152T268 186" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M112 112H288Q288 214 226 216H174Q112 214 112 112Z" fill="#fff"/><path d="M236 112H288Q288 214 226 216H214Q240 180 236 112Z" fill="#e3eff5"/>
    <ellipse cx="200" cy="112" rx="88" ry="25" fill="#f4fafc"/><ellipse cx="200" cy="114" rx="76" ry="19" fill="${c}"/>${foam ? `<path d="M200 128Q160 116 172 106Q186 98 200 110Q214 98 228 106Q240 116 200 128Z" fill="${foam}"/>` : ''}
    <path d="M168 76q-12-14 0-27t0-27M200 72q-12-14 0-27t0-27M232 76q-12-14 0-27t0-27" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-linecap="round"/>${extra}`,
  glass: (_, layers, o) => glass(layers, o),

  /* Trends */
  cookieBig: ({ s, t }) => `${plate}<ellipse cx="200" cy="162" rx="104" ry="58" fill="#a9662b"/><ellipse cx="200" cy="150" rx="104" ry="58" fill="#d8944c"/><path d="M136 144Q160 104 206 112T268 146Q262 172 240 160T204 178T166 164T136 144Z" fill="${s}"/>${put([[200, 138, -10, 1.35], [152, 128, 25, 1.05], [248, 134, -25, 1.05], [172, 176, 10], [230, 180, -10]], t)}`,
  kahi: () => `${plate}${[0, 1, 2, 3, 4].map(i => `<path d="M${104 + i * 3} ${204 - i * 13}Q200 ${190 - i * 13} ${296 - i * 3} ${204 - i * 13}V${212 - i * 13}Q200 ${224 - i * 13} ${104 + i * 3} ${212 - i * 13}Z" fill="${i % 2 ? '#f3c477' : '#d58f3a'}"/>`).join('')}<path d="M118 146Q200 122 282 146Q290 158 272 160Q200 176 128 160Q110 158 118 146Z" fill="#eeb055"/>
    <path d="M142 138Q150 100 200 98T258 138Q256 156 236 148T200 154T164 148Q146 154 142 138Z" fill="#fffaf0"/><path d="M164 120Q190 104 212 122T244 128" fill="none" stroke="#e39a2b" stroke-width="8" stroke-linecap="round"/>${put([[200, 108, 0], [176, 134, 30], [226, 138, -20]], ['pistachio'])}`,
  lemonTrend: () => `${plate}<path d="M92 152Q104 78 200 78T308 152Q296 218 200 218T92 152Z" fill="#f6d63c"/><path d="M92 152q-20-4-22 4t20 12M308 152q20-4 22 4t-20 12" fill="#f6d63c"/><path d="M200 218Q296 218 308 152Q306 128 290 110Q292 188 200 218Z" fill="#e6bb1f"/><path d="M130 124Q146 100 178 96" fill="none" stroke="#fff6b8" stroke-width="11" stroke-linecap="round"/>${put([[212, 80, 10, 1.5]], ['mint'])}`,
  mangoTrend: () => `${plate}<g transform="translate(200 148) scale(4)"><path d="M-24 6C-26-12-2-20 14-13C29-5 21 17 0 17C-13 17-23 15-24 6Z" fill="#f9ad25"/><path d="M8-15C26-11 26 7 10 15C18 2 16-8 8-15Z" fill="#ec6a3b" opacity=".65"/><path d="M-16-1Q-12-9-2-11" fill="none" stroke="#ffe2a0" stroke-width="3" stroke-linecap="round"/></g>${put([[218, 82, 14, 1.4]], ['mint'])}`,
  dessertCup: (_, layers, over) => glass(layers, { tw:150, bw:104, top:104, gap:10, over }),
  kunafa: () => `${plate}<path d="M96 160H304V198Q200 224 96 198Z" fill="#fff4dc"/><path d="M96 190Q200 216 304 190V204Q200 230 96 204Z" fill="#d98a2c"/><ellipse cx="200" cy="158" rx="104" ry="32" fill="#e8922a"/><g fill="none" stroke="#f7bd62" stroke-width="4" stroke-linecap="round">${Array.from({ length: 16 }, (_, i) => `<path d="M${118 + (i * 41) % 150} ${142 + (i * 17) % 30}q12-9 24 2"/>`).join('')}</g><path d="M160 156Q164 128 200 128T240 156Q220 168 200 164T160 156Z" fill="#7f9c33"/>${put([[186, 146, 10], [212, 142, -20], [200, 156, 40]], ['pistachio'])}`,
  bananaStraw: () => glass([['#fff4dc', .22], ['#5a301c', .2], ['#fff0b8', .28], ['#5a301c', .3]], { tw:140, bw:98, top:98, gap:8, over:`<path d="M136 96Q150 66 200 70T264 96Q256 120 244 100T214 108T186 104T160 112T136 96Z" fill="#5a301c"/>${put([[164, 74, -16, 1.4], [204, 62, 6, 1.5], [242, 76, 18, 1.4], [182, 84, 0, 1.1], [226, 92, 0, 1.1]], ['strawberry', 'strawberry', 'strawberry', 'banana', 'banana'])}` })
};

/* ── Catalogue ── */
const PINK = '#f7b8c8', VAN = '#fff4dc', CHO = '#8a5233', PIS = '#c4d58a';
const MIXSC = [PINK, VAN, CHO], MIXSW = ['#f9c3d0', '#fff4dc'], PISSW = ['#cfdf9b'], NUT = ['#d9a066', VAN, PIS];
const milk = '#f8ead8', cof = '#8a5633', dark = '#3a1f12';
const iced = (a, b, over) => ['glass', 'x', BG.coffee, [[a, .34], [b, .33], [milk, .33]], { ice:1, straw:'#3a9cc4', over }];
const plain = (bg, c, t, extra = {}) => ['glass', 'x', bg, [[c, 1]], { straw:'#3a9cc4', over:put([[146, 72, -10, 1.15]], [t]), ...extra }];
const mojito = (c, bg, t) => ['glass', 'x', bg, [[c, .6], ['#eef8e4', .4]], { ice:1, straw:'#4f9d4a', over:put([[150, 70, -12, 1.1], [192, 62, 10, 1]], [t, 'mint']) }];
const smooth = (c, bg, t) => ['glass', 'x', bg, [[c, 1]], { tw:126, bw:78, straw:'#e2334b', over:`<path d="M140 74Q150 50 200 52T260 74Z" fill="${c}"/>` + put(t.map((_, i) => [166 + i * 34, 54, i * 20 - 14, 1.15]), t) }];
const shake = (c, bg, t, drip) => ['glass', 'x', bg, [[c, 1]], { tw:120, bw:70, straw:'#e2334b', drip, top:98, over:whip(88, 1.1) + put([[182, 62, -14, .95], [214, 76, 20, .95]], [t]) }];
const slush = (k, pearls) => ['glass', 'x', BG.sky, [['#55b9e0', .5], ['#f07da0', .5]], { grain:1, dome:'#55b9e0', straw:'#e2334b', pearls, gap:0, ...k }];
const berry = (k, pearls) => ['glass', 'x', BG.red, [['#e23b4c', .6], ['#b91f38', .4]], { grain:1, dome:'#ee5a66', straw:'#3a9cc4', pearls, gap:0, ...k }];
const SM = { tw:98, bw:72, top:104 }, MD = { tw:122, bw:88, top:78 };
const fl = (shape, flavour, ...a) => [shape, flavour, null, ...a];
const beans = put([[108, 236, 20], [300, 238, -30], [284, 246, 40, .8]], ['bean']);

const ITEMS = {
  'waffle-soft-mixed': fl('waffleSoft', 'mixed', MIXSW), 'waffle-soft-pistachio': fl('waffleSoft', 'pistachio', PISSW),
  'waffle-ice-mixed': fl('waffleScoop', 'mixed', MIXSC), 'waffle-ice-pistachio-nuts': fl('waffleScoop', 'nuts', [PIS, VAN, PIS]), 'waffle-filled-nuts': fl('waffleNuts', 'nuts'),
  'croissant-ice-fruit': fl('croissant', 'fruit', [VAN, PINK, VAN]), 'croissant-ice-nuts': fl('croissant', 'nuts', [CHO, VAN, CHO]),
  ...Object.fromEntries(['classic', 'nutella', 'pistachio', 'fruit'].map(x => [`pancake-${x}`, fl('pancake', x)])),
  ...Object.fromEntries(['classic', 'nutella', 'lotus', 'pistachio', 'oreo', 'kinder'].map(x => [`waffle-${x}`, fl('waffle', x)])),
  ...Object.fromEntries(['classic', 'nutella', 'lotus', 'pistachio', 'oreo', 'kinder', 'fruit', 'dubai', 'brownie'].map(x => [`crepe-${x}`, fl('crepe', x)])),
  'crepe-fettuccine': fl('fettuccine', 'fruit'), 'crepe-roll-nutella': fl('roll', 'nutella'), 'crepe-roll-pistachio': fl('roll', 'pistachio'),

  'trend-kahi': ['kahi', 'x', BG.cream], 'trend-lemon': ['lemonTrend', 'x', BG.yellow], 'trend-mango': ['mangoTrend', 'x', BG.orange],
  'trend-dubai-cup': ['dessertCup', 'x', BG.green, [['#4a2616', .26], ['#9db54b', .26], ['#d99a35', .2], ['#4a2616', .28]], put([[166, 96, 0, 1.3], [204, 88, 20, 1.4], [240, 98, -10, 1.3], [186, 104, 20], [224, 106, 0]], ['kunafa', 'kunafa', 'kunafa', 'pistachio', 'pistachio'])],
  'trend-black': ['dessertCup', 'x', BG.dark, [['#26222a', .4], ['#4a434f', .25], ['#26222a', .35]], put([[166, 94, -10, 1.2], [206, 84, 0, 1.3], [242, 96, 14, 1.2]], ['cookie'])],
  'trend-cookies-belgian': fl('cookieBig', 'brownie'), 'trend-cookies-kinder': fl('cookieBig', 'kinder'), 'trend-cookies-pistachio': fl('cookieBig', 'pistachio'),
  'trend-boba-ice': ['glass', 'x', BG.violet, [['#d9b08c', .6], [milk, .4]], { pearls:'#3a2018', tw:124, bw:88, top:100, over:scoop(174, 98, 34, PINK) + scoop(226, 98, 34, VAN) }],
  'trend-boba': ['glass', 'x', BG.violet, [['#c99468', .5], [milk, .5]], { pearls:'#3a2018', ice:1, straw:'#6d5aa8' }],
  'trend-banana-strawberry': ['bananaStraw', 'x', BG.pink], 'trend-kunafa': ['kunafa', 'x', BG.cream],
  'trend-biscuit-cup': ['dessertCup', 'x', BG.coffee, [[VAN, .3], ['#c97f3c', .22], [VAN, .24], ['#c97f3c', .24]], put([[164, 90, -30, 1.7], [204, 82, 8, 1.8], [242, 92, 34, 1.7]], ['biscuit'])],
  'trend-rice-pudding': ['dessertCup', 'x', BG.cream, [['#fffaf0', 1]], '<ellipse cx="200" cy="110" rx="66" ry="11" fill="#f1dcb4"/><path d="M158 110q14-8 28 0t28 0t28 0" fill="none" stroke="#b9672b" stroke-width="5" stroke-linecap="round"/>' + put([[180, 104, 0], [222, 104, 20]], ['pistachio'])],

  ...Object.fromEntries(['s', 'm', 'l', 'xl'].flatMap(z => [[`ice-fruit-${z}`, fl('cupScoop', 'mixed', ['#ffb347', PINK, '#b79be0'], z)], [`ice-nuts-${z}`, fl('cupScoop', 'nuts', NUT, z)]])),
  'ice-fruit-shell': fl('shell', 'mixed', ['#ffb347', PINK, '#b79be0']), 'ice-nuts-shell': fl('shell', 'nuts', NUT),
  'soft-cone-mixed': fl('cone', 'mixed', MIXSW), 'soft-italian-mixed': fl('cone', 'mixed', MIXSW, 'italian'), 'soft-hair-mixed': fl('cone', 'mixed', MIXSW, 'hair'),
  'soft-cone-pistachio': fl('cone', 'pistachio', PISSW), 'soft-italian-pistachio': fl('cone', 'pistachio', PISSW, 'italian'), 'soft-hair-pistachio': fl('cone', 'pistachio', PISSW, 'hair'),
  'soft-cup-mixed-m': fl('cupSoft', 'mixed', MIXSW, 'm'), 'soft-cup-mixed-l': fl('cupSoft', 'mixed', MIXSW, 'l'), 'soft-cup-mixed-xl': fl('cupSoft', 'mixed', MIXSW, 'xl'),
  'soft-cup-pistachio-l': fl('cupSoft', 'pistachio', PISSW, 'l'), 'soft-cup-pistachio-xl': fl('cupSoft', 'pistachio', PISSW, 'xl'),
  'soft-shell-mixed': fl('shell', 'mixed', MIXSW, true), 'soft-shell-pistachio': fl('shell', 'pistachio', PISSW, true),
  'soft-kids': ['cone', 'x', BG.yellow, ['#ffe08a', '#f9c3d0', '#a9dcf0']], 'soft-vimto': ['cone', 'x', BG.violet, ['#7d3a78', '#a45c9c']],
  'soft-sky': ['cone', 'x', BG.sky, ['#8fd3ee', '#ffffff']], 'soft-dates': ['cone', 'x', BG.coffee, ['#b98052', '#e6c49a']],
  ...Object.fromEntries(['kilo', 'half'].flatMap(z => [
    [`tub-soft-mixed-${z}`, fl('tub', 'mixed', MIXSW, z, true)], [`tub-soft-pistachio-${z}`, fl('tub', 'pistachio', PISSW, z, true)],
    [`tub-fruit-${z}`, fl('tub', 'mixed', ['#ffb347', PINK, '#b79be0'], z)], [`tub-nuts-${z}`, fl('tub', 'nuts', [PIS, VAN, PIS], z)], [`tub-choice-${z}`, ['tub', 'mixed', BG.violet, [CHO, PINK, PIS], z]]])),

  'iced-latte': iced(cof, '#c99468'), 'iced-latte-caramel': iced(cof, '#dba055', put([[150, 70, 0, 1.1]], ['butter'])), 'iced-latte-vanilla': iced('#b98052', '#ecd2ac'),
  'iced-latte-hazelnut': iced(cof, '#c99468', put([[150, 66, 0, 1.3], [174, 62, 0, 1.1]], ['hazelnut'])), 'iced-latte-spanish': iced('#a56a40', '#e6c49a'),
  'iced-mocha': iced(dark, '#6d4028', whip(66)), 'iced-americano': ['glass', 'x', BG.coffee, [['#4a2716', .6], [dark, .4]], { ice:1, straw:'#3a9cc4' }],
  'hot-espresso': ['hot', 'x', BG.coffee, dark, null, beans], 'hot-americano': ['hot', 'x', BG.coffee, '#4a2716'], 'hot-chocolate': ['hot', 'x', BG.cream, '#6d4028', '#f8ead8'], 'hot-chocolate-dark': ['hot', 'x', BG.dark, '#2f170c', '#8a5633'],
  'hot-cappuccino': ['hot', 'x', BG.coffee, '#c08a5c', '#fffaf0', beans], 'hot-nescafe': ['hot', 'x', BG.red, '#a56a40'], 'hot-sahlab': ['hot', 'x', BG.cream, '#fffaf0', '#c98a4b', put([[166, 114, 0, .9], [236, 114, 20, .9]], ['pistachio'])],
  'hot-latte': ['hot', 'x', BG.sky, '#c99468', '#fff'], 'hot-latte-vanilla': ['hot', 'x', BG.yellow, '#d9b283', '#fff'], 'hot-latte-caramel': ['hot', 'x', BG.orange, '#c98a4b', '#f0b23a'],
  'hot-latte-hazelnut': ['hot', 'x', BG.coffee, '#b98052', '#fff', put([[112, 234, 0, 1.2], [292, 238, 0, 1.1]], ['hazelnut'])], 'hot-mocha': ['hot', 'x', BG.coffee, '#6d4028', '#fff'],
  'hot-latte-spanish': ['hot', 'x', BG.cream, '#c08a5c', '#fff4dc'], 'hot-latte-coconut': ['hot', 'x', BG.green, '#e0c4a0', '#fff'],

  'mojito-classic': mojito('#cfe8a8', BG.green, 'lemon'), 'mojito-blueberry': mojito('#7a5fc0', BG.violet, 'blueberry'), 'mojito-strawberry': mojito('#ee5a66', BG.pink, 'strawberry'),
  'mojito-blue-ocean': mojito('#38aee0', BG.sky, 'lemon'), 'mojito-mango-passion': mojito('#ffae34', BG.orange, 'passion'), 'mojito-berry': mojito('#b92a5c', BG.pink, 'blueberry'),
  'smoothie-strawberry': smooth('#f27a92', BG.pink, ['strawberry', 'strawberry']), 'smoothie-mango-passion': smooth('#ffb93f', BG.orange, ['mango', 'passion']), 'smoothie-blueberry': smooth('#8b78cf', BG.violet, ['blueberry', 'blueberry', 'blueberry']),
  'smoothie-berry-mix': smooth('#c2487c', BG.pink, ['strawberry', 'blueberry', 'strawberry']), 'smoothie-berry-banana': smooth('#d98bb0', BG.yellow, ['banana', 'blueberry', 'banana']), 'smoothie-green-mix': smooth('#8fc04e', BG.green, ['mint', 'lemon']),
  ...Object.fromEntries([['orange', '#ff9d2e', BG.orange, 'orange'], ['lemon-mint', '#dfe97a', BG.green, 'lemon'], ['banana-milk', '#fff0c4', BG.yellow, 'banana'], ['strawberry', '#ec4a5e', BG.pink, 'strawberry'], ['mango', '#ffb02e', BG.orange, 'mango'],
    ['watermelon', '#f0586a', BG.red, 'watermelon'], ['banana-strawberry', '#f9a9b4', BG.pink, 'strawberry'], ['banana', '#fbe08c', BG.yellow, 'banana'], ['orange-lemon', '#ffc53a', BG.yellow, 'orange']]
    .flatMap(([n, c, bg, t]) => [[`juice-${n}-m`, plain(bg, c, t, { ...SM, over:put([[152, 104, -10, 1.05]], [t]) })], [`juice-${n}-l`, plain(bg, c, t, MD)]])),
  'shake-vanilla': shake(VAN, BG.cream, 'cherry'), 'shake-strawberry': shake('#f7a3b5', BG.pink, 'strawberry'), 'shake-pistachio': shake('#cfdf9b', BG.green, 'pistachio'), 'shake-lotus': shake('#e0ad78', BG.coffee, 'biscuit', '#b9672b'),
  'shake-oreo': shake('#cfc9cf', BG.dark, 'cookie', '#2c2a30'), 'shake-caramel': shake('#f1cf9b', BG.orange, 'butter', '#d08a30'), 'shake-nutella': shake('#b98a66', BG.coffee, 'hazelnut', '#5a301c'), 'shake-banana': shake('#fdeeb0', BG.yellow, 'banana'),
  'slush-s': slush(SM), 'slush-m': slush(MD), 'slush-s-pearls': slush(SM, '#ffb02e'), 'slush-m-pearls': slush(MD, '#ffb02e'),
  'azbery-s': berry(SM), 'azbery-m': berry(MD), 'azbery-s-pearls': berry(SM, '#ffd05a'), 'azbery-m-pearls': berry(MD, '#ffd05a')
};

const BIG = new Set(['glass', 'cone', 'cupSoft', 'cupScoop', 'shell', 'tub', 'dessertCup', 'bananaStraw']);
await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
for (const [name, [shape, flavour, backdrop, ...args]] of Object.entries(ITEMS)) {
  const fx = FL[flavour] || { s:'#fff', t:['sprinkle'] };
  const bg = backdrop || fx.bg;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="800" height="800"><defs><radialGradient id="b" cx=".5" cy=".36" r=".75"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient></defs><rect width="400" height="400" fill="url(#b)"/><g transform="translate(200 ${BIG.has(shape) ? 170 : 172}) scale(${BIG.has(shape) ? 1.2 : 1.08}) translate(-200 -150)">${S[shape](fx, ...args)}</g></svg>`;
  if (/undefined|NaN/.test(svg)) throw new Error('Bad drawing: ' + name);
  await fs.writeFile(`${OUT}/${name}.svg`, svg.replace(/>\s+</g, '><') + '\n');
}
console.log(`${Object.keys(ITEMS).length} illustrations`);
