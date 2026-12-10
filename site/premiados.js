// Premiados: galeria de troféus desenhados para cada prêmio e cerimônia de premiação animada, na aba Prêmios.
(window.OSB_EXTRAS = window.OSB_EXTRAS || []).push(function (o) {
  const { D, T, ULT, MESES, esc, brl, fmt, ordenar, geral, mitada, TELAS, alvo } = o;
  const porNome = new Map(T.map(t => [t.n, t])), calmo = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  let P = null;
  fetch('dados/premios2026.json', { cache: 'no-cache' }).then(r => r.json()).then(j => { P = j; if (location.hash.slice(1) === 'premios') alvo.innerHTML = TELAS.premios(); }).catch(() => {});

  // ---------- Desenhos ----------
  const DEFS = '<defs><linearGradient id="tOuro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a3"/><stop offset=".45" stop-color="#e8b23a"/><stop offset="1" stop-color="#9c6a12"/></linearGradient>' +
    '<linearGradient id="tPrata" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c3c9d1"/><stop offset="1" stop-color="#7d8792"/></linearGradient>' +
    '<linearGradient id="tBronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6c9a0"/><stop offset=".5" stop-color="#c57f45"/><stop offset="1" stop-color="#7a4318"/></linearGradient>' +
    '<linearGradient id="tAzul" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#1b5fa8"/></linearGradient></defs>';
  const estrela = (cx, cy, r, cor) => { let p = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .42 : r; p += (cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1) + ' '; } return '<polygon points="' + p + '" fill="' + cor + '"/>'; };
  const letra = (t, y, tam, cor) => '<text x="60" y="' + y + '" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,Arial,sans-serif" font-weight="800" font-size="' + tam + '" fill="' + (cor || '#4a1014') + '">' + t + '</text>';
  const pe = g => '<rect x="54" y="78" width="12" height="20" fill="url(#' + g + ')"/><path d="M38 98h44l6 15H32z" fill="url(#' + g + ')"/><rect x="26" y="112" width="68" height="13" rx="3" fill="#2a0a0d"/>';
  const brilho = '<path d="M43 28c0 17 2 29 8 39" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>';
  const taca = (g, miolo, alcas) => (alcas === false ? '' : '<path d="M35 28H19c0 22 9 31 22 33M85 28h16c0 22-9 31-22 33" fill="none" stroke="url(#' + g + ')" stroke-width="7" stroke-linecap="round"/>') +
    '<path d="M33 20h54v28c0 20-12 33-27 33S33 68 33 48z" fill="url(#' + g + ')"/>' + brilho + pe(g) + (miolo || '');
  const medalha = (g, miolo) => '<path d="M38 6l14 40h-16L24 6zM82 6L68 46h16L96 6z" fill="#7a0c12"/><path d="M52 6l8 22 8-22z" fill="#c9a227"/><circle cx="60" cy="82" r="38" fill="url(#' + g + ')"/><circle cx="60" cy="82" r="30" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/>' + miolo;
  const ART = {
    liga: () => taca('tOuro', estrela(60, 46, 17, '#7a0c12')) + estrela(60, 8, 9, '#ffd76a'),
    liberta: () => '<circle cx="60" cy="13" r="11" fill="#fff" stroke="#2a0a0d" stroke-width="2"/>' + estrela(60, 13, 6, '#2a0a0d') + '<path d="M40 26h40v30c0 16-9 25-20 25s-20-9-20-25z" fill="url(#tOuro)"/><path d="M40 34H26c0 18 7 26 17 28M80 34h14c0 18-7 26-17 28" fill="none" stroke="url(#tOuro)" stroke-width="6" stroke-linecap="round"/>' + brilho + pe('tOuro') + letra('L', 62, 30),
    sula: () => '<path d="M22 28h76c0 28-17 46-38 46S22 56 22 28z" fill="url(#tPrata)"/><path d="M32 34c2 14 8 24 17 30" stroke="#fff" stroke-opacity=".7" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="55" y="72" width="10" height="26" fill="url(#tPrata)"/><path d="M38 98h44l6 15H32z" fill="url(#tPrata)"/><rect x="26" y="112" width="68" height="13" rx="3" fill="#2a0a0d"/>' + letra('S', 60, 30, '#35404b'),
    copinha: n => '<g transform="translate(12 22) scale(.8)">' + taca('tOuro', letra(n, 60, 34)) + '</g>' + estrela(22, 26, 7, '#ffd76a') + estrela(98, 26, 7, '#ffd76a'),
    super: () => '<path d="M60 8l42 14v34c0 30-18 50-42 62C36 106 18 86 18 56V22z" fill="url(#tOuro)"/><path d="M60 20l31 10v26c0 23-13 38-31 48-18-10-31-25-31-48V30z" fill="#7a0c12"/>' + estrela(60, 60, 24, '#ffd76a'),
    recopa: () => taca('tPrata', '<path d="M22 44h76l-8 9 8 9H22l8-9z" fill="#7a0c12"/>' + letra('RECOPA', 59, 13, '#fff')),
    mundial: () => '<circle cx="60" cy="46" r="36" fill="url(#tAzul)"/><path d="M24 46h72M60 10v72M60 10c-20 12-20 60 0 72M60 10c20 12 20 60 0 72M30 26c18 8 42 8 60 0M30 66c18-8 42-8 60 0" fill="none" stroke="#ffe9a3" stroke-width="2.5"/><circle cx="60" cy="46" r="36" fill="none" stroke="url(#tOuro)" stroke-width="5"/>' + pe('tOuro'),
    serieb: () => taca('tBronze', letra('B', 62, 40, '#fff')),
    turno: n => medalha('tOuro', letra(n, 84, 30) + letra('TURNO', 102, 13)),
    mitada: () => medalha('tOuro', '<path d="M66 54L44 86h14l-6 26 24-34H62z" fill="#7a0c12"/>'),
    mes: m => medalha('tPrata', letra(m, 92, 26, '#35404b')),
    pos: (n, g) => medalha(g, letra(n, 96, 40, g === 'tPrata' ? '#35404b' : '#4a1014'))
  };
  const svg = (p, extra) => '<svg viewBox="0 0 120 130" ' + (extra || '') + ' aria-hidden="true">' + DEFS + ART[p.arte].apply(null, p.args || []) + '</svg>';

  // ---------- Quem ganhou o quê ----------
  function premiados() {
    if (!P) return [];
    const L = [], fim = ULT >= 38, add = (comp, pos, valor, nome, arte, args, peso) => L.push({ comp, pos, valor, nome, arte, args, peso: peso || valor });
    const metal = i => i === 1 ? 'tPrata' : i === 2 ? 'tBronze' : 'tOuro';
    if (fim) P.liga.forEach((v, i) => i ? add('Liga', (i + 1) + 'º lugar', v, geral[i].t.n, 'pos', [(i + 1) + 'º', metal(i)]) : add('Liga', 'Campeão', v, geral[0].t.n, 'liga', [], 1e6));
    const porMes = {}, total = {}; for (let r = 1; r <= ULT; r++) (porMes[D.mes[r]] = porMes[D.mes[r]] || []).push(r); for (const r in D.mes) total[D.mes[r]] = (total[D.mes[r]] || 0) + 1;
    Object.keys(total).map(Number).filter(m => total[m] > 1 && porMes[m] && porMes[m].length === total[m]).forEach(m => add('Ganhador do mês', MESES[m], P.mes, ordenar(0, 0, t => porMes[m].reduce((s, r) => s + (t.p[r - 1] || 0), 0))[0].t.n, 'mes', [String(MESES[m]).slice(0, 3).toUpperCase()], P.mes - 1));
    if (ULT >= 19) add('Campeão do turno', '1º turno', P.turno, ordenar(1, 19)[0].t.n, 'turno', ['1º']);
    if (fim) { add('Campeão do turno', '2º turno', P.turno, ordenar(20, 38)[0].t.n, 'turno', ['2º']); const m = mitada(); add('Mitada do ano', fmt(m.v) + ' pontos na rodada ' + m.r, P.mitada, m.t.n, 'mitada', [], P.mitada + 1); }
    const tipo = c => /Liberta/.test(c) ? ['liberta'] : /Sul/.test(c) ? ['sula'] : /1ª Cop/.test(c) ? ['copinha', ['1']] : /2ª Cop/.test(c) ? ['copinha', ['2']] : /Super/.test(c) ? ['super'] : /Recopa/.test(c) ? ['recopa'] : /Mundial/.test(c) ? ['mundial'] : ['serieb'];
    P.copas.forEach(([c, pos, v]) => { const q = P.definidos[c + ' · ' + pos]; if (!q) return; const n = pos === 'Vice' ? 1 : /^3/.test(pos) ? 2 : /^4/.test(pos) ? 3 : 0, a = tipo(c);
      if (n) add(c, pos, v, q, 'pos', [(n + 1) + 'º', metal(n)]); else add(c, 'Campeão', v, q, a[0], a[1] || [], v + 5e4); });
    (P.brindes || []).forEach(b => { add(b[0], b[1], 0, b[2], 'serieb', [], 4e4); L[L.length - 1].brinde = b[3]; });
    return L;
  }
  const premio = p => p.brinde || brl(p.valor);
  // Ordem: Liga, depois cada copa (campeão, vice, 3º, 4º), turnos e mitada, e os meses no calendário. A cerimônia faz o caminho inverso e termina no campeão da liga.
  const COPAS = ['Mundial', 'Libertadores', 'Sul-Americana', '1ª Copinha', '2ª Copinha', 'Supercopa', 'Recopa', 'Série B'], GRUPOS = ['Liga', 'Copas', 'Turnos e mitada', 'Ganhadores do mês'];
  const chave = (p, i) => { const g = p.comp === 'Liga' ? 0 : p.arte === 'mes' ? 3 : p.arte === 'turno' || p.arte === 'mitada' ? 2 : 1, lugar = p.pos === 'Campeão' ? 0 : p.pos === 'Vice' ? 1 : (parseInt(p.pos, 10) || 1) - 1;
    return { p, i, g, c: g === 1 ? COPAS.findIndex(x => p.comp.indexOf(x) === 0) : 0, l: g < 2 ? lugar : i }; };
  const ordenados = () => premiados().map(chave).sort((a, b) => a.g - b.g || a.c - b.c || a.l - b.l);

  const css = document.createElement('style');
  css.textContent = '.galeria{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}.premiado{background:var(--papel);border:1px solid var(--linha);border-radius:8px;padding:12px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center;min-width:0;cursor:pointer;font:inherit;color:inherit}' +
    '.premiado svg{width:84px;height:91px;animation:flutua 3.4s ease-in-out infinite}.premiado:nth-child(3n) svg{animation-delay:-1.1s}.premiado:nth-child(3n+1) svg{animation-delay:-2.2s}.premiado:hover svg{animation:treme .5s}.premiado .comp{font-family:var(--display);font-weight:600;font-size:.8rem;letter-spacing:.07em;text-transform:uppercase;color:var(--tinta-suave)}' +
    '.premiado b{overflow-wrap:anywhere;line-height:1.2}.premiado .val{font-family:var(--display);font-weight:700;color:var(--ouro)}.premiado.topo{grid-column:span 2;background:var(--campo);color:var(--sobre-campo);border:0;padding:18px 12px}.premiado.topo svg{width:130px;height:141px}.premiado.topo .comp{color:var(--dourado)}.premiado.topo b{font-family:var(--display);font-size:1.7rem;text-transform:uppercase}.premiado.topo .val{color:var(--dourado);font-size:1.2rem}' +
    '@keyframes flutua{50%{transform:translateY(-5px) rotate(-2deg)}}@keyframes treme{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}' +
    '.cer{position:fixed;inset:0;z-index:60;background:radial-gradient(circle at 50% 35%,#8a1017,#2a0508 70%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:20px;text-align:center}.cer canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
    '.cer .comp{font-family:var(--display);font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#ffd76a;font-size:1.15rem;animation:surge .5s both}.cer .rufar{font-size:.95rem;opacity:.8;animation:surge .5s .25s both}.cer .palco{display:flex;flex-direction:column;align-items:center;gap:6px;animation:cai .7s 1.2s cubic-bezier(.2,1.5,.4,1) both}' +
    '.cer .palco svg{width:min(46vw,210px);height:auto;filter:drop-shadow(0 10px 18px rgba(0,0,0,.5))}.cer .palco img{width:54px;height:54px;object-fit:contain}.cer .nome{font-family:var(--display);font-weight:800;font-size:clamp(1.8rem,7vw,3.2rem);line-height:1.05;text-transform:uppercase;overflow-wrap:anywhere;max-width:92vw}.cer .val{font-family:var(--display);font-weight:700;font-size:1.5rem;color:#ffd76a}' +
    '.cer .barra{position:absolute;left:0;right:0;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap}.cer button{font-family:var(--display);font-weight:600;font-size:1rem;letter-spacing:.06em;text-transform:uppercase;background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:6px;padding:8px 14px;cursor:pointer}.cer .conta{font-variant-numeric:tabular-nums;opacity:.8;min-width:5em}' +
    '@keyframes surge{from{opacity:0;transform:translateY(10px)}}@keyframes cai{from{opacity:0;transform:translateY(-60px) scale(.5)}}@media (prefers-reduced-motion:reduce){.premiado svg,.cer .comp,.cer .rufar,.cer .palco{animation:none}}';
  document.head.appendChild(css);

  const base = TELAS.premios;
  TELAS.premios = function () {
    const L = premiados(); if (!L.length) return base.apply(this, arguments);
    const ord = ordenados(), cartao = ({ p, i, g, l }) => '<button type="button" class="premiado' + (g === 0 && l === 0 ? ' topo' : '') + '" data-card="' + i + '" aria-label="Baixar o card de ' + esc(p.nome) + ', ' + esc(p.comp) + '">' + svg(p) + '<span class="comp">' + esc(g === 3 ? p.pos : p.comp) + (p.arte === 'turno' || (g < 2 && p.pos !== 'Campeão') ? ' · ' + esc(p.pos) : g === 1 ? ' · Campeão' : '') + '</span><b>' + esc(p.nome) + '</b><span class="val">' + esc(premio(p)) + '</span></button>';
    return '<div class="bloco"><h2>Galeria dos premiados de ' + D.temporada + '</h2><p class="nota">Um troféu para cada prêmio do ano. Toque num troféu para baixar o card do premiado e mandar no grupo.</p>' +
      '<div class="controles"><button class="acao" type="button" id="cerAbre">Assistir à cerimônia de premiação</button></div>' +
      GRUPOS.map((n, g) => { const l = ord.filter(x => x.g === g); return l.length ? '<h3>' + n + '</h3><div class="galeria">' + l.map(cartao).join('') + '</div>' : ''; }).join('') + '</div>' + base.apply(this, arguments);
  };

  // ---------- Card em imagem ----------
  function baixarCard(p) {
    const x = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), tam = Math.max(54, Math.min(120, Math.floor(1500 / Math.max(8, p.nome.length))));
    const t = (s, y, f, cor, peso) => '<text x="540" y="' + y + '" text-anchor="middle" font-family="Arial Narrow,Arial,sans-serif" font-weight="' + (peso || 700) + '" font-size="' + f + '" fill="' + cor + '">' + x(s) + '</text>';
    const s = '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><defs><radialGradient id="f" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="#8a1017"/><stop offset="1" stop-color="#2a0508"/></radialGradient></defs><rect width="1080" height="1350" fill="url(#f)"/><rect x="36" y="36" width="1008" height="1278" rx="28" fill="none" stroke="#e8b23a" stroke-width="6"/>' +
      t('OSBARTIRA · ' + D.temporada, 150, 54, '#ffd76a') + t((p.comp + (p.arte !== 'mitada' ? ' · ' + p.pos : '')).toUpperCase(), 232, 46, '#ffffff', 400) + svg(p, 'x="240" y="290" width="600" height="650"') +
      t(p.nome.toUpperCase(), 1080, tam, '#ffffff', 800) + t(premio(p), 1180, 64, '#ffd76a') + t('osbartira.com.br', 1262, 36, '#ffffff', 400) + '</svg>';
    const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; c.getContext('2d').drawImage(img, 0, 0); c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'premiado-' + p.nome.replace(/[^\wÀ-ú]+/g, '-').toLowerCase() + '.png'; a.click(); }, 'image/png'); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }

  // ---------- Cerimônia ----------
  function cerimonia() {
    const L = ordenados().sort((a, b) => b.g - a.g || b.c - a.c || (a.g < 2 ? b.l - a.l : a.l - b.l)).map(x => x.p); if (!L.length) return;
    const el = document.createElement('div'); el.className = 'cer'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Cerimônia de premiação');
    el.innerHTML = '<canvas></canvas><div id="cerPalco" aria-live="polite"></div><div class="barra"><button type="button" data-c="-1">Anterior</button><span class="conta"></span><button type="button" data-c="1">Próximo</button><button type="button" data-c="p">Pausar</button><button type="button" data-c="x">Fechar</button></div>';
    document.body.appendChild(el);
    const cv = el.querySelector('canvas'), cx = cv.getContext('2d'), palco = el.querySelector('#cerPalco'), conta = el.querySelector('.conta'), CORES = ['#ffd76a', '#ffffff', '#e8b23a', '#ff6b6b', '#8fd0ff'];
    let i = -1, relogio = null, estouro = null, pausa = false, vivo = true, pecas = [];
    const medir = () => { cv.width = el.clientWidth; cv.height = el.clientHeight; }; medir(); window.addEventListener('resize', medir);
    const confete = n => { if (calmo) return; for (let k = 0; k < n; k++) pecas.push({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .3, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4, g: Math.random() * 6.3, vg: (Math.random() - .5) * .3, t: 6 + Math.random() * 7, c: CORES[k % CORES.length] }); };
    (function quadro() { if (!vivo) return; cx.clearRect(0, 0, cv.width, cv.height); pecas = pecas.filter(q => q.y < cv.height + 30);
      pecas.forEach(q => { q.x += q.vx; q.y += q.vy; q.g += q.vg; cx.save(); cx.translate(q.x, q.y); cx.rotate(q.g); cx.fillStyle = q.c; cx.fillRect(-q.t / 2, -q.t / 4, q.t, q.t / 2); cx.restore(); }); requestAnimationFrame(quadro); })();
    function mostra(k) {
      i = Math.max(0, Math.min(L.length - 1, k)); clearTimeout(relogio); clearTimeout(estouro); const p = L[i], t = porNome.get(p.nome), ultimo = i === L.length - 1;
      palco.innerHTML = '<p class="comp">' + esc(p.comp) + (p.pos !== 'Campeão' ? ' · ' + esc(p.pos) : '') + '</p><p class="rufar">' + (ultimo ? 'E o grande campeão da Osbartira ' + D.temporada + ' é…' : 'E o prêmio vai para…') + '</p><div class="palco">' + svg(p) + (t && t.e ? '<img src="' + esc(t.e) + '" alt="">' : '') + '<span class="nome">' + esc(p.nome) + '</span><span class="val">' + esc(premio(p)) + '</span></div>';
      conta.textContent = (i + 1) + ' de ' + L.length; estouro = setTimeout(() => confete(ultimo ? 260 : 70), calmo ? 0 : 1250);
      if (!pausa && !ultimo) relogio = setTimeout(() => mostra(i + 1), 4600);
    }
    function fecha() { vivo = false; clearTimeout(relogio); clearTimeout(estouro); window.removeEventListener('resize', medir); document.removeEventListener('keydown', tecla); el.remove(); }
    function tecla(e) { if (e.key === 'Escape') fecha(); else if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); mostra(i + 1); } else if (e.key === 'ArrowLeft') mostra(i - 1); }
    document.addEventListener('keydown', tecla);
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const c = b.dataset.c;
      if (c === 'x') fecha(); else if (c === 'p') { pausa = !pausa; b.textContent = pausa ? 'Continuar' : 'Pausar'; if (pausa) clearTimeout(relogio); else mostra(i + 1); } else mostra(i + +c); });
    mostra(0); el.querySelector('[data-c="x"]').focus();
  }
  alvo.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'cerAbre') cerimonia(); else if (b.dataset.card != null && b.classList.contains('premiado')) { const p = premiados()[+b.dataset.card]; if (p) baixarCard(p); } });
});
