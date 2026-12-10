// Extras 1: navegação de aplicativo, escudos, pódio, corrida, relógio do mercado, simulador, selos e card em imagem.
(window.OSB_EXTRAS = window.OSB_EXTRAS || []).push(function (o) {
  const { D, T, ULT, MESES, esc, fmt, soma, ordenar, geral, posGeral, ABAS, TELAS, alvo } = o;
  const cfg = window.OSB_CONFIG || {}, porId = new Map(T.map(t => [String(t.id), t]));
  const pt = (t, r) => t.p[r - 1] || 0, hashAtual = () => (TELAS[location.hash.slice(1)] ? location.hash.slice(1) : 'inicio');
  const escudo = (t, cls) => t && t.e ? '<img class="' + (cls || 'esc-t') + '" src="' + esc(t.e) + '" alt="" loading="lazy" onerror="this.remove()">' : '';

  // --- instalar como aplicativo
  const man = document.createElement('link'); man.rel = 'manifest'; man.href = 'manifest.json'; document.head.appendChild(man);

  // --- barra inferior (celular) e deslizar entre abas
  const IC = { inicio: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', 'ao-vivo': '<circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>', classificacao: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', resenha: '<path d="M4 5h16v11H9l-5 4z"/>', 'minha-area': '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>' };
  const NOMES = { inicio: 'Início', 'ao-vivo': 'Ao vivo', classificacao: 'Tabela', resenha: 'Resenha', 'minha-area': 'Conta' };
  const barra = document.createElement('nav'); barra.className = 'barra-inf'; barra.setAttribute('aria-label', 'Atalhos');
  barra.innerHTML = Object.keys(IC).map(h => '<a href="#' + h + '" data-b="' + h + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + IC[h] + '</svg>' + NOMES[h] + '</a>').join('');
  document.body.appendChild(barra);
  const marcaBarra = () => barra.querySelectorAll('a').forEach(a => a.dataset.b === hashAtual() ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  let tx = 0, ty = 0, tOk = false;
  alvo.addEventListener('touchstart', e => { const t = e.touches[0]; tOk = e.touches.length === 1 && !e.target.closest('.rolagem,.corrida,input,select,textarea,canvas,svg,.podio'); tx = t.clientX; ty = t.clientY; }, { passive: true });
  alvo.addEventListener('touchend', e => {
    if (!tOk) return; const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
    if (Math.abs(dx) < 80 || Math.abs(dy) > 50) return;
    const i = ABAS.findIndex(a => a[0] === hashAtual()), j = i + (dx < 0 ? 1 : -1);
    if (ABAS[j]) location.hash = ABAS[j][0];
  }, { passive: true });

  // --- números auxiliares (uma vez)
  const acum = T.map(t => { let s = 0; return t.p.slice(0, ULT).map(v => (s += v || 0)); });
  const lideres = [], mitos = [], lanternas = [];
  for (let r = 1; r <= ULT; r++) {
    let li = 0; acum.forEach((a, i) => { if (a[r - 1] > acum[li][r - 1]) li = i; }); lideres.push(T[li].id);
    const jog = T.filter(t => t.p[r - 1] != null).sort((a, b) => pt(b, r) - pt(a, r));
    if (jog.length) { mitos.push(jog[0].id); lanternas.push(jog[jog.length - 1].id); }
  }
  const porMes = {}, totalMes = {}; for (let r = 1; r <= ULT; r++) (porMes[D.mes[r]] = porMes[D.mes[r]] || []).push(r);
  for (const r in D.mes) totalMes[D.mes[r]] = (totalMes[D.mes[r]] || 0) + 1;
  const campMes = Object.keys(porMes).filter(m => totalMes[m] > 1 && porMes[m].length === totalMes[m]).map(m => [m, ordenar(0, 0, t => porMes[m].reduce((s, r) => s + pt(t, r), 0))[0].t.id]);
  const conta = (lista, id) => lista.filter(x => x === id).length, vezes = n => n + (n > 1 ? ' vezes' : ' vez');
  function selos(t) {
    const S = [], add = (txt, zo) => S.push('<span class="pilula' + (zo ? ' zo' : '') + '">' + esc(txt) + '</span>');
    const meses = campMes.filter(x => x[1] === t.id).map(x => MESES[x[0]]); if (meses.length) add('Campeão de ' + meses.join(', '));
    const nl = conta(lideres, t.id); if (nl) add('Líder por ' + nl + ' rodada' + (nl > 1 ? 's' : ''));
    const nm = conta(mitos, t.id); if (nm) add('Mito da rodada ' + vezes(nm));
    const n100 = t.p.slice(0, ULT).filter(v => v >= 100).length; if (n100) add('Passou de 100 pontos ' + vezes(n100));
    let top10 = 0; for (let r = 1; r <= ULT; r++) if (T.filter(x => pt(x, r) > pt(t, r)).length < 10) top10++;
    if (top10 >= 5) add('Top 10 em ' + top10 + ' rodadas');
    if (t.p.slice(0, ULT).every(v => v != null)) add('Escalou em todas');
    const nla = conta(lanternas, t.id); if (nla) add('Lanterna da rodada ' + vezes(nla), true);
    return S.join('');
  }
  const vit = (a, b) => { let n = 0; for (let r = 1; r <= ULT; r++) if (pt(a, r) > pt(b, r)) n++; return n; };

  // --- pódio e relógio do mercado na página inicial
  let fechamento = null, mercadoAberto = false;
  fetch('api/cartola/mercado/status').then(r => r.json()).then(st => { mercadoAberto = st.status_mercado === 1 && !st.game_over; fechamento = st.fechamento && st.fechamento.timestamp * 1000; window.OSB_ST = st; if (hashAtual() === 'inicio') relogio(); }).catch(() => {});
  function relogio() {
    const el = document.getElementById('relogioMercado'); if (!el) return;
    if (!mercadoAberto || !fechamento || fechamento < Date.now()) { el.parentNode.hidden = true; return; }
    const s = Math.floor((fechamento - Date.now()) / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    const txt = (d ? d + 'd ' : '') + h + 'h ' + String(m).padStart(2, '0') + 'min'; if (el.textContent !== txt) el.textContent = txt; el.parentNode.hidden = false;
  }
  setInterval(relogio, 30000);
  const inicio0 = TELAS.inicio;
  TELAS.inicio = function () {
    const p = geral.slice(0, 3), bloco = (x, cls, n) => '<div class="' + cls + '" data-ficha="' + x.t.id + '">' + escudo(x.t, 'esc-p') + '<b>' + esc(x.t.n) + '</b><span class="pts" data-sobe="' + x.v + '">' + fmt(x.v) + '</span><span class="base">' + n + 'º</span></div>';
    const podio = p.length === 3 ? '<div class="bloco"><h2>Pódio da liga</h2><div class="podio">' + bloco(p[1], 'p2', 2) + bloco(p[0], 'p1', 1) + bloco(p[2], 'p3', 3) + '</div></div>' : '';
    return podio + '<div class="bloco" hidden><h3>Mercado fecha em</h3><span class="relogio" id="relogioMercado"></span></div>' + inicio0();
  };
  function sobeNumeros() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    alvo.querySelectorAll('[data-sobe]').forEach(el => { const fim = +el.dataset.sobe, t0 = performance.now(); el.removeAttribute('data-sobe');
      const passo = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = fmt(fim * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(passo); }; requestAnimationFrame(passo); });
  }

  // --- corrida do campeonato (aba Rodadas)
  const rodadas0 = TELAS.rodadas; let crTimer = null;
  TELAS.rodadas = function (r) {
    return '<div class="bloco"><h2>Corrida do campeonato</h2><p class="nota">A disputa pela ponta, rodada a rodada. Aperte Assistir ou arraste a barra.</p>' +
      '<div class="controles"><button class="acao" type="button" id="crPlay">Assistir</button><input type="range" id="crR" min="1" max="' + ULT + '" value="' + ULT + '" aria-label="Rodada"><span class="nota" id="crLbl"></span></div>' +
      '<div class="corrida" id="crBox"></div></div>' + rodadas0(r);
  };
  function crDesenha(r) {
    const box = document.getElementById('crBox'); if (!box) return;
    const ord = T.map((t, i) => ({ t, v: acum[i][r - 1] })).sort((a, b) => b.v - a.v), max = ord[0].v || 1, pos = new Map(ord.map((x, i) => [x.t.id, i]));
    T.forEach((t, i) => {
      const p = pos.get(t.id); let el = box.querySelector('[data-cr="' + t.id + '"]');
      if (p >= 12 && !el) return;
      if (!el) { el = document.createElement('div'); el.className = 'cr' + (t.id == o.meuTime ? ' eu' : ''); el.dataset.cr = t.id; el.innerHTML = '<span>' + esc(t.n) + '</span><i></i><em></em>'; el.style.transform = 'translateY(' + 12 * 33 + 'px)'; box.appendChild(el); el.getBoundingClientRect(); }
      el.style.transform = 'translateY(' + Math.min(p, 12) * 33 + 'px)'; el.style.opacity = p < 12 ? 1 : 0;
      el.querySelector('i').style.width = (acum[i][r - 1] / max * 44) + '%'; el.querySelector('em').textContent = fmt(acum[i][r - 1]);
    });
    const lbl = document.getElementById('crLbl'); if (lbl) lbl.textContent = 'Rodada ' + r + ' de ' + ULT;
  }
  function crParar() { clearInterval(crTimer); crTimer = null; const b = document.getElementById('crPlay'); if (b) b.textContent = 'Assistir'; }

  // --- simulador (aba Classificação)
  const class0 = TELAS.classificacao;
  TELAS.classificacao = function () {
    if (ULT >= 38) return class0();
    const ops = [...T].sort((a, b) => a.n.localeCompare(b.n, 'pt-BR')).map(t => '<option value="' + t.id + '"' + (t.id == o.meuTime ? ' selected' : '') + '>' + esc(t.n) + '</option>').join('');
    return '<div class="bloco"><h2>Simulador</h2><p class="nota">E se o seu time fizer tantos pontos na rodada ' + (ULT + 1) + '? Os outros times entram com a média deles no ano.</p>' +
      '<div class="controles"><select id="simT" aria-label="Time">' + ops + '</select><input class="num" id="simP" type="number" inputmode="decimal" min="0" max="250" step="1" value="90" aria-label="Pontos"><span id="simOut" role="status"></span></div></div>' + class0();
  };
  function simular() {
    const out = document.getElementById('simOut'); if (!out) return;
    const t = porId.get(document.getElementById('simT').value), pts = Math.max(0, +document.getElementById('simP').value || 0); if (!t) return;
    const proj = T.map(x => ({ x, v: soma(x, 1, ULT) + (x === t ? pts : soma(x, 1, ULT) / ULT) })).sort((a, b) => b.v - a.v), nova = proj.findIndex(p => p.x === t) + 1, hoje = posGeral.get(t.id);
    out.innerHTML = 'Com ' + fmt(pts) + ' pontos, <b>' + esc(t.n) + '</b> ' + (nova === hoje ? 'continua em ' + hoje + 'º' : 'iria de ' + hoje + 'º para <b>' + nova + 'º</b>') + '.';
  }

  // --- perfil dentro da ficha do time: selos, freguês e carrasco
  function perfilExtra(id) {
    const t = porId.get(String(id)); if (!t) return '';
    const firmes = T.filter(x => x !== t && x.p.slice(0, ULT).every(v => v != null)).map(x => ({ x, v: vit(t, x), d: vit(x, t) }));
    const fr = [...firmes].sort((a, b) => b.v - a.v)[0], ca = [...firmes].sort((a, b) => b.d - a.d)[0], s = selos(t);
    return '<div class="perfil-x bloco">' + (s ? '<div class="selos">' + s + '</div>' : '') +
      (fr && ca ? '<p class="nota">Freguês: <b>' + esc(fr.x.n) + '</b> (' + fr.v + ' de ' + ULT + ' rodadas na frente). Carrasco: <b>' + esc(ca.x.n) + '</b> (' + ca.d + ' de ' + ULT + ').</p>' : '') + '</div>';
  }

  // --- card do troféu em imagem
  const logo = new Image(); logo.src = 'img/logo.png';
  function quebra(ctx, texto, larg) { const out = []; let lin = ''; texto.split(/\s+/).forEach(p => { const t = lin ? lin + ' ' + p : p; if (ctx.measureText(t).width > larg && lin) { out.push(lin); lin = p; } else lin = t; }); if (lin) out.push(lin); return out; }
  async function cardImagem(titulo, quem, texto) {
    try { await document.fonts.ready; } catch (e) {}
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1080; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#7d0a0e'); g.addColorStop(1, '#3d0407'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
    x.strokeStyle = '#f7c531'; x.lineWidth = 6; x.strokeRect(36, 36, 1008, 1008);
    if (logo.complete && logo.naturalWidth) { const h = 420, w = h * logo.naturalWidth / logo.naturalHeight; x.drawImage(logo, 540 - w / 2, 10, w, h); }
    x.textAlign = 'center'; x.fillStyle = '#f7c531'; x.font = '700 58px "Barlow Condensed", Arial Narrow, sans-serif'; x.fillText(titulo.toUpperCase(), 540, 430);
    x.fillStyle = '#fff6e6'; let tam = 104; do { x.font = '800 ' + tam + 'px "Barlow Condensed", Arial Narrow, sans-serif'; tam -= 6; } while (x.measureText(quem.toUpperCase()).width > 940 && tam > 40);
    x.fillText(quem.toUpperCase(), 540, 560);
    x.font = '500 44px "Barlow", Arial, sans-serif'; quebra(x, texto, 880).slice(0, 5).forEach((l, i) => x.fillText(l, 540, 660 + i * 60));
    x.fillStyle = '#f7c531'; x.font = '600 40px "Barlow Condensed", Arial Narrow, sans-serif'; x.fillText('OSBARTIRA.COM.BR' + (cfg.instagram ? '  ·  @' + String(cfg.instagram).toUpperCase() : ''), 540, 1000);
    const blob = await new Promise(r => c.toBlob(r, 'image/png')), arq = new File([blob], 'osbartira-trofeu.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [arq] })) { try { await navigator.share({ files: [arq], title: titulo }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = arq.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  // --- decora o que as outras telas desenham
  function decorar() {
    alvo.querySelectorAll('tr[data-id] td.time:not([data-e]), tr[data-esc] td.time:not([data-e])').forEach(td => { td.dataset.e = 1; const tr = td.parentNode, t = porId.get(tr.dataset.id || tr.dataset.esc); if (t && t.e) td.insertAdjacentHTML('afterbegin', escudo(t)); });
    const sel = document.getElementById('cmpSel'), ficha = document.querySelector('#ficha .ficha');
    if (sel && ficha && !ficha.querySelector('.perfil-x')) sel.closest('.controles').insertAdjacentHTML('beforebegin', perfilExtra(sel.dataset.base));
    alvo.querySelectorAll('.ideia [data-copia]:not([data-ok])').forEach(b => { b.dataset.ok = 1; b.insertAdjacentHTML('afterend', '<button class="liso" type="button" data-card="1">Baixar imagem do troféu</button>'); });
    if (document.getElementById('crBox') && !document.querySelector('#crBox .cr')) crDesenha(ULT);
    if (document.getElementById('simOut') && !document.getElementById('simOut').textContent) simular();
    if (document.getElementById('relogioMercado')) relogio();
    sobeNumeros();
  }
  let pend = false; new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; decorar(); }); }).observe(alvo, { childList: true, subtree: true });
  window.addEventListener('hashchange', () => { crParar(); marcaBarra(); }); setTimeout(marcaBarra, 0);

  alvo.addEventListener('click', e => {
    const f = e.target.closest('[data-ficha]'); if (f) { location.hash = 'classificacao'; setTimeout(() => { const tr = alvo.querySelector('#tabGeral tr[data-id="' + f.dataset.ficha + '"]'); if (tr) tr.click(); }, 60); return; }
    if (e.target.id === 'crPlay') {
      if (crTimer) return crParar();
      const sl = document.getElementById('crR'); let r = 1; sl.value = 1; crDesenha(1); e.target.textContent = 'Pausar';
      crTimer = setInterval(() => { r++; if (r > ULT || !document.getElementById('crBox')) return crParar(); sl.value = r; crDesenha(r); }, 650); return;
    }
    if (e.target.dataset && e.target.dataset.card) { const c = e.target.closest('.ideia'); cardImagem(c.querySelector('.etq').textContent, c.querySelector('h3').textContent, c.querySelector('p').textContent); }
  });
  alvo.addEventListener('input', e => { if (e.target.id === 'crR') { crParar(); crDesenha(+e.target.value); } if (e.target.id === 'simP') simular(); });
  alvo.addEventListener('change', e => { if (e.target.id === 'simT') simular(); });
});
