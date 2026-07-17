import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="mt-6 font-serif text-4xl font-light leading-tight text-ivory md:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-6 text-base leading-relaxed text-ivory/60">{description}</p>
      )}
    </div>
  );
}
