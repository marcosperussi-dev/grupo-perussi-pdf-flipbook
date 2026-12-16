=== Grupo Perussi PDF Flipbook ===
Contributors: marcosperussi
Tags: pdf, flipbook, pdf viewer, embed pdf, folhear
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.1.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Embed a PDF with a page-flipping effect (flipbook), very lightweight. Editor block, classic editor button and shortcode included.

== Description ==

**Grupo Perussi PDF Flipbook** displays a PDF on your page like a real book: a firm cover, pages that flip by dragging with the mouse or finger, a two-page spread on desktop and a single page on mobile.

It is very lightweight: the libraries are bundled with the plugin and only load on pages that contain the PDF. Each page is rendered only when the visitor gets close to it, and distant pages are released from memory — a PDF with many pages will not slow down anyone's phone.

**Features**

* **"Grupo Perussi PDF Flipbook" block** in the block editor: paste the PDF link or pick one from the media library, with an optional title.
* **"Grupo Perussi PDF Flipbook" button** in the classic editor and in the text editor, which asks for the PDF link and inserts the shortcode.
* Shortcode `[grupo_perussi_pdf_flipbook url="https://…/file.pdf" titulo="My document"]` to use anywhere. The legacy `[pdf_folheavel]` shortcode still works.
* Previous/Next controls, page indicator, fullscreen and a download PDF button.
* Keyboard arrow keys flip the pages.
* Firm front and back covers, like a printed book.
* Clean look that fits any theme, with no complicated settings: install it, insert the block, done.
* No calls to external services and no data collection.

Perfect for novenas, magazines, catalogs, menus, handouts, parish bulletins, portfolios and any document that reads better by flipping than by scrolling.

**Note:** PDFs hosted on your own site always work. PDFs hosted on another domain only flip if the origin server allows the browser to read them (CORS). If the origin server does not allow it, the flipbook cannot load that PDF and the plugin shows a link to open the PDF instead.

== Installation ==

1. Install and activate the plugin.
2. Open the page or post where the PDF should appear.
3. Add the **"Grupo Perussi PDF Flipbook"** block, paste the PDF link (or pick one from the media library) and optionally add a title.
4. Publish. Done!

In the classic editor, use the **"Grupo Perussi PDF Flipbook"** button in the toolbar. Anywhere shortcodes are accepted, use `[grupo_perussi_pdf_flipbook url="https://…/file.pdf"]` (the legacy `[pdf_folheavel]` shortcode still works).

== Frequently Asked Questions ==

= Does the PDF need to be hosted on my site? =
Not necessarily. PDFs on your own site always work. PDFs on another domain depend on the origin server allowing the browser to read them (CORS). If it does not, the plugin shows a link to open the PDF.

= Will the plugin slow down my site? =
No. The libraries only load on pages that contain the flipbook, and each PDF page is rendered only when the visitor gets close to it.

= Does it work on mobile? =
Yes. On mobile the book shows one page at a time and flips with a finger swipe.

= Do I need to configure anything? =
There is no settings screen. Just insert the block or the shortcode with the PDF link.

== Screenshots ==

1. The PDF open as a book, with a two-page spread and navigation controls.
2. The "Grupo Perussi PDF Flipbook" block in the editor, with the link field and media library picker.

== Changelog ==

= 1.1.1 =
* Renamed to Grupo Perussi PDF Flipbook (new slug: grupo-perussi-pdf-flipbook), as requested in the WordPress.org review.
* Quicktags button now uses wp_add_inline_script() instead of an inline script tag.
* Readme: clarified the CORS fallback note.

= 1.1.0 =
* PDF.js and StPageFlip libraries bundled with the plugin (no CDN dependency).
* Strings prepared for translation.
* GPLv2 or later license declared.

= 1.0.0 =
* First release: editor block, classic editor button, shortcode and flipbook with on-demand page rendering.

== External services ==

This plugin does not connect to any external service and does not collect data. The third-party libraries are bundled in the package:

* **PDF.js** (Mozilla Foundation) — Apache License 2.0 — https://mozilla.github.io/pdf.js/
* **StPageFlip** (Nodlik) — MIT License — https://github.com/Nodlik/StPageFlip
