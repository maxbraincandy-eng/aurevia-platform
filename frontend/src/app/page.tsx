import { Hero } from '@/components/home/Hero';
import { FeaturedWorks } from '@/components/home/FeaturedWorks';
import { PillarsSection } from '@/components/home/PillarsSection';
import { ManifestoSection } from '@/components/home/ManifestoSection';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWorks />
      <PillarsSection />
      <ManifestoSection />
    </>
  );
}
