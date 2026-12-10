// Jogo próprio da Osbartira (pré-temporada 2027): mercado e escalação. A pontuação vem da ESPN, com a tabela do Cartola.
(window.OSB_EXTRAS = window.OSB_EXTRAS || []).push(function (o) {
  const { esc, fmt, ABAS, TELAS, alvo } = o;
  const ok = window.firebase && firebase.apps && firebase.apps.length, auth = ok ? firebase.auth() : null, db = ok ? firebase.firestore() : null;
  const ESQ = { '3-4-3': { ZAG: 3, LAT: 0, MEI: 4, ATA: 3 }, '3-5-2': { ZAG: 3, LAT: 0, MEI: 5, ATA: 2 }, '4-3-3': { ZAG: 2, LAT: 2, MEI: 3, ATA: 3 },
    '4-4-2': { ZAG: 2, LAT: 2, MEI: 4, ATA: 2 }, '4-5-1': { ZAG: 2, LAT: 2, MEI: 5, ATA: 1 }, '5-3-2': { ZAG: 3, LAT: 2, MEI: 3, ATA: 2 }, '5-4-1': { ZAG: 3, LAT: 2, MEI: 4, ATA: 1 } };
  const NOME = { GOL: 'Goleiro', LAT: 'Lateral', ZAG: 'Zagueiro', MEI: 'Meia', ATA: 'Atacante', TEC: 'Técnico' }, ORDEM = ['ATA', 'MEI', 'LAT', 'ZAG', 'GOL', 'TEC'];
  const PATRIMONIO = 100, CHAVE = 'osb-escalacao-2027';
  const E = { M: null, porId: {}, user: null, esquema: '4-3-3', time: {}, capitao: null, slot: null, filtro: { busca: '', clube: '', ordem: 'preco' }, msg: null, salvo: null, carregando: false, sim: null, simR: 38, simOcupado: false, simErro: null };
  const pc = v => 'C$ ' + Number(v).toFixed(2).replace('.', ',');

  const css = document.createElement('style');
  css.textContent = '.fx-placar{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--linha);border:1px solid var(--linha);border-radius:10px;overflow:hidden;max-width:720px}' +
    '.fx-placar div{background:var(--papel);padding:10px 12px;display:flex;flex-direction:column;gap:2px}.fx-placar span{font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;color:var(--tinta-suave)}.fx-placar b{font-family:var(--display);font-size:1.45rem;font-variant-numeric:tabular-nums}.fx-placar .pos b{color:var(--sobe)}.fx-placar .neg b{color:var(--desce)}' +
    '.fx-esq{display:flex;flex-wrap:wrap;gap:6px;max-width:720px}.fx-esq button{font-family:var(--display);font-weight:700;font-size:.95rem;letter-spacing:.04em;padding:6px 12px;border-radius:99px;border:1px solid var(--linha);background:var(--papel);color:var(--tinta);cursor:pointer}.fx-esq button[aria-pressed="true"]{background:var(--campo);color:var(--sobre-campo);border-color:var(--campo)}' +
    '.gramado{position:relative;max-width:720px;border-radius:14px;overflow:hidden;padding:18px 6px 14px;background:repeating-linear-gradient(180deg,#2e8b47 0 44px,#2a8042 44px 88px);box-shadow:inset 0 0 0 3px rgba(255,255,255,.18),0 8px 24px rgba(0,0,0,.18)}' +
    '.gramado .marcas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.gramado .linhas{position:relative;display:flex;flex-direction:column;gap:14px}' +
    '.gramado .linha{display:flex;justify-content:space-evenly;align-items:flex-start;min-height:96px}' +
    '.jog{width:84px;border:0;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;color:#fff;font:inherit;position:relative}' +
    '.jog svg.cam{width:50px;height:50px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35));transition:transform .15s}.jog:hover svg.cam{transform:translateY(-2px) scale(1.05)}' +
    '.jog .nm{background:rgba(10,20,12,.82);border-radius:4px;padding:2px 6px;font-weight:700;font-size:.76rem;line-height:1.15;max-width:84px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}' +
    '.jog .pr{font-size:.7rem;font-weight:600;background:rgba(255,255,255,.92);color:#1d3b24;border-radius:4px;padding:0 5px}.jog.vazia .cam{opacity:.55}.jog.vazia .nm{background:rgba(0,0,0,.25);font-family:var(--display);letter-spacing:.06em}' +
    '.jog.ativa svg.cam{transform:scale(1.12);filter:drop-shadow(0 0 6px #ffd76a)}.jog .cap{position:absolute;top:-4px;right:12px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.9);color:#7a0c12;font-weight:900;font-size:.74rem;display:flex;align-items:center;justify-content:center;border:2px solid #7a0c12;opacity:.55}' +
    '.jog .cap.on{background:#ffd76a;opacity:1;box-shadow:0 0 0 3px rgba(255,215,106,.45)}.jog .cap:hover{opacity:1}' +
    '.banco{display:flex;align-items:center;gap:12px;max-width:720px;background:#1f3d27;color:#fff;border-radius:0 0 14px 14px;margin-top:-10px;padding:16px 14px 10px}.banco>span{font-family:var(--display);letter-spacing:.08em;text-transform:uppercase;font-size:.82rem;opacity:.8}' +
    '.fx-merc{max-width:720px}.fx-merc table td{vertical-align:middle}.fx-merc td.n,.fx-merc th{white-space:nowrap}.fx-merc .filtros{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px}.fx-merc td.time{display:flex;gap:8px;align-items:center}.fx-merc td.time svg{width:30px;height:30px;flex:0 0 30px}' +
    '.fx-merc input,.fx-merc select{font:inherit;padding:7px 9px;border:1px solid var(--linha);border-radius:6px;background:var(--papel);color:var(--tinta)}.fx-pos{font-family:var(--display);font-weight:700;font-size:.78rem;letter-spacing:.06em}' +
    '.fx-bb{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;background:var(--ouro-fundo,#fbf3e4);border-left:3px solid var(--ouro);padding:8px 12px;margin-bottom:10px;font-size:.9rem}.fx-bb>b{font-family:var(--display);text-transform:uppercase;letter-spacing:.06em}' +
    '.jog .pr.pt{background:#111;color:#fff;font-size:.8rem;font-weight:800;padding:1px 7px}.jog .pr.pt.mais{background:#0e7a36}.jog .pr.pt.menos{background:#b3202a}' +
    '.fx-sim{max-width:720px;margin-top:14px;border:1px solid var(--linha);border-radius:10px;background:var(--papel);padding:12px 14px;display:flex;flex-direction:column;gap:8px}.fx-sim>b{font-family:var(--display);font-size:1.15rem;text-transform:uppercase;letter-spacing:.04em}' +
    '.fx-total{display:flex;align-items:baseline;gap:10px;background:var(--campo);color:var(--sobre-campo);border-radius:8px;padding:10px 14px}.fx-total b{font-family:var(--display);font-size:2.2rem;color:var(--dourado);font-variant-numeric:tabular-nums}.fx-total span{font-size:.8rem;letter-spacing:.06em;text-transform:uppercase}.fx-sim td.time{display:flex;gap:8px;align-items:center}.fx-sim td.time svg{width:28px;height:28px;flex:0 0 28px}' +
    '.fx-duo{display:flex;flex-direction:column;gap:18px}@media (min-width:1000px){.fx-duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}.fx-duo .fx-lado{position:sticky;top:64px;max-height:calc(100vh - 80px);overflow:auto}}' +
    '@media (max-width:480px){.jog{width:68px}.jog svg.cam{width:42px;height:42px}.jog .nm{font-size:.7rem;max-width:68px}.gramado .linha{min-height:84px}.jog .cap{right:4px}}';
  document.head.appendChild(css);

  // Camisas: cores e desenho de cada clube (só cores, sem escudo).
  const CAM = { CAP: ['v', '#d0101c', '#111'], CAM: ['v', '#111', '#fff'], BAH: ['f', '#fff', '#1d4fa3', '#d0101c'], BOT: ['v', '#111', '#fff'], CHA: ['s', '#0b7d3a', '#fff'],
    COR: ['s', '#fff', '#111'], CFC: ['f', '#fff', '#0b6b38', '#0b6b38'], CRU: ['s', '#1a3ea8', '#fff'], FLA: ['h', '#d0101c', '#111'], FLU: ['t', '#7a1430', '#0b7d3a', '#fff'],
    GRE: ['t', '#1d6fc2', '#111', '#fff'], INT: ['s', '#d0101c', '#fff'], MIR: ['s', '#f2d21b', '#0b7d3a'], PAL: ['s', '#0b6b38', '#fff'], RBB: ['s', '#fff', '#d0101c'],
    REM: ['s', '#0f2a6b', '#fff'], SAN: ['s', '#fff', '#111'], SAO: ['f', '#fff', '#d0101c', '#111'], VAS: ['d', '#111', '#fff'], VIT: ['h', '#d0101c', '#111'] };
  let nCam = 0;
  function camisa(clube, vazia) {
    const c = CAM[clube] || ['s', '#9aa3ad', '#fff'], id = 'cm' + (nCam++), corpo = 'M18 6l6-3h16l6 3 12 7-6 12-6-3v36H18V22l-6 3-6-12z';
    let pad = '';
    if (vazia) return '<svg class="cam" viewBox="0 0 64 64" aria-hidden="true"><path d="' + corpo + '" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.75)" stroke-width="2" stroke-dasharray="4 3"/></svg>';
    if (c[0] === 'v') for (let x = 22; x < 46; x += 8) pad += '<rect x="' + x + '" y="0" width="4" height="64" fill="' + c[2] + '"/>';
    if (c[0] === 'h') for (let y = 12; y < 60; y += 10) pad += '<rect x="0" y="' + y + '" width="64" height="5" fill="' + c[2] + '"/>';
    if (c[0] === 't') pad = '<rect x="20" y="0" width="8" height="64" fill="' + c[2] + '"/><rect x="28" y="0" width="8" height="64" fill="' + c[3] + '"/><rect x="36" y="0" width="8" height="64" fill="' + c[2] + '"/>';
    if (c[0] === 'f') pad = '<rect x="0" y="26" width="64" height="6" fill="' + c[2] + '"/><rect x="0" y="32" width="64" height="4" fill="' + c[3] + '"/>';
    if (c[0] === 'd') pad = '<path d="M14 6L50 58h8L22 6z" fill="' + c[2] + '"/>';
    return '<svg class="cam" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="' + id + '"><path d="' + corpo + '"/></clipPath></defs><path d="' + corpo + '" fill="' + c[1] + '"/>' +
      '<g clip-path="url(#' + id + ')">' + pad + '<path d="M6 13l6 12 6-3V13z M58 13l-6 12-6-3V13z" fill="' + (c[0] === 's' ? c[2] : 'rgba(0,0,0,.18)') + '"/></g>' +
      '<path d="M26 3q6 6 12 0" fill="none" stroke="' + (c[0] === 's' ? c[2] : '#fff') + '" stroke-width="2.5"/><path d="' + corpo + '" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/></svg>';
  }
  const MARCAS = '<svg class="marcas" viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.35)" stroke-width=".6">' +
    '<rect x="3" y="3" width="94" height="154"/><line x1="3" y1="80" x2="97" y2="80"/><circle cx="50" cy="80" r="13"/><rect x="22" y="3" width="56" height="22"/><rect x="36" y="3" width="28" height="8"/>' +
    '<rect x="22" y="135" width="56" height="22"/><rect x="36" y="149" width="28" height="8"/><path d="M40 25a12 9 0 0 0 20 0M40 135a12 9 0 0 1 20 0"/></g></svg>';

  fetch('dados/mercado.json', { cache: 'no-cache' }).then(r => r.json()).then(m => {
    E.M = m; m.atletas.forEach(a => { E.porId[a[0]] = { id: a[0], nome: a[1], clube: a[2], pos: a[3], preco: a[4], media: a[5], jogos: a[6], mpv: a[7], bb: !!a[8] }; });
    try { const s = JSON.parse(localStorage.getItem(CHAVE) || 'null'); if (s && !E.user) aplica(s); } catch (e) {}
    pintar();
  }).catch(() => { E.M = false; pintar(); });

  function aplica(s) { if (!s || !ESQ[s.esquema]) return; E.esquema = s.esquema; E.time = {}; Object.entries(s.atletas || {}).forEach(([k, id]) => { if (E.porId[id]) E.time[k] = id; }); E.capitao = E.time && Object.values(E.time).includes(s.capitao) ? s.capitao : null; }
  const vagas = () => { const v = [['GOL1', 'GOL']]; Object.entries(ESQ[E.esquema]).forEach(([p, n]) => { for (let i = 1; i <= n; i++) v.push([p + i, p]); }); v.push(['TEC1', 'TEC']); return v; };
  const custo = () => Object.values(E.time).reduce((s, id) => s + (E.porId[id] ? E.porId[id].preco : 0), 0);
  const completo = () => vagas().every(([k]) => E.time[k]);
  function rascunho() { try { localStorage.setItem(CHAVE, JSON.stringify({ esquema: E.esquema, atletas: E.time, capitao: E.capitao })); } catch (e) {} }
  function ajustaEsquema(novo) { E.esquema = novo; const validas = new Set(vagas().map(v => v[0])); Object.keys(E.time).forEach(k => { if (!validas.has(k)) delete E.time[k]; }); if (E.capitao && !Object.values(E.time).includes(E.capitao)) E.capitao = null; }

  // ---------- Simulador: quanto o time faria numa rodada (motor de pontuação no servidor, dados da ESPN) ----------
  const PT = { G: 8, A: 5, FT: 3, FD: 1.2, FF: .8, FS: .5, DS: 1.2, FC: -.3, I: -.1, CA: -1, CV: -3, GC: -3, PP: -4 };
  const ROT = { G: 'gol', A: 'assistência', FT: 'na trave', FD: 'chute defendido', FF: 'chute para fora', FS: 'falta sofrida', DS: 'desarme', FC: 'falta cometida', I: 'impedimento', CA: 'amarelo', CV: 'vermelho', GC: 'gol contra', PP: 'pênalti perdido', DE: 'defesa', DP: 'pênalti defendido', GS: 'gol sofrido', SG: 'sem sofrer gol' };
  function pontuar(a, pos) {
    const s = Object.assign({}, a.s); let v = 0; for (const k in s) v += (PT[k] || 0) * s[k];
    if (pos === 'GOL') { v += 1.3 * (s.DE || 0) + 7 * (s.DP || 0) - a.gs; if (a.gs) s.GS = a.gs; } else { delete s.DE; delete s.DP; }
    if ((pos === 'GOL' || pos === 'ZAG' || pos === 'LAT') && a.gs === 0 && a.m >= 60) { v += 5; s.SG = 1; }
    return { v: Math.round(v * 100) / 100, s, m: a.m };
  }
  async function simular(r) {
    E.simOcupado = true; E.simErro = null; pintar();
    try {
      const d = await (await fetch('/api/rodada?r=' + r)).json(); if (!d.jogos) throw new Error('sem jogos');
      const at = {}, tec = {};
      d.jogos.forEach(j => { const soma = {};
        Object.entries(j.atletas).forEach(([id, a]) => { const x = pontuar(a, (E.porId[id] || {}).pos || a.p); at[id] = x; if (a.m > 0) soma[a.c] = (soma[a.c] || 0) + x.v; });
        j.times.forEach(t => { tec['tec-' + t.c] = { v: Math.round(((soma[t.c] || 0) / 11 + (t.venceu ? 1 : 0)) * 100) / 100, s: t.venceu ? { V: 1 } : {}, m: 90 }; }); });
      E.sim = { r, at: Object.assign(at, tec) };
    } catch (e) { E.sim = null; E.simErro = 'Não deu para calcular a rodada agora. Tente de novo em instantes.'; }
    E.simOcupado = false; pintar();
  }
  const ptsDe = id => { const x = E.sim && E.sim.at[id]; return x ? x.v * (E.capitao === id ? 1.5 : 1) : null; };
  const totalSim = () => Object.values(E.time).reduce((t, id) => t + (ptsDe(id) || 0), 0);
  function htmlSim() {
    const ops = Array.from({ length: 38 }, (_, i) => '<option value="' + (i + 1) + '"' + (E.simR === i + 1 ? ' selected' : '') + '>Rodada ' + (i + 1) + '</option>').join('');
    let h = '<div class="fx-sim"><b>Quanto esse time faria?</b><span class="nota">Teste numa rodada de verdade de 2026.</span><div class="controles"><select id="fxRod" aria-label="Rodada">' + ops + '</select>' +
      '<button class="acao" type="button" id="fxSim"' + (E.simOcupado ? ' disabled' : '') + '>' + (E.simOcupado ? 'Calculando…' : 'Simular rodada') + '</button>' + (E.sim ? '<button class="liso" type="button" id="fxSimX">Voltar aos preços</button>' : '') + '</div>' +
      (E.simErro ? '<p class="msg erro" role="status">' + esc(E.simErro) + '</p>' : '');
    if (E.sim) { const sc = x => Object.entries(x.s).map(([k, n]) => (n > 1 ? n + '× ' : '') + (ROT[k] || (k === 'V' ? 'vitória' : k))).join(', ');
      h += '<div class="fx-total"><span>Rodada ' + E.sim.r + ' de 2026</span><b>' + fmt(totalSim()) + '</b><span>pontos</span></div><div class="rolagem"><table><tbody>' +
        vagas().map(([k]) => { const a = E.porId[E.time[k]]; if (!a) return ''; const x = E.sim.at[a.id], v = ptsDe(a.id);
          return '<tr><td class="time">' + camisa(a.clube) + '<span><b>' + esc(a.nome) + (E.capitao === a.id ? ' <span class="pilula" style="color:var(--ouro)">capitão 1,5×</span>' : '') + '</b><span>' + (x ? (sc(x) || 'jogou, sem scouts') : 'não entrou em campo') + '</span></span></td><td class="n"><b class="' + (v > 0 ? 'sobe' : v < 0 ? 'desce' : '') + '">' + (v == null ? '–' : fmt(v)) + '</b></td></tr>'; }).join('') + '</tbody></table></div>'; }
    return h + '</div>';
  }
  function htmlCampo() {
    const vg = vagas(), por = p => vg.filter(v => v[1] === p);
    const jog = ([k, p]) => { const a = E.porId[E.time[k]];
      if (!a) return '<button type="button" class="jog vazia' + (E.slot === k ? ' ativa' : '') + '" data-vaga="' + k + '" aria-label="Escolher ' + NOME[p] + '">' + camisa('', true) + '<span class="nm">' + NOME[p].toUpperCase() + '</span></button>';
      return '<button type="button" class="jog' + (E.slot === k ? ' ativa' : '') + '" data-vaga="' + k + '" aria-label="' + esc(a.nome) + ', trocar">' +
        (p !== 'TEC' ? '<span class="cap' + (E.capitao === a.id ? ' on' : '') + '" data-cap="' + esc(a.id) + '" title="Capitão (vale 1,5x)">C</span>' : '') +
        camisa(a.clube) + '<span class="nm">' + esc(a.nome) + '</span>' + (E.sim ? (v => '<span class="pr pt' + (v > 0 ? ' mais' : v < 0 ? ' menos' : '') + '">' + (v == null ? '–' : fmt(v)) + '</span>')(ptsDe(a.id)) : '<span class="pr">' + pc(a.preco) + '</span>') + '</button>'; };
    return '<div class="gramado">' + MARCAS + '<div class="linhas">' + ['ATA', 'MEI', 'LAT', 'ZAG', 'GOL'].map(p => por(p).length ? '<div class="linha">' + por(p).map(jog).join('') + '</div>' : '').join('') +
      '</div></div><div class="banco"><span>Técnico</span>' + por('TEC').map(jog).join('') + '</div>';
  }
  function htmlMercado() {
    if (!E.slot) return '<p class="nota">Toque numa vaga do campo para abrir o mercado daquela posição.</p>';
    const pos = vagas().find(v => v[0] === E.slot)[1], f = E.filtro, usados = new Set(Object.values(E.time)), b = f.busca.toLowerCase();
    let l = Object.values(E.porId).filter(a => a.pos === pos && (!f.clube || a.clube === f.clube) && (!b || a.nome.toLowerCase().includes(b)));
    const cb = a => a.jogos >= 5 ? a.media / a.preco : 0;
    l.sort((x, y) => f.ordem === 'media' ? y.media - x.media : f.ordem === 'barato' ? x.preco - y.preco : f.ordem === 'cb' ? cb(y) - cb(x) : y.preco - x.preco);
    const todos = Object.values(E.porId).filter(a => a.pos === pos), mediana = todos.map(a => a.preco).sort((a, b) => a - b)[Math.floor(todos.length / 2)] || 0;
    const bb = todos.filter(a => a.bb);
    const saldo = PATRIMONIO - custo() + (E.time[E.slot] ? E.porId[E.time[E.slot]].preco : 0);
    const clubes = Object.entries(E.M.clubes).sort((a, b) => a[1].localeCompare(b[1], 'pt-BR')).map(([s, n]) => '<option value="' + s + '"' + (f.clube === s ? ' selected' : '') + '>' + esc(n) + '</option>').join('');
    return '<div class="fx-merc"><h3>Mercado · ' + NOME[pos] + '</h3><div class="filtros"><input id="fxBusca" placeholder="Buscar nome" value="' + esc(f.busca) + '" aria-label="Buscar jogador"><select id="fxClube" aria-label="Clube"><option value="">Todos os clubes</option>' + clubes + '</select>' +
      '<select id="fxOrdem" aria-label="Ordenar"><option value="preco"' + (f.ordem === 'preco' ? ' selected' : '') + '>Mais caros</option><option value="barato"' + (f.ordem === 'barato' ? ' selected' : '') + '>Mais baratos</option><option value="media"' + (f.ordem === 'media' ? ' selected' : '') + '>Maior média</option><option value="cb"' + (f.ordem === 'cb' ? ' selected' : '') + '>Custo-benefício</option></select>' +
      '<span class="nota">Você pode gastar até ' + pc(saldo) + ' nesta vaga</span></div>' +
      (bb.length ? '<div class="fx-bb"><b>Bom e barato</b>' + bb.map(a => '<span><b>' + esc(a.nome) + '</b> ' + esc(a.clube) + ' · média ' + fmt(a.media) + ' em 2026, por só ' + pc(a.preco) + (usados.has(a.id) ? ' · <i>no seu time</i>' : a.preco > saldo + 1e-9 ? '' : ' <button class="liso" type="button" data-escolhe="' + esc(a.id) + '">Escalar</button>') + '</span>').join('') + '</div>' : '') +
      '<div class="rolagem"><table><thead><tr><th>Jogador</th><th class="n">Média 2026</th><th class="n" title="Pontos que o jogador precisa fazer na rodada para o preço subir">Mín. p/ valorizar</th><th class="n">Preço</th><th></th></tr></thead><tbody>' +
      l.slice(0, 80).map(a => { const caro = a.preco > saldo + 1e-9, ja = usados.has(a.id) && E.time[E.slot] !== a.id;
        return '<tr><td class="time">' + camisa(a.clube) + '<span><b>' + esc(a.nome) + (a.bb ? ' <span class="pilula" style="color:var(--ouro)">bom e barato</span>' : '') + '</b><span>' + esc(E.M.clubes[a.clube] || a.clube) + (a.jogos ? ' · ' + a.jogos + ' jogos' : ' · sem jogos em 2026') + '</span></span></td><td class="n">' + (a.jogos ? fmt(a.media) : '–') + '</td><td class="n">' + (a.mpv != null ? fmt(a.mpv) : '–') + '</td><td class="n">' + pc(a.preco) + '</td>' +
          '<td>' + (ja ? '<span class="nota">no time</span>' : '<button class="acao" type="button" data-escolhe="' + esc(a.id) + '"' + (caro ? ' disabled title="Sem cartoletas suficientes"' : '') + '>' + (caro ? 'Caro' : 'Escalar') + '</button>') + '</td></tr>'; }).join('') +
      '</tbody></table></div>' + (l.length > 80 ? '<p class="nota">Mostrando 80 de ' + l.length + '. Use a busca ou o filtro de clube.</p>' : '') + '</div>';
  }
  TELAS.escalar = function () {
    if (E.M === null) return '<div class="bloco"><h2>Escalação</h2><p class="nota">Abrindo o mercado…</p></div>';
    if (E.M === false) return '<div class="bloco"><h2>Escalação</h2><p class="aviso">Mercado indisponível agora. Tente de novo em instantes.</p></div>';
    const c = custo(), saldo = PATRIMONIO - c, n = Object.keys(E.time).length, total = vagas().length;
    const esq = Object.keys(ESQ).map(k => '<button type="button" data-esq="' + k + '" aria-pressed="' + (k === E.esquema) + '">' + k + '</button>').join('');
    const estado = !completo() ? 'Faltam ' + (total - n) + ' de ' + total + ' posições. Toque numa camisa vazia para escalar.' : !E.capitao ? 'Escolha o capitão: toque no C de um jogador.' : saldo < 0 ? 'O time passou do limite de cartoletas.' : 'Time completo. É só salvar.';
    return '<div class="bloco"><h2>Escalação · pré-temporada 2027</h2>' +
      '<p class="aviso">Versão de teste do jogo da liga, que substitui o Cartola. Os jogadores e preços são os de 2026; o mercado de 2027 abre antes da primeira rodada. Pontuação: a mesma tabela do Cartola, com os dados da ESPN; capitão vale 1,5×.</p>' +
      '<div class="fx-placar"><div><span>Patrimônio</span><b>' + pc(PATRIMONIO) + '</b></div><div><span>Valor do time</span><b>' + pc(c) + '</b></div><div class="' + (saldo < 0 ? 'neg' : 'pos') + '"><span>Saldo</span><b>' + pc(saldo) + '</b></div></div>' +
      '<div class="fx-esq" role="group" aria-label="Esquema tático">' + esq + '</div>' +
      '<p class="nota">' + esc(estado) + '</p><div class="fx-duo"><div>' + htmlCampo() + htmlSim() +
      '<div class="controles"><button class="acao" type="button" id="fxSalva"' + (completo() && E.capitao && saldo >= 0 ? '' : ' disabled') + '>Salvar escalação</button><button class="liso" type="button" id="fxLimpa">Limpar time</button>' +
      (E.salvo ? '<span class="nota">Salva em ' + new Date(E.salvo).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) + '</span>' : '') + '</div>' +
      (E.msg ? '<p class="msg ' + (E.msg.ok ? 'ok' : 'erro') + '" role="status">' + esc(E.msg.t) + '</p>' : '') + '</div><div class="fx-lado">' + htmlMercado() + '</div></div></div>';
  };
  const i = ABAS.findIndex(a => a[0] === 'classificacao'); ABAS.splice(i < 0 ? 1 : i, 0, ['escalar', 'Escalar']);

  const naAba = () => location.hash.slice(1) === 'escalar';
  function pintar(foco) { if (!naAba()) return; alvo.innerHTML = TELAS.escalar(); if (foco) { const el = document.getElementById(foco); if (el) { el.focus(); if (el.setSelectionRange) el.setSelectionRange(el.value.length, el.value.length); } } }
  if (auth) auth.onAuthStateChanged(async u => {
    E.user = u; if (!u || !db) return pintar();
    try { const d = await db.collection('cartola_membros').doc(u.uid).get(); const s = d.exists && d.data().escalacao2027; if (s) { aplica(s); E.salvo = s.em || null; } } catch (e) {}
    pintar();
  });

  alvo.addEventListener('click', async e => {
    if (!naAba()) return;
    const cap = e.target.closest('[data-cap]'); if (cap) { E.capitao = cap.dataset.cap; E.msg = null; rascunho(); return pintar(); }
    const v = e.target.closest('[data-vaga]'); if (v) { E.slot = E.slot === v.dataset.vaga ? null : v.dataset.vaga; E.filtro.busca = ''; E.filtro.clube = ''; pintar(); const m = alvo.querySelector('.fx-merc'); if (m && E.slot) m.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'fxSim') return simular(E.simR);
    if (b.id === 'fxSimX') { E.sim = null; return pintar(); }
    if (b.dataset.esq) { ajustaEsquema(b.dataset.esq); E.slot = null; rascunho(); return pintar(); }
    if (b.dataset.escolhe) { const velho = E.time[E.slot]; E.time[E.slot] = b.dataset.escolhe; if (velho && E.capitao === velho) E.capitao = null;
      const prox = vagas().find(([k]) => !E.time[k]); E.slot = prox ? prox[0] : null; E.msg = null; rascunho(); pintar(); window.scrollTo({ top: alvo.offsetTop - 60, behavior: 'smooth' }); return; }
    if (b.id === 'fxLimpa') { if (!confirm('Tirar todos os jogadores do time?')) return; E.time = {}; E.capitao = null; E.slot = null; rascunho(); return pintar(); }
    if (b.id === 'fxSalva') {
      if (!E.user) { E.msg = { t: 'Entre na sua conta (Minha área) para salvar. O rascunho fica guardado neste aparelho.' }; return pintar(); }
      try { await db.collection('cartola_membros').doc(E.user.uid).set({ escalacao2027: { temporada: 2027, esquema: E.esquema, atletas: E.time, capitao: E.capitao, custo: Math.round(custo() * 100) / 100, em: Date.now() } }, { merge: true });
        E.salvo = Date.now(); E.msg = { ok: 1, t: 'Escalação salva.' }; } catch (er) { E.msg = { t: er && er.code === 'permission-denied' ? 'Sem permissão para salvar. Avise a diretoria.' : 'Não deu certo agora. Tente de novo.' }; }
      return pintar();
    }
  });
  alvo.addEventListener('change', e => {
    if (!naAba()) return;
    if (e.target.id === 'fxEsq') { ajustaEsquema(e.target.value); E.slot = null; rascunho(); pintar(); }
    else if (e.target.id === 'fxRod') { E.simR = +e.target.value; }
    else if (e.target.id === 'fxClube') { E.filtro.clube = e.target.value; pintar(); }
    else if (e.target.id === 'fxOrdem') { E.filtro.ordem = e.target.value; pintar(); }
  });
  alvo.addEventListener('input', e => { if (naAba() && e.target.id === 'fxBusca') { E.filtro.busca = e.target.value; pintar('fxBusca'); } });
});
