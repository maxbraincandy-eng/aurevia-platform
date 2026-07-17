'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { apiFetch } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { useAuth } from '@/context/AuthContext';
import type { Auction } from '@/types';

export function BidForm({ auction }: { auction: Auction }) {
  const router = useRouter();
  const { user, token, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (auction.status !== 'live') return null;

  if (loading) {
    return <p className="text-xs uppercase tracking-wide2 text-ivory/40">Loading…</p>;
  }

  if (!user) {
    return (
      <div className="border border-ivory/15 px-6 py-6">
        <p className="text-sm text-ivory/60">
          Bidding is reserved for registered members of the house.
        </p>
        <div className="mt-4 flex gap-6">
          <Link
            href="/login"
            className="text-xs uppercase tracking-wide2 text-gold hover:text-gold-light"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="text-xs uppercase tracking-wide2 text-ivory/70 hover:text-gold"
          >
            Create an Account
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setConfirmation(null);
    setSubmitting(true);

    const form = event.currentTarget;
    const amount = Number(new FormData(form).get('amount'));

    try {
      const updated = await apiFetch<Auction>(
        `/auctions/${encodeURIComponent(auction.artworkSlug)}/bids`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify({ amount }),
        }
      );
      form.reset();
      setConfirmation(
        `Your bid of ${formatPrice(amount, updated.currency)} has been placed.`
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to place bid');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label
        htmlFor="amount"
        className="text-xs uppercase tracking-wide2 text-ivory/50"
      >
        Your Bid ({auction.currency}) — minimum{' '}
        {formatPrice(auction.nextMinimumBid, auction.currency)}
      </label>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row">
        <input
          id="amount"
          name="amount"
          type="number"
          min={auction.nextMinimumBid}
          step={auction.minIncrement}
          defaultValue={auction.nextMinimumBid}
          required
          className="w-full border-b border-ivory/20 bg-transparent py-3 text-sm text-ivory focus:border-gold focus:outline-none sm:max-w-[200px]"
        />
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Placing Bid…' : 'Place Bid'}
        </Button>
      </div>
      {error && <p className="mt-4 text-sm text-gold">{error}</p>}
      {confirmation && <p className="mt-4 text-sm text-ivory/70">{confirmation}</p>}
    </form>
  );
}
