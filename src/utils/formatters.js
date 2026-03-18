export function formatTimestamp(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export const PRICE_RANGES = [
  { label: '$0–$50',    color: '#22c55e' },
  { label: '$50–$100',  color: '#f59e0b' },
  { label: '$100–$150', color: '#f97316' },
  { label: '$150–$200', color: '#ef4444' },
  { label: '$200+',     color: '#a855f7' },
];

export function getPriceColor(pricePoint) {
  const match = PRICE_RANGES.find(r => r.label === pricePoint);
  return match ? match.color : '#22c55e';
}
