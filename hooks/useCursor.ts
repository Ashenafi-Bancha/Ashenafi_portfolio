/**
 * Props that make the custom cursor grow and show a label over an element.
 * Usage: <a {...cursor('View')}>…</a>
 */
export const cursor = (label: string) => ({ 'data-cursor': label });
