// Hand-drawn food pictures. Each function returns SVG markup for a 400 x 400 box.
const ART = (() => {
  const INK = '#4a1023';
  const line = `stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
  const thin = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  let n = 0;
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // A bumpy closed outline, for anything breaded.
  const bumpy = (cx, cy, rx, ry, seed, bump = 0.05, points = 18) => {
    const r = rnd(seed * 7919), p = [];
    for (let i = 0; i < points; i++) {
      const a = i / points * Math.PI * 2, k = 1 + (r() - 0.5) * 2 * bump;
      p.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    return smooth(p);
  };
  const smooth = p => {
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f = v => v.map(x => x.toFixed(1)).join(' ');
    let d = 'M' + f(mid(p[p.length - 1], p[0]));
    p.forEach((q, i) => { d += 'Q' + f(q) + ' ' + f(mid(q, p[(i + 1) % p.length])); });
    return d + 'Z';
  };
  // A filled shape with a shadow side, a lit side and surface detail clipped inside it.
  const solid = (d, base, shade, light, inner = '', dx = -16, dy = -20) => {
    const id = 'c' + n++;
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${shade}"/>
      <g clip-path="url(#${id})"><path d="${d}" fill="${base}" transform="translate(${dx} ${dy})"/>${light}${inner}</g>
      <path d="${d}" fill="none" ${line}/>`;
  };
  const shine = (x, y, rx, ry, rot = -30, c = '#ffd98a') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>`;
  const flecks = (cx, cy, rx, ry, count, seed, c = '#b4560f') => {
    const r = rnd(seed * 104729); let s = '';
    for (let i = 0; i < count; i++) {
      const a = r() * 6.283, q = Math.sqrt(r()), x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q, w = 5 + r() * 8;
      s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(w / 2).toFixed(1)} ${(-w / 2).toFixed(1)} ${w.toFixed(1)} 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    }
    return s;
  };
  const crust = (d, x, y, rx, ry, count, seed) => solid(d, '#f0982e', '#cc6a17', shine(x - rx * .35, y - ry * .5, rx * .42, ry * .2), flecks(x, y, rx * .85, ry * .85, count, seed));
  const bone = (x, y, rot, len = 70) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0-13H${len}c2-20 32-20 32 0 0 7-4 11-8 13 4 2 8 6 8 13 0 20-30 20-32 0H0Z" fill="#fff6e2" ${line}/></g>`;
  const sprig = (x, y, rot, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C20-6 50-6 84 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${[14, 34, 54, 72].map(i => `<path d="M${i}-3q2-22 18-24q2 18-18 24ZM${i}-2q8 18 24 16q-6-16-24-16Z" fill="#4e9a3a" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}</g>`;
  const lemon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd21f" ${line}/><circle cx="${x}" cy="${y}" r="${r * .74}" fill="#fff3a8"/>${[0, 60, 120].map(a => `<path d="M${x - r * .7} ${y}H${x + r * .7}" stroke="#ffd21f" stroke-width="6" transform="rotate(${a} ${x} ${y})"/>`).join('')}`;
  const lens = inner => `<path d="M286 286L356 356" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M296 296L352 352" stroke="#d7263d" stroke-width="26" stroke-linecap="round"/>
    <circle cx="184" cy="184" r="142" fill="#e2f4f7" stroke="${INK}" stroke-width="24"/><circle cx="184" cy="184" r="142" fill="none" stroke="#ffc52e" stroke-width="10"/>${inner}<path d="M84 150a108 108 0 0 1 50-60" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`;
  const pot = (x, y, c) => `<path d="M${x - 58} ${y}l10 52q48 20 96 0l10-52Z" fill="#fff" ${line}/><ellipse cx="${x}" cy="${y}" rx="58" ry="22" fill="${c}" ${line}/>`;

  // A roast bird. skin = [base, shade, light, legBase]
  const bird = (skin, extra = '') => {
    const body = 'M52 238C44 158 108 96 196 98C290 98 354 156 350 232C348 292 286 318 200 318C112 318 58 296 52 238Z';
    const leg = 'M196 262C182 214 222 176 268 184C304 190 318 206 346 196L358 220C336 240 330 292 276 300C236 306 206 292 196 262Z';
    const wing = 'M84 226C92 188 140 184 158 214C172 238 150 258 122 254C138 268 128 284 108 278C88 270 78 250 84 226Z';
    return bone(340, 212, -24, 34) + solid(body, skin[0], skin[1], shine(158, 134, 62, 17, -14, skin[2]), extra)
      + solid(leg, skin[3], skin[1], shine(246, 208, 26, 9, -18, skin[2]), '', -8, -12)
      + solid(wing, skin[3], skin[1], shine(116, 208, 18, 6, -20, skin[2]), '', -6, -9);
  };
  const GOLD = ['#e98a25', '#b8540f', '#ffcf7a', '#f29d38'], DEEP = ['#cf6a1b', '#8f3a10', '#f8b45c', '#dc7d28'], PALE = ['#fbd9bd', '#e8ab8c', '#fff1e2', '#ffe3cb'];
  const platter = (y = 306) => `<ellipse cx="200" cy="${y}" rx="190" ry="56" fill="#fff" ${line}/><ellipse cx="200" cy="${y - 6}" rx="152" ry="38" fill="#d9eef0"/>`;
  const steam = `<path d="M150 74q-16-18 0-34t0-32M204 66q-16-18 0-34t0-32M258 74q-16-18 0-34t0-32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
  const nuggetPath = 'M88 214C70 158 112 112 164 122C196 128 214 104 252 108C312 114 340 162 326 210C314 254 278 256 244 276C194 304 104 280 88 214Z';

  return {
    reserved: () => `<path d="M88 270L128 134H292L332 270Z" fill="#fff" ${line}/><path d="M88 270L60 246L112 122L128 134Z" fill="#cfe5e8" ${line}/><path d="M112 122L128 134H292" fill="none" ${line}/>
      <text x="211" y="226" text-anchor="middle" font-family="Bagel Fat One, sans-serif" font-size="38" fill="#d7263d">Reserved</text><path d="M142 168h136" stroke="#ffc52e" stroke-width="9" stroke-linecap="round"/>`,
    salt: () => lens(`<path d="M128 164L186 132L244 160L240 226L182 256L130 230Z" fill="#fff" ${line}/><path d="M128 164L184 190L244 160M184 190L182 256" fill="none" ${line}/><path d="M136 176L176 194L174 240L138 222Z" fill="#ffe08a"/>`),
    pepper: () => lens(solid('M132 206L122 164L158 128L206 134L244 162L236 214L194 240L154 234Z', '#6d4a3c', '#3b1f1a', '<path d="M136 164L162 140L192 146L160 172Z" fill="#a98672"/>', '<path d="M196 150L210 188L178 204M210 188L238 200" fill="none" stroke="#3b1f1a" stroke-width="6"/>')),
    sesame: () => lens(solid('M184 84C214 128 240 168 236 212C232 252 210 272 184 272C158 272 136 252 132 212C128 168 154 128 184 84Z', '#ffe9b4', '#e9bf6e', shine(164, 178, 12, 40, 12, '#fff9e6'))),
    crumb: () => crust('M96 224L82 182L126 162L134 112L184 126L222 92L254 132L304 134L300 184L330 222L286 246L270 290L218 276L176 304L148 262Z', 206, 200, 118, 96, 26, 5),
    soup: () => `<path d="M236 236L372 112" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M236 236L372 112" stroke="#b9cfd4" stroke-width="28" stroke-linecap="round"/>
      <ellipse cx="172" cy="240" rx="140" ry="104" fill="#b9cfd4" ${line}/><ellipse cx="172" cy="232" rx="116" ry="80" fill="#ffc83d" ${thin}/>
      <path d="M70 230q26-40 52-6t50 26 50 14 46-22" fill="none" stroke="${INK}" stroke-width="25" stroke-linecap="round"/><path d="M70 230q26-40 52-6t50 26 50 14 46-22" fill="none" stroke="#fff0b8" stroke-width="13" stroke-linecap="round"/>
      <path d="M116 156L176 130L236 154V218L176 246L116 220Z" fill="#f2c795" ${line}/><path d="M116 156L176 182L236 154L176 130Z" fill="#fff0db" ${line}/><path d="M176 182L236 154V218L176 246Z" fill="#dda06a" ${line}/>
      <circle cx="104" cy="272" r="7" fill="#4e9a3a"/><circle cx="244" cy="258" r="7" fill="#4e9a3a"/>`,
    bouillon: () => `<path d="M40 262L108 214L196 236L300 208L364 262L304 292L318 336L206 322L112 344L104 298Z" fill="#ffc52e" ${line}/><path d="M108 214L132 262L104 298M300 208L276 262L304 292M132 262L206 322L276 262" fill="none" stroke="#e39a0c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M96 128L200 86L304 128V238L200 288L96 238Z" fill="#dda24a" ${line}/><path d="M96 128L200 174L304 128L200 86Z" fill="#f8d58e" ${line}/><path d="M200 174L304 128V238L200 288Z" fill="#b97a2a" ${line}/>
      ${[[160, 126], [206, 112], [236, 134], [200, 148], [126, 176], [160, 210], [122, 222], [176, 248], [232, 190], [270, 170], [262, 222], [226, 246]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${i % 3 ? '#8f5a16' : '#4e9a3a'}"/>`).join('')}`,
    kebab: () => `<path d="M34 336L366 64" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M34 336L366 64" stroke="#e9c48a" stroke-width="9" stroke-linecap="round"/>
      <g transform="rotate(-39 200 200)">${solid('M126 146Q124 124 148 126L254 122Q278 124 276 148L280 252Q278 276 254 276L146 280Q122 278 124 254Z', '#eba24b', '#b8621c', shine(168, 150, 34, 9, -4, '#ffdba0'), '<path d="M128 190L176 130M136 262L250 126M206 274L276 190" stroke="#6d2c12" stroke-width="13" stroke-linecap="round"/>')}</g>${sprig(228, 312, -18, .8)}`,
    popcorn: () => {
      const id = 'c' + n++;
      return `<path d="${bumpy(128, 116, 46, 42, 3, .09)}" fill="#cc6a17" ${line}/><path d="${bumpy(206, 92, 50, 46, 9, .09)}" fill="#e98a25" ${line}/><path d="${bumpy(276, 118, 44, 42, 8, .09)}" fill="#cc6a17" ${line}/>
      <clipPath id="${id}"><path d="M78 124H326L300 344H104Z"/></clipPath><g clip-path="url(#${id})"><path d="M60 110H340V350H60Z" fill="#fff"/>${[70, 142, 214, 286].map(x => `<path d="M${x} 110h38l${(200 - x) * .1} 240h-34Z" fill="#d7263d"/>`).join('')}</g><path d="M78 124H326L300 344H104Z" fill="none" ${line}/>` + crust(bumpy(218, 254, 108, 92, 12, .08, 15), 218, 254, 104, 88, 20, 7);
    },
    orange: () => `<path d="M34 296Q200 384 366 296Q352 372 200 376Q48 372 34 296Z" fill="#fff" ${line}/><ellipse cx="200" cy="296" rx="166" ry="50" fill="#fff" ${line}/><ellipse cx="200" cy="298" rx="132" ry="34" fill="#f26a1b" ${thin}/>` +
      solid(bumpy(196, 206, 122, 94, 23, .1, 13), '#f57c1f', '#c4430c', shine(146, 152, 40, 11, -20, '#ffd08a') + shine(236, 146, 16, 6, 12, '#ffd08a'), '<path d="M104 224q34 26 70 8M212 258q36 4 60-26" fill="none" stroke="#c4430c" stroke-width="8" stroke-linecap="round"/>') +
      [[170, 190, 20], [214, 174, -30], [250, 204, 50], [196, 228, 80], [140, 214, -10], [230, 236, 15]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="10" ry="6" fill="#fff3d6" ${`stroke="${INK}" stroke-width="3"`} transform="rotate(${p[2]} ${p[0]} ${p[1]})"/>`).join('') +
      `<path d="M286 118L380 34M306 146L392 66" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M286 118L380 34M306 146L392 66" stroke="#d7263d" stroke-width="8" stroke-linecap="round"/><path d="M84 282l26-12M106 298l28-10M284 288l26 10" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M84 282l26-12M106 298l28-10M284 288l26 10" stroke="#6bb043" stroke-width="8" stroke-linecap="round"/>`,
    nugget: () => pot(296, 292, '#ffc52e') + `<g transform="translate(-14 -10)">${solid(nuggetPath, '#f0982e', '#cc6a17', shine(156, 150, 42, 12, -8), flecks(204, 194, 100, 66, 26, 11))}</g>`,
    wing: () => `<path d="M262 330L366 226" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M262 330L366 226" stroke="#a5d066" stroke-width="26" stroke-linecap="round"/><path d="M264 322L358 228" stroke="#d4edaa" stroke-width="6" stroke-linecap="round"/>` + bone(246, 160, -42, 60) +
      solid('M76 262C58 200 104 160 156 164C200 166 214 146 240 132L268 162C252 186 254 208 244 244C228 304 184 326 140 316C104 308 84 292 76 262Z', '#e8501f', '#b12a12', shine(128, 202, 34, 11, -26, '#ffb27a'), '<path d="M116 286q34 18 66-4M196 240q18-10 22-34" fill="none" stroke="#b12a12" stroke-width="8" stroke-linecap="round"/>'),
    tender: () => pot(308, 304, '#b8431c') + solid('M44 262C32 226 62 206 96 208C136 208 150 164 190 154C232 144 246 112 284 92C318 74 358 86 358 118C358 150 324 154 306 184C284 222 248 220 220 240C182 268 168 292 120 298C80 302 54 292 44 262Z', '#f0982e', '#cc6a17', shine(196, 172, 50, 10, -30), flecks(130, 240, 74, 38, 16, 5) + flecks(256, 156, 70, 44, 16, 9)),
    drumstick: () => bone(256, 146, -45, 72) + solid('M62 268C40 196 92 126 166 130C206 132 228 118 252 106L298 152C284 176 272 198 272 234C274 312 208 360 146 344C100 332 74 306 62 268Z', '#e98a25', '#b8540f', shine(128, 184, 44, 14, -34, '#ffcf7a'), flecks(166, 240, 84, 80, 14, 6, '#a94c10')),
    kiev: () => `<path d="M214 300C250 284 330 286 352 312C366 334 316 350 262 346C220 344 190 318 214 300Z" fill="#ffd84d" ${line}/>` +
      solid('M36 216C48 142 128 98 214 106C256 110 288 122 306 146C330 186 324 252 292 286C232 324 128 318 72 280C46 262 34 240 36 216Z', '#f0982e', '#cc6a17', shine(126, 148, 48, 12, -20), flecks(150, 212, 100, 74, 26, 13)) +
      `<ellipse cx="288" cy="216" rx="50" ry="78" fill="#fff0db" ${line}/><path d="M290 176C314 180 316 226 306 258C302 280 296 306 284 306C272 306 274 282 270 258C262 224 264 178 290 176Z" fill="#ffd84d" ${thin}/>
      ${[[288, 200], [298, 226], [282, 240], [290, 270], [306, 318], [270, 326], [328, 324]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#4e9a3a"/>`).join('')}` + sprig(60, 332, -8, 1.2),
    cupnoodles: () => {
      const id = 'c' + n++, d = 'M88 138H312L282 366H118Z';
      return `<path d="M252 128L318 22" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M252 128L318 22" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
      <path d="M100 136C96 92 142 74 200 76C258 74 304 92 300 136Z" fill="#ffd36b" ${line}/><path d="M116 130q12-36 40-14t40-10 42 8 44 18M140 100q22-18 46 0t54-4" fill="none" stroke="#d9932b" stroke-width="8" stroke-linecap="round"/>
      <path d="M146 96l26-12 12 22-26 12Z" fill="#fff0db" ${thin}/><path d="M204 100l22-6 6 20-22 6Z" fill="#ff8a2b" ${thin}/><circle cx="256" cy="112" r="9" fill="#4e9a3a"/><circle cx="130" cy="116" r="8" fill="#4e9a3a"/>
      <clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="M70 130H330V372H70Z" fill="#fff"/><path d="M70 176H330V206H70ZM70 304H330V334H70Z" fill="#d7263d"/><path d="M270 130h70v242h-90Z" fill="${INK}" opacity=".12"/></g><path d="${d}" fill="none" ${line}/>
      <rect x="76" y="126" width="248" height="28" rx="14" fill="#fff" ${line}/><text x="200" y="268" text-anchor="middle" font-family="Bagel Fat One, sans-serif" font-size="40" fill="#4a1023">Chicken</text>`;
    },
    burrito: () => `<g transform="rotate(-28 200 200)"><path d="M196 122H330C372 126 372 274 330 278H196Z" fill="#c3d6da" ${line}/><path d="M222 130l22 36-18 40 24 34-16 34M286 128l-16 44 24 34-20 34 12 32M330 134l-14 40 18 40-14 54" fill="none" stroke="#8ba9b0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 122H216L200 160 220 198 198 240 216 278H52Z" fill="#fbdca4" ${line}/><path d="M92 146q12 10 26 2M130 252q16-10 28 0M150 172q12 8 24 0M112 212q10 8 20 0" fill="none" stroke="#c98b3e" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="54" cy="200" rx="34" ry="78" fill="#fff6e2" ${line}/><path d="M40 162l22-14 8 26-20 10ZM40 222l24-8 6 28-22 6Z" fill="#e98a25" ${thin}/><circle cx="50" cy="200" r="9" fill="#6d2c12"/><circle cx="70" cy="196" r="8" fill="#6d2c12"/><path d="M34 196q-6 10 0 20M58 256l12-6" stroke="#4e9a3a" stroke-width="10" stroke-linecap="round"/></g>`,
    hen: () => platter(292) + `<g transform="translate(46 40) scale(.77)">${bird(GOLD)}</g>` + lemon(76, 296, 34) + lemon(322, 304, 30) + sprig(150, 322, -4, 1),
    bucket: () => {
      const id = 'c' + n++, d = 'M72 150H328L298 362H102Z';
      return bone(108, 104, -118, 30) + crust(bumpy(122, 134, 58, 56, 14, .07), 122, 134, 54, 50, 9, 3) + bone(292, 96, -58, 30) + crust(bumpy(280, 132, 58, 58, 15, .07), 280, 132, 54, 52, 9, 8) + crust(bumpy(200, 110, 66, 62, 17, .07), 200, 110, 62, 56, 12, 6) +
      `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="M60 140H340V370H60Z" fill="#fff"/>${[66, 122, 178, 234, 290].map(x => `<path d="M${x} 140h30l${(200 - x) * .12} 230h-26Z" fill="#d7263d"/>`).join('')}<path d="M270 140h70v230h-70Z" fill="${INK}" opacity=".12"/></g><path d="${d}" fill="none" ${line}/><ellipse cx="200" cy="154" rx="132" ry="17" fill="#fff" ${line}/><circle cx="200" cy="262" r="58" fill="#ffc52e" ${line}/><g transform="translate(153 214) scale(.24)"><path d="M62 268C40 196 92 126 166 130C206 132 228 118 252 106L298 152C284 176 272 198 272 234C274 312 208 360 146 344C100 332 74 306 62 268Z" fill="${INK}"/><path d="M270 134L340 64" stroke="${INK}" stroke-width="42" stroke-linecap="round"/></g>`;
    },
    potpie: () => `<circle cx="200" cy="206" r="172" fill="#b9cfd4" ${line}/><path d="${bumpy(200, 206, 156, 156, 2, .035, 26)}" fill="#cc7a24" ${line}/><circle cx="200" cy="206" r="122" fill="#f2b04c"/><path d="M96 178A112 112 0 0 1 172 98" fill="none" stroke="#ffdb95" stroke-width="16" stroke-linecap="round"/>
      <path d="M200 206L318 176A122 122 0 0 1 284 294Z" fill="#fff0c4" ${line}/><path d="M250 200l26-8 6 24-26 8Z" fill="#f2c795" ${thin}/><path d="M262 240l20-4 2 20-18 2Z" fill="#ff8a2b" ${thin}/><circle cx="296" cy="216" r="9" fill="#4e9a3a"/><circle cx="246" cy="230" r="8" fill="#4e9a3a"/><circle cx="290" cy="246" r="8" fill="#4e9a3a"/>
      <path d="M182 138q-10 20 0 40M132 206q20-10 40 0M188 240q-8 20 2 38M146 160l18 16M146 256l16-16" fill="none" stroke="#8f4a12" stroke-width="10" stroke-linecap="round"/>`,
    rotisserie: () => steam + `<path d="M8 206H392" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M8 206H392" stroke="#b9cfd4" stroke-width="9" stroke-linecap="round"/><g transform="translate(20 22) scale(.9)">${bird(DEEP, flecks(200, 200, 130, 90, 18, 12, '#8f3a10'))}</g><path d="M52 330L86 372H314L348 330Z" fill="#2c2226" ${line}/><path d="M52 330H348" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`,
    beercan: () => `<ellipse cx="200" cy="364" rx="112" ry="24" fill="#b9cfd4" ${line}/><path d="M160 290H240V352Q200 368 160 352Z" fill="#ffc52e" ${line}/><path d="M160 318H240" stroke="#d7263d" stroke-width="16"/>` + bone(132, 292, 118, 26) + bone(268, 292, 62, 26) +
      solid('M200 34C238 34 246 66 262 98C292 146 312 196 300 246C290 294 250 316 200 316C150 316 110 294 100 246C88 196 108 146 138 98C154 66 162 34 200 34Z', '#e07c22', '#a5470f', shine(158, 146, 14, 44, 18, '#ffcf7a'), flecks(200, 200, 80, 90, 14, 10, '#a5470f')) +
      solid('M106 250C100 212 130 196 156 212C182 230 172 276 146 300L118 306C124 284 110 274 106 250Z', '#f29d38', '#b8540f', shine(130, 228, 14, 6, -20), '', -5, -8) + solid('M294 250C300 212 270 196 244 212C218 230 228 276 254 300L282 306C276 284 290 274 294 250Z', '#f29d38', '#b8540f', shine(258, 228, 14, 6, -20), '', -5, -8) +
      `<path d="M128 128C96 140 88 176 112 190C128 196 140 178 134 160M272 128C304 140 312 176 288 190C272 196 260 178 266 160" fill="#f29d38" ${line}/>`,
    parm: () => `<path d="M10 178h30v52H10ZM360 178h30v52h-30Z" fill="#8ba9b0" ${line}/><rect x="28" y="78" width="344" height="252" rx="34" fill="#b9cfd4" ${line}/><rect x="50" y="98" width="300" height="212" rx="22" fill="#c21f32" ${thin}/>
      ${[[122, 156, 1], [270, 152, 2], [128, 252, 3], [274, 250, 4]].map(([x, y, s]) => `<path d="${bumpy(x, y, 68, 44, s + 30, .06)}" fill="#d97f22" ${line}/><path d="${bumpy(x - 2, y - 2, 46, 28, s + 50, .16, 11)}" fill="#fff0c4" ${thin}/><path d="M${x - 22} ${y - 4}q8-10 18-2M${x + 6} ${y + 8}q8-8 16 0" fill="none" stroke="#e9a63c" stroke-width="7" stroke-linecap="round"/>`).join('')}
      <path d="M198 206C176 182 188 158 214 156C224 180 218 196 198 206ZM198 206C224 196 246 210 244 232C220 236 204 226 198 206Z" fill="#4e9a3a" ${thin}/>`,
    raw: () => `<path d="M36 262H364L336 352Q200 372 64 352Z" fill="#8ba9b0" ${line}/><path d="M20 262h40M340 262h40" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><g transform="translate(18 0) scale(.92)">${bird(PALE)}<path d="M196 98C176 160 176 250 194 318M56 208C130 226 270 180 346 204" fill="none" stroke="${INK}" stroke-width="13"/><path d="M196 98C176 160 176 250 194 318M56 208C130 226 270 180 346 204" fill="none" stroke="#fff" stroke-width="5"/></g><path d="M58 290H342" stroke="#b9cfd4" stroke-width="9" stroke-linecap="round"/>${sprig(150, 94, -16, 1.1)}`,
    capon: () => platter(312) + bird(GOLD, flecks(200, 210, 130, 90, 16, 2, '#a94c10')) + sprig(20, 336, -8, 1.2) + sprig(268, 344, -14, 1.1) + [[150, 334], [174, 346], [160, 356], [196, 340], [216, 352], [240, 340]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="#d7263d" ${thin}/>`).join(''),
    roast: () => steam + platter(316) + `<g transform="translate(16 8) scale(.92)">${bird(GOLD, flecks(200, 210, 130, 90, 16, 2, '#a94c10'))}</g>` +
      [[52, 306], [104, 334], [298, 336], [350, 304]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="33" ry="25" fill="#ffd36b" ${line}/><path d="M${x - 14} ${y - 8}q10-8 20-2" fill="none" stroke="#fff3c2" stroke-width="6" stroke-linecap="round"/>`).join('') +
      [[142, 344, 8], [212, 350, -6]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0-15C30-18 56-8 70 2C54 14 28 18 0 15C-12 10-12-10 0-15Z" fill="#ff8a2b" ${line}/><path d="M16-12v10M34-8v10" stroke="#c9550f" stroke-width="5" stroke-linecap="round"/></g>`).join('') + sprig(150, 312, -4, 1)
  };
})();
