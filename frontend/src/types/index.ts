export type ArtworkMedium = 'painting' | 'digital';
export type ArtworkStatus = 'available' | 'sold' | 'auction';

export interface Artist {
  id: string;
  name: string;
  slug: string;
  bio: string;
  nationality: string;
  birthYear?: number;
  portraitUrl: string;
  featured: boolean;
}

export interface Artwork {
  id: string;
  title: string;
  slug: string;
  artist: Artist | null;
  medium: ArtworkMedium;
  description: string;
  price: { amount: number; currency: string };
  imageUrl: string;
  widthCm?: number;
  heightCm?: number;
  year?: number;
  status: ArtworkStatus;
  featured: boolean;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pages: number;
}

export interface ArtistProfile {
  artist: Artist;
  artworks: Artwork[];
}

export type UserRole = 'collector' | 'artist';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export type EnquirySubject = 'acquisition' | 'provenance';

export type AuctionStatus = 'upcoming' | 'live' | 'ended';

export interface PublicBid {
  amount: number;
  bidder: string;
  at: string;
}

export interface Auction {
  id: string;
  artworkSlug: string;
  artwork: Artwork | null;
  startingBid: number;
  minIncrement: number;
  currency: string;
  startsAt: string;
  endsAt: string;
  status: AuctionStatus;
  currentBid: number | null;
  nextMinimumBid: number;
  bidCount: number;
  bids: PublicBid[];
}
