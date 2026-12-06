'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { DashboardView } from '@/components/DashboardView';

export default function OverviewPage() {
  const router = useRouter();

  return (
    <div className="w-full">
      <DashboardView 
        language="en"
        onSelectScan={(scanId) => {
          router.push(`/?tab=report&scanId=${scanId}`);
        }}
        onNewScan={() => {
          router.push('/?tab=scanner');
        }}
      />
    </div>
  );
}
