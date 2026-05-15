// app/layout.tsx
// Root layout — wraps every page in the app

import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'IronForge Gym — Forge Your Legend',
  description: 'Premium fitness center. Transform your body, forge your character. Join IronForge Gym today.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Preconnect for Google Fonts performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-forge-950 text-forge-50 font-body antialiased">
        {/* Toast notifications for success/error feedback */}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1f1f1f',
              color: '#f5f5f5',
              border: '1px solid rgba(234, 88, 12, 0.3)',
              fontFamily: 'Barlow, sans-serif',
            },
            success: {
              iconTheme: { primary: '#ea580c', secondary: '#0a0a0a' },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
