'use client';

import React from 'react';
import { CropFieldsView } from '@/components/CropFieldsView';

export default function DigitalTwinPage() {
  return (
    <div className="w-full">
      <CropFieldsView language="en" onNewScan={() => {}} />
    </div>
  );
}
