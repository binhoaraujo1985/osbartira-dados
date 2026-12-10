// Torneios (sorteio automático de chaves e grupos, com placar pela pontuação do Cartola) e Documentos da liga.
(window.OSB_EXTRAS = window.OSB_EXTRAS || []).push(function (o) {
  const { T, ULT, esc, fmt, geral, ABAS, TELAS, alvo } = o;
  const ok = window.firebase && firebase.apps && firebase.apps.length, auth = ok ? firebase.auth() : null, db = ok ? firebase.firestore() : null;
  const porId = new Map(T.map(t => [String(t.id), t])), porNome = new Map(T.map(t => [t.n.trim().toLowerCase(), t]));
  const E = { user: null, admin: false, tor: null, docs: null, falha: {}, msg: null, novo: null, conf: {}, aberto: {}, arq: {}, edit: null };
  const CATS = ['Regulamento', 'Torneios', 'Financeiro', 'Outros'], LIMITE = 700 * 1024;
  const aba = () => location.hash.slice(1).split('/')[0];
  const pintar = () => { const a = aba(); if (a === 'competicoes' || a === 'documentos') alvo.innerHTML = TELAS[a](); };
  const erro = e => (e && e.code === 'permission-denied') ? 'Sem permissão. As regras do banco precisam ser atualizadas pela diretoria.' : (e && e.amigavel) || 'Não deu certo agora. Tente de novo em instantes.';
  const data = ms => new Date(ms).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  const col = q => db.collection(q === 'tor' ? 'cartola_torneios' : 'cartola_documentos');

  const css = document.createElement('style');
  css.textContent = '.chave{display:flex;gap:14px;overflow-x:auto;padding-bottom:6px}.chave .fase{flex:0 0 210px;display:flex;flex-direction:column;gap:8px;justify-content:space-around}.chave h4{font-family:var(--display);font-size:.85rem;letter-spacing:.07em;text-transform:uppercase;color:var(--tinta-suave);margin:0}' +
    '.jogo{background:var(--papel);border:1px solid var(--linha);border-radius:6px;padding:6px 9px;display:flex;flex-direction:column;gap:2px;font-size:.9rem}.jogo span{display:flex;justify-content:space-between;gap:8px}.jogo span i{font-style:normal;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.jogo span em{font-style:normal;font-variant-numeric:tabular-nums;color:var(--tinta-suave)}' +
    '.jogo .v i{font-weight:700}.jogo .v em{color:var(--ouro);font-weight:700}.jogo .pend i{color:var(--tinta-suave)}.grupos{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.grupos .jogo b{font-family:var(--display);letter-spacing:.06em;text-transform:uppercase}' +
    '.campeao{font-family:var(--display);font-weight:700;font-size:1.15rem;color:var(--ouro)}.sai{animation:sai .5s both}@keyframes sai{from{opacity:0;transform:translateY(8px)}}@media (prefers-reduced-motion:reduce){.sai{animation:none}}' +
    'details.doc{border-bottom:1px solid var(--linha);padding:10px 0;max-width:760px}details.doc summary{cursor:pointer;font-weight:600}details.doc .corpo{padding:10px 0 4px;display:flex;flex-direction:column;gap:8px}details.doc .corpo p{max-width:70ch;overflow-wrap:anywhere}form.cartao.largo{max-width:720px}form.cartao .controles input.num{width:6em}details.adm>summary{cursor:pointer;font-weight:600;color:var(--link);margin-bottom:10px}';
  document.head.appendChild(css);

  // ---------- Sorteio: com a mesma lista e o mesmo código, o resultado é sempre o mesmo ----------
  function gerador(s) {
    let h = 1779033703 ^ s.length;
    for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    let a = Math.imul(h ^ h >>> 16, 2246822507) >>> 0;
    return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const embaralhar = (l, rnd) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function sortear(n, formato, ng, cabecas, semente) {
    const rnd = gerador(semente), idx = Array.from({ length: n }, (_, i) => i);
    if (formato === 'grupos') return cabecas ? embaralhar(idx.slice(0, ng), rnd).concat(embaralhar(idx.slice(ng), rnd)) : embaralhar(idx, rnd);
    const L = embaralhar(idx, rnd); let S = 2; while (S < n) S *= 2;
    const M = S / 2, B = S - n, folga = new Set(), res = Array(S).fill(-1); for (let k = 0; k < B; k++) folga.add(Math.floor(k * M / B));
    for (let m = 0, p = 0; m < M; m++) { res[2 * m] = L[p++]; if (!folga.has(m)) res[2 * m + 1] = L[p++]; }
    return res;
  }
  const pts = (x, r) => { const t = x && x.id != null && porId.get(String(x.id)); return t ? (t.p[r - 1] || 0) : null; };
  const nomeFase = n => ({ 2: 'Final', 4: 'Semifinal', 8: 'Quartas de final', 16: 'Oitavas de final', 32: '16 avos de final' })[n] || 'Fase de ' + n;
  function fases(t) {
    let atual = t.res.map(i => i < 0 ? null : t.times[i]); const out = [];
    for (let f = 0; atual.length >= 2; f++) {
      const r = (t.rodadas || [])[f] || null, jogos = [], prox = [];
      for (let m = 0; m < atual.length; m += 2) {
        const a = atual[m], b = atual[m + 1], folga = f === 0 && (!a || !b); let pa = null, pb = null, v = null;
        if (folga) v = a || b;
        else if (a && b && a.n && b.n && r && r <= ULT) { pa = pts(a, r); pb = pts(b, r); if (pa != null && pb != null && pa !== pb) v = pa > pb ? a : b; }
        jogos.push({ a, b, pa, pb, v, folga }); prox.push(v || { pend: 'Vencedor do jogo ' + (m / 2 + 1) });
      }
      out.push({ nome: nomeFase(atual.length), r, jogos }); atual = prox;
    }
    return out;
  }
  function htmlChave(t, anima) {
    const fs = fases(t), fim = fs[fs.length - 1].jogos[0].v; let k = 0;
    const lado = (x, p, v, j) => x ? '<span class="' + (x.pend ? 'pend' : v && v === x ? 'v' : '') + '"><i>' + esc(x.n || x.pend) + '</i><em>' + (p != null ? fmt(p) : j.folga ? 'folga' : '') + '</em></span>' : '';
    return (fim && fim.n ? '<p class="campeao">Campeão: ' + esc(fim.n) + '</p>' : '') + '<div class="chave">' + fs.map((f, i) => '<div class="fase"><h4>' + f.nome + (f.r ? ' · rodada ' + f.r : '') + '</h4>' +
      f.jogos.map(j => '<div class="jogo' + (anima && i === 0 ? ' sai" style="animation-delay:' + (k++ * 140) + 'ms' : '') + '">' + lado(j.a, j.pa, j.v, j) + lado(j.b, j.pb, j.v, j) + '</div>').join('') + '</div>').join('') + '</div>';
  }
  function htmlGrupos(t, anima) {
    const ng = t.ng, rs = t.rodadas || [], ini = rs[0], fim = Math.min(rs[1] || rs[0] || 0, ULT), conta = ini && fim >= ini; let k = 0;
    const gs = Array.from({ length: ng }, () => []); t.res.forEach((i, p) => gs[p % ng].push(t.times[i]));
    return '<div class="grupos">' + gs.map((g, i) => {
      let l = g.map(x => { let s = null; if (conta) { s = 0; for (let r = ini; r <= fim; r++) { const v = pts(x, r); if (v == null) { s = null; break; } s += v; } } return { x, s }; });
      if (conta) l = l.sort((a, b) => (b.s || 0) - (a.s || 0));
      return '<div class="jogo"><b>Grupo ' + String.fromCharCode(65 + i) + '</b>' + l.map(y => '<span' + (anima ? ' class="sai" style="animation-delay:' + (k++ * 90) + 'ms"' : '') + '><i>' + esc(y.x.n) + '</i><em>' + (y.s != null ? fmt(y.s) : '') + '</em></span>').join('') + '</div>'; }).join('') + '</div>' +
      (conta ? '<p class="nota">Pontos somados das rodadas ' + ini + ' a ' + (rs[1] || ini) + (fim < (rs[1] || ini) ? ' (parcial, até a rodada ' + fim + ')' : '') + '.</p>' : '');
  }
  function htmlTorneio(t) {
    const anima = E.novo === t.id, c = E.conf[t.id], mata = t.formato !== 'grupos';
    return '<div class="bloco"><h2>' + esc(t.nome) + '</h2><p class="nota">' + (mata ? 'Mata-mata' : t.ng + ' grupos') + ' · ' + t.times.length + ' times · sorteado em ' + data(t.em) + (t.por ? ' por ' + esc(t.por) : '') + ' · código <b>' + esc(t.semente) + '</b> · <button class="liso" type="button" data-confere="' + esc(t.id) + '">Conferir sorteio</button></p>' +
      (c != null ? '<p class="msg ' + (c ? 'ok' : 'erro') + '" role="status">' + (c ? 'Confere: refazendo o sorteio com esta lista e este código, o resultado é exatamente este.' : 'Não confere: o resultado gravado é diferente do sorteio refeito. Avise a diretoria.') + '</p>' : '') +
      (mata ? htmlChave(t, anima) : htmlGrupos(t, anima)) +
      '<details><summary class="nota">Lista que entrou no sorteio</summary><p class="nota">' + t.times.map((x, i) => (i + 1) + '. ' + esc(x.n)).join(' · ') + '</p></details>' +
      (E.admin ? '<p class="controles"><button class="liso" type="button" data-rod="' + esc(t.id) + '">Definir rodadas</button><button class="liso" type="button" data-deltor="' + esc(t.id) + '">Apagar sorteio</button></p>' : '') + '</div>';
  }
  function htmlTorneios() {
    if (!db) return '';
    if (E.tor === null) { carregar('tor'); return '<div class="bloco"><h2>Sorteios dos torneios</h2><p class="nota">Carregando…</p></div>'; }
    const form = !E.admin ? '' : '<details class="adm"' + (E.tor.length ? '' : ' open') + '><summary>Novo sorteio (diretoria)</summary><form class="cartao largo" id="fTor" novalidate>' +
      '<label>Nome do torneio<input id="trN" maxlength="60" placeholder="Ex.: Libertadores 2027" required></label>' +
      '<label>Formato<select id="trF"><option value="mata">Mata-mata (chave)</option><option value="grupos">Grupos</option></select></label>' +
      '<label>Número de grupos (só para grupos)<input id="trG" type="number" min="2" max="16" value="4"></label>' +
      '<label><span><input id="trC" type="checkbox" style="width:auto"> Cabeças de chave: os primeiros da lista ficam um em cada grupo</span></label>' +
      '<label>Rodadas do Cartola (opcional). Mata-mata: uma por fase, ex. 30, 31, 32. Grupos: primeira e última, ex. 5, 10<input id="trR" placeholder="Pode definir depois"></label>' +
      '<div class="controles"><span class="nota">Preencher com a classificação, da posição</span><input class="num" id="trDe" type="number" min="1" value="1" aria-label="Da posição"><span class="nota">até</span><input class="num" id="trAte" type="number" min="1" value="' + T.length + '" aria-label="Até a posição"><button class="liso" type="button" id="trPre">Preencher</button></div>' +
      '<label>Participantes, um por linha<textarea class="txt" id="trL" style="min-height:160px" required></textarea></label>' +
      '<button class="acao" type="submit">Sortear e publicar</button><span class="nota">O sorteio é feito na hora, fica público com data, autor e código de conferência, e não pode ser editado depois.</span></form></details>';
    return '<div class="bloco"><h2>Sorteios dos torneios</h2><p class="nota">Os sorteios de chaves e grupos são feitos aqui, pelo site. Quando as rodadas estão definidas, o placar de cada confronto é a pontuação do time no Cartola e a chave avança sozinha.</p>' +
      (E.msg ? '<p class="msg erro" role="status">' + esc(E.msg) + '</p>' : '') + (E.falha.tor ? '<p class="nota">Área de sorteios em preparação.</p>' : !E.tor.length ? '<p class="nota">Nenhum sorteio publicado ainda.</p>' : '') + form + '</div>' + E.tor.map(htmlTorneio).join('');
  }

  // ---------- Documentos ----------
  const texto = s => String(s || '').split(/\n{2,}/).map(b => b.trim()).filter(Boolean).map(b => b.startsWith('# ') ? '<h3>' + esc(b.slice(2)) + '</h3>' : '<p>' + esc(b).replace(/\n/g, '<br>') + '</p>').join('');
  const kb = n => n >= 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  function htmlDoc(d) {
    const a = d.arquivo, url = E.arq[d.id];
    return '<details class="doc" data-doc="' + esc(d.id) + '"' + (E.aberto[d.id] ? ' open' : '') + '><summary>' + esc(d.titulo) + ' <span class="nota">· atualizado em ' + new Date(d.em).toLocaleDateString('pt-BR') + '</span></summary><div class="corpo">' + texto(d.texto) +
      '<p class="controles">' + (a ? (url ? '<a href="' + url + '" target="_blank" rel="noopener">Abrir ' + esc(a.nome) + '</a><a href="' + url + '" download="' + esc(a.nome) + '">Baixar</a>' : '<button class="acao" type="button" data-arq="' + esc(d.id) + '">Ver arquivo (' + esc(a.nome) + ', ' + kb(a.tam) + ')</button>') : '') +
      (d.link ? '<a href="' + esc(d.link) + '" target="_blank" rel="noopener">Abrir link do documento</a>' : '') + (d.texto ? '<button class="liso" type="button" data-txt="' + esc(d.id) + '">Baixar texto</button>' : '') +
      (E.admin ? '<button class="liso" type="button" data-editdoc="' + esc(d.id) + '">Editar</button><button class="liso" type="button" data-deldoc="' + esc(d.id) + '">Apagar</button>' : '') + '</p></div></details>';
  }
  TELAS.documentos = function () {
    if (!db) return '<div class="bloco"><h2>Documentos da liga</h2><p class="aviso">Os documentos ficam no site público da liga.</p></div>';
    if (E.docs === null) { carregar('docs'); return '<div class="bloco"><h2>Documentos da liga</h2><p class="nota">Carregando…</p></div>'; }
    const ed = E.edit && E.docs.find(d => d.id === E.edit), v = k => esc((ed && ed[k]) || '');
    const grupos = CATS.map(c => { const l = E.docs.filter(d => (CATS.includes(d.categoria) ? d.categoria : 'Outros') === c); return l.length ? '<div class="bloco"><h2>' + c + '</h2>' + l.map(htmlDoc).join('') + '</div>' : ''; }).join('');
    const form = !E.admin ? '' : '<form class="cartao largo" id="fDoc" novalidate><h3>' + (ed ? 'Editar documento' : 'Novo documento (diretoria)') + '</h3>' +
      '<label>Título<input id="dcT" maxlength="100" value="' + v('titulo') + '" required></label>' +
      '<label>Categoria<select id="dcC">' + CATS.map(c => '<option' + (ed && ed.categoria === c ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></label>' +
      '<label>Texto para ler no site (opcional). Linha começando com "# " vira título<textarea class="txt" id="dcX" style="min-height:180px">' + v('texto') + '</textarea></label>' +
      '<label>Link externo (opcional), por exemplo do Google Drive<input id="dcL" type="url" value="' + v('link') + '" placeholder="https://"></label>' +
      '<label>Arquivo para baixar (opcional, até 700 KB)' + (ed && ed.arquivo ? '. Atual: ' + esc(ed.arquivo.nome) + '; escolha outro só se quiser trocar' : '') + '<input id="dcA" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.txt"></label>' +
      '<div class="controles"><button class="acao" type="submit">' + (ed ? 'Salvar alterações' : 'Publicar documento') + '</button>' + (ed ? '<button class="liso" type="button" id="dcCancela">Cancelar</button>' : '') + '</div></form>';
    return '<div class="bloco"><h2>Documentos da liga</h2><p class="nota">Regulamento, formato dos torneios e comunicados oficiais, para ler aqui ou baixar.</p>' + (E.msg ? '<p class="msg erro" role="status">' + esc(E.msg) + '</p>' : '') +
      (E.falha.docs ? '<p class="nota">Área de documentos em preparação.</p>' : !E.docs.length ? '<p class="nota">Nenhum documento publicado ainda.</p>' : '') + '</div>' + grupos +
      '<div class="bloco"><h2>Como funcionam os sorteios</h2><details class="doc"><summary>Sorteio automático dos torneios</summary><div class="corpo"><p>A diretoria informa o nome do torneio, o formato (mata-mata ou grupos) e a lista de participantes. O site embaralha a lista na hora e publica o resultado na aba Competições, com data, autor e um código de conferência.</p><p>O resultado não pode ser editado. Qualquer pessoa pode clicar em "Conferir sorteio": o site refaz o sorteio com a mesma lista e o mesmo código e mostra se o resultado é igual ao publicado.</p><p>No mata-mata, quando o número de times não fecha a chave, os times sorteados primeiro folgam na primeira fase. Nos grupos, com cabeças de chave, os primeiros da lista ficam um em cada grupo e o restante é sorteado.</p><p>Com as rodadas definidas, o placar de cada confronto é a pontuação do time no Cartola naquela rodada, e quem pontua mais avança.</p></div></details></div>' + form;
  };
  const iNov = ABAS.findIndex(a => a[0] === 'novidades-2027'); ABAS.splice(iNov < 0 ? ABAS.length : iNov + 1, 0, ['documentos', 'Documentos']);
  const base = TELAS.competicoes; TELAS.competicoes = function () { return htmlTorneios() + base.apply(this, arguments); };

  async function carregar(q) {
    try { const s = await col(q).orderBy('em', 'desc').limit(80).get(); E[q] = s.docs.map(d => ({ id: d.id, ...d.data() })); E.falha[q] = false; }
    catch (e) { E[q] = []; E.falha[q] = true; }
    pintar();
  }
  if (auth) auth.onAuthStateChanged(u => { E.user = u; E.admin = false; if (u) db.collection('cartola_admins').doc(u.uid).get().then(d => { E.admin = d.exists; pintar(); }).catch(() => {}); else pintar(); });
  const tentar = async (q, f) => { try { await f(); E.msg = null; } catch (e) { E.msg = erro(e); } await carregar(q); };
  const val = id => (document.getElementById(id).value || '').trim(), ints = s => (String(s).match(/\d+/g) || []).map(Number).filter(n => n >= 1 && n <= 38);
  const meuNome = () => (E.user && (E.user.displayName || E.user.email)) || 'Diretoria';
  const falha = m => { const p = alvo.querySelector('form.largo'); if (!p) return; let s = p.querySelector('.msg'); if (!s) { s = document.createElement('p'); s.className = 'msg erro'; s.setAttribute('role', 'status'); p.appendChild(s); } s.textContent = m; };
  const lerArquivo = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = rej; r.readAsDataURL(f); });

  alvo.addEventListener('submit', e => {
    const f = e.target.id; if (!E.admin || (f !== 'fTor' && f !== 'fDoc')) return; e.preventDefault();
    if (f === 'fTor') {
      const nome = val('trN'), formato = val('trF'), ng = formato === 'grupos' ? +val('trG') : 0, cabecas = formato === 'grupos' && document.getElementById('trC').checked, vistos = new Set();
      const times = val('trL').split('\n').map(s => s.trim()).filter(s => s && !vistos.has(s.toLowerCase()) && vistos.add(s.toLowerCase())).map(n => { const t = porNome.get(n.toLowerCase()); return t ? { id: t.id, n: t.n } : { id: null, n: n.slice(0, 60) }; });
      if (!nome) return falha('Informe o nome do torneio.');
      if (times.length < 2 || times.length > 128) return falha('A lista precisa ter de 2 a 128 participantes, um por linha.');
      if (formato === 'grupos' && (!(ng >= 2 && ng <= 16) || times.length < ng * 2)) return falha('Para grupos, informe de 2 a 16 grupos e pelo menos dois times por grupo.');
      const fora = times.filter(x => x.id == null).length;
      if (!confirm('Sortear "' + nome + '" com ' + times.length + ' participantes e publicar agora? O resultado não pode ser editado depois.' + (fora ? '\n\nAtenção: ' + fora + ' nome(s) da lista não foram encontrados na liga e ficarão sem placar automático.' : ''))) return;
      const semente = Array.from(crypto.getRandomValues(new Uint8Array(5)), b => b.toString(16).padStart(2, '0')).join('');
      const doc = { nome, formato, ng, cabecas, times, semente, res: sortear(times.length, formato, ng, cabecas, semente), rodadas: ints(val('trR')), em: Date.now(), uid: E.user.uid, por: meuNome() };
      tentar('tor', async () => { const r = await col('tor').add(doc); E.novo = r.id; });
    } else {
      const arq = document.getElementById('dcA').files[0], d = { titulo: val('dcT'), categoria: val('dcC'), texto: val('dcX').slice(0, 60000), link: val('dcL'), em: Date.now(), uid: E.user.uid };
      if (!d.titulo) return falha('Informe o título do documento.');
      if (d.link && !/^https:\/\//i.test(d.link)) return falha('O link precisa começar com https://');
      if (!d.texto && !d.link && !arq && !(E.edit && (E.docs.find(x => x.id === E.edit) || {}).arquivo)) return falha('Coloque um texto, um link ou um arquivo.');
      if (arq && arq.size > LIMITE) return falha('O arquivo tem ' + kb(arq.size) + '. O limite é 700 KB; para arquivos maiores, use o link externo.');
      const id = E.edit;
      tentar('docs', async () => {
        const ref = id ? col('docs').doc(id) : col('docs').doc();
        if (arq) { d.arquivo = { nome: arq.name.slice(0, 80), tipo: arq.type || 'application/octet-stream', tam: arq.size }; await ref.collection('arquivo').doc('dados').set({ b64: await lerArquivo(arq) }); delete E.arq[ref.id]; }
        await (id ? ref.update(d) : ref.set(d)); E.edit = null; E.aberto[ref.id] = true;
      });
    }
  });
  alvo.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (b.id === 'trPre') { const de = Math.max(1, +val('trDe') || 1), ate = Math.min(geral.length, +val('trAte') || geral.length); document.getElementById('trL').value = geral.slice(de - 1, ate).map(x => x.t.n).join('\n'); }
    else if (d.confere) { const t = E.tor.find(x => x.id === d.confere); if (t) { E.conf[t.id] = JSON.stringify(sortear(t.times.length, t.formato, t.ng, t.cabecas, t.semente)) === JSON.stringify(t.res); E.novo = null; pintar(); } }
    else if (d.rod && E.admin) { const t = E.tor.find(x => x.id === d.rod), r = t && prompt(t.formato === 'grupos' ? 'Primeira e última rodada da fase de grupos (ex.: 5, 10):' : 'Rodada de cada fase, na ordem, separadas por vírgula (ex.: 30, 31, 32):', (t.rodadas || []).join(', ')); if (r != null && t) { E.novo = null; tentar('tor', () => col('tor').doc(t.id).update({ rodadas: ints(r) })); } }
    else if (d.deltor && E.admin) { if (confirm('Apagar este sorteio? Ele some do site para todos.')) tentar('tor', () => col('tor').doc(d.deltor).delete()); }
    else if (d.arq) { b.disabled = true; b.textContent = 'Carregando…'; const doc = E.docs.find(x => x.id === d.arq);
      col('docs').doc(d.arq).collection('arquivo').doc('dados').get().then(s => { if (!s.exists) throw 0; const bin = atob(s.data().b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        E.arq[d.arq] = URL.createObjectURL(new Blob([u], { type: doc.arquivo.tipo })); E.aberto[d.arq] = true; pintar(); }).catch(() => { b.disabled = false; b.textContent = 'Não abriu. Tentar de novo'; }); }
    else if (d.txt) { const doc = E.docs.find(x => x.id === d.txt), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([doc.titulo + '\n\n' + doc.texto], { type: 'text/plain;charset=utf-8' })); a.download = doc.titulo.replace(/[^\wÀ-ú -]/g, '').trim() + '.txt'; a.click(); }
    else if (d.editdoc && E.admin) { E.edit = d.editdoc; pintar(); const f = document.getElementById('fDoc'); if (f) f.scrollIntoView({ behavior: 'smooth' }); }
    else if (b.id === 'dcCancela') { E.edit = null; pintar(); }
    else if (d.deldoc && E.admin) { if (confirm('Apagar este documento?')) tentar('docs', async () => { await col('docs').doc(d.deldoc).collection('arquivo').doc('dados').delete().catch(() => {}); await col('docs').doc(d.deldoc).delete(); }); }
  });
  alvo.addEventListener('toggle', e => { const id = e.target.dataset && e.target.dataset.doc; if (id) E.aberto[id] = e.target.open; }, true);
});
