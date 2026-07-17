'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import type { EnquirySubject } from '@/types';

type EnquiryFormProps = {
  artworkSlug: string;
  artworkTitle: string;
};

const PROVENANCE_MESSAGE =
  'Please share the provenance documentation for this work.';

export function EnquiryForm({ artworkSlug, artworkTitle }: EnquiryFormProps) {
  const { user } = useAuth();
  const [subject, setSubject] = useState<EnquirySubject | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border border-gold/40 px-8 py-10 text-center">
        <p className="eyebrow">Enquiry Received</p>
        <p className="mt-4 text-sm leading-relaxed text-ivory/70">
          Thank you. A member of the house will reply regarding{' '}
          <span className="text-ivory">{artworkTitle}</span> within 48 hours.
        </p>
      </div>
    );
  }

  if (!subject) {
    return (
      <div className="flex flex-col gap-4 sm:flex-row">
        <Button onClick={() => setSubject('acquisition')}>Enquire to Acquire</Button>
        <Button variant="outline" onClick={() => setSubject('provenance')}>
          Request Provenance
        </Button>
      </div>
    );
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    try {
      await apiFetch('/enquiries', {
        method: 'POST',
        body: JSON.stringify({
          artworkSlug,
          subject,
          name: String(form.get('name')),
          email: String(form.get('email')),
          message: String(form.get('message')),
        }),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <p className="eyebrow">
        {subject === 'acquisition' ? 'Acquisition Enquiry' : 'Provenance Request'}
      </p>

      <TextField label="Name" name="name" defaultValue={user?.name ?? ''} required />
      <TextField
        label="Email"
        name="email"
        type="email"
        defaultValue={user?.email ?? ''}
        required
      />
      <TextField
        label="Message"
        name="message"
        multiline
        defaultValue={subject === 'provenance' ? PROVENANCE_MESSAGE : ''}
        placeholder="Tell us about your interest in this work…"
        required
      />

      {error && <p className="text-sm text-gold">{error}</p>}

      <div className="flex flex-col gap-4 sm:flex-row">
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send Enquiry'}
        </Button>
        <Button type="button" variant="ghost" onClick={() => setSubject(null)}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
