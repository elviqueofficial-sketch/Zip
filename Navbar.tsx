// components/public/Navbar.tsx
// Top navigation bar for the public website

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Dumbbell } from 'lucide-react';

const navLinks = [
  { href: '/',          label: 'Home' },
  { href: '/plans',     label: 'Plans' },
  { href: '/admission', label: 'Join Now' },
  { href: '/contact',   label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Glassmorphism background */}
      <div className="absolute inset-0 bg-forge-950/80 backdrop-blur-md border-b border-white/5" />

      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-gradient-fire rounded-lg flex items-center justify-center shadow-fire group-hover:shadow-fire-lg transition-shadow">
            <Dumbbell size={20} className="text-white" />
          </div>
          <span className="font-display text-2xl tracking-widest text-white">
            IRON<span className="text-fire-500">FORGE</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  px-4 py-2 rounded-md font-condensed font-600 text-sm uppercase tracking-wider
                  transition-all duration-200
                  ${isActive
                    ? 'text-fire-400 bg-fire-900/20'
                    : 'text-forge-300 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                {link.label}
              </Link>
            );
          })}

          {/* CTA Button */}
          <Link href="/admission" className="ml-4 btn-fire text-sm py-2 px-5">
            Start Today
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-forge-300 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {open && (
        <div className="relative md:hidden bg-forge-900 border-b border-white/10">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 font-condensed font-700 text-sm uppercase tracking-wider text-forge-200 hover:text-fire-400 hover:bg-fire-900/10 transition-colors border-b border-white/5 last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <div className="px-6 py-4">
            <Link href="/admission" onClick={() => setOpen(false)} className="btn-fire w-full justify-center text-sm">
              Start Today
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
