// Extras do site: link do Instagram e aba Resenha (zoeira automática com os números da liga).
(window.OSB_EXTRAS = window.OSB_EXTRAS || []).push(function (o) {
  const cfg = window.OSB_CONFIG || {}, { T, ULT, esc, fmt, soma, ordenar, geral, posGeral, mediaRodada, ABAS, TELAS, alvo } = o;
  const SITE = 'osbartira.com.br';

  if (cfg.instagram) {
    const perfil = String(cfg.instagram).replace(/^@/, ''), link = '<a href="https://instagram.com/' + encodeURIComponent(perfil) + '" target="_blank" rel="noopener">Instagram @' + esc(perfil) + '</a>';
    const selo = document.querySelector('.selo'); if (selo) selo.insertAdjacentHTML('beforeend', '<br>' + link);
    const rod = document.getElementById('rodape'); if (rod) rod.insertAdjacentHTML('beforeend', ' · ' + link);
  }

  const pt = (t, r) => t.p[r - 1] || 0;
  const jogou = t => t.p.slice(0, ULT).filter(v => v != null);
  const desvio = t => { const v = jogou(t), m = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / v.length); };
  const vitorias = (a, b) => { let n = 0; for (let r = 1; r <= ULT; r++) if (pt(a, r) > pt(b, r)) n++; return n; };

  function trofeus() {
    const L = [], add = (titulo, quem, texto) => L.push({ titulo, quem, texto });
    const rod = ordenar(ULT, ULT), med = mediaRodada(ULT), ult = rod[rod.length - 1];
    add('Lanterna da rodada ' + ULT, ult.t.n, 'Fez ' + fmt(ult.v) + ' pontos. A média da liga foi ' + fmt(med) + '.');
    add('Mito da rodada ' + ULT, rod[0].t.n, 'Fez ' + fmt(rod[0].v) + ' pontos e olhou todo mundo de cima.');

    const corte = Math.max(5, Math.round(ULT / 3)), antes = new Map(ordenar(1, corte).map((x, i) => [x.t.id, i + 1]));
    const mov = T.map(t => ({ t, de: antes.get(t.id), para: posGeral.get(t.id) })).map(x => ({ ...x, d: x.para - x.de }));
    const cavalo = [...mov].sort((a, b) => b.d - a.d)[0], foguete = [...mov].sort((a, b) => a.d - b.d)[0];
    if (cavalo.d > 0) add('Cavalo paraguaio', cavalo.t.n, 'Era ' + cavalo.de + 'º na rodada ' + corte + ' e hoje é ' + cavalo.para + 'º. Largou na frente e cansou.');
    if (foguete.d < 0) add('Foguete não tem ré', foguete.t.n, 'Saiu de ' + foguete.de + 'º na rodada ' + corte + ' para ' + foguete.para + 'º. Ninguém subiu tanto.');

    if (geral.length > 8) add('Bateu na trave', geral[8].t.n, 'Está em 9º, a ' + fmt(geral[7].v - geral[8].v) + ' pontos da última vaga premiada. O primeiro a não ganhar nada.');
    const fim = geral[geral.length - 1];
    add('Segura a tabela', fim.t.n, 'Último colocado, com ' + fmt(fim.v) + ' pontos. Sem ele a tabela cai.');

    const completos = T.filter(t => jogou(t).length === ULT).map(t => ({ t, d: desvio(t) })).sort((a, b) => b.d - a.d);
    if (completos.length > 1) {
      add('Gangorra', completos[0].t.n, 'O time mais imprevisível da liga: numa rodada mita, na outra some.');
      add('Relógio suíço', completos[completos.length - 1].t.n, 'O mais regular do ano. Nem mita nem passa vergonha.');
    }

    let mico = null; T.forEach(t => t.p.slice(0, ULT).forEach((v, i) => { if (v != null && (!mico || v < mico.v)) mico = { t, v, r: i + 1 }; }));
    if (mico) add('Mico do ano', mico.t.n, 'Pior pontuação de um time escalado: ' + fmt(mico.v) + ' na rodada ' + mico.r + '.');

    const sumido = T.map(t => ({ t, n: ULT - jogou(t).length })).sort((a, b) => b.n - a.n)[0];
    if (sumido && sumido.n > 0) add('Sumido', sumido.t.n, 'Deixou de escalar em ' + sumido.n + ' rodada' + (sumido.n > 1 ? 's' : '') + '. Alguém manda mensagem pra ver se está vivo.');

    let pai = null; const firmes = geral.filter(x => jogou(x.t).length === ULT);
    for (let i = 0; i < firmes.length; i++) for (let j = Math.max(0, i - 5); j <= Math.min(firmes.length - 1, i + 5); j++) {
      if (i === j) continue; const n = vitorias(firmes[i].t, firmes[j].t);
      if (!pai || n > pai.n) pai = { a: firmes[i].t, b: firmes[j].t, n };
    }
    if (pai) add('Pai e freguês', pai.a.n, 'Fez mais pontos que ' + pai.b.n + ' em ' + pai.n + ' das ' + ULT + ' rodadas, mesmo sendo vizinhos de tabela.');
    return L;
  }

  function meusDuelos() {
    const eu = T.find(t => t.id == o.meuTime); if (!eu) return null;
    const lista = T.filter(t => t !== eu && jogou(t).length === ULT).map(t => ({ t, v: vitorias(eu, t), d: vitorias(t, eu) }));
    const fregues = [...lista].sort((a, b) => b.v - a.v)[0], carrasco = [...lista].sort((a, b) => b.d - a.d)[0];
    return { eu, fregues, carrasco };
  }

  const zap = x => '*' + x.titulo + '*: ' + x.quem + '. ' + x.texto + ' (' + SITE + ')';
  const cartao = (x, i) => '<div class="ideia"><span class="etq">' + esc(x.titulo) + '</span><h3>' + esc(x.quem) + '</h3><p>' + esc(x.texto) + '</p><button class="liso" type="button" data-copia="' + i + '">Copiar para o WhatsApp</button></div>';
  let atuais = [];

  TELAS.resenha = function () {
    atuais = trofeus(); const d = meusDuelos();
    const pessoal = d ? '<div class="bloco"><h2>Seus duelos</h2><dl class="lista">' +
      '<dt>Seu freguês</dt><dd>' + esc(d.fregues.t.n) + '</dd><dd class="v">' + d.fregues.v + ' de ' + ULT + ' rodadas</dd>' +
      '<dt>Seu carrasco</dt><dd>' + esc(d.carrasco.t.n) + '</dd><dd class="v">' + d.carrasco.d + ' de ' + ULT + ' rodadas</dd></dl>' +
      '<p class="nota">Contra quem ' + esc(d.eu.n) + ' mais pontuou acima, e quem mais ficou na frente.</p></div>'
      : '<p class="aviso">Entre em Minha área e escolha seu time para ver quem é seu freguês e quem é seu carrasco.</p>';
    return '<div class="bloco"><h2>Resenha</h2><p>Os troféus que ninguém pediu, calculados com os números oficiais até a rodada ' + ULT + '. Copie e mande no grupo.</p>' +
      '<div class="controles"><button class="acao" type="button" data-copia="todos">Copiar tudo para o WhatsApp</button><span class="nota" id="copiado" role="status"></span></div></div>' +
      '<div class="grade">' + atuais.map(cartao).join('') + '</div>' + pessoal;
  };
  const i = ABAS.findIndex(a => a[0] === 'minha-area'); ABAS.splice(i < 0 ? ABAS.length : i, 0, ['resenha', 'Resenha']);

  alvo.addEventListener('click', async e => {
    const c = e.target.dataset && e.target.dataset.copia; if (c == null) return;
    const texto = c === 'todos' ? 'Resenha da Osbartira, rodada ' + ULT + '\n\n' + atuais.map(zap).join('\n\n') : zap(atuais[+c]);
    const aviso = document.getElementById('copiado');
    try { await navigator.clipboard.writeText(texto); if (aviso) aviso.textContent = 'Copiado. Agora é só colar no grupo.'; }
    catch (err) { if (aviso) aviso.textContent = 'Não deu para copiar automaticamente. Selecione o texto do troféu e copie.'; }
  });
});
