import { Suspense } from 'react';
import { RegisterForm } from '@/components/AuthForms';

export default function Page() {
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>Chargement...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
