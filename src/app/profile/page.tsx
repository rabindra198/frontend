'use client';
// src/app/profile/page.tsx

import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import {
  User, Mail, Shield, Edit2, Save, X, LogOut,
  Crown, CheckCircle, Settings, Bell, Key
} from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(session?.user?.name ?? '');
  const [saved, setSaved] = useState(false);

  const plan = (session?.user as { subscriptionPlan?: string })?.subscriptionPlan ?? 'free';
  const isPremium = plan === 'premium';

  const handleSave = async () => {
    // In production, call API to update profile
    await update({ name });
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!session) {
    router.push('/login');
    return null;
  }

  const initials = (session.user?.name ?? session.user?.email ?? 'U')
    .split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="min-h-screen grid-bg">
      <Navbar />
      <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto page-enter">

        <h1 className="font-display text-4xl font-bold text-white mb-8">
          MY <span className="gradient-text-cyan">PROFILE</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Left – Avatar & plan */}
          <div className="space-y-4">
            {/* Avatar card */}
            <div className="card-glass rounded-2xl p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30
                              border-2 border-accent-cyan/50 flex items-center justify-center mx-auto mb-4
                              shadow-lg shadow-accent-cyan/10 text-3xl font-display font-bold text-white">
                {initials}
              </div>
              <h2 className="font-display text-xl font-bold text-white">{session.user?.name}</h2>
              <p className="text-slate-400 text-sm font-mono mt-1 break-all">{session.user?.email}</p>

              <div className={`mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-bold border
                ${isPremium
                  ? 'bg-accent-gold/10 text-accent-gold border-accent-gold/30'
                  : 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30'}`}>
                {isPremium ? <Crown size={12} /> : <Shield size={12} />}
                {isPremium ? 'PREMIUM' : 'FREE'} PLAN
              </div>
            </div>

            {/* Quick links */}
            <div className="card-glass rounded-2xl p-5">
              <h3 className="font-display font-bold text-white mb-4 text-sm tracking-wider">QUICK LINKS</h3>
              <div className="space-y-1">
                {[
                  { icon: Settings, label: 'Account Settings', href: '#' },
                  { icon: Bell, label: 'Notifications', href: '#' },
                  { icon: Key, label: 'Change Password', href: '#' },
                  { icon: Crown, label: 'Subscription', href: '/subscription' },
                ].map(({ icon: Icon, label, href }) => (
                  <Link key={label} href={href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400
                               hover:text-white hover:bg-white/5 transition-all">
                    <Icon size={14} />
                    {label}
                  </Link>
                ))}
                <button
                  onClick={() => signOut({ callbackUrl: '/login' })}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-accent-red
                             hover:bg-accent-red/10 transition-all mt-1">
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Right – Details */}
          <div className="md:col-span-2 space-y-4">

            {/* Saved toast */}
            {saved && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-accent-green/10 border border-accent-green/30 text-accent-green text-sm">
                <CheckCircle size={16} />
                Profile updated successfully!
              </div>
            )}

            {/* Profile info */}
            <div className="card-glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl font-bold text-white">ACCOUNT INFORMATION</h3>
                {!editing ? (
                  <button onClick={() => setEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-dim
                               text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-all">
                    <Edit2 size={14} /> Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={handleSave}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent-cyan text-bg-primary
                                 text-sm font-bold hover:bg-accent-cyan/90 transition-all">
                      <Save size={14} /> Save
                    </button>
                    <button onClick={() => setEditing(false)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-dim
                                 text-slate-400 text-sm hover:text-white transition-all">
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label className="flex items-center gap-2 text-xs text-slate-500 font-mono tracking-wider mb-2">
                    <User size={12} /> FULL NAME
                  </label>
                  {editing ? (
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full bg-bg-elevated border border-accent-cyan/30 rounded-lg px-4 py-3
                                 text-white font-mono text-sm focus:border-accent-cyan/60 transition-all"
                    />
                  ) : (
                    <p className="text-white font-mono py-3 px-4 rounded-lg bg-bg-elevated border border-border-dim">
                      {session.user?.name ?? '—'}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center gap-2 text-xs text-slate-500 font-mono tracking-wider mb-2">
                    <Mail size={12} /> EMAIL ADDRESS
                  </label>
                  <p className="text-slate-400 font-mono py-3 px-4 rounded-lg bg-bg-elevated border border-border-dim text-sm">
                    {session.user?.email}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">Email cannot be changed.</p>
                </div>
              </div>
            </div>

            {/* Subscription status */}
            <div className="card-glass rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-white mb-5">SUBSCRIPTION STATUS</h3>
              <div className={`rounded-xl p-5 border flex items-center justify-between
                ${isPremium
                  ? 'bg-accent-gold/5 border-accent-gold/30'
                  : 'bg-accent-cyan/5 border-accent-cyan/20'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center
                    ${isPremium ? 'bg-accent-gold/20' : 'bg-accent-cyan/10'}`}>
                    {isPremium ? <Crown size={22} className="text-accent-gold" /> : <Shield size={22} className="text-accent-cyan" />}
                  </div>
                  <div>
                    <p className="font-display font-bold text-white text-lg">{isPremium ? 'PREMIUM' : 'FREE'} PLAN</p>
                    <p className="text-slate-400 text-sm">
                      {isPremium
                        ? 'Full access to AI predictions & analytics'
                        : 'Limited to 5 AI predictions/month'}
                    </p>
                  </div>
                </div>
                {!isPremium && (
                  <Link href="/subscription"
                    className="px-4 py-2 rounded-lg bg-accent-cyan text-bg-primary font-display font-bold
                               text-sm tracking-wider hover:bg-accent-cyan/90 transition-all whitespace-nowrap">
                    UPGRADE
                  </Link>
                )}
              </div>
            </div>

            {/* Activity */}
            <div className="card-glass rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-white mb-5">RECENT ACTIVITY</h3>
              <div className="space-y-3">
                {[
                  { action: 'Viewed prediction for NABIL', time: '2 hours ago' },
                  { action: 'Searched for UPPER on Market page', time: '5 hours ago' },
                  { action: 'Logged in from Kathmandu, NP', time: 'Today, 9:15 AM' },
                ].map(({ action, time }) => (
                  <div key={action} className="flex items-center justify-between py-2 border-b border-border-dim/40">
                    <p className="text-sm text-slate-300">{action}</p>
                    <p className="text-xs text-slate-500 font-mono whitespace-nowrap ml-4">{time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
