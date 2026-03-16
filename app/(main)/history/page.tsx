"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Mic2, 
  Video, 
  ArrowRight, 
  Calendar,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { historyService } from '@/services/mockApi';
import type { Session } from '@/types';
import { toast } from 'sonner';

export default function HistoryPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await historyService.getHistory();
        setSessions(data.sessions);
      } catch (error) {
        toast.error('Failed to load history');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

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
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Session History</h1>
          <p className="text-muted-foreground mt-1">
            Review your past practice sessions and track your progress
          </p>
        </div>
        <Link href="/session">
          <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] font-semibold">
            <Mic2 className="w-4 h-4 mr-2" />
            New Session
          </Button>
        </Link>
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        {sessions.map((session) => (
          <Card key={session.id} className="bg-card border-border hover:border-[#C8FF2E]/30 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  session.type === 'video' ? 'bg-purple-500/10' : 'bg-blue-500/10'
                }`}>
                  {session.type === 'video' ? (
                    <Video className="w-6 h-6 text-purple-500" />
                  ) : (
                    <Mic2 className="w-6 h-6 text-blue-500" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge variant="secondary" className="bg-muted">
                      {session.type === 'video' ? 'Video' : 'Audio'}
                    </Badge>
                    <Badge variant="secondary" className="bg-muted">
                      {session.promptType}
                    </Badge>
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(session.createdAt)}
                    </span>
                  </div>
                  <p className="text-foreground font-medium line-clamp-2">{session.prompt}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {formatDuration(session.duration)}
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      Completed
                    </span>
                  </div>
                </div>

                {/* Action */}
                <Link href={`/feedback/${session.id}`}>
                  <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                    View Feedback
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}

        {sessions.length === 0 && (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Mic2 className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No sessions yet</h3>
              <p className="text-muted-foreground mb-6">
                Start practicing to see your session history here
              </p>
              <Link href="/session">
                <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e]">
                  Start Your First Session
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
