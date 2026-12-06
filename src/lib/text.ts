/** The same text without the asterisks (titles, labels). */
export function plainText(text: string): string {
  return text.replace(/\*([^*]+)\*/g, '$1').replace(/\*/g, '');
}

/** A one-per-line field as its non-empty lines. */
export function lines(text: string): string[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}
