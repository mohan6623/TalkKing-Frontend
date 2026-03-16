"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Volume2, 
  Music, 
  Zap, 
  Eye, 
  User, 
  MessageCircle,
  TrendingUp,
  Target,
  Lightbulb,
  Award,
} from 'lucide-react';
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { feedbackService } from '@/services/mockApi';
import type { FeedbackReport } from '@/types';
import { toast } from 'sonner';

export default function FeedbackPage() {
  const params = useParams();
  const sessionId = params.sessionId as string;
  const [feedback, setFeedback] = useState<FeedbackReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        if (sessionId) {
          const data = await feedbackService.getFeedback(sessionId);
          setFeedback(data);
        }
      } catch (error) {
        toast.error('Failed to load feedback');
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeedback();
  }, [sessionId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#C8FF2E]"></div>
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Feedback not found</p>
        <Link href="/history">
          <Button variant="link" className="text-[#C8FF2E]">
            View History
          </Button>
        </Link>
      </div>
    );
  }

  // Prepare radar data
  const radarData = [
    { subject: 'Clarity', score: feedback.clarity.score, fullMark: 100 },
    { subject: 'Vocal', score: feedback.vocalQuality.score, fullMark: 100 },
    { subject: 'Musicality', score: feedback.musicality.score, fullMark: 100 },
    { subject: 'Boldness', score: feedback.boldness.score, fullMark: 100 },
    { subject: 'Eye Contact', score: feedback.eyeContact?.score || 0, fullMark: 100 },
    { subject: 'Body Language', score: feedback.bodyLanguage?.score || 0, fullMark: 100 },
  ];

  // Prepare filler words data
  const fillerWordsData = feedback.clarity.fillerWords.map(fw => ({
    word: fw.word,
    count: fw.count,
  }));

  // Get overall level
  const getOverallLevel = (score: number) => {
    if (score >= 90) return 'Expert';
    if (score >= 80) return 'Advanced';
    if (score >= 70) return 'Upper-Intermediate';
    if (score >= 60) return 'Intermediate';
    if (score >= 50) return 'Elementary';
    return 'Beginner';
  };

  const overallLevel = getOverallLevel(feedback.overallScore);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/history">
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-muted">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Session Feedback</h1>
            <p className="text-muted-foreground">Detailed analysis of your performance</p>
          </div>
        </div>
        <Link href="/session">
          <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] font-semibold">
            Practice Again
          </Button>
        </Link>
      </div>

      {/* Overall Score Card */}
      <Card className="bg-gradient-to-br from-[#6B62B8]/30 to-background border-border">
        <CardContent className="p-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="text-center lg:text-left">
              <p className="text-muted-foreground mb-2">Overall Score</p>
              <div className="flex items-baseline gap-3 justify-center lg:justify-start">
                <span className="text-6xl font-bold text-[#C8FF2E]">{feedback.overallScore}</span>
                <span className="text-2xl text-foreground">/100</span>
              </div>
              <Badge className="mt-4 bg-[#C8FF2E]/20 text-[#C8FF2E] border-[#C8FF2E]/30 text-lg px-4 py-1">
                <Award className="w-4 h-4 mr-2" />
                {overallLevel}
              </Badge>
            </div>
            
            <div className="flex-1 w-full lg:w-auto">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="Skills"
                      dataKey="score"
                      stroke="#C8FF2E"
                      fill="#C8FF2E"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dimension Scores */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Clarity */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-blue-500" />
              </div>
              <CardTitle className="text-foreground text-lg">Clarity</CardTitle>
              <span className="ml-auto text-2xl font-bold text-[#C8FF2E]">{feedback.clarity.score}</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">{feedback.clarity.feedback}</p>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{feedback.clarity.wpm} WPM</span>
            </div>
          </CardContent>
        </Card>

        {/* Vocal Quality */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Volume2 className="w-4 h-4 text-purple-500" />
              </div>
              <CardTitle className="text-foreground text-lg">Vocal Quality</CardTitle>
              <span className="ml-auto text-2xl font-bold text-[#C8FF2E]">{feedback.vocalQuality.score}</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">{feedback.vocalQuality.feedback}</p>
            <div className="flex items-center gap-2 text-sm">
              <Target className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{feedback.vocalQuality.breathing}</span>
            </div>
          </CardContent>
        </Card>

        {/* Musicality */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                <Music className="w-4 h-4 text-pink-500" />
              </div>
              <CardTitle className="text-foreground text-lg">Musicality</CardTitle>
              <span className="ml-auto text-2xl font-bold text-[#C8FF2E]">{feedback.musicality.score}</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">{feedback.musicality.feedback}</p>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{feedback.musicality.pitchVariation}</span>
            </div>
          </CardContent>
        </Card>

        {/* Boldness */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Zap className="w-4 h-4 text-orange-500" />
              </div>
              <CardTitle className="text-foreground text-lg">Boldness</CardTitle>
              <span className="ml-auto text-2xl font-bold text-[#C8FF2E]">{feedback.boldness.score}</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">{feedback.boldness.feedback}</p>
          </CardContent>
        </Card>

        {/* Eye Contact */}
        {feedback.eyeContact && (
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <Eye className="w-4 h-4 text-green-500" />
                </div>
                <CardTitle className="text-foreground text-lg">Eye Contact</CardTitle>
                <span className="ml-auto text-2xl font-bold text-[#C8FF2E]">{feedback.eyeContact.score}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{feedback.eyeContact.feedback}</p>
            </CardContent>
          </Card>
        )}

        {/* Body Language */}
        {feedback.bodyLanguage && (
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-cyan-500" />
                </div>
                <CardTitle className="text-foreground text-lg">Body Language</CardTitle>
                <span className="ml-auto text-2xl font-bold text-[#C8FF2E]">{feedback.bodyLanguage.score}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{feedback.bodyLanguage.feedback}</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Filler Words & Weak Phrases */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Filler Words */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#C8FF2E]" />
              Filler Words
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Words to reduce in your speech
            </CardDescription>
          </CardHeader>
          <CardContent>
            {fillerWordsData.length > 0 ? (
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fillerWordsData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                    <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis dataKey="word" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="count" fill="#C8FF2E" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="text-center py-8">
                <Badge className="bg-[#C8FF2E]/20 text-[#C8FF2E]">
                  Great job! No filler words detected.
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Weak Phrases */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#C8FF2E]" />
              Weak Phrases
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Replace with stronger alternatives
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {feedback.boldness.weakPhrases.map((phrase, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-foreground">&quot;{phrase.phrase}&quot;</span>
                  <Badge variant="secondary" className="bg-red-500/20 text-red-400">
                    {phrase.count} times
                  </Badge>
                </div>
              ))}
              {feedback.boldness.weakPhrases.length === 0 && (
                <div className="text-center py-8">
                  <Badge className="bg-[#C8FF2E]/20 text-[#C8FF2E]">
                    Excellent! No weak phrases detected.
                  </Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Personalized Tips */}
      <Card className="bg-gradient-to-br from-[#C8FF2E]/10 to-transparent border-[#C8FF2E]/30">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-[#C8FF2E]" />
            Personalized Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {feedback.personalizedTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#C8FF2E]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#C8FF2E] text-sm font-bold">{index + 1}</span>
                </div>
                <p className="text-foreground">{tip}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Next Level Recommendation */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#C8FF2E]" />
            Path to Next Level
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground text-lg">{feedback.nextLevelRecommendation}</p>
          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-2">Recommended Layer</p>
            <Badge className="bg-[#6B62B8]/20 text-[#6B62B8] border-[#6B62B8]/30 text-lg px-4 py-1">
              Layer {feedback.recommendedLayer}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
