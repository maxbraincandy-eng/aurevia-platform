'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';

const roles: Array<{ value: UserRole; label: string; description: string }> = [
  { value: 'collector', label: 'Collector', description: 'Acquire and follow works' },
  { value: 'artist', label: 'Artist', description: 'Present work for consignment' },
];

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [role, setRole] = useState<UserRole>('collector');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    try {
      await register({
        name: String(form.get('name')),
        email: String(form.get('email')),
        password: String(form.get('password')),
        role,
      });
      router.push('/account');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account');
      setSubmitting(false);
    }
  };

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="w-full max-w-md">
        <p className="eyebrow text-center">Join the House</p>
        <h1 className="mt-6 text-center font-serif text-4xl font-light text-ivory">
          Create an Account
        </h1>

        <form onSubmit={handleSubmit} className="mt-12 space-y-8">
          <div className="grid grid-cols-2 gap-4">
            {roles.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRole(option.value)}
                className={cn(
                  'border px-4 py-4 text-left transition-colors duration-300',
                  role === option.value
                    ? 'border-gold text-gold'
                    : 'border-ivory/20 text-ivory/60 hover:border-ivory/50'
                )}
              >
                <span className="block text-xs uppercase tracking-wide2">{option.label}</span>
                <span className="mt-1 block text-xs text-ivory/40">{option.description}</span>
              </button>
            ))}
          </div>

          <TextField label="Full Name" name="name" autoComplete="name" required />
          <TextField label="Email" name="email" type="email" autoComplete="email" required />
          <TextField
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />

          {error && <p className="text-sm text-gold">{error}</p>}

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? 'Creating Account…' : 'Create Account'}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-ivory/50">
          Already a member?{' '}
          <Link href="/login" className="text-ivory underline-offset-4 hover:text-gold">
            Sign in
          </Link>
        </p>
      </div>
    </Container>
  );
}
