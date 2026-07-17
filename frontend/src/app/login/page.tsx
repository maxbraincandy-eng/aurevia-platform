'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    try {
      await login(String(form.get('email')), String(form.get('password')));
      router.push('/account');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in');
      setSubmitting(false);
    }
  };

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="w-full max-w-md">
        <p className="eyebrow text-center">Members</p>
        <h1 className="mt-6 text-center font-serif text-4xl font-light text-ivory">
          Sign In
        </h1>

        <form onSubmit={handleSubmit} className="mt-12 space-y-8">
          <TextField label="Email" name="email" type="email" autoComplete="email" required />
          <TextField
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />

          {error && <p className="text-sm text-gold">{error}</p>}

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? 'Signing In…' : 'Sign In'}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-ivory/50">
          New to AUREVIA?{' '}
          <Link href="/register" className="text-ivory underline-offset-4 hover:text-gold">
            Create an account
          </Link>
        </p>
      </div>
    </Container>
  );
}
