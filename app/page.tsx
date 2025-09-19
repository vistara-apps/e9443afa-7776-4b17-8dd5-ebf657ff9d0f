import { AppShell } from '@/components/AppShell';
import { HeroSection } from '@/components/HeroSection';
import { FeatureGrid } from '@/components/FeatureGrid';
import { CTASection } from '@/components/CTASection';

export default function HomePage() {
  return (
    <AppShell>
      <div className="min-h-screen">
        <HeroSection />
        <FeatureGrid />
        <CTASection />
      </div>
    </AppShell>
  );
}
