// Extras 2: Arquibancada (mural, votação da semana e desafios), com login do Firebase.
(window.OSB_EXTRAS = window.OSB_EXTRAS || []).push(function (o) {
  const { T, ULT, esc, fmt, ABAS, TELAS, alvo } = o;
  const ok = window.firebase && firebase.apps && firebase.apps.length, auth = ok ? firebase.auth() : null, db = ok ? firebase.firestore() : null;
  const porId = new Map(T.map(t => [String(t.id), t])), REACOES = ['😂', '🔥', '🤡'];
  const E = { user: null, admin: false, perfil: null, posts: null, enq: null, votos: null, desafios: null, msg: null, carregando: false };
  const naAba = () => location.hash.slice(1) === 'arquibancada', pintar = () => { if (naAba()) alvo.innerHTML = TELAS.arquibancada(); };
  const erro = e => (e && e.code === 'permission-denied') ? 'Sem permissão. As regras do banco precisam ser atualizadas pela diretoria.' : 'Não deu certo agora. Tente de novo em instantes.';
  const quando = ms => { const m = Math.floor((Date.now() - ms) / 60000); return m < 1 ? 'agora' : m < 60 ? 'há ' + m + ' min' : m < 1440 ? 'há ' + Math.floor(m / 60) + ' h' : new Date(ms).toLocaleDateString('pt-BR'); };
  const meuNome = () => (E.perfil && E.perfil.nome) || (E.user && E.user.displayName) || 'Cartoleiro', meuTimeId = () => (E.perfil && E.perfil.timeId) || o.meuTime || null;
  const proxima = () => { const st = window.OSB_ST; return st && st.status_mercado === 1 && !st.game_over && st.rodada_atual <= 38 ? st.rodada_atual : null; };

  async function carregar() {
    if (!E.user || E.carregando) return; E.carregando = true;
    try {
      const [pf, ad, ps, en, de] = await Promise.all([
        db.collection('cartola_membros').doc(E.user.uid).get().catch(() => null),
        db.collection('cartola_admins').doc(E.user.uid).get().catch(() => null),
        db.collection('cartola_mural').orderBy('em', 'desc').limit(40).get(),
        db.collection('cartola_enquetes').orderBy('em', 'desc').limit(5).get(),
        db.collection('cartola_desafios').orderBy('em', 'desc').limit(30).get()]);
      E.perfil = pf && pf.exists ? pf.data() : {}; E.admin = !!(ad && ad.exists);
      E.posts = ps.docs.map(d => ({ id: d.id, ...d.data() })); E.desafios = de.docs.map(d => ({ id: d.id, ...d.data() }));
      const ativa = en.docs.map(d => ({ id: d.id, ...d.data() })).find(x => x.ativa); E.enq = ativa || null; E.votos = null;
      if (ativa) E.votos = (await db.collection('cartola_enquetes').doc(ativa.id).collection('votos').get()).docs.map(d => ({ uid: d.id, ...d.data() }));
      E.msg = null;
    } catch (e) { E.msg = erro(e); E.posts = E.posts || []; E.desafios = E.desafios || []; }
    E.carregando = false; pintar();
  }
  if (auth) auth.onAuthStateChanged(u => { E.user = u; E.posts = null; E.perfil = null; E.admin = false; if (u) carregar(); else pintar(); });

  function htmlVoto() {
    const q = E.enq, adm = E.admin ? '<form class="cartao" id="fEnq" novalidate><h3>Nova votação (diretoria)</h3><label>Pergunta<input id="eqP" maxlength="120" required></label><label>Opções, uma por linha<textarea class="txt" id="eqO" required></textarea></label><button class="acao" type="submit">Abrir votação</button></form>' : '';
    if (!q) return '<div class="bloco"><h2>Votação da semana</h2><p class="nota">Nenhuma votação aberta no momento.</p>' + adm + '</div>';
    const votos = E.votos || [], meu = votos.find(v => v.uid === E.user.uid), tot = votos.length || 1;
    const ops = (q.opcoes || []).map((op, i) => { const n = votos.filter(v => v.o === i).length; return '<button class="op' + (meu && meu.o === i ? ' on' : '') + '" type="button" data-voto="' + i + '">' + (meu ? '<i style="width:' + Math.round(n / tot * 100) + '%"></i>' : '') + '<span><b>' + esc(op) + '</b>' + (meu ? '<small>' + n + ' voto' + (n === 1 ? '' : 's') + '</small>' : '') + '</span></button>'; }).join('');
    return '<div class="bloco"><h2>Votação da semana</h2><p><b>' + esc(q.pergunta) + '</b></p><div class="voto">' + ops + '</div><p class="nota">' + (meu ? votos.length + ' voto' + (votos.length === 1 ? '' : 's') + ' até agora. Você pode trocar o seu.' : 'Vote para ver o resultado parcial.') + '</p>' +
      (E.admin ? '<p><button class="liso" type="button" id="eqFecha">Encerrar esta votação</button></p>' : '') + adm + '</div>';
  }
  function htmlDesafios() {
    const eu = porId.get(String(meuTimeId())), prox = proxima();
    const ops = [...T].filter(t => t !== eu).sort((a, b) => a.n.localeCompare(b.n, 'pt-BR')).map(t => '<option value="' + t.id + '">' + esc(t.n) + '</option>').join('');
    const form = !eu ? '<p class="aviso">Escolha seu time em Minha área para desafiar alguém.</p>' : !prox ? '<p class="nota">Os desafios abrem quando o mercado da próxima rodada estiver aberto.</p>' :
      '<form class="controles" id="fDes"><label class="nota" for="dsT">Desafiar para a rodada ' + prox + '</label><select id="dsT">' + ops + '</select><button class="acao" type="submit">Desafiar</button></form>';
    const lista = (E.desafios || []).map(d => { const a = porId.get(String(d.deTime)), b = porId.get(String(d.paraTime)); if (!a || !b) return '';
      const fim = d.rodada <= ULT, pa = a.p[d.rodada - 1] || 0, pb = b.p[d.rodada - 1] || 0;
      const res = !fim ? '<span class="nota">aguardando a rodada ' + d.rodada + '</span>' : '<b>' + fmt(pa) + ' x ' + fmt(pb) + '</b> · ' + (pa === pb ? 'empate' : 'deu ' + esc((pa > pb ? a : b).n));
      return '<div class="post"><span class="quem"><b>' + esc(a.n) + '</b> desafiou <b>' + esc(b.n) + '</b> · rodada ' + d.rodada + '</span><span>' + res + '</span>' + (d.uid === E.user.uid || E.admin ? '<button class="liso" type="button" data-deldes="' + esc(d.id) + '">Apagar</button>' : '') + '</div>'; }).join('');
    return '<div class="bloco"><h2>Desafios</h2><p class="nota">Chame um adversário para o mano a mano na próxima rodada. O site apura sozinho e deixa o resultado aqui.</p>' + form + '<div class="mural">' + (lista || '<p class="nota">Nenhum desafio ainda. Quem começa?</p>') + '</div></div>';
  }
  function htmlMural() {
    const posts = (E.posts || []).map(p => { const t = porId.get(String(p.timeId)), r = p.r || {}, meu = r[E.user.uid];
      const bot = REACOES.map(x => { const n = Object.values(r).filter(v => v === x).length; return '<button type="button" class="' + (meu === x ? 'on' : '') + '" data-reage="' + esc(p.id) + '" data-emoji="' + x + '" aria-label="Reagir com ' + x + '">' + x + (n ? ' ' + n : '') + '</button>'; }).join('');
      return '<div class="post"><span class="quem"><b>' + esc(p.nome || 'Cartoleiro') + '</b>' + (t ? ' · ' + esc(t.n) : '') + ' · ' + quando(p.em) + '</span><p>' + esc(p.texto) + '</p><div class="reacoes">' + bot + (p.uid === E.user.uid || E.admin ? '<button type="button" data-delpost="' + esc(p.id) + '">Apagar</button>' : '') + '</div></div>'; }).join('');
    return '<div class="bloco"><h2>Mural da resenha</h2><form class="bloco" id="fPost" style="max-width:720px"><textarea class="txt" id="psT" maxlength="280" placeholder="Solta a provocação da rodada (até 280 caracteres)" aria-label="Sua mensagem" required></textarea><div class="controles"><button class="acao" type="submit">Publicar</button><span class="nota">Aparece com seu nome e seu time. Sem ofensa pessoal: a diretoria pode apagar.</span></div></form>' +
      '<div class="mural">' + (posts || '<p class="nota">O mural está vazio. Seja o primeiro a provocar.</p>') + '</div></div>';
  }
  TELAS.arquibancada = function () {
    if (!auth) return '<div class="bloco"><h2>Arquibancada</h2><p class="aviso">Mural, votação e desafios funcionam no site público da liga.</p></div>';
    if (!E.user) return '<div class="bloco"><h2>Arquibancada</h2><p>Mural da resenha, votação da semana e desafios mano a mano. É só para quem tem conta na liga.</p><p><a href="#minha-area">Entrar ou criar conta</a></p></div>';
    if (E.posts === null) { carregar(); return '<div class="bloco"><h2>Arquibancada</h2><p class="nota">Abrindo os portões…</p></div>'; }
    return (E.msg ? '<p class="msg erro" role="status">' + esc(E.msg) + '</p>' : '') + htmlVoto() + htmlDesafios() + htmlMural();
  };
  const i = ABAS.findIndex(a => a[0] === 'minha-area'); ABAS.splice(i < 0 ? ABAS.length : i, 0, ['arquibancada', 'Arquibancada']);

  const tentar = async f => { try { await f(); E.msg = null; } catch (e) { E.msg = erro(e); } E.posts = E.posts || []; E.carregando = false; await carregar(); };
  alvo.addEventListener('submit', e => {
    const f = e.target.id; if (!E.user || !['fPost', 'fEnq', 'fDes'].includes(f)) return; e.preventDefault();
    const v = id => (document.getElementById(id).value || '').trim();
    if (f === 'fPost') { const texto = v('psT').slice(0, 280); if (!texto) return; tentar(() => db.collection('cartola_mural').add({ uid: E.user.uid, nome: meuNome(), timeId: meuTimeId(), texto, rodada: ULT, em: Date.now(), r: {} })); }
    if (f === 'fEnq') { const opcoes = v('eqO').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 8); if (!v('eqP') || opcoes.length < 2) { E.msg = 'Informe a pergunta e pelo menos duas opções.'; return pintar(); }
      tentar(async () => { if (E.enq) await db.collection('cartola_enquetes').doc(E.enq.id).update({ ativa: false }); await db.collection('cartola_enquetes').add({ pergunta: v('eqP'), opcoes, ativa: true, em: Date.now(), uid: E.user.uid }); }); }
    if (f === 'fDes') { const prox = proxima(), para = +v('dsT'); if (!prox || !meuTimeId()) return; tentar(() => db.collection('cartola_desafios').add({ uid: E.user.uid, deTime: +meuTimeId(), paraTime: para, rodada: prox, em: Date.now() })); }
  });
  alvo.addEventListener('click', e => {
    const d = e.target.closest('button') ? e.target.closest('button').dataset : {}; if (!E.user) return;
    if (d.voto != null && E.enq) tentar(() => db.collection('cartola_enquetes').doc(E.enq.id).collection('votos').doc(E.user.uid).set({ o: +d.voto, em: Date.now() }));
    else if (e.target.id === 'eqFecha' && E.enq) tentar(() => db.collection('cartola_enquetes').doc(E.enq.id).update({ ativa: false }));
    else if (d.reage) { const p = (E.posts || []).find(x => x.id === d.reage), ja = p && p.r && p.r[E.user.uid] === d.emoji;
      tentar(() => db.collection('cartola_mural').doc(d.reage).update({ ['r.' + E.user.uid]: ja ? firebase.firestore.FieldValue.delete() : d.emoji })); }
    else if (d.delpost) tentar(() => db.collection('cartola_mural').doc(d.delpost).delete());
    else if (d.deldes) tentar(() => db.collection('cartola_desafios').doc(d.deldes).delete());
  });
});
