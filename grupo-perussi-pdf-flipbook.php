<?php
/**
 * Plugin Name: Grupo Perussi PDF Flipbook
 * Description: Incorpora um PDF com efeito de folhar as páginas (flipbook), bem leve: as páginas são renderizadas sob demanda no navegador. Inclui bloco no editor, botão no editor clássico e shortcode [grupo_perussi_pdf_flipbook].
 * Version: 1.1.1
 * Author: Grupo Perussi
 * Author URI: https://grupoperussi.cloud
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: grupo-perussi-pdf-flipbook
 * Requires at least: 6.0
 * Requires PHP: 7.4
 */

if (!defined('ABSPATH')) {
    exit;
}

define('PF_VERSION', '1.1.1');
define('PF_URL', plugin_dir_url(__FILE__));

/* -------------------------------------------------------------------------
 * Assets do site (flipbook) — bibliotecas embutidas no plugin:
 * PDF.js (Mozilla, Apache License 2.0) e StPageFlip (MIT).
 * ---------------------------------------------------------------------- */
function pf_registrar_front() {
    wp_register_style('grupo-perussi-pdf-flipbook', PF_URL . 'assets/grupo-perussi-pdf-flipbook.css', array(), PF_VERSION);
    wp_register_script('pf-pdfjs', PF_URL . 'assets/lib/pdf.min.js', array(), '3.11.174', true);
    wp_register_script('pf-pageflip', PF_URL . 'assets/lib/page-flip.browser.min.js', array(), '2.0.7', true);
    wp_register_script('grupo-perussi-pdf-flipbook', PF_URL . 'assets/grupo-perussi-pdf-flipbook.js', array('pf-pdfjs', 'pf-pageflip'), PF_VERSION, true);
    wp_localize_script('grupo-perussi-pdf-flipbook', 'PF', array(
        'worker' => PF_URL . 'assets/lib/pdf.worker.min.js',
        'i18n'   => array(
            'carregando' => __('Carregando o PDF…', 'grupo-perussi-pdf-flipbook'),
            'erro'       => __('Não foi possível carregar o PDF aqui.', 'grupo-perussi-pdf-flipbook'),
            'abrirPdf'   => __('Abrir o PDF', 'grupo-perussi-pdf-flipbook'),
            'pagina'     => __('Página', 'grupo-perussi-pdf-flipbook'),
            'de'         => __('de', 'grupo-perussi-pdf-flipbook'),
        ),
    ));
}

function pf_enqueue_front() {
    pf_registrar_front();
    wp_enqueue_style('grupo-perussi-pdf-flipbook');
    wp_enqueue_script('grupo-perussi-pdf-flipbook');
}

// Carrega cedo (no cabeçalho) quando a página já contém o bloco ou o shortcode.
add_action('wp_enqueue_scripts', 'pf_enqueue_cedo');
function pf_enqueue_cedo() {
    if (!is_singular()) {
        return;
    }
    $post = get_queried_object();
    if (!$post || empty($post->post_content)) {
        return;
    }
    if ((has_shortcode($post->post_content, 'grupo_perussi_pdf_flipbook') || has_shortcode($post->post_content, 'pdf_folheavel')) || has_block('grupo-perussi/pdf-folheavel', $post)) {
        pf_enqueue_front();
    }
}

/* -------------------------------------------------------------------------
 * Renderização (usada pelo shortcode e pelo bloco)
 * ---------------------------------------------------------------------- */
function pf_render($url, $titulo = '') {
    $url = esc_url_raw(trim((string) $url));
    if ($url === '') {
        return '';
    }
    pf_enqueue_front();
    ob_start();
    ?>
    <div class="pf-wrap" data-pf-url="<?php echo esc_url($url); ?>" tabindex="0">
        <?php if ($titulo !== '') : ?>
            <div class="pf-titulo"><?php echo esc_html($titulo); ?></div>
        <?php endif; ?>
        <div class="pf-palco">
            <div class="pf-livro"></div>
            <div class="pf-status"><?php esc_html_e('Carregando o PDF…', 'grupo-perussi-pdf-flipbook'); ?></div>
        </div>
        <div class="pf-controles">
            <button type="button" class="pf-btn pf-anterior">← <?php esc_html_e('Anterior', 'grupo-perussi-pdf-flipbook'); ?></button>
            <span class="pf-indicador"></span>
            <button type="button" class="pf-btn pf-proxima"><?php esc_html_e('Próxima', 'grupo-perussi-pdf-flipbook'); ?> →</button>
            <button type="button" class="pf-btn pf-tela-cheia"><?php esc_html_e('Tela cheia', 'grupo-perussi-pdf-flipbook'); ?></button>
            <a class="pf-btn pf-baixar" href="<?php echo esc_url($url); ?>" target="_blank" rel="noopener"><?php esc_html_e('Baixar PDF', 'grupo-perussi-pdf-flipbook'); ?></a>
        </div>
    </div>
    <?php
    return ob_get_clean();
}

add_shortcode('grupo_perussi_pdf_flipbook', 'pf_shortcode');
add_shortcode('pdf_folheavel', 'pf_shortcode'); // Shortcode antigo, mantido para compatibilidade.
function pf_shortcode($atts) {
    $atts = shortcode_atts(array('url' => '', 'titulo' => ''), $atts, 'pdf_folheavel');
    return pf_render($atts['url'], $atts['titulo']);
}

/* -------------------------------------------------------------------------
 * Bloco no editor (Gutenberg): "Grupo Perussi PDF Flipbook"
 * ---------------------------------------------------------------------- */
add_action('init', 'pf_registrar_bloco');
function pf_registrar_bloco() {
    wp_register_script(
        'grupo-perussi-pdf-flipbook-bloco',
        PF_URL . 'assets/bloco.js',
        array('wp-blocks', 'wp-element', 'wp-components', 'wp-block-editor', 'wp-i18n'),
        PF_VERSION,
        true
    );
    wp_set_script_translations('grupo-perussi-pdf-flipbook-bloco', 'grupo-perussi-pdf-flipbook');
    register_block_type('grupo-perussi/pdf-folheavel', array(
        'editor_script' => 'grupo-perussi-pdf-flipbook-bloco',
        'attributes'    => array(
            'url'    => array('type' => 'string', 'default' => ''),
            'titulo' => array('type' => 'string', 'default' => ''),
        ),
        'render_callback' => function ($attrs) {
            return pf_render(isset($attrs['url']) ? $attrs['url'] : '', isset($attrs['titulo']) ? $attrs['titulo'] : '');
        },
    ));
}

/* -------------------------------------------------------------------------
 * Botão no editor clássico (TinyMCE) e no editor de texto (Quicktags)
 * ---------------------------------------------------------------------- */
add_filter('mce_external_plugins', 'pf_tinymce_plugin');
function pf_tinymce_plugin($plugins) {
    if (current_user_can('edit_posts') || current_user_can('edit_pages')) {
        $plugins['pdf_folheavel'] = PF_URL . 'assets/tinymce.js';
    }
    return $plugins;
}

add_filter('mce_buttons', 'pf_tinymce_botao');
function pf_tinymce_botao($buttons) {
    if (current_user_can('edit_posts') || current_user_can('edit_pages')) {
        $buttons[] = 'pdf_folheavel';
    }
    return $buttons;
}

add_action('admin_enqueue_scripts', 'pf_quicktags_botao');
function pf_quicktags_botao() {
    if (!wp_script_is('quicktags', 'registered')) {
        return;
    }
    $rotulo = wp_json_encode(__('Grupo Perussi PDF Flipbook', 'grupo-perussi-pdf-flipbook'));
    $pergunta_url = wp_json_encode(__('Link do PDF:', 'grupo-perussi-pdf-flipbook'));
    $pergunta_titulo = wp_json_encode(__('Título (opcional):', 'grupo-perussi-pdf-flipbook'));
    $js = "if (typeof QTags !== 'undefined') {"
        . "QTags.addButton('grupo_perussi_pdf_flipbook', " . $rotulo . ", function () {"
        . "var url = prompt(" . $pergunta_url . ");"
        . "if (!url) { return; }"
        . "var titulo = prompt(" . $pergunta_titulo . ", '') || '';"
        . "QTags.insertContent('[grupo_perussi_pdf_flipbook url=\"' + url + '\" titulo=\"' + titulo + '\"]');"
        . "});"
        . "}";
    wp_add_inline_script('quicktags', $js);
}
