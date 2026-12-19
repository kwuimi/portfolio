/* Illustrations dessinées en SVG pour les projets sans capture d'écran.
   Couleurs : accent menthe + gris du thème. Aucune image externe. */
const ART = (() => {
  const A = "#7dd3c0", A2 = "rgba(125,211,192,.35)", L = "#2a3341", L2 = "#3a4556", T = "#98a2b3";
  const wrap = (inner) => `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <defs>
      <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#1d2430" stroke-width="1"/></pattern>
      <radialGradient id="glow" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="${A}" stop-opacity=".18"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="400" height="225" fill="#10141b"/><rect width="400" height="225" fill="url(#g)"/><rect width="400" height="225" fill="url(#glow)"/>
    ${inner}</svg>`;

  const window = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#151a23" stroke="${L2}"/>
    <path d="M${x} ${y + 18}h${w}" stroke="${L2}"/><circle cx="${x + 12}" cy="${y + 9}" r="3" fill="${L2}"/><circle cx="${x + 22}" cy="${y + 9}" r="3" fill="${L2}"/><circle cx="${x + 32}" cy="${y + 9}" r="3" fill="${L2}"/>`;

  return {
    web: () => wrap(`${window(70, 35, 260, 160)}
      <rect x="85" y="65" width="110" height="10" rx="3" fill="${A}"/><rect x="85" y="83" width="150" height="6" rx="3" fill="${L2}"/><rect x="85" y="95" width="120" height="6" rx="3" fill="${L2}"/>
      <rect x="85" y="113" width="52" height="16" rx="8" fill="${A}"/>
      ${[0, 1, 2].map((i) => `<rect x="${85 + i * 78}" y="143" width="68" height="40" rx="5" fill="#1c2230" stroke="${L}"/><rect x="${93 + i * 78}" y="170" width="30" height="5" rx="2" fill="${i === 1 ? A : L2}"/>`).join("")}
      <rect x="250" y="62" width="64" height="66" rx="6" fill="#1c2230" stroke="${A2}"/><path d="M262 112l14-16 10 10 8-8 10 14z" fill="${A2}"/>`),

    mobile: () => wrap(`<rect x="150" y="18" width="100" height="190" rx="16" fill="#151a23" stroke="${L2}" stroke-width="2"/>
      <rect x="160" y="34" width="80" height="44" rx="6" fill="${A2}"/><path d="M192 48l14 8-14 8z" fill="${A}"/>
      ${[0, 1].map((r) => [0, 1, 2].map((c) => `<rect x="${160 + c * 28}" y="${88 + r * 46}" width="24" height="38" rx="4" fill="${(r + c) % 3 === 0 ? "#26303f" : "#1c2230"}" stroke="${L}"/>`).join("")).join("")}
      <rect x="185" y="194" width="30" height="4" rx="2" fill="${L2}"/>
      <circle cx="95" cy="80" r="28" fill="none" stroke="${L}" stroke-dasharray="3 5"/><circle cx="310" cy="150" r="36" fill="none" stroke="${L}" stroke-dasharray="3 5"/>`),

    data: () => wrap(`${window(60, 30, 280, 170)}
      <path d="M85 175V60M85 175h230" stroke="${L2}"/>
      ${[38, 62, 50, 84, 70, 102, 92].map((h, i) => `<rect x="${100 + i * 30}" y="${175 - h}" width="18" height="${h}" rx="3" fill="${i === 5 ? A : "#2b3546"}"/>`).join("")}
      <path d="M109 130 L139 112 L169 120 L199 92 L229 102 L259 72 L289 80" fill="none" stroke="${A}" stroke-width="2"/>
      ${[[109, 130], [199, 92], [259, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#10141b" stroke="${A}" stroke-width="2"/>`).join("")}`),

    bars: () => wrap(`${[44, 120, 70, 150, 30, 98, 132, 58, 110, 84, 160, 40].map((h, i) =>
      `<rect x="${62 + i * 24}" y="${190 - h}" width="16" height="${h}" rx="3" fill="${i === 4 || i === 10 ? A : "#2b3546"}"/>`).join("")}
      <path d="M140 ${190 - 70 - 14}c20-26 60-26 80 0" fill="none" stroke="${A}" stroke-width="2" stroke-dasharray="4 4"/><path d="M216 ${190 - 70 - 20}l6 7-9 1" fill="none" stroke="${A}" stroke-width="2"/>
      <text x="62" y="34" font-family="Consolas, monospace" font-size="12" fill="${T}">sort(data) → O(n log n)</text>`),

    embedded: () => wrap(`<rect x="130" y="62" width="140" height="100" rx="8" fill="#151a23" stroke="${L2}" stroke-width="2"/>
      <rect x="175" y="92" width="50" height="40" rx="4" fill="#1f2734" stroke="${A2}"/><text x="200" y="117" text-anchor="middle" font-family="Consolas, monospace" font-size="10" fill="${A}">CPU</text>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${145 + i * 22} 62v-14M${145 + i * 22} 162v14" stroke="${L2}" stroke-width="3"/>`).join("")}
      <path d="M130 90H70v-30M130 130H60v40M270 100h60v-40M270 140h50v35" fill="none" stroke="${A2}" stroke-width="2"/>
      <circle cx="70" cy="56" r="6" fill="${A}"/><circle cx="60" cy="174" r="6" fill="#2b3546" stroke="${A}"/><circle cx="330" cy="56" r="6" fill="#2b3546" stroke="${A}"/><circle cx="320" cy="179" r="6" fill="${A}"/>
      <path d="M345 110a14 14 0 0 1 0 22M355 100a28 28 0 0 1 0 42" fill="none" stroke="${A}" stroke-width="2" opacity=".7"/>`),

    signal: () => wrap(`<path d="M90 190l20-70 20 70M100 160h20" stroke="${L2}" stroke-width="3" fill="none"/><circle cx="110" cy="114" r="6" fill="${A}"/>
      ${[24, 44, 64].map((r, i) => `<path d="M${110 + r} ${114 - r * .8}a${r} ${r} 0 0 1 0 ${r * 1.6}" fill="none" stroke="${A}" stroke-width="2" opacity="${1 - i * .28}"/>`).join("")}
      <path d="M200 114h60" stroke="${L2}" stroke-dasharray="4 6" stroke-width="2"/>
      <rect x="270" y="70" width="90" height="90" rx="10" fill="#151a23" stroke="${L2}"/>
      <text x="315" y="112" text-anchor="middle" font-family="Consolas, monospace" font-size="26" font-weight="700" fill="${A}">22°</text>
      <text x="315" y="136" text-anchor="middle" font-family="Consolas, monospace" font-size="10" fill="${T}">LoRa · 868 MHz</text>`),

    game: () => wrap(`${[...Array(8)].map((_, r) => [...Array(14)].map((_, c) => {
      const wall = r === 0 || r === 7 || c === 0 || c === 13 || (r === 3 && c > 3 && c < 9) || (c === 10 && r > 1 && r < 6);
      return wall ? `<rect x="${60 + c * 20}" y="${32 + r * 20}" width="19" height="19" rx="2" fill="#232b38"/>` : "";
    }).join("")).join("")}
      <rect x="102" y="134" width="16" height="16" rx="3" fill="${A}"/><rect x="262" y="74" width="16" height="16" rx="3" fill="#e07a7a"/>
      <path d="M110 134V96h60" fill="none" stroke="${A}" stroke-dasharray="3 4"/>
      <text x="200" y="210" text-anchor="middle" font-family="Consolas, monospace" font-size="11" fill="${T}">HP ███████░░  ·  LVL 7</text>`),

    dashboard: () => wrap(`${window(50, 25, 300, 180)}
      <rect x="50" y="43" width="60" height="162" fill="#121720"/>${[0, 1, 2, 3].map((i) => `<rect x="62" y="${58 + i * 22}" width="36" height="6" rx="3" fill="${i === 1 ? A : L2}"/>`).join("")}
      ${[0, 1, 2, 3, 4].map((i) => `<rect x="125" y="${60 + i * 26}" width="210" height="20" rx="4" fill="#1a202b"/>
        <rect x="133" y="${67 + i * 26}" width="${70 + (i * 23) % 50}" height="6" rx="3" fill="${L2}"/>
        <rect x="290" y="${65 + i * 26}" width="36" height="10" rx="5" fill="${["#e07a7a", A, "#e3b766", A, A][i]}" opacity=".8"/>`).join("")}`),

    periodic: () => wrap(`${[["H", 0, 0], ["He", 9, 0], ["Li", 0, 1], ["Be", 1, 1], ["B", 4, 1], ["C", 5, 1], ["N", 6, 1], ["O", 7, 1], ["F", 8, 1], ["Ne", 9, 1],
      ["Na", 0, 2], ["Mg", 1, 2], ["Al", 4, 2], ["Si", 5, 2], ["P", 6, 2], ["S", 7, 2], ["Cl", 8, 2], ["Ar", 9, 2], ["K", 0, 3], ["Ca", 1, 3], ["Fe", 2, 3], ["Cu", 3, 3], ["Ga", 4, 3], ["Ge", 5, 3]]
      .map(([s, c, r]) => `<rect x="${52 + c * 30}" y="${38 + r * 36}" width="27" height="33" rx="4" fill="${s === "C" ? A : "#1c2230"}" stroke="${s === "C" ? A : L}"/>
        <text x="${65.5 + c * 30}" y="${60 + r * 36}" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11" font-weight="600" fill="${s === "C" ? "#06231d" : T}">${s}</text>`).join("")}`),
  };
})();
