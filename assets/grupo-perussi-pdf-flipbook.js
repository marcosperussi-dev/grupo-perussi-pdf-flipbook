/* Grupo Perussi PDF Flipbook — flipbook leve: PDF.js renderiza sob demanda + StPageFlip */
(function () {
    'use strict';

    if (typeof pdfjsLib === 'undefined' || typeof St === 'undefined' || typeof PF === 'undefined') {
        return;
    }
    pdfjsLib.GlobalWorkerOptions.workerSrc = PF.worker;

    var LARGURA_RENDER = 900; // px de largura de cada página renderizada

    document.querySelectorAll('.pf-wrap').forEach(iniciar);

    function iniciar(wrap) {
        var url = wrap.getAttribute('data-pf-url');
        var livroEl = wrap.querySelector('.pf-livro');
        var statusEl = wrap.querySelector('.pf-status');
        var indicador = wrap.querySelector('.pf-indicador');
        var btnAnterior = wrap.querySelector('.pf-anterior');
        var btnProxima = wrap.querySelector('.pf-proxima');
        var btnTelaCheia = wrap.querySelector('.pf-tela-cheia');

        var pdf = null;
        var paginas = [];
        var renderizadas = new Set();
        var renderizando = new Set();
        var flip = null;
        var proporcao = 0.707; // largura/altura (A4) até ler a 1ª página

        function erro() {
            statusEl.innerHTML = PF.i18n.erro + ' ' +
                '<a href="' + url + '" target="_blank" rel="noopener">' + PF.i18n.abrirPdf + '</a>';
            statusEl.classList.add('pf-erro');
        }

        function ajustarAltura() {
            var largura = wrap.clientWidth;
            var retrato = largura < 640;
            var larguraPagina = retrato ? largura : largura / 2;
            var altura = larguraPagina / proporcao;
            var maxAltura = window.innerHeight * 0.85;
            if (altura > maxAltura) {
                altura = maxAltura;
            }
            livroEl.style.height = Math.round(altura) + 'px';
        }

        function renderizarPagina(idx) {
            if (idx < 0 || idx >= paginas.length || renderizadas.has(idx) || renderizando.has(idx)) {
                return;
            }
            renderizando.add(idx);
            pdf.getPage(idx + 1).then(function (page) {
                var vpBase = page.getViewport({ scale: 1 });
                var escala = LARGURA_RENDER / vpBase.width;
                var vp = page.getViewport({ scale: escala });
                var canvas = document.createElement('canvas');
                canvas.width = Math.floor(vp.width);
                canvas.height = Math.floor(vp.height);
                canvas.className = 'pf-canvas';
                paginas[idx].innerHTML = '';
                paginas[idx].appendChild(canvas);
                return page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
            }).then(function () {
                renderizadas.add(idx);
                renderizando.delete(idx);
            }).catch(function () {
                renderizando.delete(idx);
            });
        }

        function renderizarAoRedor(atual) {
            for (var i = atual - 2; i <= atual + 4; i++) {
                renderizarPagina(i);
            }
            // Libera a memória das páginas distantes (mantém o flipbook leve).
            renderizadas.forEach(function (idx) {
                if (Math.abs(idx - atual) > 8) {
                    paginas[idx].innerHTML = '<span class="pf-numero">' + (idx + 1) + '</span>';
                    renderizadas.delete(idx);
                }
            });
        }

        function atualizarIndicador() {
            if (!flip || !pdf) {
                return;
            }
            indicador.textContent = PF.i18n.pagina + ' ' + (flip.getCurrentPageIndex() + 1) + ' ' + PF.i18n.de + ' ' + pdf.numPages;
        }

        var tarefa = pdfjsLib.getDocument({ url: url });
        tarefa.onProgress = function (progresso) {
            if (progresso.total) {
                var pct = Math.min(100, Math.round(progresso.loaded / progresso.total * 100));
                statusEl.textContent = PF.i18n.carregando + ' ' + pct + '%';
            }
        };

        tarefa.promise.then(function (doc) {
            pdf = doc;
            return pdf.getPage(1);
        }).then(function (primeira) {
            var vp = primeira.getViewport({ scale: 1 });
            proporcao = vp.width / vp.height;

            for (var i = 1; i <= pdf.numPages; i++) {
                var div = document.createElement('div');
                div.className = 'pf-pagina';
                if (i === 1 || i === pdf.numPages) {
                    div.setAttribute('data-density', 'hard'); // capa e contracapa firmes
                }
                div.innerHTML = '<span class="pf-numero">' + i + '</span>';
                livroEl.appendChild(div);
                paginas.push(div);
            }

            ajustarAltura();

            flip = new St.PageFlip(livroEl, {
                width: 550,
                height: Math.round(550 / proporcao),
                size: 'stretch',
                minWidth: 260,
                maxWidth: 700,
                minHeight: 320,
                maxHeight: 1100,
                showCover: true,
                usePortrait: true,
                flippingTime: 800,
                maxShadowOpacity: 0.5,
                drawShadow: true,
                mobileScrollSupport: false,
                swipeDistance: 30,
                clickEventForward: true,
                useMouseEvents: true
            });
            flip.loadFromHTML(paginas);
            statusEl.remove();
            atualizarIndicador();
            renderizarAoRedor(0);

            flip.on('flip', function (e) {
                atualizarIndicador();
                renderizarAoRedor(e.data);
            });
        }).catch(erro);

        btnAnterior.addEventListener('click', function () {
            if (flip) { flip.flipPrev(); }
        });
        btnProxima.addEventListener('click', function () {
            if (flip) { flip.flipNext(); }
        });
        btnTelaCheia.addEventListener('click', function () {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            } else if (wrap.requestFullscreen) {
                wrap.requestFullscreen();
            }
        });
        wrap.addEventListener('keydown', function (ev) {
            if (!flip) { return; }
            if (ev.key === 'ArrowRight') { flip.flipNext(); }
            if (ev.key === 'ArrowLeft') { flip.flipPrev(); }
        });

        var resizeTimer = null;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                ajustarAltura();
                if (flip) { flip.update(); }
            }, 200);
        });
        document.addEventListener('fullscreenchange', function () {
            setTimeout(function () {
                ajustarAltura();
                if (flip) { flip.update(); }
            }, 100);
        });
    }
})();
