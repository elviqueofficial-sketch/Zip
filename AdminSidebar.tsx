// components/admin/AdminSidebar.tsx
// Collapsible sidebar for admin panel — desktop fixed, mobile overlay

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import toast from 'react-hot-toast';
import {
  Dumbbell, LayoutDashboard, Users, MessageSquare,
  ClipboardList, LogOut, Menu, X, ExternalLink, Bell,
} from 'lucide-react';

const navItems = [
  { href: '/admin/dashboard',  label: 'Dashboard',   icon: LayoutDashboard },
  { href: '/admin/members',    label: 'Members',      icon: Users },
  { href: '/admin/enquiries',  label: 'Enquiries',    icon: MessageSquare },
  { href: '/admin/admissions', label: 'Admissions',   icon: ClipboardList },
  { href: '/admin/reminders',  label: 'WA Reminders', icon: Bell },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router   = useRouter();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success('Signed out');
      router.replace('/admin/login');
    } catch {
      toast.error('Sign-out failed');
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-fire rounded-lg flex items-center justify-center flex-shrink-0">
            <Dumbbell size={16} className="text-white" />
          </div>
          <span
            className="font-display text-xl tracking-widest text-white"
            style={{ fontFamily: 'Bebas Neue, Impact, sans-serif' }}
          >
            IRON<span className="text-fire-500">FORGE</span>
          </span>
        </div>
        <p className="text-forge-600 text-xs mt-1 ml-10 uppercase tracking-widest">Admin Panel</p>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                active
                  ? 'bg-fire-900/40 text-fire-300 border border-fire-900/50'
                  : 'text-forge-400 hover:text-forge-100 hover:bg-white/5'
              }`}
            >
              <Icon size={16} className={active ? 'text-fire-400' : ''} />
              <span className="font-condensed font-600 uppercase tracking-wide text-xs">{label}</span>
              {active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-fire-400" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/5 space-y-1">
        {/* Visit website */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-forge-500 hover:text-forge-200 hover:bg-white/5 transition-all"
        >
          <ExternalLink size={14} />
          <span className="font-condensed text-xs uppercase tracking-wide">View Website</span>
        </a>

        {/* User info + logout */}
        <div className="px-3 py-2 mt-2">
          <p className="text-forge-600 text-xs truncate mb-1">{user?.email}</p>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-forge-500 hover:text-red-400 transition-colors text-xs"
          >
            <LogOut size={13} />
            <span className="font-condensed uppercase tracking-wide">Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-3 left-3 z-50 w-10 h-10 bg-forge-900 border border-white/10 rounded-lg flex items-center justify-center text-forge-300"
      >
        <Menu size={18} />
      </button>

      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`md:hidden fixed top-0 left-0 bottom-0 z-50 w-64 bg-forge-900 border-r border-white/5 transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 text-forge-400 hover:text-white"
        >
          <X size={18} />
        </button>
        <SidebarContent />
      </aside>

      {/* Desktop fixed sidebar */}
      <aside className="hidden md:flex flex-col fixed top-0 left-0 bottom-0 w-64 bg-forge-900 border-r border-white/5 z-30">
        <SidebarContent />
      </aside>
    </>
  );
}
