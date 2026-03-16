"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Mic2, 
  TrendingUp, 
  Target, 
  Flame, 
  Trophy,
  ArrowRight,
  Zap,
  Star,
  Award,
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
} from 'recharts';
import { userService, progressService, achievementService } from '@/services/mockApi';
import type { UserProfile, ProgressData, Achievement } from '@/types';
import { toast } from 'sonner';

export default function DashboardPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [progress, setProgress] = useState<ProgressData[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileData, progressData, achievementsData] = await Promise.all([
          userService.getProfile(),
          progressService.getProgress(),
          achievementService.getAchievements(),
        ]);
        setProfile(profileData);
        setProgress(progressData);
        setAchievements(achievementsData);
      } catch (error) {
        toast.error('Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#C8FF2E]"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Failed to load profile</p>
      </div>
    );
  }

  const recentAchievements = achievements.filter(a => a.unlockedAt).slice(0, 3);
  const inProgressAchievements = achievements.filter(a => !a.unlockedAt && a.progress > 0).slice(0, 2);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Hey {profile.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            You&apos;re on a {profile.streakDays}-day streak! Keep it up!
          </p>
        </div>
        <Link href="/session">
          <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] font-semibold">
            <Mic2 className="w-4 h-4 mr-2" />
            Start Practice
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Level</p>
                <p className="text-3xl font-bold text-foreground mt-1">Layer {profile.currentLevel}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#C8FF2E]/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-[#C8FF2E]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Best Score</p>
                <p className="text-3xl font-bold text-foreground mt-1">{profile.bestScore}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Streak</p>
                <p className="text-3xl font-bold text-foreground mt-1">{profile.streakDays} days</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Sessions</p>
                <p className="text-3xl font-bold text-foreground mt-1">{profile.totalSessions}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Mic2 className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-foreground flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#C8FF2E]" />
                Progress Over Time
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Your communication scores across all dimensions
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-[#C8FF2E]/10 text-[#C8FF2E]">
              <Zap className="w-3 h-3 mr-1" />
              +18% this month
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progress}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <Line type="monotone" dataKey="overallScore" stroke="#C8FF2E" strokeWidth={3} dot={false} name="Overall" />
                <Line type="monotone" dataKey="clarity" stroke="#3B82F6" strokeWidth={2} dot={false} name="Clarity" />
                <Line type="monotone" dataKey="vocalQuality" stroke="#A855F7" strokeWidth={2} dot={false} name="Vocal" />
                <Line type="monotone" dataKey="musicality" stroke="#EC4899" strokeWidth={2} dot={false} name="Musicality" />
                <Line type="monotone" dataKey="boldness" stroke="#F97316" strokeWidth={2} dot={false} name="Boldness" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Focus Areas & Achievements */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Focus Areas */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Target className="w-5 h-5 text-[#C8FF2E]" />
              Focus Areas
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Areas to work on based on your recent sessions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {profile.improvementAreas.map((area, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                    <Star className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground font-medium">{area}</p>
                    <Progress value={60 + index * 10} className="h-2 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#C8FF2E]" />
                  Recent Achievements
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Your latest milestones
                </CardDescription>
              </div>
              <Link href="/achievements">
                <Button variant="ghost" size="sm" className="text-[#C8FF2E]">
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAchievements.map((achievement) => (
                <div key={achievement.id} className="flex items-center gap-3 p-3 rounded-xl bg-[#C8FF2E]/5 border border-[#C8FF2E]/20">
                  <div className="w-10 h-10 rounded-lg bg-[#C8FF2E]/20 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-[#C8FF2E]" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium">{achievement.title}</p>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              ))}
              
              {inProgressAchievements.map((achievement) => (
                <div key={achievement.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Star className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground font-medium">{achievement.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Progress value={(achievement.progress / achievement.target) * 100} className="h-2 flex-1" />
                      <span className="text-xs text-muted-foreground">
                        {achievement.progress}/{achievement.target}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Tip */}
      <Card className="bg-gradient-to-br from-[#C8FF2E]/10 to-transparent border-[#C8FF2E]/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#C8FF2E]/20 flex items-center justify-center flex-shrink-0">
              <Zap className="w-6 h-6 text-[#C8FF2E]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                Today&apos;s Tip
              </h3>
              <p className="text-muted-foreground">
                Practice the &quot;power pause&quot; — replace filler words like &quot;um&quot; with a 1-second silence. 
                It makes you sound more thoughtful and confident. You got this!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
