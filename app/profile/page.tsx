import { AppShell } from '@/components/AppShell';
import { UserProfile } from '@/components/UserProfile';

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="container mx-auto px-6 py-8">
        <UserProfile variant="founder" />
      </div>
    </AppShell>
  );
}
