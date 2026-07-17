import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'solid' | 'outline' | 'ghost';

const variantStyles: Record<Variant, string> = {
  solid:
    'bg-ivory text-ink hover:bg-gold hover:text-ink border border-transparent',
  outline:
    'border border-ivory/40 text-ivory hover:border-gold hover:text-gold',
  ghost: 'text-ivory/70 hover:text-gold',
};

const baseStyles =
  'inline-flex items-center justify-center px-8 py-3 text-xs uppercase tracking-wide2 transition-colors duration-300';

type ButtonProps = {
  variant?: Variant;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export function Button({ variant = 'solid', href, className, children, ...props }: ButtonProps) {
  const styles = cn(baseStyles, variantStyles[variant], className);

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
