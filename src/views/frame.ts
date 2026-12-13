/**
 * The fixed frame around every page, as HTML
 * ==========================================
 *
 * `frameHtml` is the markup main.ts puts inside <div id="app">: skip link, header, the two
 * navigation bars, <main id="view">, footer and phone tab bar. It lives here, in a pure module,
 * so scripts/prerender-interview.mjs can write the very same frame into the static pages. The
 * browser then finds an identical header already on screen when the app starts, so nothing moves.
 *
 * The navigation links and the footer text depend on the language and the active CV, so they are
 * left empty here and filled in by main.ts's route().
 */

/**
 * The frame.
 * @param main  the HTML of <main> itself (its opening tag, content and closing tag); main.ts passes an empty one
 */
export function frameHtml(main = '<main id="view" tabindex="-1"></main>'): string {
  return `<a class="skip" href="#/"></a>
<header class="site-head no-print">
  <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">Q</span>QueueTips</a>
  <nav class="gnav" aria-label="Main"></nav>
  <div class="lang" role="group" aria-label="Language">
    <button data-lang="ko">KO</button><button data-lang="en">EN</button>
  </div>
</header>
<nav class="lnav no-print" aria-label="Section"></nav>
${main}
<footer class="site-foot no-print"></footer>
<nav class="tabbar no-print" aria-label="Main"></nav>`;
}
