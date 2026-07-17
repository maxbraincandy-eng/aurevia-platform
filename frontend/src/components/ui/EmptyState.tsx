type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="hairline mt-16 py-24 text-center">
      <p className="font-serif text-2xl font-light text-ivory/80">{title}</p>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ivory/50">
        {description}
      </p>
    </div>
  );
}
