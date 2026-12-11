/**
 * Saving a file to the person's device
 * ====================================
 *
 * Browsers download a file when a link with a `download` attribute is clicked. We make a temporary
 * object URL for the data, click a temporary link, and release the URL shortly after (releasing it
 * at once can cancel the download in some browsers).
 */

/** Save a Blob under the given file name. */
export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: fileName });
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** Save text (e.g. a JSON backup) under the given file name and MIME type. */
export const downloadText = (fileName: string, text: string, type: string): void =>
  downloadBlob(new Blob([text], { type }), fileName);
