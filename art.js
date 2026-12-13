// Kleine, flache 2D-Illustrationen für jeden Artikel.
// Alle Zeichnungen teilen sich einen 120 × 120-Rahmen.

const shadow = '<ellipse cx="60" cy="102" rx="28" ry="4.5" fill="#1c2b22" opacity=".08"/>';

function sparkle(x, y, s, color = '#d9a441') {
  return `<path d="M${x} ${y - s} Q${x + s * 0.14} ${y - s * 0.14} ${x + s} ${y} Q${x + s * 0.14} ${y + s * 0.14} ${x} ${y + s} Q${x - s * 0.14} ${y + s * 0.14} ${x - s} ${y} Q${x - s * 0.14} ${y - s * 0.14} ${x} ${y - s} Z" fill="${color}"/>`;
}

function bottle({ body, ink, cap, label, deco = '', onLabel = '' }) {
  return `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M51 23h18v10c0 7 11 11 11 23v35a9 9 0 0 1-9 9H48a9 9 0 0 1-9-9V56c0-12 11-16 11-23Z" fill="${body}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M56 36v50" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".4"/>
  <rect x="48" y="14" width="24" height="10" rx="3" fill="${cap}" stroke="${ink}" stroke-width="2.8"/>
  ${deco}
  <rect x="43" y="61" width="34" height="27" rx="3.5" fill="${label}" stroke="${ink}" stroke-width="2.8"/>
  ${onLabel}
</svg>`;
}

const labelWave = '<path d="M47 78c4 3 8-3 12 0s8 3 12 0" stroke="#4d8aa8" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
const labelGoldLine = '<path d="M47 70h26" stroke="#c79a45" stroke-width="2" stroke-linecap="round"/>';

export const art = {
  mineral: bottle({
    body: '#d9ebee',
    ink: '#3f6568',
    cap: '#4d8aa8',
    label: '#fffaf0',
    deco: '<circle cx="49" cy="47" r="2.4" fill="#fff" opacity=".85"/><circle cx="67" cy="53" r="1.8" fill="#fff" opacity=".85"/><circle cx="54" cy="58" r="1.4" fill="#fff" opacity=".85"/>',
    onLabel: labelGoldLine + labelWave
  }),

  orangenkeli: bottle({
    body: '#f4a63a',
    ink: '#7c4210',
    cap: '#d9772b',
    label: '#fffaf0',
    deco: '<path d="M56 36v50" stroke="#ffd9a0" stroke-width="3" stroke-linecap="round" opacity=".8"/>',
    onLabel: `<circle cx="60" cy="74" r="7.5" fill="#f2b24a" stroke="#a86a1c" stroke-width="1.6"/>
      <path d="M60 67v14M53.5 74h13M55.5 69.5l9 9M64.5 69.5l-9 9" stroke="#e09a37" stroke-width="1.1"/>`
  }),

  apfelsaft: bottle({
    body: '#e3c060',
    ink: '#6e5214',
    cap: '#6f8a4c',
    label: '#fff8e8',
    deco: '<path d="M56 36v50" stroke="#fbe9a8" stroke-width="3" stroke-linecap="round" opacity=".85"/>',
    onLabel: `<path d="M60 80c-5.5-2.4-8.5-6.4-8.5-10.2 0-3 2-5.2 5.2-5.2 1.4 0 2.6.5 3.3 1.3.7-.8 1.9-1.3 3.3-1.3 3.2 0 5.2 2.2 5.2 5.2C68.5 73.6 65.5 77.6 60 80Z" fill="#3f7d5a"/>
      <path d="M60 66c-.4-2 1-3.6 2.8-4" stroke="#3f7d5a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
  }),

  cola: bottle({
    body: '#5b2c1e',
    ink: '#2a1310',
    cap: '#b03a35',
    label: '#b03a35',
    deco: '<path d="M56 36v50" stroke="#a0603f" stroke-width="3" stroke-linecap="round" opacity=".7"/>',
    onLabel: `<path d="M48 69c4 3.4 7-2.6 11 0s7 3.4 11 0" stroke="#fffaf0" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M48 80c4 3.4 7-2.6 11 0s7 3.4 11 0" stroke="#fffaf0" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`
  }),

  'cola-zero': bottle({
    body: '#3a332f',
    ink: '#151110',
    cap: '#cfcac0',
    label: '#f2efe8',
    deco: '<path d="M56 36v50" stroke="#6b625c" stroke-width="3" stroke-linecap="round" opacity=".8"/>',
    onLabel: `<path d="M43 70h34v4.5H43Z" fill="#1f1c1a"/>
      <circle cx="60" cy="78.5" r="3.4" fill="#b03a35"/>
      <path d="M48 65.5h24" stroke="#1f1c1a" stroke-width="2.2" stroke-linecap="round"/>`
  }),

  bier: bottle({
    body: '#7b4a26',
    ink: '#2a1a10',
    cap: '#d9a441',
    label: '#f6ead2',
    deco: '<path d="M56 36v50" stroke="#a06a3b" stroke-width="3" stroke-linecap="round" opacity=".75"/>',
    onLabel: `<path d="M60 66l5.5 8-5.5 8-5.5-8Z" fill="#2e5c3c"/>
      <path d="M47.5 70h4M68.5 70h4M47.5 80h4M68.5 80h4" stroke="#c79a45" stroke-width="2" stroke-linecap="round"/>`
  }),

  'bier-alkoholfrei': bottle({
    body: '#7b4a26',
    ink: '#2a1a10',
    cap: '#9cb98a',
    label: '#f6ead2',
    deco: '<path d="M56 36v50" stroke="#a06a3b" stroke-width="3" stroke-linecap="round" opacity=".75"/>',
    onLabel: `<circle cx="60" cy="74.5" r="7" fill="none" stroke="#2e5c3c" stroke-width="2.4"/>
      <path d="M60 67.5v14" stroke="#2e5c3c" stroke-width="1.6"/>
      <path d="M47.5 70h4M68.5 70h4M47.5 80h4M68.5 80h4" stroke="#c79a45" stroke-width="2" stroke-linecap="round"/>`
  }),

  radler: bottle({
    body: '#b9772f',
    ink: '#4a2a12',
    cap: '#d9a441',
    label: '#f8f0d4',
    deco: '<path d="M56 36v50" stroke="#e0a45c" stroke-width="3" stroke-linecap="round" opacity=".8"/>',
    onLabel: `<circle cx="60" cy="74.5" r="7" fill="#f4d36b" stroke="#b58a24" stroke-width="1.6"/>
      <path d="M60 67.5v14M53 74.5h14M55 69.5l10 10M65 69.5l-10 10" stroke="#d1a63a" stroke-width="1.1"/>`
  }),

  'radler-alkoholfrei': bottle({
    body: '#b9772f',
    ink: '#4a2a12',
    cap: '#9cb98a',
    label: '#f8f0d4',
    deco: '<path d="M56 36v50" stroke="#e0a45c" stroke-width="3" stroke-linecap="round" opacity=".8"/>',
    onLabel: `<circle cx="60" cy="74.5" r="7" fill="#3f7d5a" opacity=".18"/>
      <path d="M60 67.5v14M53 74.5h14" stroke="#2e5c3c" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="60" cy="74.5" r="7" fill="none" stroke="#2e5c3c" stroke-width="2"/>`
  }),

  gespritzter: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M40 24h40l-5 30a15 15 0 0 1-30 0Z" fill="#f4f8f2" stroke="#24392c" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M44 46h32l-3.6 8a13 13 0 0 1-24.8 0Z" fill="#ecd486"/>
  <path d="M47 40h26" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <circle cx="53" cy="55" r="1.6" fill="#fff8dc"/>
  <circle cx="61" cy="58" r="1.3" fill="#fff8dc"/>
  <circle cx="68" cy="53" r="1.2" fill="#fff8dc"/>
  <path d="M60 69v26" stroke="#24392c" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M46 99h28" stroke="#24392c" stroke-width="3.6" stroke-linecap="round"/>
  ${sparkle(33, 34, 5, '#d9a441')}
</svg>`,

  prosecco: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M49 18h22l-2.4 36a8.6 8.6 0 0 1-17.2 0Z" fill="#f6f8f0" stroke="#24392c" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M51 36h18l-1.6 18a7.6 7.6 0 0 1-14.8 0Z" fill="#f0d78a"/>
  <path d="M55 40v13" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>
  <circle cx="58" cy="47" r="1.4" fill="#fff8dc"/>
  <circle cx="63" cy="52" r="1.1" fill="#fff8dc"/>
  <circle cx="60" cy="57" r="1.3" fill="#fff8dc"/>
  <path d="M60 63v32" stroke="#24392c" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M45 97h30" stroke="#24392c" stroke-width="3.6" stroke-linecap="round"/>
  ${sparkle(84, 30, 5, '#d9a441')}
  ${sparkle(31, 48, 4, '#c79a45')}
</svg>`,

  brezen: `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
  ${shadow}
  <path d="M60 44c-6-9-19-11-26-3s-3 21 8 25c8 3 15-1 18 3 3-4 10 0 18-3 11-4 15-17 8-25s-20-6-26 3Z" fill="none" stroke="#b5762f" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M60 44c0 9-5 15-5 22 0 7 2.5 10 5 10s5-3 5-10-5-13-5-22" fill="none" stroke="#b5762f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M52 45c-3-5-9-7-13-3s-2 11 4 13" fill="none" stroke="#ce9145" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
  <path d="M68 45c3-5 9-7 13-3s2 11-4 13" fill="none" stroke="#ce9145" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
  <g fill="#f7ecd6">
    <circle cx="43" cy="51" r="1.5"/>
    <circle cx="52" cy="40" r="1.4"/>
    <circle cx="69" cy="42" r="1.4"/>
    <circle cx="78" cy="53" r="1.5"/>
    <circle cx="60" cy="68" r="1.4"/>
  </g>
</svg>`,

  empty: `<svg viewBox="0 0 120 110" aria-hidden="true" focusable="false">
  <ellipse cx="60" cy="99" rx="34" ry="5" fill="#1c2b22" opacity=".1"/>
  <path d="M34 26h52l-5 56a10 10 0 0 1-10 9H49a10 10 0 0 1-10-9Z" fill="#f7f2e4" stroke="#24392c" stroke-width="3" stroke-linejoin="round"/>
  <path d="M33 45h54" stroke="#24392c" stroke-width="2.6"/>
  <path d="M42 58h12M41 68h20M43 78h9" stroke="#c7bfa8" stroke-width="3" stroke-linecap="round"/>
  <path d="M83 34c6 4 9 10 9 16" stroke="#d9a441" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${sparkle(88, 26, 4.5, '#d9a441')}
  </svg>`
};

export const emptyArt = art.empty;

export const icons = {
  trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10 11v4M14 11v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
