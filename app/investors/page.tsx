import { AppShell } from '@/components/AppShell';
import { InvestorSelector } from '@/components/InvestorSelector';

export default function InvestorsPage() {
  // Mock user ID - in real app, get from auth context
  const userId = 'user-123';

  return (
    <AppShell>
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-h1 text-text-primary mb-8">Find Matching Investors</h1>
          <InvestorSelector variant="filterable" userId={userId} />
        </div>
      </div>
    </AppShell>
  );
}
