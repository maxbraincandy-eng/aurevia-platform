'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export function HeaderAuth() {
  const { user, loading } = useAuth();

  if (loading) {
    return <span className="w-16" aria-hidden />;
  }

  return (
    <Link
      href={user ? '/account' : '/login'}
      className="text-xs uppercase tracking-wide2 text-ivory/70 transition-colors duration-300 hover:text-gold"
    >
      {user ? user.name.split(' ')[0] : 'Sign In'}
    </Link>
  );
}
