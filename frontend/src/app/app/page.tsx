'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AppIndexRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/app/overview');
  }, [router]);

  return (
    <div className="flex items-center justify-center h-64 text-xs font-mono text-slate-500">
      Redirecting to Command Center...
    </div>
  );
}
