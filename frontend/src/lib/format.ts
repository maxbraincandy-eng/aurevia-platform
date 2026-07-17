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

export const AUCTION_STATUS_LABELS: Record<string, string> = {
  live: 'Live Now',
  upcoming: 'Upcoming',
  ended: 'Concluded',
};

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'UTC',
    hour12: false,
  }).format(new Date(iso));
}
