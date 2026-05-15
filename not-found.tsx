// app/not-found.tsx
// 404 page

import Link from 'next/link';
import { Dumbbell } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-forge-950 flex flex-col items-center justify-center px-4 text-center">
      <div className="w-14 h-14 bg-gradient-fire rounded-xl flex items-center justify-center mb-6">
        <Dumbbell size={28} className="text-white" />
      </div>
      <h1
        className="font-display text-8xl text-fire-500 mb-4"
        style={{ fontFamily: 'Bebas Neue, Impact, sans-serif' }}
      >
        404
      </h1>
      <p className="text-forge-400 text-lg mb-2">Page not found.</p>
      <p className="text-forge-600 text-sm mb-8">
        Even the strongest athletes miss a rep sometimes.
      </p>
      <Link href="/" className="btn-fire">
        Back to Home
      </Link>
    </div>
  );
}
