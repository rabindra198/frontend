'use client';
// src/app/signup/page.tsx

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import AuthForm from '@/components/AuthForm';
import { BarChart2 } from 'lucide-react';
import { signupUser } from '@/services/api';

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (data: { name?: string; email: string; password: string }) => {
    setIsLoading(true);
    setError('');
    try {
      const result = await signupUser(data);
      if (result.success) {
        // Auto sign-in after signup
        const signInResult = await signIn('credentials', {
          email: data.email,
          password: data.password,
          redirect: false,
        });
        if (signInResult?.error) {
          router.push('/login');
        } else {
          router.push('/dashboard');
          router.refresh();
        }
      } else {
        setError(result.message || 'Signup failed. Please try again.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-glow-cyan opacity-20 pointer-events-none" />

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg border border-accent-cyan/50 flex items-center justify-center bg-accent-cyan/10">
              <BarChart2 size={20} className="text-accent-cyan" />
            </div>
            <span className="font-display text-2xl font-bold gradient-text-cyan">NEPSE VISION</span>
          </Link>
        </div>

        <div className="card-glass rounded-2xl p-8 border-glow-cyan">
          <AuthForm
            mode="signup"
            onSubmit={handleSignup}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </div>
  );
}
