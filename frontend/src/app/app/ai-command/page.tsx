'use client';

import React from 'react';
import { AgriSenseChatView } from '@/components/AgriSenseChatView';

export default function AiCommandPage() {
  return (
    <div className="w-full">
      <AgriSenseChatView language="en" />
    </div>
  );
}
