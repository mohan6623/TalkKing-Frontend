"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  Mail, 
  TrendingUp, 
  Target,
  Save,
  Mic2,
  Award,
  Flame,
} from 'lucide-react';
import { userService } from '@/services/mockApi';
import type { UserProfile } from '@/types';
import { toast } from 'sonner';

const MISSIONS = [
  { id: 'tech-interview', label: 'Tech Interview', icon: '💻' },
  { id: 'sales-pitch', label: 'Sales Pitch', icon: '📈' },
  { id: 'conflict-resolution', label: 'Conflict Resolution', icon: '🤝' },
  { id: 'storytelling', label: 'Storytelling', icon: '📚' },
  { id: 'dating', label: 'Dating', icon: '💕' },
];

const WEAKNESSES = [
  { id: 'filler-words', label: 'Filler Words', icon: '💬' },
  { id: 'sound-nervous', label: 'Sound Nervous', icon: '😰' },
  { id: 'monotone', label: 'Monotone Voice', icon: '📢' },
  { id: 'weak-language', label: 'Weak Language', icon: '📝' },
  { id: 'eye-contact', label: 'Eye Contact', icon: '👁️' },
  { id: 'body-language', label: 'Body Language', icon: '🕴️' },
];

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mission: '',
    weakness: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await userService.getProfile();
        setProfile(data);
        setFormData({
          name: data.name,
          mission: data.mission,
          weakness: data.weakness,
        });
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await userService.updateProfile({
        name: formData.name,
        mission: formData.mission as any,
        weakness: formData.weakness as any,
      });
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Your Profile</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Info */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src={profile.avatar} alt={profile.name} />
              <AvatarFallback className="text-2xl bg-[#C8FF2E]/20 text-[#C8FF2E]">
                {profile.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
              <p className="text-muted-foreground flex items-center justify-center sm:justify-start gap-2 mt-1">
                <Mail className="w-4 h-4" />
                {profile.email}
              </p>
              <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                <Badge variant="secondary" className="bg-[#C8FF2E]/10 text-[#C8FF2E]">
                  <Flame className="w-3 h-3 mr-1" />
                  {profile.streakDays} day streak
                </Badge>
                <Badge variant="secondary" className="bg-muted">
                  <Mic2 className="w-3 h-3 mr-1" />
                  {profile.totalSessions} sessions
                </Badge>
                <Badge variant="secondary" className="bg-muted">
                  <Award className="w-3 h-3 mr-1" />
                  Layer {profile.currentLevel}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit Profile */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <User className="w-5 h-5 text-[#C8FF2E]" />
            Edit Profile
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Update your name and preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-muted border-border text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-foreground">Your Mission</Label>
            <p className="text-sm text-muted-foreground mb-3">
              What scenario do you want to practice most?
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {MISSIONS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setFormData({ ...formData, mission: m.id })}
                  className={`p-4 rounded-xl border transition-all duration-200 text-left ${
                    formData.mission === m.id
                      ? 'border-[#C8FF2E] bg-[#C8FF2E]/10'
                      : 'border-border bg-muted hover:bg-muted/80'
                  }`}
                >
                  <span className="text-2xl mb-2 block">{m.icon}</span>
                  <span className={`font-medium ${formData.mission === m.id ? 'text-[#C8FF2E]' : 'text-foreground'}`}>
                    {m.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-foreground">Focus Area</Label>
            <p className="text-sm text-muted-foreground mb-3">
              What do you want to improve most?
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {WEAKNESSES.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setFormData({ ...formData, weakness: w.id })}
                  className={`p-4 rounded-xl border transition-all duration-200 text-left ${
                    formData.weakness === w.id
                      ? 'border-[#C8FF2E] bg-[#C8FF2E]/10'
                      : 'border-border bg-muted hover:bg-muted/80'
                  }`}
                >
                  <span className="text-2xl mb-2 block">{w.icon}</span>
                  <span className={`font-medium ${formData.weakness === w.id ? 'text-[#C8FF2E]' : 'text-foreground'}`}>
                    {w.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] font-semibold"
          >
            {isSaving ? (
              'Saving...'
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#C8FF2E]/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-[#C8FF2E]" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current Level</p>
                <p className="text-xl font-bold text-foreground">Layer {profile.currentLevel}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Best Score</p>
                <p className="text-xl font-bold text-foreground">{profile.bestScore}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Streak</p>
                <p className="text-xl font-bold text-foreground">{profile.streakDays} days</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Mic2 className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sessions</p>
                <p className="text-xl font-bold text-foreground">{profile.totalSessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
