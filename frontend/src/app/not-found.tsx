import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 font-serif text-4xl font-light text-ivory md:text-5xl">
        This work is not on view
      </h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/60">
        The page you are looking for has been moved, sold, or never existed.
      </p>
      <div className="mt-12">
        <Button href="/">Return to the Gallery</Button>
      </div>
    </Container>
  );
}
