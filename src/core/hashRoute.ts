/**
 * Reading the URL hash
 * ====================
 *
 * The app uses hash routes: #/<page>/<argument>, for example #/builder, #/guides/uk-vs-korean or
 * #/rewrite/0.2. These helpers read a hash without touching the browser, so the router's rules
 * are unit-tested in Node (test/core.test.ts).
 */

/**
 * Split a hash into the page name and its argument: "#/rewrite/0.2" → { page: 'rewrite', arg: '0.2' }.
 * No hash is the home page (''). A badly encoded argument ("%E0%A4%A", from a mistyped or cut-off
 * link) is kept as typed instead of throwing, so the router still draws a page.
 */
export function parseHash(hash: string): { page: string; arg?: string } {
  const [page = '', arg] = hash.replace(/^#\/?/, '').split('/');
  if (!arg) return { page };
  try {
    return { page, arg: decodeURIComponent(arg) };
  } catch {
    return { page, arg };
  }
}

/**
 * Did moving from one hash to another change the page (not just its argument)? Only then does
 * the router cross-fade and move focus to the new heading.
 *
 * Having no hash at all counts as different from "#/", even though both show the home page:
 * clicking the logo on a freshly opened site (no hash → "#/") should still move focus to the
 * page heading, as any other navigation does.
 */
export function pageChanged(from: string, to: string): boolean {
  const none = (hash: string): boolean => hash === '' || hash === '#';
  if (none(from) !== none(to)) return true; // one of them has no hash at all
  return parseHash(from).page !== parseHash(to).page;
}
