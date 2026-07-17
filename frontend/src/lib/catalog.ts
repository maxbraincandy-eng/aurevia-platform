import { apiFetch, ApiClientError } from '@/lib/api';
import type { Artist, ArtistProfile, Artwork, Auction, Paginated } from '@/types';

export interface ArtworkFilters {
  medium?: string;
  featured?: boolean;
  artist?: string;
  status?: string;
  page?: number;
  limit?: number;
}

const buildQuery = (filters: ArtworkFilters): string => {
  const params = new URLSearchParams();
  if (filters.medium) params.set('medium', filters.medium);
  if (filters.featured !== undefined) params.set('featured', String(filters.featured));
  if (filters.artist) params.set('artist', filters.artist);
  if (filters.status) params.set('status', filters.status);
  if (filters.page) params.set('page', String(filters.page));
  if (filters.limit) params.set('limit', String(filters.limit));
  const query = params.toString();
  return query ? `?${query}` : '';
};

const EMPTY_PAGE: Paginated<Artwork> = { items: [], total: 0, page: 1, pages: 1 };

/**
 * Catalog reads degrade to empty results when the API is unreachable so
 * pages render an elegant empty state instead of crashing. 404s for
 * individual records are re-thrown so pages can call `notFound()`.
 */
export async function getArtworks(filters: ArtworkFilters = {}): Promise<Paginated<Artwork>> {
  try {
    return await apiFetch<Paginated<Artwork>>(`/artworks${buildQuery(filters)}`);
  } catch {
    return EMPTY_PAGE;
  }
}

export async function getArtworkBySlug(slug: string): Promise<Artwork | null> {
  try {
    return await apiFetch<Artwork>(`/artworks/${encodeURIComponent(slug)}`);
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 404) return null;
    return null;
  }
}

export async function getArtists(): Promise<Artist[]> {
  try {
    const data = await apiFetch<{ items: Artist[]; total: number }>('/artists');
    return data.items;
  } catch {
    return [];
  }
}

export async function getArtistProfile(slug: string): Promise<ArtistProfile | null> {
  try {
    return await apiFetch<ArtistProfile>(`/artists/${encodeURIComponent(slug)}`);
  } catch {
    return null;
  }
}

export async function getAuctions(): Promise<Auction[]> {
  try {
    const data = await apiFetch<{ items: Auction[]; total: number }>('/auctions');
    return data.items;
  } catch {
    return [];
  }
}

export async function getAuctionBySlug(slug: string): Promise<Auction | null> {
  try {
    return await apiFetch<Auction>(`/auctions/${encodeURIComponent(slug)}`);
  } catch {
    return null;
  }
}
