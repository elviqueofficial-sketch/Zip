// components/public/Footer.tsx

import Link from 'next/link';
import { Dumbbell, Instagram, Facebook, Youtube, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forge-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-fire rounded-lg flex items-center justify-center">
                <Dumbbell size={20} className="text-white" />
              </div>
              <span className="font-display text-2xl tracking-widest text-white">
                IRON<span className="text-fire-500">FORGE</span>
              </span>
            </div>
            <p className="text-forge-400 text-sm leading-relaxed max-w-sm mb-6">
              Where iron meets willpower. IronForge Gym is your ultimate destination for building strength, endurance, and a champion mindset.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook,  href: '#', label: 'Facebook' },
                { icon: Youtube,   href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-forge-800 border border-white/5 rounded-lg flex items-center justify-center text-forge-400 hover:text-fire-400 hover:border-fire-800 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-condensed font-700 text-xs uppercase tracking-widest text-forge-400 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: '/',          label: 'Home' },
                { href: '/plans',     label: 'Membership Plans' },
                { href: '/admission', label: 'Join Now' },
                { href: '/contact',   label: 'Contact Us' },
                { href: '/admin',     label: 'Admin Login' },
              ].map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-forge-400 hover:text-fire-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-condensed font-700 text-xs uppercase tracking-widest text-forge-400 mb-4">Find Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-forge-400">
                <MapPin size={15} className="text-fire-600 mt-0.5 flex-shrink-0" />
                <span>12 Powerhouse Lane, Sector 5<br />Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-forge-400">
                <Phone size={15} className="text-fire-600 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-forge-400">
                <Mail size={15} className="text-fire-600 flex-shrink-0" />
                <span>hello@ironforge.gym</span>
              </li>
            </ul>
            <div className="mt-4 text-xs text-forge-600">
              <p>Mon–Sat: 5:00 AM – 10:00 PM</p>
              <p>Sunday: 6:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-forge-600 text-xs">
            © {new Date().getFullYear()} IronForge Gym. All rights reserved.
          </p>
          <p className="text-forge-700 text-xs">
            Forge Your Legend. Every. Single. Day.
          </p>
        </div>
      </div>
    </footer>
  );
}
