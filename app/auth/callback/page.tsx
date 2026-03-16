"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { tokenManager } from '@/services/mockApi';
import { toast } from 'sonner';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        if (!supabase) {
          toast.error('OAuth is not configured');
          router.push('/login');
          return;
        }

        // Get the session from Supabase
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          toast.error('Authentication failed', {
            description: error.message,
          });
          router.push('/login');
          return;
        }

        if (session) {
          // Store the token
          tokenManager.setToken(session.access_token);
          
          // Store user info
          localStorage.setItem('talkking_user', JSON.stringify({
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0],
            avatar: session.user.user_metadata?.avatar_url,
          }));

          toast.success('Welcome!', {
            description: 'You are now logged in.',
          });
          
          router.push('/dashboard');
        } else {
          // No session, redirect to login
          router.push('/login');
        }
      } catch (error) {
        toast.error('Authentication failed');
        router.push('/login');
      }
    };

    handleAuthCallback();
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="bg-card border-border max-w-md w-full">
        <CardContent className="p-12 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#C8FF2E]/20 flex items-center justify-center mx-auto animate-pulse">
            <Sparkles className="w-8 h-8 text-[#C8FF2E]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Completing Sign In...</h2>
            <p className="text-muted-foreground mt-2">
              Please wait while we authenticate you.
            </p>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-[#C8FF2E] animate-pulse rounded-full" style={{ width: '60%' }} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
