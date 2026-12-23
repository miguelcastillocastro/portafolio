/* Logos e íconos en SVG */
const NOTA = "M36 6h9.500c.9 6.700 5 11.200 11.500 11.900v9.300c-4.400.1-8.300-1.200-11.500-3.500v18.900C45.500 52.400 37.900 60 28 60S10.500 52.400 10.500 42.800c0-10.100 8.600-17.500 18.400-16.200v9.700c-4.500-1.400-8.900 1.900-8.900 6.400 0 3.900 3.100 6.800 6.900 6.800 4.200 0 7.700-3 7.700-7.500z";
/* Cada red se dibuja en un cuadro de 64 × 64 */
const RED = {
  instagram: `<rect width="64" height="64" rx="15" fill="url(#ig)"/><rect x="15" y="15" width="34" height="34" rx="10" fill="none" stroke="#fff" stroke-width="4"/><circle cx="32" cy="32" r="8" style="fill:none;stroke:#fff;stroke-width:4"/><circle cx="41.500" cy="22.500" r="2.600" style="fill:#fff;stroke:none"/>`,
  facebook: `<rect width="64" height="64" rx="15" fill="#0866FF"/><path style="fill:#fff;stroke:none" d="M35.500 54V35h6.500l1.200-7.800h-7.700v-4.700c0-2.300 1-4 4.100-4H43.500v-6.800c-.8-.1-3-.4-5.300-.4-6 0-10 3.600-10 10.200v5.700h-6.700V35h6.700v19z"/>`,
  tiktok: `<rect width="64" height="64" rx="15" fill="#050505"/><g transform="translate(13 12) scale(.62)"><path style="fill:#25F4EE;stroke:none" transform="translate(-2.200 -2)" d="${NOTA}"/><path style="fill:#FE2C55;stroke:none" transform="translate(2.200 2)" d="${NOTA}"/><path style="fill:#fff;stroke:none" d="${NOTA}"/></g>`,
  youtube: `<rect width="64" height="64" rx="15" fill="#FF0000"/><rect x="12" y="18" width="40" height="28" rx="8" fill="#fff"/><path style="fill:#FF0000;stroke:none" d="M28 25.500v13l11.500-6.500z"/>`,
};
const DEGRADADO = `<defs><radialGradient id="ig" cx=".22" cy="1.080" r="1.200"><stop offset="0" stop-color="#FFD25F"/><stop offset=".24" stop-color="#FA7E1E"/><stop offset=".5" stop-color="#E1306C"/><stop offset=".74" stop-color="#9B36B7"/><stop offset="1" stop-color="#5B51D8"/></radialGradient></defs>`;
const redSvg = (n) => `<svg viewBox="0 0 64 64" style="width:100%;height:100%" aria-hidden="true">${DEGRADADO}${RED[n]}</svg>`;

const APPS = {
  metricool: ["Metricool", "metricool_icono.svg"], claude: ["Claude", "claude.png"], meta: ["Meta Business Suite", "meta.png"],
  vidiq: ["vidIQ", "vidiq.svg", "#0B0D12"], datastudio: ["Looker Studio", "datastudio.svg"], sheets: ["Google Sheets", "sheets.svg"],
  capcut: ["CapCut", "capcut.png"], davinci: ["DaVinci Resolve", "davinci.png"], ae: ["After Effects", "ae.png"], remotion: ["Remotion", "remotion.png"], grokbot: ["Grok Bot", "grokbot.png"],
};
const app = (n) => n === "tiktok" || n === "youtube"
  ? `<span title="${n === "tiktok" ? "TikTok Studio" : "YouTube Studio"}">${redSvg(n)}</span>`
  : n === "analytics"
  ? `<span title="Google Analytics"><svg viewBox="0 0 24 24" role="img" aria-label="Google Analytics"><path style="fill:#F9AB00" d="M22.840 2.998v17.999a2.981 2.981 0 0 1-3.335 2.978c-1.528-.226-2.648-1.556-2.610-3.100V3.120c-.037-1.546 1.086-2.876 2.616-3.100a2.981 2.981 0 0 1 3.329 2.978z"/><path style="fill:#E37400" d="M4.133 18.055a2.973 2.973 0 1 0 0 5.945 2.973 2.973 0 0 0 0-5.945zm7.872-9.010h-.051c-1.650.090-2.929 1.474-2.891 3.126v7.984c0 2.167.954 3.483 2.351 3.763a2.981 2.981 0 0 0 3.569-2.927v-8.958a2.983 2.983 0 0 0-2.978-2.988z"/></svg></span>`
  : `<span title="${APPS[n][0]}" ${APPS[n][2] ? `style="background:${APPS[n][2]}"` : ""}><img src="img/apps/${APPS[n][1]}" alt="${APPS[n][0]}" ${n === "vidiq" ? 'style="width:80%"' : ""}></span>`;

const ICONO = {
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path style="fill:currentColor;stroke:none" fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.300A10 10 0 1 0 12 2zm5 13.800c-.3.700-1.500 1.300-2 1.300-1.500.1-5-1.300-7.200-5-.8-1.400-.7-3 .4-4 .4-.4 1.200-.4 1.500.3l.7 1.600c.1.300 0 .6-.8 1.500 1 1.800 2.200 2.700 3.700 3.300.8-1 1-1.200 1.400-1l1.700.8c.6.300.8.500.6 1.200z"/></svg>',
  correo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.500h18v12H3zM3 7l9 7 9-7"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 7h.01"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500V20M4 4.500v.01M9.500 20V9.500M9.500 14c0-6 10-6.500 10 0v6"/></svg>',
  copiar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM15 5V4H4v11h1"/></svg>',
  pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path style="fill:currentColor" d="M8 5v14l11-7z"/></svg>',
  luna: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/></svg>',
  sol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M5 19l1.400-1.400M17.600 6.400L19 5"/></svg>',
  si: '<svg viewBox="0 0 24 24" aria-hidden="true"><path style="stroke-width:3" d="M5 12.500l4.500 4.500L19 7"/></svg>',
  flecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path style="stroke-width:3" d="M4 12h15M13 6l6 6-6 6"/></svg>',
  no: '<svg viewBox="0 0 24 24" aria-hidden="true"><path style="stroke-width:3" d="M6 6l12 12M18 6L6 18"/></svg>',
};
