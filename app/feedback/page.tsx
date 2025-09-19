import { AppShell } from '@/components/AppShell';
import { PitchDeckUploader } from '@/components/PitchDeckUploader';
import { AIReviewPanel } from '@/components/AIReviewPanel';

export default function FeedbackPage() {
  // Mock user ID - in real app, get from auth context
  const userId = 'user-123';

  return (
    <AppShell>
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-h1 text-text-primary mb-8">Get AI-Powered Pitch Feedback</h1>
          <div className="grid lg:grid-cols-1 gap-8">
            <AIReviewPanel variant="suggestions" userId={userId} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
