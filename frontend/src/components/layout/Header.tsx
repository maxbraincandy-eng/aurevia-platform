import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { HeaderAuth } from './HeaderAuth';

const navigation = [
  { label: 'Discover', href: '/discover' },
  { label: 'Artists', href: '/artists' },
  { label: 'Auctions', href: '/auctions' },
  { label: 'Exhibitions', href: '/exhibitions' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ivory/10 bg-ink/90 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-luxe text-ivory">
          AUREVIA
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-wide2 text-ivory/70 transition-colors duration-300 hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-8">
          <HeaderAuth />
          <Link
            href="/sell"
            className="border border-ivory/40 px-6 py-2.5 text-xs uppercase tracking-wide2 text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            Sell With Us
          </Link>
        </div>
      </Container>
    </header>
  );
}
