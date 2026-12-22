/* Navidad · capa de temporada (estilos en navidad.css). Agrega ilustraciones propias, el bloque de
   pirotecnia cero y frases cortas. No toca textos, enlaces, fotos ni formularios.
   Se apaga sola después del 6 de enero. */
(() => {
'use strict';
const HASTA = new Date('2027-01-07T00:00:00-03:00');
if (new Date() >= HASTA) return;
const $ = s => document.querySelector(s);
const add = (sel, pos, html) => $(sel)?.insertAdjacentHTML(pos, html);
const nv = (clase, dentro = '', estilo = '') => `<span class="nv ${clase}" aria-hidden="true"${estilo && ` style="${estilo}"`}>${dentro}</span>`;
const svg = (vb, dentro, extra = '') => `<svg viewBox="${vb}" aria-hidden="true" ${extra}>${dentro}</svg>`;
document.documentElement.classList.add('navidad');

/* ---------- Una sola familia de ilustraciones ---------- */
const COLOR = ['#F2B233', '#E4573D', '#56A968', '#5FA9CC'], APAGADA = ['#9C7A3C', '#8E4A38', '#4C6B50', '#54707E'];
const HOJA = 'M0 0C4-7 14-8 21 0 14 8 4 7 0 0Z';
const PATA = '<use href="#i-paw-f" width="24" height="24"/>';
const espejo = (d, cx) => `<path d="${d}"/><path transform="matrix(-1 0 0 1 ${cx * 2} 0)" d="${d}"/>`;
const bocha = (c, dentro) => svg('0 0 60 74', `<circle cx="30" cy="5" r="4" fill="none" stroke="#DE9A17" stroke-width="2"/><rect class="f-ss" x="23" y="9" width="14" height="8" rx="2"/><circle class="${c}" cx="30" cy="44" r="28"/><path d="M10 37a21 21 0 0 1 13-14" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>${dentro}`);
const cara = '<path class="l-bd" stroke-width="1.8" d="M22 43q3-3 6 0M32 43q3-3 6 0M30 50v2"/><path class="f-bd" d="M27.4 47.5h5.2L30 50.6z"/>';
const ADORNO = {
  perro: bocha('f-td', `<g class="f-p">${espejo('M20 31c-6 0-9 7-9 14 0 5 4 6 6 3 3-4 2-10 5-14z', 30)}</g><path class="f-c" d="M30 28c8 0 12 5 12 13 0 9-5 17-12 17s-12-8-12-17c0-8 4-13 12-13z"/>${cara}`),
  gato: bocha('f-s', `<path class="f-c" d="M16 27l8 5c4-1 8-1 12 0l8-5c1 6 1 10 0 14 1 10-5 17-14 17s-15-7-14-17c-1-4-1-8 0-14z"/>${cara}<path class="l-bd" stroke-width="1.2" d="M12 47l6 1M12 52l6-1M48 47l-6 1M48 52l-6-1"/>`),
  huella: bocha('f-b', `<g class="f-ss" transform="translate(11 26) scale(1.55)">${PATA}</g>`),
  estrella: svg('0 0 60 66', '<circle cx="30" cy="5" r="4" fill="none" stroke="#DE9A17" stroke-width="2"/><path class="f-ss" stroke="#F9D597" stroke-width="5" stroke-linejoin="round" d="M30 13l7 15 17 2-13 11 4 17-15-9-15 9 4-17L6 30l17-2z"/><path class="f-s" d="M30 13v36l-15 9 4-17L6 30l17-2z"/>')
};
const MONO = '<g><path class="f-td" d="M57 44c-4 14-10 22-17 28l12-3 5 9c5-10 7-22 6-34zM63 44c4 14 10 22 17 28l-12-3-5 9c-5-10-7-22-6-34z"/><path class="f-t" d="M60 40C46 22 24 22 22 34c-2 13 22 16 38 8zM60 40c14-18 36-18 38-6 2 13-22 16-38 8z"/><path fill="none" stroke="#A9472A" stroke-width="1.6" stroke-linecap="round" d="M52 38c-8-5-16-7-22-5M68 38c8-5 16-7 22-5"/><rect class="f-td" x="53" y="33" width="14" height="15" rx="5"/></g>';
const RAMITA = svg('0 0 44 32', `<path class="f-v1" transform="translate(21 20) rotate(200)" d="${HOJA}"/><path class="f-v1" transform="translate(23 20) rotate(-20)" d="${HOJA}"/><path class="f-v3" transform="translate(21 18) rotate(238) scale(.8)" d="${HOJA}"/><path class="f-v3" transform="translate(23 18) rotate(-58) scale(.8)" d="${HOJA}"/><g class="f-t"><circle cx="18.5" cy="21" r="3.4"/><circle cx="25.5" cy="21" r="3.4"/><circle cx="22" cy="26" r="3.4"/></g>`);
const nota = t => `<p class="nv-nota">${RAMITA}<span>${t}</span></p>`;

/* Azar con semilla: el dibujo es siempre el mismo */
let sem = 7; const az = (a, b) => { sem = (sem * 16807) % 2147483647; return a + sem / 2147483647 * (b - a); };

/* Corona alrededor de la foto real: hojas hacia afuera, nunca sobre la cara */
function corona() {
  const P = (r, a) => `${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
  let hojas = '', bayas = '', luces = ['', '', '', ''];
  const N = 46;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, g = a * 180 / Math.PI + 90, v = ['f-v2', 'f-v1', 'f-v3'];
    [[84, -34], [87, 26], [84, -4]].forEach(([r, giro], k) => { hojas += `<path class="${v[(i + k) % 3]}" transform="translate(${P(r, a + k * .05)}) rotate(${(g + giro + az(-9, 9)).toFixed(0)}) scale(${az(.56, .78).toFixed(2)})" d="${HOJA}"/>`; });
  }
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + .2; bayas += `<g class="f-t"><circle cx="${P(89, a).replace(' ', '" cy="')}" r="2.7"/><circle cx="${P(92, a + .055).replace(' ', '" cy="')}" r="2.2"/></g>`; }
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, c = P(90, a).replace(' ', '" cy="'); bayas += `<circle fill="${APAGADA[i % 4]}" cx="${c}" r="2.7"/>`; luces[i % 4] += `<circle cx="${c}" r="9" fill="url(#nvG${i % 4})"/><circle fill="${COLOR[i % 4]}" cx="${c}" r="2.9"/><circle cx="${c}" r="1.2" fill="#fff"/>`; }
  return svg('0 0 200 200', hojas + bayas)
    + luces.map((l, k) => svg('0 0 200 200', `<defs><radialGradient id="nvG${k}"><stop offset="0" stop-color="${COLOR[k]}" stop-opacity=".8"/><stop offset="1" stop-color="${COLOR[k]}" stop-opacity="0"/></radialGradient></defs>${l}`, `class="lu t${k + 1}"`)).join('')
    + svg('0 0 200 200', `<g transform="translate(7 136) scale(.66)">${MONO}<path class="l-b" d="M60 48v24"/><circle class="f-s" cx="60" cy="86" r="14"/><g class="f-bd" transform="translate(50.6 76.4) scale(.77)">${PATA}</g></g>`, 'class="mo"');
}
/* Rastro de huellas que camina */
const rastro = () => Array.from({ length: 9 }, (_, i) => `<i style="--y:${(10 + Math.sin(i * .8) * 8 + (i % 2 ? 12 : 0)).toFixed(0)}px;--a:${80 + (i % 2 ? 12 : -6)}deg;--r:${(i * .42 - 6.4).toFixed(2)}s"></i>`).join('');
/* Nochebuena: perro y gato mirando la luna */
const CASAS = [[20, 174, 40, 24], [64, 168, 30, 19], [300, 168, 34, 22], [338, 172, 38, 26]];
const ventanas = k => svg('0 0 390 196', CASAS.map(([x, y, w, h], i) => `<rect class="${i % 2 ? 'f-ss' : 'f-s'}" x="${x + w * ((i + k) % 2 ? .2 : .58)}" y="${y - h + 3}" width="${w * .22}" height="${w * .24}" rx="1"/>`).join(''), `class="v${k + 1}"`);
const noche = () => '<i class="halo"></i>' + svg('0 0 390 196', `<defs><radialGradient id="nvL" cx=".38" cy=".32"><stop offset="0" stop-color="#FFF3DA"/><stop offset=".6" stop-color="#F9D597"/><stop offset="1" stop-color="#F2B233"/></radialGradient></defs>
  <circle cx="195" cy="96" r="76" fill="url(#nvL)"/><path d="M0 176c40-22 84-24 128-10s96 12 134-2 88-14 128 4v28H0z" fill="#4A3221"/>
  ${CASAS.map(([x, y, w, h]) => `<path class="f-b" d="M${x} ${y}v-${h}l${w / 2}-${w * .42} ${w / 2} ${w * .42}v${h}z"/>`).join('')}
  <path class="f-bd" d="M0 186c60-12 130-16 195-14s136 2 195 14v12H0z"/>
  <g class="f-bd"><path d="M147 180c-10-3-9-29 0-47 4-9 5-16 4-22-7 3-11-4-9-13 1-9 6-15 13-15 5-5 19-5 24 0 7 0 12 6 13 15 2 9-2 16-9 13-1 6 0 13 4 22 9 18 10 44 0 47z"/><path d="M219 180c-8-3-7-24 0-35 4-6 4-9 3-12-6-5-7-13-6-27l9 7c4-1 8-1 12 0l9-7c1 14 0 22-6 27-1 3-1 6 3 12 7 11 8 32 0 35z"/></g>
  <path d="M156 112q11 6 22 0M223 134q8 4 16 0" fill="none" stroke="#C65D3B" stroke-width="4" stroke-linecap="round"/>`) + ventanas(0) + ventanas(1)
  + svg('0 0 390 196', '<path class="l-bd" stroke-width="7" d="M184 174c12 2 20-3 22-13"/>', 'class="cola"') + svg('0 0 390 196', '<path class="l-bd" stroke-width="5.5" d="M241 176c15 1 23-7 19-19-1-5-6-6-8-2"/>', 'class="cola2"')
  + svg('0 0 390 196', '<path class="f-ss" d="M195-10l2.6 13.4L211 6l-13.4 2.6L195 22l-2.6-13.4L179 6l13.4-2.6z"/>', 'class="astro"');
/* Cabeza del perrito: la misma en el retrato y en las escenas */
const CABEZA = '<path class="f-b3" d="M47 72c0-24 14-38 33-38s33 14 33 38c0 27-14 45-33 45S47 99 47 72z"/><path class="f-c" d="M80 36c6 12 5 26 7 36 12 4 14 20 6 32-4 7-8 10-13 10s-9-3-13-10c-8-12-6-28 6-32 2-10 1-24 7-36z"/><path class="l-bd" stroke-width="3.6" d="M58 74q6-6 12 0M90 74q6-6 12 0M80 95v5M70 101q5 5 10 0 5 5 10 0"/><path class="f-bd" d="M72 87c0-5 16-5 16 0 0 4-5 8-8 8s-8-4-8-8z"/>';
const orejeras = svg('0 0 160 160', `<path class="f-b3" d="M40 170c2-38 18-62 40-62s38 24 40 62z"/><path class="f-t" d="M64 113c8 7 24 7 32 0l2 9c-9 8-27 8-36 0z"/><circle class="f-s" cx="80" cy="127" r="6"/>${CABEZA}<path fill="none" stroke="#A9472A" stroke-width="7" stroke-linecap="round" d="M41 66C41 38 58 23 80 23s39 15 39 43"/><path fill="#896245" d="M44 84c-3 12-10 22-16 24 10 6 22-4 26-18zM116 84c3 12 10 22 16 24-10 6-22-4-26-18z"/><rect class="f-s" x="30" y="56" width="22" height="36" rx="11"/><rect class="f-s" x="108" y="56" width="22" height="36" rx="11"/><rect class="f-ss" x="35" y="62" width="5" height="22" rx="2.5"/><rect class="f-ss" x="113" y="62" width="5" height="22" rx="2.5"/>`);
const PERRITO = `${CABEZA}<path fill="#896245" d="M52 50c-14 2-22 20-18 42 8 4 16-6 18-22zM108 50c14 2 22 20 18 42-8 4-16-6-18-22z"/>`;
const hoja = (c, x) => `<g class="${c}"><rect x="${x}" y="17" width="32" height="58" fill="#FFF8E4" fill-opacity=".12" stroke="#F9F3ED" stroke-width="3.5"/><path d="M${x} 46h32" stroke="#F9F3ED" stroke-width="3"/><path d="M${x + 7} 35l9-9" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-opacity=".8"/></g>`;
const corchea = (c, x, y, s) => `<g class="${c}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M5 14V2l9-2v12" fill="none" stroke="#F9D597" stroke-width="2.2" stroke-linejoin="round"/><circle class="f-ss" cx="3" cy="14" r="3"/><circle class="f-ss" cx="12" cy="12" r="3"/></g></g>`;
const ESCENAS = [
  /* Adentro, con la ventana cerrada */
  `<rect class="f-ss" x="16" y="17" width="64" height="58"/><g transform="translate(5 17) scale(.54)">${PERRITO}</g>${hoja('hoja1', 16)}${hoja('hoja2', 48)}<rect class="f-c" x="9" y="75" width="78" height="7" rx="3"/>`,
  /* La chapita con el teléfono */
  `<path class="f-b3" d="M0 0h96v14c-14 18-34 22-48 22S14 32 0 14z"/><path class="f-t" d="M0 10c16 18 34 21 48 21s32-3 48-21v12C80 40 62 43 48 43S16 40 0 22z"/><g class="chapa"><circle cx="48" cy="42" r="5" fill="none" stroke="#DE9A17" stroke-width="3"/><circle class="f-s" cx="48" cy="67" r="21"/><circle cx="48" cy="67" r="17" fill="none" stroke="#DE9A17" stroke-width="1.6"/><path class="f-bd" transform="translate(37 56) scale(.92)" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></g><path class="brillo" fill="#fff" d="M72 42l2.6 8.4L83 53l-8.4 2.6L72 64l-2.6-8.4L61 53l8.4-2.6z"/>`,
  /* Duerme en su cucha, con música */
  `<path class="f-td" d="M10 66h76v8c0 8-6 12-14 12H24c-8 0-14-4-14-12z"/><g class="duerme"><path class="f-b3" d="M26 70c0-18 14-26 30-26 18 0 28 12 28 26z"/><path d="M80 66c6-8 2-18-6-18" fill="none" stroke="#896245" stroke-width="6" stroke-linecap="round"/><ellipse class="f-b3" cx="32" cy="58" rx="19" ry="14"/><path class="f-c" d="M14 60c0-6 6-9 13-8 5 1 7 5 6 10-1 6-7 9-12 8-5 0-7-5-7-10z"/><ellipse class="f-bd" cx="15.5" cy="58" rx="3.6" ry="2.8"/><path class="l-bd" stroke-width="2.4" d="M25 52q4 3 8 0"/><path fill="#896245" d="M38 46c9 0 14 9 11 21-7 2-14-7-14-17z"/></g><path class="f-t" d="M6 68c14 6 70 6 84 0v7c-14 6-70 6-84 0z"/>${corchea('nota1', 56, 20, 1)}${corchea('nota2', 36, 14, .8)}`,
  /* Pastilla tachada y estetoscopio */
  `<g transform="translate(34 40) rotate(-38)"><path class="f-c" d="M0-9h11a9 9 0 0 1 0 18H0z"/><path class="f-t" d="M0-9h-11a9 9 0 0 0 0 18H0z"/></g><circle class="tacha" cx="34" cy="40" r="24" pathLength="1" fill="none" stroke="#F2B233" stroke-width="5"/><path class="tacha" pathLength="1" d="M17 23l34 34" stroke="#F2B233" stroke-width="5" stroke-linecap="round"/><g class="esteto" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#F9F3ED"><path stroke-width="4.5" d="M54 44v10c0 8 5 13 12 13s12-5 12-13V44"/><path stroke-width="4.5" d="M66 67c0 9-4 16-14 16-8 0-14-3-18-6"/><path stroke-width="4.5" stroke="#F9D597" d="M54 44h4M78 44h-4"/><circle class="f-s" cx="31" cy="76" r="7" stroke-width="3"/></g>`
];
const escena = i => `<span class="esc" aria-hidden="true" style="--e:${i * 4}s">${svg('0 0 96 96', ESCENAS[i])}</span>`;
/* El pueblo de noche, sobre la loma clara */
const LOTE = [[70, 78, 62, 34], [150, 70, 46, 28], [262, 74, 56, 40], [388, 82, 64, 34], [470, 76, 44, 30], [548, 76, 54, 38], [640, 80, 48, 30], [724, 86, 66, 38], [850, 80, 50, 30], [930, 74, 60, 40], [1050, 72, 48, 30], [1118, 76, 58, 36]];
const luz = k => svg('0 0 1200 150', LOTE.map(([x, y, w, h], i) => `<rect class="${i % 3 ? 'f-s' : 'f-ss'}" x="${x + w * ((i + k) % 2 ? .18 : .58)}" y="${y - h + 7}" width="${w * .24}" height="${w * .26}" rx="1.5"/>`).join(''), `class="v${k + 1}" preserveAspectRatio="xMidYMax slice"`);
const pueblo = () => svg('0 0 1200 150', LOTE.map(([x, y, w, h], i) => `<path fill="${i % 2 ? '#2C1A0F' : '#21130A'}" d="M${x} ${y + 12}v-${h + 12}l${w / 2}-${w * .4} ${w / 2} ${w * .4}v${h + 12}z"/>${i % 3 === 1 ? `<path fill="#2C1A0F" d="M${x + w * .7} ${y - h - w * .1}v-${w * .32}h7v${w * .4}z"/>` : ''}`).join('')
  + '<path d="M0 88C160 62 300 66 460 80s320 18 460 0 200-14 280-4v80H0z" fill="#EADCCF"/><path class="f-c" d="M0 108c190-30 380-26 580-8s420 14 620-10v62H0z"/>', 'preserveAspectRatio="xMidYMax slice"') + luz(0) + luz(1);

/* Destellos (posiciones pensadas para los márgenes) y nieve sobre los marrones */
const estrellas = (l, c = '') => l.map(([x, y, t], i) => `<i style="--x:${x}%;--y:${y}%;--t:${t}px;--d:${(3.6 + i % 3 * .9).toFixed(1)}s;--r:-${(i * 1.1).toFixed(1)}s${c && `;--c:var(${c})`}"></i>`).join('');
/* Tres cristales de nieve: un brazo dibujado y repetido cada 60°, así la simetría es exacta */
const CRISTAL = [
  'M0 0V-45M0-17l-9-8M0-17l9-8M0-29l-11-10M0-29l11-10',
  'M0-14V-45M0-14L12.1-7M0-31l-8-7M0-31l8-7M0 0V-14',
  'M0 0V-38M0-20l-8-7M0-20l8-7M0-38l-6-6M0-38l6-6M0-38v-8'
].map(d => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-50 -50 100 100'><g fill='none' stroke='#fff' stroke-width='5.5' stroke-linecap='round' stroke-linejoin='round'>${[0, 1, 2, 3, 4, 5].map(n => `<path transform='rotate(${n * 60})' d='${d}'/>`).join('')}</g></svg>`)}")`);
CRISTAL.forEach((u, n) => document.documentElement.style.setProperty(`--copo${n}`, u));
/* Los chicos caen más lento y se ven más tenues: parecen más lejos */
const nieve = () => { const total = innerWidth < 640 ? 16 : 30; return Array.from({ length: total }, (_, n) => { const p = Math.random() ** 1.5, d = 30 - p * 12 + az(-2, 2); return `<b style="--x:${((n + az(.1, .9)) / total * 100).toFixed(1)}%;--t:${(8 + p * 11).toFixed(1)}px;--o:${(.32 + p * .4).toFixed(2)};--d:${d.toFixed(1)}s;--r:-${az(0, d).toFixed(1)}s;--v:${az(-50, 50).toFixed(0)}px;--g:${(az(90, 220) * (n % 2 ? 1 : -1)).toFixed(0)}deg;--copo:var(--copo${n % 3})"></b>`; }).join(''); };

/* Guirnalda: un tramo de 240 px que se repite. Fondo con las lamparitas apagadas y una capa por color */
const guia = k => {
  const Y = x => 4 + 22 * (1 - ((x - 120) / 120) ** 2), foco = (x, c) => `<path d='M${x} ${(Y(x) + 15).toFixed(1)}c-3.2-1.6-4.6-4-4.6-6.4a4.6 4.6 0 0 1 9.2 0c0 2.4-1.4 4.8-4.6 6.4z' fill='${c}'/>`;
  let d = '';
  if (k < 0) {
    d = "<path d='M0 4Q120 48 240 4' fill='none' stroke='#A67E5B' stroke-width='1.6'/>";
    [[14, 1], [48, -1], [82, 1], [136, -1], [168, 1], [208, -1]].forEach(([x, s]) => { d += `<path d='M${x} ${Y(x).toFixed(1)}q${5 * s} -6 ${11 * s} -5q${-3 * s} 6 ${-11 * s} 5z' fill='#5C9A63'/>`; });
  } else d = `<radialGradient id='g'><stop stop-color='${COLOR[k]}' stop-opacity='.85'/><stop offset='.45' stop-color='${COLOR[k]}' stop-opacity='.35'/><stop offset='1' stop-color='${COLOR[k]}' stop-opacity='0'/></radialGradient>`;
  [18, 47, 76, 105, 135, 164, 193, 222].forEach((x, i) => {
    if (k < 0) d += `<rect x='${x - 2.2}' y='${(Y(x) - 1).toFixed(1)}' width='4.4' height='5' rx='1.2' fill='#A67E5B'/>` + foco(x, APAGADA[i % 4]);
    else if (i % 4 === k) d += `<circle cx='${x}' cy='${(Y(x) + 8).toFixed(1)}' r='14' fill='url(#g)'/>${foco(x, COLOR[k])}<circle cx='${x - 1.3}' cy='${(Y(x) + 7).toFixed(1)}' r='1.3' fill='#fff'/>`;
  });
  return `background-image:url(&quot;data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='46'>${d}</svg>`)}&quot;)`;
};

/* ---------- Encabezado y banner ---------- */
add('.site-header .brand', 'beforeend', nv('nv-gorro', svg('0 0 48 40', '<path fill="#B4502F" d="M6 29C9 14 20 4 34 7c5 1 8 5 9 11l-6-3c0 5-1 9-3 14z"/><path class="f-td" d="M34 7c5 1 8 5 9 11l-6-3c-1-3-2-6-3-8z"/><g fill="#FFFCF8" stroke="#EADCCF"><circle cx="42.5" cy="20" r="4.5"/><rect x="2" y="26" width="36" height="10" rx="5"/></g>')));
add('.hero', 'afterbegin', nv('nv-luces', [0, 1, 2, 3].map(k => `<i class="t${k + 1}" style="${guia(k)}"></i>`).join(''), guia(-1)) + nv('nv-cuelga nv-c1', ADORNO.perro) + nv('nv-cuelga nv-c2', ADORNO.estrella)
  + nv('nv-cielo', nieve() + estrellas([[3, 47, 15], [92, 43, 18], [95, 71, 13], [2, 70, 12], [48, 50, 14], [90, 93, 15], [70, 97, 11], [55, 4.6, 14]], '--sun-soft') + '<u class="nv-fugaz"></u>'));
add('#heroTitle', 'beforebegin', '<p class="nv-saludo">Esta Navidad</p>');
add('.hero-actions', 'afterend', '<p class="nv-mensaje">En estas fiestas, abrile la puerta a quien espera un hogar.</p>');
add('.portrait', 'beforeend', nv('nv-corona', corona()));

/* ---------- Pirotecnia cero. Datos: Ordenanza Municipal 5494/16 y Centro de Monitoreo Municipal ---------- */
const tip = (t, i) => `<li>${escena(i)}<span>${t}</span></li>`;
add('.ribbon', 'afterend', `<section class="nv-piro" aria-labelledby="piroTitle">${nv('nv-cielo', estrellas([[88, 5, 18], [70, 9, 12], [93, 14, 13], [58, 4, 10], [1, 34, 11], [96.5, 47, 12], [1, 60, 12], [96.5, 69, 11], [8, 90, 12], [38, 89.5, 11], [66, 90.5, 12], [91, 89.5, 15]], '--sun-soft') + '<u class="nv-fugaz"></u>')}${nv('nv-pueblo', pueblo())}<div class="wrap"><div class="piro" id="pirotecnia-cero">
  <div class="piro-perro" aria-hidden="true"><span class="marco">${orejeras}</span></div>
  <div class="piro-txt">
    <h2 id="piroTitle">En Ramallo, <em>pirotecnia cero</em></h2>
    <p>La Ordenanza Municipal 5494/16 la prohíbe en todo el partido. Los estruendos aterran a los animales: muchos escapan y se pierden. También afectan a personas con autismo, bebés y adultos mayores.</p>
    <a class="btn btn-primary btn-lg" href="tel:3407447506">Denunciar al 3407-447506</a>
    <p class="piro-dato">Monitoreo Municipal. Podés llamar de forma anónima, las 24 horas.</p>
  </div>
  <div class="piro-tips"><h3>Cuidalos en Nochebuena y Año Nuevo</h3><ul>${[
    'Dejalos adentro, con puertas y ventanas cerradas.',
    'Poneles una chapita con tu teléfono.',
    'Armales un rincón tranquilo, con música o la tele de fondo.',
    'No los mediques sin hablar antes con tu veterinario.'].map(tip).join('')}</ul></div>
</div></div></section>`);

/* ---------- Secciones ---------- */
add('#adopciones .wrap', 'afterbegin', nv('nv-rastro', rastro()));
add('#adopciones .section-head', 'beforeend', nota('Un perro no es un regalo de Navidad: es familia para toda la vida.'));
const OLA = 'M0 40C180 8 360 2 540 20S900 76 1080 66 1350 28 1440 20';
add('#como', 'afterbegin', nv('nv-cielo', nieve()) + [-1, 0, 1, 2, 3].map(k => `<svg class="nv nv-ola${k < 0 ? '' : ` lu t${k + 1}`}"${k < 0 ? '' : ` style="--c:${COLOR[k]};--o:${-28 * k}"`} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="${OLA}"/></svg>`).join(''));
add('#tienda', 'beforeend', nv('nv-cuelga nv-c3', ADORNO.gato) + nv('nv-cielo', estrellas([[6, 14, 12], [92, 90, 15], [8, 94, 13]], '--sun-soft')));
add('#donar', 'beforeend', nv('nv-cuelga nv-c4', ADORNO.huella) + nv('nv-cuelga nv-c5', ADORNO.perro) + nv('nv-cielo', estrellas([[5, 4, 13], [44, 5, 16], [95, 24, 12], [3, 97, 15], [88, 97.5, 13]], '--cream')));
add('#donar .give-head', 'beforeend', nota('En estas fiestas, tu ayuda también es un regalo para ellos.'));
add('.donate', 'beforeend', nv('nv-mono', svg('20 20 80 60', MONO)));
add('.ig', 'afterbegin', nv('nv-cielo', estrellas([[92, 9, 16], [6, 7, 12], [94, 48, 13], [4, 52, 14]], '--terracotta')));
add('.site-footer', 'afterbegin', nv('nv-cielo', nieve() + estrellas([[8, 13, 11], [22, 9, 14], [78, 9, 12], [92, 14, 15], [66, 7, 9]], '--sun-soft')));
add('.site-footer .wrap', 'afterbegin', nv('nv-noche', noche()) + '<p class="nv-cierre">Felices fiestas de parte de todos ellos</p>');

/* ---------- Solo se mueve lo que está en pantalla, y sigue desde donde quedó ---------- */
const zonas = ['.hero', '.nv-piro', '#adopciones', '#como', '#tienda', '#donar', '.ig', '.site-footer'].map($).filter(Boolean);
if ('IntersectionObserver' in window) {
  const ojo = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('pausa', !e.isIntersecting)), { rootMargin: '80px 0px' });
  zonas.forEach(z => ojo.observe(z));
}
/* La barra del navegador acompaña al encabezado: noche arriba, crema al bajar */
const barra = $('meta[name="theme-color"]'), cabeza = $('.site-header');
if (barra && cabeza) {
  const teñir = () => { barra.content = cabeza.classList.contains('scrolled') ? '#F9F3ED' : '#1F120A'; };
  new MutationObserver(teñir).observe(cabeza, { attributeFilter: ['class'] });
  teñir();
}
const cielos = [...document.querySelectorAll('.nv-cielo')], medir = () => cielos.map(c => [c, c.offsetHeight]).forEach(([c, h]) => c.style.setProperty('--alto', h + 40 + 'px'));
medir(); addEventListener('load', medir); addEventListener('resize', medir, { passive: true });

/* ---------- Al tocar un botón saltan unas chispas ---------- */
if (!matchMedia('(prefers-reduced-motion:reduce)').matches && Element.prototype.animate) document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn,.amount,.alias'); if (!b || b.disabled) return;
  const caja = b.closest('dialog[open]') || document.body;
  for (let i = 0; i < 6; i++) {
    const c = document.createElement('i'), a = i / 6 * 6.283 + Math.random() * .6, r = 26 + Math.random() * 26;
    c.className = 'nv-chispa'; c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; if (i % 2) c.style.background = 'var(--terracotta-3)';
    caja.append(c);
    c.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(1) rotate(90deg)`, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => c.remove();
  }
}, { passive: true });
})();
