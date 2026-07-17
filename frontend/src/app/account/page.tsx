'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <Container className="flex min-h-[60vh] items-center justify-center">
        <p className="text-xs uppercase tracking-wide2 text-ivory/40">Loading…</p>
      </Container>
    );
  }

  return (
    <Container className="py-20">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow">Your Account</p>
        <h1 className="mt-6 font-serif text-4xl font-light text-ivory">
          Welcome, {user.name}
        </h1>

        <dl className="hairline mt-12 space-y-6 pt-10">
          <div className="flex justify-between gap-8">
            <dt className="text-xs uppercase tracking-wide2 text-ivory/50">Name</dt>
            <dd className="text-sm text-ivory">{user.name}</dd>
          </div>
          <div className="flex justify-between gap-8">
            <dt className="text-xs uppercase tracking-wide2 text-ivory/50">Email</dt>
            <dd className="text-sm text-ivory">{user.email}</dd>
          </div>
          <div className="flex justify-between gap-8">
            <dt className="text-xs uppercase tracking-wide2 text-ivory/50">Membership</dt>
            <dd className="text-sm capitalize text-gold">{user.role}</dd>
          </div>
        </dl>

        <div className="hairline mt-12 flex flex-col gap-4 pt-10 sm:flex-row">
          <Button href="/discover" variant="outline">
            Browse the Collection
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              logout();
              router.push('/');
            }}
          >
            Sign Out
          </Button>
        </div>
      </div>
    </Container>
  );
}
