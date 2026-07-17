import Link from 'next/link';
import { cn } from '@/lib/utils';

const filters = [
  { label: 'All Works', value: undefined },
  { label: 'Original Paintings', value: 'painting' },
  { label: 'Digital Art', value: 'digital' },
];

export function MediumFilter({ active }: { active?: string }) {
  return (
    <nav className="flex flex-wrap gap-x-10 gap-y-3" aria-label="Filter by medium">
      {filters.map((filter) => {
        const isActive = active === filter.value;
        return (
          <Link
            key={filter.label}
            href={filter.value ? `/discover?medium=${filter.value}` : '/discover'}
            className={cn(
              'border-b pb-2 text-xs uppercase tracking-wide2 transition-colors duration-300',
              isActive
                ? 'border-gold text-gold'
                : 'border-transparent text-ivory/50 hover:text-ivory'
            )}
          >
            {filter.label}
          </Link>
        );
      })}
    </nav>
  );
}
