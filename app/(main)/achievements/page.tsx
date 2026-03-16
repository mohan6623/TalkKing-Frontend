"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Trophy, 
  Star, 
  Target, 
  Flame,
  Zap,
  Play,
  TrendingUp,
  Award,
  Sparkles,
  Lock,
} from 'lucide-react';
import { achievementService } from '@/services/mockApi';
import type { Achievement } from '@/types';
import { toast } from 'sonner';

const ICONS: Record<string, React.ElementType> = {
  Trophy,
  Star,
  Target,
  Flame,
  Zap,
  Play,
  TrendingUp,
  Award,
  Sparkles,
};

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const data = await achievementService.getAchievements();
        setAchievements(data);
      } catch (error) {
        toast.error('Failed to load achievements');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  const unlockedAchievements = achievements.filter(a => a.unlockedAt);
  const inProgressAchievements = achievements.filter(a => !a.unlockedAt && a.progress > 0);
  const lockedAchievements = achievements.filter(a => !a.unlockedAt && a.progress === 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#C8FF2E]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Achievements</h1>
        <p className="text-muted-foreground mt-1">
          Track your progress and unlock rewards
        </p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-[#C8FF2E]/20 to-[#C8FF2E]/5 border-[#C8FF2E]/30">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#C8FF2E]/20 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-[#C8FF2E]" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Unlocked</p>
                <p className="text-3xl font-bold text-foreground">{unlockedAchievements.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-3xl font-bold text-foreground">{inProgressAchievements.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                <Lock className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Locked</p>
                <p className="text-3xl font-bold text-foreground">{lockedAchievements.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Unlocked Achievements */}
      {unlockedAchievements.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#C8FF2E]" />
            Unlocked
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {unlockedAchievements.map((achievement) => {
              const Icon = ICONS[achievement.icon] || Star;
              return (
                <Card key={achievement.id} className="bg-gradient-to-br from-[#C8FF2E]/10 to-transparent border-[#C8FF2E]/30">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-[#C8FF2E]/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-[#C8FF2E]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-semibold text-foreground">{achievement.title}</h3>
                          <Badge className="bg-[#C8FF2E]/20 text-[#C8FF2E]">
                            Unlocked
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm">{achievement.description}</p>
                        {achievement.unlockedAt && (
                          <p className="text-xs text-muted-foreground mt-2">
                            Unlocked on {new Date(achievement.unlockedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* In Progress */}
      {inProgressAchievements.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-500" />
            In Progress
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {inProgressAchievements.map((achievement) => {
              const Icon = ICONS[achievement.icon] || Star;
              const progressPercent = (achievement.progress / achievement.target) * 100;
              return (
                <Card key={achievement.id} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-1">{achievement.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{achievement.description}</p>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="text-foreground font-medium">
                              {achievement.progress} / {achievement.target}
                            </span>
                          </div>
                          <Progress value={progressPercent} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Locked */}
      {lockedAchievements.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <Lock className="w-5 h-5 text-muted-foreground" />
            Locked
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {lockedAchievements.map((achievement) => {
              const Icon = ICONS[achievement.icon] || Star;
              return (
                <Card key={achievement.id} className="bg-card border-border opacity-60">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-1">{achievement.title}</h3>
                        <p className="text-muted-foreground text-sm">{achievement.description}</p>
                        <Badge variant="secondary" className="mt-3 bg-muted">
                          <Lock className="w-3 h-3 mr-1" />
                          Locked
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
