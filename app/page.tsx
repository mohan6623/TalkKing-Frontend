"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '../components/theme-toggle';
import { 
  Mic2, 
  BarChart3, 
  Users, 
  Zap, 
  ChevronRight,
  Crown,
  Target,
  TrendingUp,
  Award,
  Sparkles,
  Clock,
  Play,
  X,
} from 'lucide-react';

export default function LandingPage() {
  const heroContentRef = useRef<HTMLDivElement>(null);
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    // Check if banner was dismissed
    const bannerDismissed = localStorage.getItem('talkking_banner_dismissed');
    if (bannerDismissed === 'true') {
      setBannerVisible(false);
    }

    // Simple CSS animation instead of GSAP for better performance
    if (heroContentRef.current) {
      heroContentRef.current.style.opacity = '1';
      heroContentRef.current.style.transform = 'translateY(0)';
    }
  }, []);

  const dismissBanner = () => {
    setBannerVisible(false);
    localStorage.setItem('talkking_banner_dismissed', 'true');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Early Access Banner - Dismissible */}
      {bannerVisible && (
        <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-[#6B62B8] to-[#C8FF2E] text-[#0B0B0D]">
          <div className="max-w-7xl mx-auto px-4 py-2">
            <div className="flex items-center justify-center gap-2 text-sm font-medium relative">
              <Sparkles className="w-4 h-4 flex-shrink-0" />
              <span className="text-center">Limited Early Access Available - Join 1,200+ professionals on the waitlist!</span>
              <Link href="/early-access" className="underline hover:no-underline font-semibold ml-1 flex-shrink-0">
                Reserve Your Spot
              </Link>
              <button 
                onClick={dismissBanner}
                className="absolute right-0 p-1 hover:bg-black/10 rounded-full transition-colors"
                aria-label="Dismiss banner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Spacer for banner */}
      {bannerVisible && <div className="h-8" />}

      {/* Navigation */}
      <nav className={`fixed left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300 ${bannerVisible ? 'top-8' : 'top-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#C8FF2E] to-[#a8e020] flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#0B0B0D]" />
              </div>
              <span className="text-lg font-bold">TalkKing</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How it Works</a>
              <Link href="/demo" className="text-muted-foreground hover:text-foreground transition-colors">Demo</Link>
              <Link href="/early-access" className="text-[#6B62B8] dark:text-[#C8FF2E] hover:text-[#524a98] dark:hover:text-[#d4ff5c] transition-colors font-medium">
                Early Access
              </Link>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link href="/login" className="hidden sm:block text-muted-foreground hover:text-foreground transition-colors">
                Sign In
              </Link>
              <Link href="/early-access">
                <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] font-semibold">
                  <Clock className="w-4 h-4 mr-1" />
                  Join Waitlist
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#6B62B8]/20 via-transparent to-[#C8FF2E]/10" />
        
        {/* Static background shapes - better performance */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6B62B8]/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C8FF2E]/8 rounded-full blur-3xl" />
        </div>

        <div 
          ref={heroContentRef}
          className="relative z-10 max-w-5xl mx-auto px-4 text-center opacity-0 translate-y-4 transition-all duration-700 ease-out"
        >
          <Badge className="bg-[#6B62B8]/10 dark:bg-[#C8FF2E]/10 text-[#6B62B8] dark:text-[#C8FF2E] border-[#6B62B8]/30 dark:border-[#C8FF2E]/30 mb-6 px-4 py-1">
            <Zap className="w-4 h-4 mr-1" />
            AI-Powered Communication Coaching
          </Badge>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Speak with <span className="text-[#6B62B8] dark:text-[#C8FF2E]">Confidence</span>
            <br />
            Own Every Room
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            TalkKing analyzes your delivery across six dimensions and gives you a clear path to improvement. 
            From interviews to presentations, we&apos;ve got you covered.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/early-access">
              <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] h-14 px-8 text-lg font-semibold">
                <Sparkles className="w-5 h-5 mr-2" />
                Get Early Access
              </Button>
            </Link>
            <Link href="/demo">
              <Button 
                variant="outline" 
                className="border-border text-foreground hover:bg-muted h-14 px-8 text-lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Try Demo
              </Button>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              <span>6 Dimensions</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              <span>Progress Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Community</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Everything You Need to <span className="text-[#6B62B8] dark:text-[#C8FF2E]">Master</span> Communication
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered platform provides comprehensive feedback across all aspects of your speaking
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-[#6B62B8]/30 dark:border-[#C8FF2E]/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4">
                <Mic2 className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Practice Any Scenario</h3>
              <p className="text-muted-foreground">
                From tech interviews to sales pitches, practice with realistic prompts tailored to your goals.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-[#6B62B8]/30 dark:border-[#C8FF2E]/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">6-Dimension Analysis</h3>
              <p className="text-muted-foreground">
                Get scored on clarity, vocal quality, musicality, boldness, eye contact, and body language.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-[#6B62B8]/30 dark:border-[#C8FF2E]/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Track Progress</h3>
              <p className="text-muted-foreground">
                See your scores trend over time and unlock achievements as you level up.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-[#6B62B8]/30 dark:border-[#C8FF2E]/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Personalized Tips</h3>
              <p className="text-muted-foreground">
                Get actionable advice tailored to your specific weaknesses and improvement areas.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-[#6B62B8]/30 dark:border-[#C8FF2E]/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Community Challenges</h3>
              <p className="text-muted-foreground">
                Join weekly challenges, climb the leaderboard, and learn from others.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-[#6B62B8]/30 dark:border-[#C8FF2E]/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-cyan-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Layered Coaching</h3>
              <p className="text-muted-foreground">
                Progress through fundamentals to advanced techniques with structured learning paths.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#6B62B8]/10 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              How It <span className="text-[#6B62B8] dark:text-[#C8FF2E]">Works</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to better communication
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#C8FF2E] flex items-center justify-center text-[#0B0B0D] font-bold text-xl">
                1
              </div>
              <div className="p-8 rounded-2xl bg-card border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-3">Choose a Mission</h3>
                <p className="text-muted-foreground">
                  Pick a scenario that matches your next real-world moment—interviews, pitches, storytelling, and more.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#C8FF2E] flex items-center justify-center text-[#0B0B0D] font-bold text-xl">
                2
              </div>
              <div className="p-8 rounded-2xl bg-card border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-3">Record Your Response</h3>
                <p className="text-muted-foreground">
                  Talk naturally. We analyze audio, pace, language, and presence using advanced AI.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#C8FF2E] flex items-center justify-center text-[#0B0B0D] font-bold text-xl">
                3
              </div>
              <div className="p-8 rounded-2xl bg-card border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-3">Get Your Plan</h3>
                <p className="text-muted-foreground">
                  See scores, personalized tips, and drills to level up fast. Track your progress over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-[#6B62B8]/30 to-background border border-border text-center">
            <Badge className="bg-[#6B62B8]/10 dark:bg-[#C8FF2E]/10 text-[#6B62B8] dark:text-[#C8FF2E] border-[#6B62B8]/30 dark:border-[#C8FF2E]/30 mb-4 px-4 py-1">
              <Sparkles className="w-4 h-4 mr-1" />
              Limited Spots Available
            </Badge>
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Ready to Own the Room?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Join our early access program and be among the first to experience 
              AI-powered communication coaching. Get 50% lifetime discount as a founder.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/early-access">
                <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] h-14 px-8 text-lg font-semibold">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Early Access
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button 
                  variant="outline" 
                  className="border-border text-foreground hover:bg-muted h-14 px-8 text-lg"
                >
                  <Mic2 className="w-5 h-5 mr-2" />
                  Try Demo First
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Already 1,247 professionals registered. Only 753 spots remaining.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#C8FF2E] to-[#a8e020] flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#0B0B0D]" />
              </div>
              <span className="text-lg font-bold">TalkKing</span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2024 TalkKing. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Privacy</a>
              <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Terms</a>
              <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
