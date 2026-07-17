import Link from 'next/link';
import { Container } from '@/components/ui/Container';

const columns = [
  {
    heading: 'Collect',
    links: [
      { label: 'Discover Artworks', href: '/discover' },
      { label: 'Original Paintings', href: '/discover?medium=painting' },
      { label: 'Digital Art', href: '/discover?medium=digital' },
      { label: 'Auctions', href: '/auctions' },
    ],
  },
  {
    heading: 'Artists',
    links: [
      { label: 'Sell With Us', href: '/sell' },
      { label: 'Artist Profiles', href: '/artists' },
      { label: 'Collections', href: '/collections' },
    ],
  },
  {
    heading: 'House',
    links: [
      { label: 'Exhibitions', href: '/exhibitions' },
      { label: 'About AUREVIA', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="hairline bg-ink">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <p className="font-serif text-xl tracking-luxe text-ivory">AUREVIA</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/50">
              A luxury digital art house. Exceptional works, thoughtfully curated.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.heading}>
              <p className="eyebrow">{column.heading}</p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory/60 transition-colors duration-300 hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline mt-16 flex flex-col items-center justify-between gap-4 pt-8 md:flex-row">
          <p className="text-xs text-ivory/40">
            © {new Date().getFullYear()} AUREVIA. All rights reserved.
          </p>
          <p className="text-xs uppercase tracking-wide2 text-ivory/40">
            Curated with intention
          </p>
        </div>
      </Container>
    </footer>
  );
}
