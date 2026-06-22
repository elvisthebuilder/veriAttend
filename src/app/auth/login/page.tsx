'use client';

import React, { Suspense } from 'react';
import LoginForm from '@/components/loginform';

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-background p-4 pattern-grid-lg">
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
