import { AppShell } from '@/components/AppShell';
import { UserProfile } from '@/components/UserProfile';
import { StartupForm } from '@/components/StartupForm';

export default function ProfilePage() {
  // Mock user ID - in real app, get from auth context
  const userId = 'user-123';

  return (
    <AppShell>
      <div className="container mx-auto px-6 py-8 space-y-12">
        <UserProfile variant="founder" />
        <StartupForm userId={userId} />
      </div>
    </AppShell>
  );
}
