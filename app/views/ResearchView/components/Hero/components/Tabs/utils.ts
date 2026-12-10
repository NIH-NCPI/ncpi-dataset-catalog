/**
 * Renders a tab label, with an optional count.
 * @param label - Tab label.
 * @param count - Optional count to display.
 * @returns Tab label, with optional count.
 */
export function renderTabLabel(label: string, count?: number): string {
  if (!count) return label;

  return `${label} (${count})`;
}
