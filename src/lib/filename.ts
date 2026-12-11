/** ASCII file stem from the CV name ("Min-ji (Grace) Kim" -> "Min-Ji-Grace-Kim"); Hangul-only names give ''. */
export function nameStem(fullName: string): string {
  return fullName.normalize('NFKD').replace(/[̀-ͯ]/g, '').split(/\s+/)
    .map((p) => p.replace(/[^A-Za-z]/g, '')).filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1).toLowerCase()).join('-');
}

/**
 * Print to PDF with a file name recruiters can file: browsers name the PDF after document.title,
 * so it is set to "Name-CV" (or "Name-Cover-Letter") for the print and restored afterwards.
 */
export function printAs(fullName: string, kind: 'CV' | 'Cover-Letter'): void {
  const prev = document.title;
  const stem = nameStem(fullName);
  document.title = stem ? `${stem}-${kind}` : kind;
  addEventListener('afterprint', () => { document.title = prev; }, { once: true });
  window.print();
}
