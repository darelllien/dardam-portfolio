'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export default function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-sky-700"
    >
      <Printer className="h-4 w-4" />
      <span>Download / Save as PDF</span>
    </button>
  );
}