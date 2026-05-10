import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { HighlightsGrid } from '@/components/home/HighlightsGrid';
import { SocialProof } from '@/components/home/SocialProof';
import { CTASection } from '@/components/home/CTASection';
import { JsonLd } from '@/components/seo/JsonLd';
import { generateHairSalonSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Koloryzacja, Strzyżenia, Stylizacje Ślubne`,
  description: SITE_CONFIG.description,
  alternates: { canonical: SITE_CONFIG.url },
};

export default function Home() {
  return (
    <>
      <JsonLd data={generateHairSalonSchema()} />
      <HeroSection />
      <HighlightsGrid />
      <SocialProof />
      <CTASection />
    </>
  );
}
