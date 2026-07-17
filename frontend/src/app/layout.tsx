import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: {
    default: 'AUREVIA — Luxury Digital Art House',
    template: '%s · AUREVIA',
  },
  description:
    'AUREVIA is a premium digital art marketplace and luxury online gallery. Discover, collect, and exhibit exceptional original paintings and digital artworks.',
  keywords: ['digital art', 'art marketplace', 'luxury gallery', 'collect art', 'auctions'],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <AuthProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
