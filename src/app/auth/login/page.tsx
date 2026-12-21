import { Suspense } from 'react';
import { LoginForm } from '@/components/AuthForms';

export default function Page() {
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>Chargement...</div>}>
      <LoginForm />
    </Suspense>
  );
}
