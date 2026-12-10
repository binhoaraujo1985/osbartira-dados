// Ajustes simples do site. Para ligar o Instagram, coloque o nome do perfil (sem @) entre as aspas.
window.OSB_CONFIG = { instagram: "osbartira_2011" };
// Arquivos extras carregados junto com o site.
document.write('<script src="figurinhas.js"><\/script>');
document.write('<script src="torneios.js"><\/script>');
document.write('<script src="premiados.js"><\/script>');
document.write('<script src="fantasy.js"><\/script>');
// Nome do jogo no topo e na aba do navegador.
(function () {
  var h = document.querySelector('h1.marca'), m = h && h.querySelector('small');
  if (m) { m.textContent = 'Liga desde 2011'; h.lastChild.textContent = 'Osbartira Fantasy'; }
  document.title = 'Osbartira Fantasy';
})();
// Hall da fama: mostra os campeões de 2026 (dados em dados/historia.json, chave c2026) acima dos de 2025.
(function () {
  var dados = null, carregando = false;
  function brl(v) { return 'R$ ' + Number(v).toLocaleString('pt-BR', { maximumFractionDigits: 2 }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function poe() {
    if (document.getElementById('campeoes2026')) return;
    var h = [].slice.call(document.querySelectorAll('#conteudo h2')).filter(function (x) { return /Campeões de 2025/.test(x.textContent); })[0];
    if (!h) return;
    if (!dados) {
      if (!carregando) {
        carregando = true;
        fetch('dados/historia.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })
          .then(function (j) { dados = j.c2026 || null; if (dados) poe(); })
          .catch(function () { carregando = false; });
      }
      return;
    }
    var d = document.createElement('div');
    d.className = 'bloco';
    d.id = 'campeoes2026';
    d.innerHTML = '<h2>Campeões de 2026</h2><p class="nota">' + dados.times + ' times e ' + brl(dados.premios) + ' distribuídos.</p>' +
      '<div class="rolagem"><table><thead><tr><th>Competição</th><th>Campeão</th><th class="n oculta-estreito">Prêmio</th></tr></thead><tbody>' +
      dados.titulos.map(function (t) {
        return '<tr><td>' + esc(t[0]) + '</td><td class="time"><b>' + esc(t[1]) + '</b></td><td class="n oculta-estreito">' + brl(t[2]) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    h.parentElement.parentElement.insertBefore(d, h.parentElement);
  }
  new MutationObserver(poe).observe(document.documentElement, { childList: true, subtree: true });
})();

document.write('<script src="copas2026.js"><\/script>');
