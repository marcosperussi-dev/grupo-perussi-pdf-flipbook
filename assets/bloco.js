/* Bloco "Grupo Perussi PDF Flipbook" no editor (Gutenberg) */
(function (wp) {
    'use strict';

    var el = wp.element.createElement;
    var __ = wp.i18n.__;
    var registerBlockType = wp.blocks.registerBlockType;
    var components = wp.components;
    var blockEditor = wp.blockEditor || wp.editor;
    var MediaUpload = blockEditor.MediaUpload;
    var MediaUploadCheck = blockEditor.MediaUploadCheck;
    var useBlockProps = blockEditor.useBlockProps;

    registerBlockType('grupo-perussi/pdf-folheavel', {
        title: __('Grupo Perussi PDF Flipbook', 'grupo-perussi-pdf-flipbook'),
        description: __('Incorpora um PDF com efeito de folhar as páginas.', 'grupo-perussi-pdf-flipbook'),
        icon: 'book-alt',
        category: 'media',
        keywords: ['pdf', 'flipbook', 'folhear', 'livro', 'novena'],
        attributes: {
            url: { type: 'string', default: '' },
            titulo: { type: 'string', default: '' }
        },
        edit: function (props) {
            var url = props.attributes.url;
            var titulo = props.attributes.titulo;
            var blockProps = useBlockProps ? useBlockProps() : {};

            function aoEscolher(media) {
                if (media && media.url) {
                    props.setAttributes({ url: media.url });
                }
            }

            var campos = [
                el(components.TextControl, {
                    key: 'titulo',
                    label: __('Título (opcional)', 'grupo-perussi-pdf-flipbook'),
                    value: titulo,
                    onChange: function (v) { props.setAttributes({ titulo: v }); },
                    placeholder: __('Ex.: Novena de Natal 2026', 'grupo-perussi-pdf-flipbook')
                }),
                el(components.TextControl, {
                    key: 'url',
                    label: __('Link do PDF', 'grupo-perussi-pdf-flipbook'),
                    value: url,
                    onChange: function (v) { props.setAttributes({ url: v }); },
                    placeholder: 'https://…/arquivo.pdf'
                }),
                el(MediaUploadCheck, { key: 'media-check' },
                    el(MediaUpload, {
                        onSelect: aoEscolher,
                        allowedTypes: ['application/pdf'],
                        render: function (obj) {
                            return el(components.Button, {
                                variant: 'secondary',
                                onClick: obj.open
                            }, url ? __('Trocar PDF da biblioteca', 'grupo-perussi-pdf-flipbook') : __('Escolher PDF da biblioteca de mídia', 'grupo-perussi-pdf-flipbook'));
                        }
                    })
                )
            ];

            if (!url) {
                return el('div', blockProps,
                    el(components.Placeholder, {
                        icon: 'book-alt',
                        label: __('Grupo Perussi PDF Flipbook', 'grupo-perussi-pdf-flipbook'),
                        instructions: __('Cole o link do PDF ou escolha um da biblioteca de mídia. Ele aparece na página com efeito de folhar as páginas.', 'grupo-perussi-pdf-flipbook')
                    }, campos)
                );
            }

            return el('div', blockProps,
                el('div', {
                    style: {
                        border: '1px solid #E8E0C8',
                        borderRadius: '12px',
                        background: '#FDFBF3',
                        padding: '20px',
                        textAlign: 'center',
                        fontFamily: 'Arial, sans-serif'
                    }
                },
                    el(components.Icon, { icon: 'book-alt', size: 36 }),
                    el('div', {
                        style: { fontWeight: 'bold', color: '#1B2F5A', fontSize: '17px', margin: '8px 0 4px' }
                    }, titulo || __('Grupo Perussi PDF Flipbook', 'grupo-perussi-pdf-flipbook')),
                    el('div', {
                        style: { color: '#555', fontSize: '13px', wordBreak: 'break-all', marginBottom: '14px' }
                    }, url),
                    campos
                )
            );
        },
        save: function () {
            return null; // bloco dinâmico: a exibição vem do PHP
        }
    });
})(window.wp);
