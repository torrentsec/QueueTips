/**
 * Copying text to the clipboard
 * =============================
 *
 * Uses the asynchronous Clipboard API where the browser allows it. Some browsers refuse it (no secure
 * context, no permission, older WebViews in Korean messenger apps), so there is a fallback through a
 * hidden textarea and the older `execCommand('copy')`.
 */

/** Copy text. Resolves to false if neither method worked; the caller then selects the text for the person. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    /* fall through to the older method */
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.style.cssText = 'position:fixed;opacity:0;';
  document.body.appendChild(area);
  area.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  area.remove();
  return copied;
}
