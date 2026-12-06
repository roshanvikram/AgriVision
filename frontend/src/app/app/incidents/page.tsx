'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { HistoryView } from '@/components/HistoryView';

export default function IncidentsPage() {
  const router = useRouter();

  return (
    <div className="w-full">
      <HistoryView 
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
