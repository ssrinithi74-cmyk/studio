import { Header } from '@/components/layout/header';
import { CameraTool } from '@/components/form-feedback/camera-tool';

export default function FormFeedbackPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="AI Form Feedback" />
      <main className="flex-1 p-4 md:p-8">
        <CameraTool />
      </main>
    </div>
  );
}
