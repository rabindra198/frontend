'use client';
// src/components/Navbar.tsx

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  LayoutDashboard, TrendingUp, BarChart2, Brain,
  CreditCard, User, LogOut, Menu, X, Activity, ChevronDown
} from 'lucide-react';

const navLinks = [
  { href: '/',            label: 'Home',         icon: Activity },
  { href: '/dashboard',   label: 'Dashboard',    icon: LayoutDashboard },
  { href: '/market',      label: 'Market',       icon: TrendingUp },
  { href: '/prediction',  label: 'Prediction',   icon: Brain },
  { href: '/subscription',label: 'Subscription', icon: CreditCard },
  { href: '/profile',     label: 'Profile',      icon: User },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">

      {/* Ticker bar */}
     
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-8 h-8 rounded border border-accent-cyan/50 flex items-center justify-center
                              bg-accent-cyan/10 group-hover:bg-accent-cyan/20 transition-all">
                <BarChart2 size={16} className="text-accent-cyan" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent-green pulse-dot" />
            </div>
            <div>
              <span className="font-display text-xl font-bold gradient-text-cyan">NEPSE</span>
              <span className="font-display text-xl font-bold text-white"> VISION</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded text-sm font-medium transition-all
                  ${isActive(href)
                    ? 'text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <Icon size={14} />
                {label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <div className="relative">
                <button onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded border border-border-dim
                             hover:border-accent-cyan/40 transition-all text-sm">
                  <div className="w-7 h-7 rounded bg-accent-cyan/20 flex items-center justify-center
                                  border border-accent-cyan/30 text-accent-cyan font-bold text-xs">
                    {session.user?.name?.[0]?.toUpperCase() ?? 'U'}
                  </div>
                  <span className="text-slate-300 max-w-24 truncate">{session.user?.name}</span>
                  <ChevronDown size={12} className="text-slate-500" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-full mt-1 w-48 card-glass rounded-lg border border-border-dim shadow-xl">
                    <Link href="/profile" onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-t-lg">
                      <User size={14} /> Profile
                    </Link>
                    <button onClick={() => signOut({ callbackUrl: '/login' })}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-accent-red hover:bg-accent-red/10 rounded-b-lg">
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <Link href="/login"
                  className="px-4 py-2 text-sm text-slate-300 hover:text-white border border-border-dim
                             hover:border-slate-500 rounded transition-all">
                  Log In
                </Link>
                <Link href="/signup"
                  className="px-4 py-2 text-sm text-bg-primary bg-accent-cyan hover:bg-accent-cyan/90
                             rounded font-semibold transition-all">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-dim bg-bg-secondary">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium
                  ${isActive(href)
                    ? 'text-accent-cyan bg-accent-cyan/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <Icon size={16} />
                {label}
              </Link>
            ))}
            {session ? (
              <button onClick={() => signOut({ callbackUrl: '/login' })}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm text-accent-red hover:bg-accent-red/10 mt-2">
                <LogOut size={16} /> Sign Out
              </button>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link href="/login" onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2 text-sm border border-border-dim rounded text-slate-300">
                  Log In
                </Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center px-4 py-2 text-sm bg-accent-cyan text-bg-primary rounded font-semibold">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
