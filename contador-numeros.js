/* Elemento personalizado para o Wix: <contador-numeros>
   Tag name no Wix: contador-numeros */
(function () {
  var DURACAO = 2200; // tempo da animação em milissegundos

  var ITENS = [
    { alvo: 17600, sufixo: '+', sep: ',', label: 'Clientes Atendidos' },
    { alvo: 20, sufixo: '+', sep: '', label: 'Anos de Experiência' },
    { alvo: 3, sufixo: '', sep: '', label: 'Países de Atuação' },
    { alvo: 100, sufixo: '%', sep: '', label: 'Atendimento Personalizado' }
  ];

  var CSS = [
    ':host { display: block; width: 100%; }',
    '.wrap { background: #333333; padding: 50px 20px 60px; text-align: center;',
    '  font-family: Helvetica, Arial, sans-serif; box-sizing: border-box; width: 100%; }',
    '.wrap * { box-sizing: border-box; }',
    '.titulo { color: #F0EAE2; font-weight: 400; font-size: 50px; line-height: 1.25; margin: 0 0 40px; }',
    '.grid { display: flex; justify-content: center; align-items: flex-start;',
    '  gap: 40px 60px; flex-wrap: wrap; max-width: 1300px; margin: 0 auto; }',
    '.item { flex: 1 1 200px; min-width: 160px; }',
    '.valor { color: #C4A25A; font-weight: 400; font-size: 35px; line-height: 1.1; margin-bottom: 14px; }',
    '.label { color: #F0EAE2; font-weight: 400; font-size: 21px; }',
    '@media (max-width: 600px) { .titulo { font-size: 30px; } }'
  ].join('\n');

  function formatar(n, sep) {
    var s = String(Math.round(n));
    return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s;
  }

  function animar(el, cfg) {
    var inicio = null;
    function passo(t) {
      if (!inicio) inicio = t;
      var p = Math.min((t - inicio) / DURACAO, 1);
      var suave = 1 - Math.pow(1 - p, 3);
      el.textContent = formatar(cfg.alvo * suave, cfg.sep) + (p === 1 ? cfg.sufixo : '');
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  class ContadorNumeros extends HTMLElement {
    connectedCallback() {
      if (this._pronto) return;
      this._pronto = true;

      var root = this.attachShadow({ mode: 'open' });
      var itensHtml = ITENS.map(function (i) {
        return '<div class="item"><div class="valor"><span class="contador">0</span></div>' +
               '<div class="label">' + i.label + '</div></div>';
      }).join('');

      root.innerHTML =
        '<style>' + CSS + '</style>' +
        '<div class="wrap">' +
        '<h2 class="titulo">Números Que Refletem<br>Nossa Trajetória Profissional</h2>' +
        '<div class="grid">' + itensHtml + '</div></div>';

      var spans = root.querySelectorAll('.contador');
      var feito = false;
      function iniciar() {
        if (feito) return;
        feito = true;
        spans.forEach(function (s, idx) { animar(s, ITENS[idx]); });
      }

      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entradas) {
          if (entradas.some(function (e) { return e.isIntersecting; })) {
            iniciar();
            obs.disconnect();
          }
        }, { threshold: 0.4 });
        obs.observe(this);
      } else {
        iniciar();
      }
    }
  }

  if (!customElements.get('contador-numeros')) {
    customElements.define('contador-numeros', ContadorNumeros);
  }
})();
