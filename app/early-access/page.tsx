"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Crown, 
  Sparkles, 
  Users, 
  Clock, 
  CheckCircle2,
  Twitter,
  Linkedin,
  Facebook,
  Share2,
  Copy,
  ArrowRight,
  Zap,
  Target,
  TrendingUp,
  Award,
  Mic2,
  BarChart3,
} from 'lucide-react';
import { preregistrationService, socialShareService } from '@/services/mockApi';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function PreregistrationPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [referralCode, setReferralCode] = useState('');
  const [stats, setStats] = useState({ totalRegistrations: 0, spotsRemaining: 0 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: 'personal' as 'personal' | 'team' | 'enterprise',
  });

  useEffect(() => {
    // Load stats
    preregistrationService.getStats().then(setStats);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await preregistrationService.register(formData);
      setReferralCode(response.referralCode);
      setIsSubmitted(true);
      toast.success('Successfully registered for early access!');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = (platform: 'twitter' | 'linkedin' | 'facebook') => {
    socialShareService.share(platform, referralCode);
    toast.success(`Opening ${platform} share window...`);
  };

  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralCode);
    toast.success('Referral code copied to clipboard!');
  };

  const copyShareLink = () => {
    const link = `https://talkking.app?ref=${referralCode}`;
    navigator.clipboard.writeText(link);
    toast.success('Share link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#C8FF2E] to-[#a8e020] flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#0B0B0D]" />
              </div>
              <span className="text-lg font-bold">TalkKing</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-muted-foreground hover:text-foreground transition-colors">
                Sign In
              </Link>
              <Link href="/demo">
                <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                  Try Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#6B62B8]/20 via-transparent to-[#C8FF2E]/10" />
        
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6B62B8]/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C8FF2E]/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-16">
          {!isSubmitted ? (
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Content */}
              <div>
                <Badge className="bg-[#C8FF2E]/10 text-[#C8FF2E] border-[#C8FF2E]/30 mb-6 px-4 py-1">
                  <Sparkles className="w-4 h-4 mr-1" />
                  Early Access
                </Badge>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                  Be Among the First to{' '}
                  <span className="text-[#C8FF2E]">Speak with Confidence</span>
                </h1>

                <p className="text-lg text-muted-foreground mb-8">
                  Join our exclusive early access program and be the first to experience 
                  AI-powered communication coaching. Limited spots available.
                </p>

                {/* Stats */}
                <div className="flex gap-8 mb-8">
                  <div>
                    <div className="text-3xl font-bold text-[#C8FF2E]">{stats.totalRegistrations.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Already Registered</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#6B62B8]">{stats.spotsRemaining}</div>
                    <div className="text-sm text-muted-foreground">Spots Remaining</div>
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#C8FF2E]/10 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-[#C8FF2E]" />
                    </div>
                    <span className="text-sm text-muted-foreground">Priority Access</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#6B62B8]/20 flex items-center justify-center">
                      <Target className="w-5 h-5 text-[#6B62B8]" />
                    </div>
                    <span className="text-sm text-muted-foreground">Exclusive Features</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                    <span className="text-sm text-muted-foreground">Lifetime Discount</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-orange-500" />
                    </div>
                    <span className="text-sm text-muted-foreground">Founder Badge</span>
                  </div>
                </div>
              </div>

              {/* Right: Form */}
              <div className="p-8 rounded-3xl bg-card border border-border backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C8FF2E] to-[#a8e020] flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#0B0B0D]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">Secure Your Spot</h2>
                    <p className="text-sm text-muted-foreground">Join {stats.totalRegistrations.toLocaleString()}+ early adopters</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="name" className="text-foreground mb-2 block">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-muted border-border text-foreground h-12"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground mb-2 block">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-muted border-border text-foreground h-12"
                    />
                  </div>

                  <div>
                    <Label className="text-foreground mb-3 block">I&apos;m interested in</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['personal', 'team', 'enterprise'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormData({ ...formData, interest: option })}
                          className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                            formData.interest === option
                              ? 'bg-[#C8FF2E] text-[#0B0B0D] border-[#C8FF2E]'
                              : 'bg-muted text-muted-foreground border-border hover:border-foreground/30'
                          }`}
                        >
                          {option.charAt(0).toUpperCase() + option.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] h-14 text-lg font-semibold"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-[#0B0B0D]/30 border-t-[#0B0B0D] rounded-full animate-spin" />
                        Registering...
                      </div>
                    ) : (
                      <>
                        <Clock className="w-5 h-5 mr-2" />
                        Join Early Access
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By registering, you agree to receive updates about TalkKing. 
                    No spam, unsubscribe anytime.
                  </p>
                </form>
              </div>
            </div>
          ) : (
            /* Success State */
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto text-center"
            >
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                You&apos;re In! <span className="text-[#C8FF2E]">Welcome</span>
              </h1>

              <p className="text-lg text-muted-foreground mb-8">
                You&apos;ve successfully secured your spot for early access. 
                We&apos;ll notify you as soon as TalkKing is ready!
              </p>

              {/* Referral Code */}
              <div className="p-6 rounded-2xl bg-card border border-border mb-8">
                <p className="text-sm text-muted-foreground mb-2">Your Referral Code</p>
                <div className="flex items-center justify-center gap-3">
                  <code className="text-2xl font-mono font-bold text-[#C8FF2E]">{referralCode}</code>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={copyReferralCode}
                    className="border-border text-foreground hover:bg-muted"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Share with friends to move up the waitlist
                </p>
              </div>

              {/* Social Share */}
              <div className="mb-8">
                <p className="text-foreground font-medium mb-4">Share on Social Media</p>
                <div className="flex justify-center gap-4">
                  <Button
                    onClick={() => handleShare('twitter')}
                    className="bg-[#1DA1F2] hover:bg-[#1a91da] text-white px-6"
                  >
                    <Twitter className="w-5 h-5 mr-2" />
                    Twitter
                  </Button>
                  <Button
                    onClick={() => handleShare('linkedin')}
                    className="bg-[#0A66C2] hover:bg-[#0958a8] text-white px-6"
                  >
                    <Linkedin className="w-5 h-5 mr-2" />
                    LinkedIn
                  </Button>
                  <Button
                    onClick={() => handleShare('facebook')}
                    className="bg-[#1877F2] hover:bg-[#166fe5] text-white px-6"
                  >
                    <Facebook className="w-5 h-5 mr-2" />
                    Facebook
                  </Button>
                </div>
              </div>

              {/* Copy Link */}
              <Button
                variant="outline"
                onClick={copyShareLink}
                className="border-border text-foreground hover:bg-muted mb-8"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Copy Share Link
              </Button>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/demo">
                  <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] h-14 px-8 text-lg font-semibold">
                    <Mic2 className="w-5 h-5 mr-2" />
                    Try Demo Now
                  </Button>
                </Link>
                <Link href="/">
                  <Button 
                    variant="outline" 
                    className="border-border text-foreground hover:bg-muted h-14 px-8"
                  >
                    Back to Home
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Features Preview Section */}
      {!isSubmitted && (
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                What You&apos;ll <span className="text-[#C8FF2E]">Get</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Early access members receive exclusive benefits
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-card border border-border text-center">
                <div className="w-14 h-14 rounded-xl bg-[#C8FF2E]/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-7 h-7 text-[#C8FF2E]" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Priority Access</h3>
                <p className="text-sm text-muted-foreground">Be the first to use TalkKing when we launch</p>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border text-center">
                <div className="w-14 h-14 rounded-xl bg-[#6B62B8]/20 flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-7 h-7 text-[#6B62B8]" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Advanced Analytics</h3>
                <p className="text-sm text-muted-foreground">Get detailed insights into your communication</p>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border text-center">
                <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-7 h-7 text-green-500" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">50% Lifetime Off</h3>
                <p className="text-sm text-muted-foreground">Exclusive discount for early supporters</p>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border text-center">
                <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Founder Badge</h3>
                <p className="text-sm text-muted-foreground">Special recognition in the community</p>
              </div>
            </div>
          </div>
        </section>
      )}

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
