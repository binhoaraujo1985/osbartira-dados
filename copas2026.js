// Copas de 2026 (chaves, grupos e placares já encerrados) na aba Competições e regulamento na aba Documentos.
// Dados em dados/copas2026.json; regulamento em docs/regulamento-2026.pdf.
(window.OSB_EXTRAS = window.OSB_EXTRAS || []).push(function (o) {
  const { esc, TELAS, alvo } = o;
  const E = { dados: null, falha: false, pedindo: false };
  const aba = () => location.hash.slice(1).split('/')[0];
  const neg = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

  const css = document.createElement('style');
  css.textContent = 'details.copa{border:1px solid var(--linha);border-radius:6px;background:var(--papel);padding:0 14px}details.copa+details.copa{margin-top:10px}' +
    'details.copa>summary{cursor:pointer;padding:12px 0;display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline}details.copa>summary b{font-family:var(--display);font-size:1.15rem;letter-spacing:.04em;text-transform:uppercase}' +
    'details.copa>summary span{color:var(--tinta-suave);font-size:.9rem}details.copa>summary span b{font-family:inherit;font-size:inherit;letter-spacing:0;text-transform:none;color:var(--ouro)}' +
    'details.copa .dentro{display:flex;flex-direction:column;gap:10px;padding:0 0 14px}details.fase{border-top:1px solid var(--linha);padding:8px 0 0}details.fase>summary{cursor:pointer;font-weight:600;padding:2px 0}' +
    'details.fase .dentro{padding:10px 0 4px}details.fase details.fase{margin-left:12px}details.copa table{font-size:.88rem}details.copa td,details.copa th{white-space:nowrap}details.copa td.g{font-weight:700}' +
    'details.copa ul{margin:0;padding-left:20px;max-width:75ch}details.copa p{margin:0;max-width:75ch}';
  document.head.appendChild(css);

  function tabela(cab, linhas) {
    const iCl = cab.findIndex(c => c === 'Classificado' || c === 'Resultado');
    const num = cab.map(c => /^(Pts|Ida|Volta|Total|J|V|E|D|Pró|Contra|Saldo|Pos|Jogo)$/.test(c));
    const curto = { 'Rodada da Libertadores': 'Rodada', 'Rodada do Cartola': 'Cartola', 'Classificado': 'Passou', 'Jogo perdido': 'Perdeu o jogo' };
    return '<div class="rolagem"><table><thead><tr>' + cab.map((c, i) => '<th' + (num[i] ? ' class="n"' : '') + '>' + esc(curto[c] || c) + '</th>').join('') + '</tr></thead><tbody>' +
      linhas.map(l => {
        const venc = iCl >= 0 ? l[iCl] : null;
        return '<tr>' + l.map((c, i) => '<td class="' + (num[i] ? 'n' : '') + (venc && i !== iCl && c === venc ? ' g' : '') + '">' + neg(c) + '</td>').join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  const bloco = b => b[0] === 't' ? tabela(b[1], b[2]) : b[0] === 'ul' ? '<ul>' + b[1].map(x => '<li>' + neg(x) + '</li>').join('') + '</ul>' : '<p class="nota">' + neg(b[1]) + '</p>';
  const fase = s => '<details class="fase"><summary>' + esc(s.t) + '</summary><div class="dentro bloco">' + s.b.map(bloco).join('') + (s.s || []).map(fase).join('') + '</div></details>';
  const copa = c => '<details class="copa"><summary><b>' + esc(c.nome) + '</b><span>' + neg(c.camp) + '</span></summary><div class="dentro">' + c.b.map(bloco).join('') + c.s.map(fase).join('') + '</div></details>';

  function carregar() {
    if (E.pedindo) return;
    E.pedindo = true;
    fetch('dados/copas2026.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); })
      .then(j => { E.dados = j.copas; }).catch(() => { E.falha = true; })
      .then(() => { E.pedindo = false; if (aba() === 'competicoes') alvo.innerHTML = TELAS.competicoes(); });
  }
  function htmlCopas() {
    const topo = '<div class="bloco" id="copas2026"><h2>Copas de 2026</h2><p class="nota">Todas as chaves, grupos e placares das copas do ano. O placar de cada confronto é a pontuação do time no Cartola na rodada indicada; em ida e volta vale a soma. Toque numa copa e depois numa fase para abrir.</p>';
    if (E.falha) return topo + '<p class="nota">Não deu para carregar as copas agora. Tente de novo em instantes.</p></div>';
    if (!E.dados) { carregar(); return topo + '<p class="nota">Carregando…</p></div>'; }
    return topo + '<div>' + E.dados.map(copa).join('') + '</div></div>';
  }
  // O bloco antigo dizia que as copas dependiam dos sorteios do WhatsApp; sai e entra o resultado completo.
  const antigo = /<div class="bloco"><h2>Copinhas, Libertadores, Sul-Americana, Recopa e Supercopa<\/h2>[\s\S]*?<\/div>/;
  const base = TELAS.competicoes;
  TELAS.competicoes = function () { return htmlCopas() + base.apply(this, arguments).replace(antigo, ''); };

  const reg = '<div class="bloco" id="regulamento2026"><h2>Regulamento geral 2026</h2><p class="nota">Regulamento Geral da Liga Osbartira, Cartola FC 2026: inscrição, premiação, liga principal, Copinhas, Libertadores, Sul-Americana, Recopa, Supercopa, Mundial e Série B.</p>' +
    '<p class="controles"><a href="docs/regulamento-2026.pdf" target="_blank" rel="noopener">Abrir o regulamento (PDF)</a><a href="docs/regulamento-2026.pdf" download="Regulamento Osbartira 2026.pdf">Baixar</a></p></div>';
  const baseDoc = TELAS.documentos;
  if (baseDoc) TELAS.documentos = function () { return reg + baseDoc.apply(this, arguments); };
});
