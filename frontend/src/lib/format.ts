export function formatPrice(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDimensions(widthCm?: number, heightCm?: number): string | null {
  if (!widthCm || !heightCm) return null;
  return `${widthCm} × ${heightCm} cm`;
}

export const MEDIUM_LABELS: Record<string, string> = {
  painting: 'Original Painting',
  digital: 'Digital Work',
};

export const STATUS_LABELS: Record<string, string> = {
  available: 'Available',
  sold: 'Sold',
  auction: 'At Auction',
};
