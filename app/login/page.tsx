"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Crown, Eye, EyeOff, Chrome, Github } from 'lucide-react';
import { authService, tokenManager } from '@/services/mockApi';
import { signInWithGoogle, signInWithGithub } from '@/lib/supabase';
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await authService.login(formData);
      tokenManager.setToken(response.accessToken);
      toast.success('Welcome back!', {
        description: 'You\'re now logged in.',
      });
      router.push('/dashboard');
    } catch (error) {
      toast.error('Login failed', {
        description: 'Please check your credentials and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsLoading(true);
    try {
      const response = await authService.demoLogin();
      tokenManager.setToken(response.accessToken);
      toast.success('Demo login successful!', {
        description: 'Welcome to TalkKing.',
      });
      router.push('/dashboard');
    } catch (error) {
      toast.error('Demo login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await signInWithGoogle();
      if (error) {
        toast.error('Google login failed', {
          description: error.message,
        });
      } else if (data.url) {
        // Redirect to OAuth provider
        window.location.href = data.url;
      }
    } catch (error) {
      toast.error('Google login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGithubLogin = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await signInWithGithub();
      if (error) {
        toast.error('GitHub login failed', {
          description: error.message,
        });
      } else if (data.url) {
        // Redirect to OAuth provider
        window.location.href = data.url;
      }
    } catch (error) {
      toast.error('GitHub login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C8FF2E] to-[#a8e020] flex items-center justify-center">
              <Crown className="w-6 h-6 text-[#0B0B0D]" />
            </div>
            <span className="text-2xl font-bold">TalkKing</span>
          </Link>
        </div>

        <Card className="bg-card border-border">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-foreground">Welcome Back</CardTitle>
            <CardDescription className="text-muted-foreground">
              Sign in to continue your communication journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-muted border-border text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="bg-muted border-border text-foreground pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] font-semibold"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            {/* OAuth Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleGoogleLogin}
                variant="outline"
                disabled={isLoading}
                className="w-full border-border text-foreground hover:bg-muted"
              >
                <Chrome className="w-5 h-5 mr-2 text-red-500" />
                Google
              </Button>
              <Button
                onClick={handleGithubLogin}
                variant="outline"
                disabled={isLoading}
                className="w-full border-border text-foreground hover:bg-muted"
              >
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </Button>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <Button
              onClick={handleDemoLogin}
              variant="outline"
              disabled={isLoading}
              className="w-full border-border text-foreground hover:bg-muted"
            >
              Demo Login (No Account Needed)
            </Button>

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Don&apos;t have an account? </span>
              <Link href="/signup" className="text-[#C8FF2E] hover:underline font-medium">
                Sign up
              </Link>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-muted text-center">
              <p className="text-xs text-muted-foreground mb-1">Demo Credentials:</p>
              <p className="text-sm text-foreground font-mono">demo@talkking.app / demo123</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
