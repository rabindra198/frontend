'use client';
// src/components/AuthForm.tsx

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, Loader2 } from 'lucide-react';

interface AuthFormProps {
  mode: 'login' | 'signup';
  onSubmit: (data: { name?: string; email: string; password: string; confirmPassword?: string }) => Promise<void>;
  isLoading: boolean;
  error: string;
}

export default function AuthForm({ mode, onSubmit, isLoading, error }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (mode === 'signup' && !formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Valid email required';
    if (formData.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (mode === 'signup' && formData.password !== formData.confirmPassword)
      errs.confirmPassword = 'Passwords do not match';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(formData);
  };

  const inputClass = (field: string) =>
    `w-full bg-bg-elevated border rounded-lg px-4 py-3 text-white placeholder-slate-600
     focus:border-accent-cyan/50 focus:bg-bg-elevated transition-all text-sm font-mono
     ${fieldErrors[field] ? 'border-accent-red/50' : 'border-border-dim'}`;

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-1 h-8 bg-accent-cyan rounded" />
          <h1 className="font-display text-3xl font-bold text-white">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
        </div>
        <p className="text-slate-400 text-sm">
          {mode === 'login'
            ? 'Access your NEPSE Vision dashboard'
            : 'Start your AI-powered stock analysis journey'}
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-accent-red/10 border border-accent-red/30 mb-6 text-accent-red text-sm">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name – signup only */}
        {mode === 'signup' && (
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-mono tracking-wider">FULL NAME</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
              <input
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className={`${inputClass('name')} pl-10`}
              />
            </div>
            {fieldErrors.name && <p className="text-accent-red text-xs mt-1">{fieldErrors.name}</p>}
          </div>
        )}

        {/* Email */}
        <div>
          <label className="block text-xs text-slate-400 mb-1.5 font-mono tracking-wider">EMAIL ADDRESS</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
            <input
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              className={`${inputClass('email')} pl-10`}
            />
          </div>
          {fieldErrors.email && <p className="text-accent-red text-xs mt-1">{fieldErrors.email}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs text-slate-400 mb-1.5 font-mono tracking-wider">PASSWORD</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              className={`${inputClass('password')} pl-10 pr-10`}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-300">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {fieldErrors.password && <p className="text-accent-red text-xs mt-1">{fieldErrors.password}</p>}
        </div>

        {/* Confirm Password – signup only */}
        {mode === 'signup' && (
          <div>
            <label className="block text-xs text-slate-400 mb-1.5 font-mono tracking-wider">CONFIRM PASSWORD</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
              <input
                type={showConfirm ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                className={`${inputClass('confirmPassword')} pl-10 pr-10`}
              />
              <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-300">
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {fieldErrors.confirmPassword && <p className="text-accent-red text-xs mt-1">{fieldErrors.confirmPassword}</p>}
          </div>
        )}

        {/* Forgot password */}
        {mode === 'login' && (
          <div className="text-right">
            <Link href="#" className="text-xs text-accent-cyan/70 hover:text-accent-cyan">Forgot password?</Link>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-lg bg-accent-cyan text-bg-primary font-display font-bold
                     text-sm tracking-wider hover:bg-accent-cyan/90 disabled:opacity-50
                     disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mt-2">
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          {mode === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT'}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-2">
          <div className="flex-1 h-px bg-border-dim" />
          <span className="text-xs text-slate-600 font-mono">OR</span>
          <div className="flex-1 h-px bg-border-dim" />
        </div>

        {/* Google OAuth */}
        <button
          type="button"
          onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
          className="w-full py-3 rounded-lg border border-border-dim hover:border-slate-500
                     text-slate-300 hover:text-white text-sm flex items-center justify-center gap-3
                     bg-white/[0.02] hover:bg-white/5 transition-all">
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>
      </form>

      {/* Footer link */}
      <p className="text-center text-sm text-slate-500 mt-6">
        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
        <Link href={mode === 'login' ? '/signup' : '/login'}
          className="text-accent-cyan hover:text-accent-cyan/80 font-medium">
          {mode === 'login' ? 'Sign Up' : 'Log In'}
        </Link>
      </p>
    </div>
  );
}
