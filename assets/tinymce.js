/* Botão "Grupo Perussi PDF Flipbook" no editor clássico (TinyMCE) */
(function () {
    'use strict';

    tinymce.PluginManager.add('pdf_folheavel', function (editor) {
        editor.addButton('pdf_folheavel', {
            text: 'Grupo Perussi PDF Flipbook',
            tooltip: 'Inserir PDF com efeito de folhar as páginas',
            onclick: function () {
                editor.windowManager.open({
                    title: 'Inserir Grupo Perussi PDF Flipbook',
                    body: [
                        {
                            type: 'textbox',
                            name: 'url',
                            label: 'Link do PDF',
                            size: 50,
                            placeholder: 'https://…/arquivo.pdf'
                        },
                        {
                            type: 'textbox',
                            name: 'titulo',
                            label: 'Título (opcional)',
                            size: 50,
                            placeholder: 'Ex.: Novena de Natal 2026'
                        }
                    ],
                    onsubmit: function (e) {
                        var url = (e.data.url || '').trim();
                        var titulo = (e.data.titulo || '').trim().replace(/"/g, '');
                        if (!url) {
                            editor.windowManager.alert('Informe o link do PDF.');
                            return;
                        }
                        editor.insertContent(
                            '[grupo_perussi_pdf_flipbook url="' + url + '"' +
                            (titulo ? ' titulo="' + titulo + '"' : '') + ']'
                        );
                    }
                });
            }
        });
    });
})();
