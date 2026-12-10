// Figurinhas: cada selo vira um adesivo com desenho próprio. Galeria na Resenha e álbum na ficha de cada time.
(window.OSB_EXTRAS = window.OSB_EXTRAS || []).push(function (o) {
  const { D, T, ULT, MESES, esc, posGeral, mediaRodada, ordenar, TELAS, alvo } = o;
  const pt = (t, r) => t.p[r - 1] || 0, jog = t => t.p.slice(0, ULT).filter(v => v != null);
  const K = 'stroke="#2b1a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const estrela = (cx, cy, r, cor) => { let p = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r * 0.45 : r; p += (cx + Math.cos(a) * q).toFixed(1) + ',' + (cy + Math.sin(a) * q).toFixed(1) + ' '; } return '<polygon points="' + p + '" fill="' + (cor || '#f7c531') + '" ' + K + '/>'; };

  // ---- desenhos (área útil de -60 a 60)
  const ARTE = {
    lanterna: '<path d="M-9 -58a9 9 0 0 1 18 0" fill="none" ' + K + '/><rect x="-20" y="-56" width="40" height="12" rx="3" fill="#4a4a4a" ' + K + '/><rect x="-28" y="-44" width="56" height="70" rx="9" fill="#fff1a8" ' + K + '/><path d="M0 -28c14 14 15 26 0 40c-15-14-14-26 0-40z" fill="#ff8a1f" ' + K + '/><path d="M0 -8c6 7 6 12 0 18c-6-6-6-11 0-18z" fill="#ffe14d"/><rect x="-32" y="26" width="64" height="13" rx="4" fill="#4a4a4a" ' + K + '/><path d="M-52 -20l-12-6M-54 0h-13M52 -20l12-6M54 0h13" ' + K + '/>',
    mico: '<circle cx="-40" cy="-8" r="17" fill="#8a5a3c" ' + K + '/><circle cx="40" cy="-8" r="17" fill="#8a5a3c" ' + K + '/><circle cx="-40" cy="-8" r="8" fill="#f2c9a0"/><circle cx="40" cy="-8" r="8" fill="#f2c9a0"/><circle r="42" fill="#8a5a3c" ' + K + '/><path d="M-26 -8a14 16 0 0 1 26 -6a14 16 0 0 1 26 6c6 22-8 40-26 40s-32-18-26-40z" fill="#f2c9a0" ' + K + '/><circle cx="-12" cy="-6" r="6" fill="#2b1a12"/><circle cx="12" cy="-6" r="6" fill="#2b1a12"/><circle cx="-10" cy="-8" r="2" fill="#fff"/><circle cx="14" cy="-8" r="2" fill="#fff"/><path d="M-14 14q14 14 28 0" fill="none" ' + K + '/><path d="M-4 5h2M2 5h2" ' + K + '/>',
    pefrio: '<path d="M-44 -34l30-14h50l8 14v62l-30 14h-50l-8-14z" fill="#bfe9ff" ' + K + '/><path d="M-44 -34h50l8 14M6 -34l30-14M6 -34v76" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="-18" cy="14" rx="14" ry="20" fill="#3b8fc4" ' + K + '/><circle cx="-32" cy="-12" r="5" fill="#3b8fc4" ' + K + '/><circle cx="-22" cy="-18" r="5" fill="#3b8fc4" ' + K + '/><circle cx="-11" cy="-17" r="5" fill="#3b8fc4" ' + K + '/><circle cx="-2" cy="-11" r="4.5" fill="#3b8fc4" ' + K + '/><path d="M38 -52v22M27 -41h22M30 -49l16 16M46 -49l-16 16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    sumido: '<path d="M-36 46v-56a36 36 0 0 1 72 0v56l-12-11-12 11-12-11-12 11-12-11z" fill="#fff" ' + K + '/><ellipse cx="-13" cy="-12" rx="7" ry="10" fill="#2b1a12"/><ellipse cx="13" cy="-12" rx="7" ry="10" fill="#2b1a12"/><ellipse cx="0" cy="12" rx="8" ry="6" fill="#2b1a12"/><text x="44" y="-34" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="34" fill="#f7c531" stroke="#2b1a12" stroke-width="2">?</text>',
    montanha: '<path d="M-58 36C-44 -70 -20 -66 -2 0S40 60 58 -40" fill="none" stroke="#2b1a12" stroke-width="13" stroke-linecap="round"/><path d="M-58 36C-44 -70 -20 -66 -2 0S40 60 58 -40" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M-40 -20v62M-20 -44v86M10 28v14M34 34v8" ' + K + '/><g transform="translate(-32 -46) rotate(-28)"><rect x="-17" y="-16" width="34" height="18" rx="5" fill="#f7c531" ' + K + '/><circle cx="-9" cy="5" r="5" fill="#2b1a12"/><circle cx="9" cy="5" r="5" fill="#2b1a12"/><circle cx="-5" cy="-20" r="6" fill="#f2c9a0" ' + K + '/><circle cx="8" cy="-20" r="6" fill="#f2c9a0" ' + K + '/></g>',
    cavalo: '<path d="M-22 44h50c4-34-4-58-22-76l6-16-20 8c-26 6-42 26-44 50l12 10 16-12c6 10 4 22 2 36z" fill="#c98a4b" ' + K + '/><path d="M12 -32c16 16 22 40 20 72" fill="none" stroke="#6b3f1d" stroke-width="7" stroke-linecap="round"/><circle cx="-14" cy="-10" r="5" fill="#2b1a12"/><path d="M-50 6l-4 6" ' + K + '/><rect x="-26" y="40" width="58" height="7" fill="#d52b1e"/><rect x="-26" y="47" width="58" height="7" fill="#fff"/><rect x="-26" y="54" width="58" height="7" fill="#0038a8"/><rect x="-26" y="40" width="58" height="21" fill="none" ' + K + '/>',
    trave: '<path d="M-52 46v-78h104v78" fill="none" stroke="#2b1a12" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M-52 46v-78h104v78" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-36 -18v62M-18 -18v62M0 -18v62M18 -18v62M36 -18v62M-44 0h88M-44 20h88" stroke="#fff" stroke-width="1.6" opacity=".6"/><circle cx="34" cy="-44" r="15" fill="#fff" ' + K + '/><path d="M34 -52l7 5-3 8h-8l-3-8z" fill="#2b1a12"/><path d="M10 -58l-10-8M12 -42h-14M58 -58l8-8M58 -36l10 4" stroke="#f7c531" stroke-width="5" stroke-linecap="round"/>',
    teto: '<path d="M-52 22a52 52 0 0 1 104 0" fill="#fff" ' + K + '/><path d="M-52 22a52 52 0 0 1 60 -51" fill="none" stroke="#5fcf8c" stroke-width="10"/><path d="M8 -29a52 52 0 0 1 44 51" fill="none" stroke="#e5484d" stroke-width="10"/><path d="M0 22l26-34" stroke="#2b1a12" stroke-width="6" stroke-linecap="round"/><circle cy="22" r="8" fill="#2b1a12"/><rect x="-34" y="30" width="68" height="28" rx="6" fill="#2b1a12"/><text y="52" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="24" fill="#f7c531">99</text>',
    serieb: '<rect x="-54" y="-36" width="108" height="72" rx="10" fill="#fff" ' + K + '/><rect x="-54" y="-36" width="108" height="20" rx="10" fill="#7d0a0e"/><circle cx="-26" cy="8" r="20" fill="#f7c531" ' + K + '/><text x="-26" y="18" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="28" fill="#2b1a12">B</text><path d="M4 0h38M4 12h38M4 24h24" stroke="#2b1a12" stroke-width="5" stroke-linecap="round"/>',
    mes: '<rect x="-46" y="-40" width="92" height="84" rx="10" fill="#fff" ' + K + '/><path d="M-46 -30a10 10 0 0 1 10 -10h72a10 10 0 0 1 10 10v12h-92z" fill="#d52b1e" ' + K + '/><path d="M-24 -50v18M24 -50v18" ' + K + '/>' + estrela(0, 14, 24),
    lider: '<path d="M-48 28l-10-58 30 26 28-44 28 44 30-26-10 58z" fill="#f7c531" ' + K + '/><rect x="-48" y="28" width="96" height="16" rx="5" fill="#e0a800" ' + K + '/><circle cx="-58" cy="-32" r="7" fill="#e5484d" ' + K + '/><circle cy="-50" r="7" fill="#3b8fc4" ' + K + '/><circle cx="58" cy="-32" r="7" fill="#5fcf8c" ' + K + '/>',
    mito: '<polygon points="10,-62 -34,8 -6,8 -18,62 36,-16 6,-16" fill="#ffe14d" ' + K + '/><path d="M-52 -34l-10-6M-56 40l-10 6M52 30l10 6M48 -44l10-6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
    cem: '<path d="M0 -62c26 22 44 42 44 68a44 44 0 0 1-88 0c0-16 8-28 18-38c2 12 8 18 14 20c-4-20 0-36 12-50z" fill="#ff8a1f" ' + K + '/><path d="M0 -14c14 12 22 22 22 34a22 22 0 0 1-44 0c0-12 8-22 22-34z" fill="#ffe14d"/><text y="34" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="26" fill="#2b1a12">100</text>',
    top10: '<path d="M-30 -60h22l14 34h-22z" fill="#d52b1e" ' + K + '/><path d="M30 -60h-22l-14 34h22z" fill="#3b8fc4" ' + K + '/><circle cy="12" r="38" fill="#f7c531" ' + K + '/><circle cy="12" r="28" fill="none" stroke="#e0a800" stroke-width="4"/><text y="24" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="32" fill="#2b1a12">10</text>',
    todas: '<rect x="-40" y="-46" width="80" height="96" rx="8" fill="#fff" ' + K + '/><rect x="-18" y="-56" width="36" height="18" rx="5" fill="#9aa3ad" ' + K + '/><path d="M-28 -16l7 7 12-14M-28 10l7 7 12-14M-28 36l7 7 12-14" fill="none" stroke="#1f7a45" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 -14h24M4 12h24M4 38h24" stroke="#2b1a12" stroke-width="5" stroke-linecap="round"/>'
  };
  let raios = ''; for (let i = 0; i < 12; i++) { const a = Math.PI / 6 * i, b = a + Math.PI / 12; raios += '<path d="M100 108L' + (100 + Math.cos(a) * 170).toFixed(0) + ' ' + (108 + Math.sin(a) * 170).toFixed(0) + 'L' + (100 + Math.cos(b) * 170).toFixed(0) + ' ' + (108 + Math.sin(b) * 170).toFixed(0) + 'z"/>'; }
  const corta = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;
  function figurinha(f, n, time) {
    const nome = f.nome.toUpperCase(), tam = nome.length > 17 ? 13 : nome.length > 13 ? 15.5 : 18, id = 'c' + f.k;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250" role="img" aria-label="' + esc(f.nome) + '"><defs><clipPath id="' + id + '"><rect x="13" y="13" width="174" height="224" rx="13"/></clipPath></defs>' +
      '<rect x="3" y="3" width="194" height="244" rx="20" fill="#fff" stroke="#d9d2c8" stroke-width="2"/><rect x="13" y="13" width="174" height="224" rx="13" fill="' + f.cor + '"/>' +
      '<g clip-path="url(#' + id + ')" fill="#fff" opacity=".11">' + raios + '</g><g transform="translate(100 104)">' + ARTE[f.k] + '</g>' +
      '<path d="M6 178h188l-9 19 9 19H6l9-19z" fill="#2b1a12"/><path d="M13 181h174l-7 16 7 16H13l7-16z" fill="' + f.fita + '"/>' +
      '<text x="100" y="' + (197 + tam * 0.36) + '" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="' + tam + '" fill="#fff">' + esc(nome) + '</text>' +
      (time ? '<text x="100" y="230" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="11.5" fill="#fff">' + esc(corta(time, 27)) + '</text>' : '') +
      (n ? '<circle cx="167" cy="35" r="21" fill="#f7c531" stroke="#fff" stroke-width="4"/><text x="167" y="41" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="' + (String(n).length > 2 ? 13 : 17) + '" fill="#2b1a12">' + esc(String(n)) + '</text>' : '') +
      '</svg>';
  }

  // ---- regras (devolvem 0 quando o time não leva a figurinha)
  const medias = []; for (let r = 1; r <= ULT; r++) medias.push(mediaRodada(r));
  const lant = {}, vice = {}, mito = {}, lider = {};
  let ac = T.map(() => 0);
  for (let r = 1; r <= ULT; r++) {
    const j = T.filter(t => t.p[r - 1] != null).sort((a, b) => pt(b, r) - pt(a, r));
    if (j.length > 2) { const u = j[j.length - 1].id; lant[u] = (lant[u] || 0) + 1; vice[j[1].id] = (vice[j[1].id] || 0) + 1; mito[j[0].id] = (mito[j[0].id] || 0) + 1; }
    ac = ac.map((v, i) => v + pt(T[i], r)); const li = T[ac.indexOf(Math.max(...ac))].id; lider[li] = (lider[li] || 0) + 1;
  }
  const corte = Math.max(5, Math.round(ULT / 3)), antes = new Map(ordenar(1, corte).map((x, i) => [x.t.id, i + 1]));
  const porMes = {}, totMes = {}; for (let r = 1; r <= ULT; r++) (porMes[D.mes[r]] = porMes[D.mes[r]] || []).push(r); for (const r in D.mes) totMes[D.mes[r]] = (totMes[D.mes[r]] || 0) + 1;
  const campMes = {}; Object.keys(porMes).filter(m => totMes[m] > 1 && porMes[m].length === totMes[m]).forEach(m => { const id = ordenar(0, 0, t => porMes[m].reduce((s, r) => s + pt(t, r), 0))[0].t.id; (campMes[id] = campMes[id] || []).push(MESES[m]); });
  const vz = n => n + (n > 1 ? ' vezes' : ' vez'), rd = n => n + ' rodada' + (n > 1 ? 's' : '');
  const FIGS = [
    { k: 'lanterna', nome: 'Lanterna', cor: '#2b2f6b', fita: '#11143a', zo: 1, f: t => lant[t.id] || 0, txt: n => 'pior da rodada ' + vz(n), marca: n => n + 'x' },
    { k: 'mico', nome: 'Colecionador de mico', cor: '#2e8b57', fita: '#145232', zo: 1, f: t => { const n = jog(t).filter(v => v < 35).length; return n >= 3 ? n : 0; }, txt: n => rd(n) + ' abaixo de 35 pontos', marca: n => n + 'x' },
    { k: 'pefrio', nome: 'Pé-frio', cor: '#2a7fb8', fita: '#134a70', zo: 1, f: t => { let n = 0; for (let r = 1; r <= ULT; r++) if (pt(t, r) < medias[r - 1]) n++; return n >= ULT * 0.6 ? n : 0; }, txt: n => 'abaixo da média em ' + rd(n), marca: n => n },
    { k: 'sumido', nome: 'Sumido', cor: '#6a3fa0', fita: '#3a1f5e', zo: 1, f: t => { const n = ULT - jog(t).length; return n >= 2 ? n : 0; }, txt: n => 'não escalou ' + vz(n), marca: n => n + 'x' },
    { k: 'montanha', nome: 'Montanha-russa', cor: '#d9541e', fita: '#7c2a08', zo: 1, f: t => { const v = jog(t); if (v.length < 5) return 0; const d = Math.max(...v) - Math.min(...v); return d >= 110 ? Math.round(d) : 0; }, txt: n => n + ' pontos entre a melhor e a pior rodada', marca: n => n },
    { k: 'cavalo', nome: 'Cavalo paraguaio', cor: '#b3202a', fita: '#5e0c12', zo: 1, f: t => { const d = posGeral.get(t.id) - antes.get(t.id); return d >= 15 ? d : 0; }, txt: n => 'caiu ' + n + ' posições desde a rodada ' + corte, marca: n => '-' + n },
    { k: 'trave', nome: 'Bateu na trave', cor: '#1f8a4c', fita: '#0d4a27', zo: 1, f: t => (vice[t.id] || 0) >= 2 ? vice[t.id] : 0, txt: n => 'vice da rodada ' + vz(n), marca: n => n + 'x' },
    { k: 'teto', nome: 'Nunca passou de 100', cor: '#5b6470', fita: '#2b3138', zo: 1, f: t => jog(t).length >= ULT - 1 && Math.max(...jog(t)) < 100 ? Math.round(Math.max(...jog(t))) : 0, txt: n => 'o teto do ano foi ' + n + ' pontos', marca: n => n },
    { k: 'serieb', nome: 'Sócio da Série B', cor: '#8a5a1c', fita: '#4a2f0a', zo: 1, f: t => posGeral.get(t.id) > T.length - 32 ? posGeral.get(t.id) : 0, txt: n => n + 'º lugar, entre os 32 últimos', marca: n => n + 'º' },
    { k: 'mes', nome: 'Campeão do mês', cor: '#c98a12', fita: '#7a4f00', f: t => (campMes[t.id] || []).length, txt: (n, t) => 'campeão de ' + (campMes[t.id] || []).join(', '), marca: n => n + 'x' },
    { k: 'lider', nome: 'Líder da liga', cor: '#9c1620', fita: '#56060a', f: t => lider[t.id] || 0, txt: n => 'liderou por ' + rd(n), marca: n => n },
    { k: 'mito', nome: 'Mito da rodada', cor: '#1d4ed8', fita: '#0f2a7a', f: t => mito[t.id] || 0, txt: n => 'maior pontuação da rodada ' + vz(n), marca: n => n + 'x' },
    { k: 'cem', nome: 'Passou de 100', cor: '#a8320c', fita: '#5c1a04', f: t => jog(t).filter(v => v >= 100).length, txt: n => 'fez 100 pontos ou mais ' + vz(n), marca: n => n + 'x' },
    { k: 'top10', nome: 'Top 10', cor: '#0f766e', fita: '#064540', f: t => { let n = 0; for (let r = 1; r <= ULT; r++) if (T.filter(x => pt(x, r) > pt(t, r)).length < 10) n++; return n >= 5 ? n : 0; }, txt: n => 'entre os 10 melhores em ' + rd(n), marca: n => n },
    { k: 'todas', nome: 'Escalou em todas', cor: '#3f6212', fita: '#213606', f: t => jog(t).length === ULT ? ULT : 0, txt: n => 'não faltou em nenhuma das ' + n + ' rodadas', marca: () => '✓' }
  ];
  const doTime = t => FIGS.map(f => ({ f, n: f.f(t) })).filter(x => x.n);

  const css = document.createElement('style');
  css.textContent = '.album{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:18px 14px}.fig{min-width:0;display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center}.fig svg{width:100%;max-width:170px;height:auto;filter:drop-shadow(0 4px 6px rgba(0,0,0,.28));transition:transform .15s}.fig:nth-child(odd) svg{transform:rotate(-2.2deg)}.fig:nth-child(even) svg{transform:rotate(1.8deg)}.fig:hover svg{transform:rotate(0) scale(1.04)}.fig small{color:var(--tinta-suave);font-size:.8rem;line-height:1.3}.fig details{width:100%;font-size:.82rem;text-align:left}.fig summary{cursor:pointer;color:var(--link);font-weight:600;text-align:center}.fig li{list-style:none;padding:3px 0;border-bottom:1px solid var(--linha)}.fig ul{margin:6px 0 0;padding:0}.album.mini{grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:10px}.album.mini .fig small{display:none}@media (prefers-reduced-motion:reduce){.fig svg{transition:none}}' +
    '.fig .acoes{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}[data-abre]{cursor:pointer}.fig li button.liso{font-size:.8rem}' +
    '.figmodal{position:fixed;inset:0;z-index:70;background:rgba(20,4,6,.88);display:flex;align-items:center;justify-content:center;padding:16px}.figmodal .caixa{background:var(--giz,#faf6ef);color:var(--tinta,#1b1b1b);border-radius:12px;padding:18px;max-width:380px;width:100%;max-height:100%;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}' +
    '.figmodal svg{width:min(62vw,240px);height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}.figmodal .botoes{display:flex;flex-direction:column;gap:8px;width:100%}.figmodal .botoes button,.figmodal .botoes a{width:100%;text-align:center;text-decoration:none}.figmodal .ok{color:var(--sobe,#1a7f37);font-size:.9rem;min-height:1.2em}';
  document.head.appendChild(css);

  const cartaoTime = (x, t) => '<div class="fig" data-fig="' + x.f.k + '" data-n="' + x.n + '" data-time="' + t.id + '">' + figurinha(x.f, x.f.marca(x.n), t.n) + '<small>' + esc(x.f.txt(x.n, t)) + '</small><span class="acoes"><button class="liso" type="button" data-acao="salvar">Salvar</button><button class="liso" type="button" data-acao="compartilhar">Compartilhar</button></span></div>';
  function galeria() {
    const eu = T.find(t => t.id == o.meuTime), meus = eu ? doTime(eu) : [];
    const bloco = zo => FIGS.filter(f => !!f.zo === zo).map(f => { const donos = T.map(t => ({ t, n: f.f(t) })).filter(x => x.n).sort((a, b) => b.n - a.n);
      return '<div class="fig">' + figurinha(f, donos.length || '', '') + '<small>' + (donos.length ? donos.length + ' time' + (donos.length > 1 ? 's têm' : ' tem') : 'ninguém tem ainda') + '</small>' +
        (donos.length ? '<details><summary>Quem tem</summary><ul>' + donos.slice(0, 8).map(x => '<li><b>' + esc(x.t.n) + '</b><br>' + esc(f.txt(x.n, x.t)) + '<br><button class="liso" type="button" data-abre="1" data-fig="' + f.k + '" data-n="' + x.n + '" data-time="' + x.t.id + '">Ver, salvar ou compartilhar</button></li>').join('') + (donos.length > 8 ? '<li>e mais ' + (donos.length - 8) + '</li>' : '') + '</ul></details>' : '') + '</div>'; }).join('');
    return '<div class="bloco"><h2>Álbum de figurinhas</h2><p class="nota">Ninguém escolhe, o site cola. Cada time ganha as suas conforme o que fez no campeonato; o número no canto mostra quantos times têm cada uma.</p></div>' +
      (eu ? '<div class="bloco"><h3>Figurinhas do ' + esc(eu.n) + '</h3>' + (meus.length ? '<div class="controles"><button class="acao" type="button" data-album="' + eu.id + '">Compartilhar meu álbum</button><button class="liso" type="button" data-album="' + eu.id + '" data-so-salvar="1">Salvar álbum como imagem</button></div><div class="album">' + meus.map(x => cartaoTime(x, eu)).join('') + '</div>' : '<p class="nota">Nenhuma figurinha ainda.</p>') + '</div>' : '<p class="aviso">Escolha seu time em Minha área para ver as suas figurinhas.</p>') +
      '<div class="bloco"><h3>Figurinhas de zoeira</h3><div class="album">' + bloco(true) + '</div></div><div class="bloco"><h3>Figurinhas de conquista</h3><div class="album">' + bloco(false) + '</div></div>';
  }
  // ---------- Salvar e compartilhar ----------
  const SITE = 'https://osbartira.com.br/#resenha', nomeArq = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').toLowerCase();
  const carrega = svg => new Promise((ok, no) => { const img = new Image(); img.onload = () => ok(img); img.onerror = no; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  const paraBlob = c => new Promise(r => c.toBlob(r, 'image/png'));
  async function pngFigurinha(f, n, t) {
    const img = await carrega(figurinha(f, f.marca(n), t.n)), c = document.createElement('canvas'); c.width = 800; c.height = 1000; c.getContext('2d').drawImage(img, 0, 0, 800, 1000);
    return { blob: await paraBlob(c), nome: 'figurinha-' + f.k + '-' + nomeArq(t.n) + '.png', texto: f.nome + ' · ' + t.n + ': ' + f.txt(n, t) + '. Veja o álbum da Osbartira: ' + SITE };
  }
  async function pngAlbum(t) {
    const L = doTime(t), col = Math.min(3, L.length), lin = Math.ceil(L.length / col), W = 1080, cw = 320, ch = 400, gx = (W - col * cw) / (col + 1), topo = 210, H = topo + lin * (ch + 40) + 120;
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const fundo = g.createRadialGradient(W / 2, H * .3, 60, W / 2, H * .4, H); fundo.addColorStop(0, '#8a1017'); fundo.addColorStop(1, '#2a0508'); g.fillStyle = fundo; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#e8b23a'; g.lineWidth = 6; g.strokeRect(24, 24, W - 48, H - 48); g.textAlign = 'center';
    g.fillStyle = '#ffd76a'; g.font = '700 44px "Barlow Condensed", "Arial Narrow", Arial, sans-serif'; g.fillText('ÁLBUM DE FIGURINHAS · OSBARTIRA ' + o.D.temporada, W / 2, 100);
    g.fillStyle = '#ffffff'; g.font = '800 ' + Math.max(40, Math.min(72, Math.floor(1700 / Math.max(10, t.n.length)))) + 'px "Barlow Condensed", "Arial Narrow", Arial, sans-serif'; g.fillText(t.n.toUpperCase(), W / 2, 170);
    for (let i = 0; i < L.length; i++) { const img = await carrega(figurinha(L[i].f, L[i].f.marca(L[i].n), t.n)), r = Math.floor(i / col), k = i % col, noLin = Math.min(col, L.length - r * col), gxl = (W - noLin * cw) / (noLin + 1);
      g.drawImage(img, gxl + k * (cw + gxl), topo + r * (ch + 40), cw, ch); }
    g.fillStyle = '#ffffff'; g.font = '400 34px Arial, sans-serif'; g.fillText(L.length + ' figurinha' + (L.length > 1 ? 's' : '') + ' · osbartira.com.br', W / 2, H - 60);
    return { blob: await paraBlob(c), nome: 'album-' + nomeArq(t.n) + '.png', texto: 'Meu álbum de figurinhas na Osbartira (' + t.n + '). Veja o seu: ' + SITE };
  }
  function salvar(r) { const a = document.createElement('a'); a.href = URL.createObjectURL(r.blob); a.download = r.nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  async function compartilhar(r, avisa) {
    const arq = new File([r.blob], r.nome, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [arq] })) { try { await navigator.share({ files: [arq], text: r.texto }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    salvar(r); avisa('Imagem salva. Agora é só anexar no WhatsApp:', 'https://wa.me/?text=' + encodeURIComponent(r.texto));
  }
  async function copiar(r, avisa) { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': r.blob })]); avisa('Imagem copiada. Cole com Ctrl+V na conversa do WhatsApp.'); } catch (e) { avisa('Este navegador não deixou copiar. Use Salvar.'); } }
  function aviso(sel) { return (m, link) => { const el = document.querySelector(sel); if (el) el.innerHTML = esc(m) + (link ? ' <a href="' + link + '" target="_blank" rel="noopener">Abrir WhatsApp</a>' : ''); }; }
  function abrir(f, n, t) {
    const el = document.createElement('div'); el.className = 'figmodal'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Figurinha ' + f.nome);
    const podeCopiar = !!(navigator.clipboard && window.ClipboardItem);
    el.innerHTML = '<div class="caixa">' + figurinha(f, f.marca(n), t.n) + '<b>' + esc(f.nome) + ' · ' + esc(t.n) + '</b><small class="nota">' + esc(f.txt(n, t)) + '</small><div class="botoes"><button class="acao" type="button" data-m="compartilhar">Compartilhar</button><button class="acao" type="button" data-m="salvar">Salvar imagem</button>' +
      (podeCopiar ? '<button class="liso" type="button" data-m="copiar">Copiar imagem</button>' : '') + '<button class="liso" type="button" data-m="fechar">Fechar</button></div><p class="ok" role="status"></p></div>';
    document.body.appendChild(el); const pronto = pngFigurinha(f, n, t), av = aviso('.figmodal .ok'), fecha = () => { el.remove(); document.removeEventListener('keydown', tecla); }, tecla = e => { if (e.key === 'Escape') fecha(); };
    document.addEventListener('keydown', tecla); el.querySelector('[data-m="compartilhar"]').focus();
    el.addEventListener('click', async e => { if (e.target === el) return fecha(); const m = e.target.dataset && e.target.dataset.m; if (!m) return; if (m === 'fechar') return fecha();
      const r = await pronto; if (m === 'salvar') { salvar(r); av('Imagem salva.'); } else if (m === 'copiar') copiar(r, av); else compartilhar(r, av); });
  }
  const daFig = el => ({ f: FIGS.find(x => x.k === el.dataset.fig), n: +el.dataset.n, t: T.find(x => x.id == el.dataset.time) });
  alvo.addEventListener('click', async e => {
    const b = e.target.closest('button, [data-abre]'); if (!b) return;
    if (b.dataset.album) { const t = T.find(x => x.id == b.dataset.album); if (!t) return; const tx = b.textContent; b.disabled = true; b.textContent = 'Montando…';
      try { const r = await pngAlbum(t); if (b.dataset.soSalvar) salvar(r); else await compartilhar(r, (m, l) => { b.insertAdjacentHTML('afterend', '<span class="nota">' + esc(m) + (l ? ' <a href="' + l + '" target="_blank" rel="noopener">Abrir WhatsApp</a>' : '') + '</span>'); }); } catch (er) {}
      b.disabled = false; b.textContent = tx; return; }
    if (b.dataset.acao) { const x = daFig(b.closest('.fig')); if (!x.f || !x.t) return; const r = await pngFigurinha(x.f, x.n, x.t);
      if (b.dataset.acao === 'salvar') salvar(r); else compartilhar(r, (m, l) => { const s = b.closest('.fig').querySelector('.nota.aviso-fig') || b.closest('.fig').appendChild(Object.assign(document.createElement('small'), { className: 'nota aviso-fig' })); s.innerHTML = esc(m) + (l ? ' <a href="' + l + '" target="_blank" rel="noopener">Abrir WhatsApp</a>' : ''); }); return; }
    if (b.dataset.abre) { const x = daFig(b); if (x.f && x.t) abrir(x.f, x.n, x.t); }
  });
  alvo.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.abre && e.target.tagName !== 'BUTTON') { e.preventDefault(); e.target.click(); } });
  setTimeout(() => {
    const r0 = TELAS.resenha; if (!r0) return;
    TELAS.resenha = function () { return r0() + galeria(); };
    if (location.hash.slice(1) === 'resenha') alvo.innerHTML = TELAS.resenha();
  }, 0);
  new MutationObserver(() => {
    const px = alvo.querySelector('#ficha .perfil-x:not([data-z])'), sel = document.getElementById('cmpSel'); if (!px || !sel) return;
    px.dataset.z = 1; const t = T.find(x => x.id == sel.dataset.base), meus = t ? doTime(t) : []; const velho = px.querySelector('.selos'); if (velho) velho.remove(); if (!meus.length) return;
    px.insertAdjacentHTML('afterbegin', '<div class="album mini">' + meus.map(x => '<div class="fig" data-abre="1" data-fig="' + x.f.k + '" data-n="' + x.n + '" data-time="' + t.id + '" role="button" tabindex="0" title="' + esc(x.f.nome + ': ' + x.f.txt(x.n, t)) + ' (toque para salvar ou compartilhar)">' + figurinha(x.f, x.f.marca(x.n), '') + '</div>').join('') + '</div>');
  }).observe(alvo, { childList: true, subtree: true });
});
