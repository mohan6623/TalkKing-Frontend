"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Mic2, 
  Video,
  StopCircle, 
  RefreshCw,
  Sparkles,
  ArrowRight,
  Crown,
  TrendingUp,
  Volume2,
  Music,
  Zap,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Hand,
  UserPlus,
  Play,
  Eye,
  User,
  Activity,
  Timer,
} from 'lucide-react';
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  ResponsiveContainer,
} from 'recharts';
import { demoService, liveRecordingService } from '@/services/mockApi';
import type { DemoAssessmentResult } from '@/types';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

// Waveform visualization component - optimized for performance
const WaveformVisualizer: React.FC<{ isRecording: boolean }> = ({ isRecording }) => {
  // Pre-calculate heights for better performance
  const bars = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    delay: i * 0.08,
    minHeight: 15,
    maxHeight: 50 + (i % 3) * 15,
  }));

  return (
    <div className="flex items-center justify-center gap-1.5 h-16">
      {bars.map((bar) => (
        <motion.div
          key={bar.id}
          className="w-2 bg-[#C8FF2E] rounded-full will-change-transform"
          animate={isRecording ? {
            height: [bar.minHeight, bar.maxHeight, bar.minHeight],
          } : {
            height: bar.minHeight,
          }}
          transition={{
            duration: 0.4,
            repeat: Infinity,
            repeatType: "reverse",
            delay: bar.delay,
            ease: "easeInOut",
          }}
          style={{ willChange: 'height' }}
        />
      ))}
    </div>
  );
};

// Live filler word counter
const FillerWordCounter: React.FC<{ words: { word: string; count: number }[] }> = ({ words }) => {
  if (words.length === 0) return null;
  
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {words.map(({ word, count }) => (
        <Badge 
          key={word} 
          variant="secondary"
          className="bg-amber-500/20 text-amber-400 border-amber-500/30"
        >
          {word}: {count}
        </Badge>
      ))}
    </div>
  );
};

// Panic button modal
const PanicModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  message: string;
}> = ({ isOpen, onClose, message }) => {
  if (!isOpen) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    >
      <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
          <Hand className="w-8 h-8 text-blue-500" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Take a Breath
        </h3>
        <p className="text-muted-foreground text-lg mb-6">
          {message}
        </p>
        <Button onClick={onClose} className="w-full bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e]">
          Continue Recording
        </Button>
      </div>
    </motion.div>
  );
};


// Full Results (shown after signup)
const FullResults: React.FC<{
  result: DemoAssessmentResult;
  onTryAgain: () => void;
  isVideo: boolean;
  isLoggedIn: boolean;
}> = ({ result, onTryAgain, isVideo, isLoggedIn }) => {
  // Prepare full radar data
  const radarData = isVideo 
    ? [
        { subject: 'Clarity', score: result.scores.clarity * 10, fullMark: 100 },
        { subject: 'Vocal', score: result.scores.vocal * 10, fullMark: 100 },
        { subject: 'Musicality', score: result.scores.musicality * 10, fullMark: 100 },
        { subject: 'Boldness', score: result.scores.boldness * 10, fullMark: 100 },
        { subject: 'Pace', score: (result.scores.pace || 7) * 10, fullMark: 100 },
        { subject: 'Pauses', score: (result.scores.pauseQuality || 7) * 10, fullMark: 100 },
        { subject: 'Eye Contact', score: (result.scores.eyeContact || 7) * 10, fullMark: 100 },
        { subject: 'Body Lang', score: (result.scores.bodyLanguage || 7) * 10, fullMark: 100 },
      ]
    : [
        { subject: 'Clarity', score: result.scores.clarity * 10, fullMark: 100 },
        { subject: 'Vocal', score: result.scores.vocal * 10, fullMark: 100 },
        { subject: 'Musicality', score: result.scores.musicality * 10, fullMark: 100 },
        { subject: 'Boldness', score: result.scores.boldness * 10, fullMark: 100 },
        { subject: 'Pace', score: (result.scores.pace || 7) * 10, fullMark: 100 },
        { subject: 'Pauses', score: (result.scores.pauseQuality || 7) * 10, fullMark: 100 },
      ];

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Your Complete Communication Score
        </h2>
        <p className="text-muted-foreground">
          Here's your detailed breakdown across all dimensions
        </p>
      </div>

      {/* Overall Score with Full Radar */}
      <Card className="bg-gradient-to-br from-[#6B62B8]/30 to-background border-border">
        <CardContent className="p-1.5">
          <div className="flex justify-center mb-2">
            <Badge className="bg-[#C8FF2E]/10 text-[#C8FF2E] border-[#C8FF2E]/30">
              <CheckCircle2 className="w-4 h-4 mr-1" />
              Full Analysis Unlocked
            </Badge>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-4">
            <div className="w-full lg:w-[320px] mr-auto text-center flex flex-col items-center lg:justify-start">
              <p className="text-muted-foreground mb-2">Overall Score</p>
              <div className="flex items-baseline gap justify-center">
                <span className="text-6xl font-bold text-[#C8FF2E]">{result.overallScore}</span>
                <span className="text-2xl text-foreground">/10</span>
              </div>
              <Badge className="mt-4 bg-[#C8FF2E]/20 text-[#C8FF2E] border-[#C8FF2E]/30 text-lg px-4 py-1 capitalize">
                <TrendingUp className="w-4 h-4 mr-2" />
                {result.overallLevel}
              </Badge>
            </div>
            
            <div className="w-full lg:w-[320px] mr-auto flex justify-center">
              <div className="h-[210px] w-full">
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

      {/* Dimension Score Cards — scores redacted if not logged in */}
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Helper: render score or a lock badge */}
          {[
            { icon: <MessageCircle className="w-5 h-5 text-blue-500" />, label: 'Clarity',       score: result.scores.clarity,           sub: `${result.wpm} words per minute` },
            { icon: <Volume2       className="w-5 h-5 text-purple-500" />, label: 'Vocal Quality', score: result.scores.vocal,             sub: null },
            { icon: <Music        className="w-5 h-5 text-pink-500" />,   label: 'Musicality',   score: result.scores.musicality,        sub: null },
            { icon: <Zap          className="w-5 h-5 text-orange-500" />, label: 'Boldness',     score: result.scores.boldness,          sub: null },
            { icon: <Activity     className="w-5 h-5 text-cyan-500" />,   label: 'Pace',         score: result.scores.pace || 7,         sub: null },
            { icon: <Timer        className="w-5 h-5 text-green-500" />,  label: 'Pause Quality',score: result.scores.pauseQuality || 7, sub: null },
          ].map(({ icon, label, score, sub }) => (
            <Card
              key={label}
              className={`bg-card border-border relative overflow-hidden transition-all duration-200 ${!isLoggedIn ? 'ring-1 ring-border' : ''}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  {icon}
                  <CardTitle className="text-foreground text-lg">{label}</CardTitle>
                  {isLoggedIn ? (
                    <span className="ml-auto text-2xl font-bold text-[#C8FF2E]">{score}</span>
                  ) : (
                    <span className="ml-auto flex items-center gap-1.5 text-muted-foreground">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      <span className="text-xl font-bold tracking-widest">??</span>
                    </span>
                  )}
                </div>
              </CardHeader>
              {sub && isLoggedIn && (
                <CardContent>
                  <p className="text-sm text-muted-foreground">{sub}</p>
                </CardContent>
              )}
              {/* Subtle locked shimmer overlay per card */}
              {!isLoggedIn && (
                <div className="absolute inset-0 bg-gradient-to-br from-[#6B62B8]/5 to-transparent pointer-events-none" />
              )}
            </Card>
          ))}
        </div>

        {/* Suggestions & Feedback — fully blurred with gradient fade when locked */}
        <div className="relative">
          <div className={!isLoggedIn ? 'pointer-events-none select-none' : ''}>
            {/* Personalized Suggestions */}
            <Card className={`bg-gradient-to-br from-[#C8FF2E]/10 to-transparent border-[#C8FF2E]/30 ${!isLoggedIn ? 'blur-sm opacity-60' : ''}`}>
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#C8FF2E]" />
                  Personalized Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {result.suggestions.map((suggestion: { dimension: string; tip: string }, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#C8FF2E]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[#C8FF2E] text-sm font-bold">{index + 1}</span>
                      </div>
                      <div>
                        <p className="text-foreground font-medium">{suggestion.dimension}</p>
                        <p className="text-muted-foreground">{suggestion.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Overall Feedback */}
            <Card className={`bg-card border-border mt-4 ${!isLoggedIn ? 'blur-sm opacity-60' : ''}`}>
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-[#C8FF2E]" />
                  Overall Feedback
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground text-lg">{result.feedback}</p>
              </CardContent>
            </Card>
          </div>

          {/* Gradient fade + unlock wall for unauthenticated users */}
          {!isLoggedIn && (
            <div className="absolute inset-x-0 bottom-0 -top-4">
              {/* Gradient sweep over the blurred cards */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/70 to-background rounded-xl" />

              {/* Floating unlock panel */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full max-w-xl mx-4 rounded-2xl border border-[#C8FF2E]/20 bg-card/95 backdrop-blur-md shadow-2xl overflow-hidden">
                  {/* Accent strip */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#6B62B8] via-[#C8FF2E] to-[#6B62B8]" />
                  <div className="p-6 text-center space-y-4">
                    {/* Lock icon with pulse */}
                    <div className="relative inline-flex">
                      <div className="w-14 h-14 rounded-full bg-[#C8FF2E]/15 flex items-center justify-center">
                        <svg className="w-7 h-7 text-[#C8FF2E]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <rect x="3" y="11" width="18" height="11" rx="2"/>
                          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                      </div>
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C8FF2E] animate-pulse" />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#C8FF2E] mb-1">Your results are ready</p>
                      <h3 className="text-xl font-bold text-foreground">
                        6 detailed scores are waiting for you
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        See exactly where you shine and where to improve — free forever.
                      </p>
                    </div>

                    {/* What's locked */}
                    <div className="flex flex-wrap justify-center gap-2 text-xs">
                      {['Personalized tips', 'Score breakdown', 'AI feedback', 'Progress tracking'].map((item) => (
                        <span key={item} className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#6B62B8]/15 text-[#a89dea] border border-[#6B62B8]/20">
                          <CheckCircle2 className="w-3 h-3" /> {item}
                        </span>
                      ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link href="/signup" className="flex-1">
                        <Button className="w-full bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] h-11 font-bold text-base">
                          <UserPlus className="w-4 h-4 mr-2" />
                          Sign Up — It&apos;s Free
                        </Button>
                      </Link>
                      <Link href="/login" className="flex-1">
                        <Button variant="outline" className="w-full h-11 border-border text-foreground hover:bg-muted">
                          Already have an account? Log in
                        </Button>
                      </Link>
                    </div>

                    {/* Social proof */}
                    <p className="text-xs text-muted-foreground">
                      🔥 Join <span className="text-foreground font-semibold">1,200+</span> speakers who unlocked their full analysis this week
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Try Again (visible when logged in) */}
        {isLoggedIn && (
          <div className="flex justify-center">
            <Button
              variant="outline"
              onClick={onTryAgain}
              className="border-border text-foreground hover:bg-muted h-12 px-8"
            >
              <RefreshCw className="w-5 h-5 mr-2" />
              Try Again
            </Button>
          </div>
        )}
      </div>

    </div>
  );
};

// Main Demo Page
export default function DemoPage() {
  const SHOW_RECORDING_TYPE_PANEL = false;
  const [step, setStep] = useState<'intro' | 'recording' | 'analyzing' | 'results'>('intro');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [result, setResult] = useState<DemoAssessmentResult | null>(null);
  const [isVideo, setIsVideo] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [fillerWords, setFillerWords] = useState<{ word: string; count: number }[]>([]);
  const [panicOpen, setPanicOpen] = useState(false);
  const [panicMessage, setPanicMessage] = useState('');
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const transcriptIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Simulate live transcript updates for filler word detection
  useEffect(() => {
    if (isRecording && step === 'recording') {
      // Simulate getting transcript from speech recognition
      transcriptIntervalRef.current = setInterval(() => {
        // In real app, this would come from Web Speech API
        const simulatedWords = ['um', 'like', 'you know', 'so'];
        const randomWord = simulatedWords[Math.floor(Math.random() * simulatedWords.length)];
        setLiveTranscript(prev => prev + ' ' + randomWord + ' test speaking words here');
      }, 3000);
    }
    
    return () => {
      if (transcriptIntervalRef.current) {
        clearInterval(transcriptIntervalRef.current);
      }
    };
  }, [isRecording, step]);

  // Update filler words when transcript changes
  useEffect(() => {
    if (liveTranscript) {
      const detected = liveRecordingService.detectFillerWords(liveTranscript);
      setFillerWords(detected);
    }
  }, [liveTranscript]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: isVideo,
      });

      // Set up video preview if video is enabled
      if (isVideo && videoRef.current) {
        videoRef.current.srcObject = stream;
        setVideoStream(stream);
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: isVideo ? 'video/webm' : 'audio/webm' });
        setStep('analyzing');
        
        // Clean up video stream
        if (videoStream) {
          videoStream.getTracks().forEach(track => track.stop());
          setVideoStream(null);
        }
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }
        
        try {
          const assessment = await demoService.assess(blob, isVideo, liveTranscript);
          setResult(assessment);
          setStep('results');
          toast.success('Analysis complete!', {
            description: 'See your results below.',
          });
        } catch (error) {
          toast.error('Analysis failed. Please try again.');
          setStep('intro');
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setLiveTranscript('');
      setFillerWords([]);
      
      // Start timer
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      setStep('recording');
    } catch (error) {
      toast.error('Failed to start recording', {
        description: 'Please check your microphone permissions.',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      
      // Clean up video preview
      if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        setVideoStream(null);
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (transcriptIntervalRef.current) {
        clearInterval(transcriptIntervalRef.current);
      }
    }
  };

  const handlePanic = () => {
    const isTamil = containsTamil(liveTranscript);
    const response = liveRecordingService.getPanicResponse(isTamil);
    setPanicMessage(response.message);
    setPanicOpen(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetDemo = () => {
    setStep('intro');
    setResult(null);
    setRecordingTime(0);
    setLiveTranscript('');
    setFillerWords([]);
  };

  const handleSignup = () => {
    setHasUnlocked(true);
    setStep('results');
  };

  // Check if user is already logged in (for demo purposes)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('talkking_token');
      if (token) {
        setHasUnlocked(true);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Panic Modal */}
      <AnimatePresence>
        {panicOpen && (
          <PanicModal 
            isOpen={panicOpen} 
            onClose={() => setPanicOpen(false)} 
            message={panicMessage}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#C8FF2E] to-[#a8e020] flex items-center justify-center">
              <Crown className="w-5 h-5 text-[#0B0B0D]" />
            </div>
            <span className="text-lg font-bold text-foreground">TalkKing</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-foreground hover:bg-muted">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] font-semibold">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Hero */}
              <div className="text-center space-y-4">
                <Badge className="bg-[#C8FF2E]/10 text-[#C8FF2E] border-[#C8FF2E]/30 px-4 py-1">
                  <Sparkles className="w-4 h-4 mr-1" />
                  Free Demo - No Signup Required
                </Badge>
                <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
                  Try TalkKing <span className="text-[#C8FF2E]">Free</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Record a 30-60 second clip and get instant AI feedback on your communication skills. 
                  No account required.
                </p>
              </div>

              {/* Recording Type Toggle */}
              {SHOW_RECORDING_TYPE_PANEL && (
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${!isVideo ? 'bg-[#C8FF2E]/10' : 'bg-muted'}`}>
                          <Mic2 className={`w-6 h-6 ${!isVideo ? 'text-[#C8FF2E]' : 'text-muted-foreground'}`} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Audio Only</p>
                          <p className="text-sm text-muted-foreground">6 dimensions analyzed</p>
                        </div>
                      </div>
                      <Switch
                        checked={isVideo}
                        onCheckedChange={setIsVideo}
                      />
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${isVideo ? 'bg-[#C8FF2E]/10' : 'bg-muted'}`}>
                          <Video className={`w-6 h-6 ${isVideo ? 'text-[#C8FF2E]' : 'text-muted-foreground'}`} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Video</p>
                          <p className="text-sm text-muted-foreground">8 dimensions analyzed</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Features */}
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="bg-card border-border">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className="text-foreground font-semibold mb-2">Clarity Analysis</h3>
                    <p className="text-sm text-muted-foreground">Detect filler words and speaking pace</p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
                      <Volume2 className="w-6 h-6 text-purple-500" />
                    </div>
                    <h3 className="text-foreground font-semibold mb-2">Vocal Quality</h3>
                    <p className="text-sm text-muted-foreground">Analyze tone, pitch, and presence</p>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-6 h-6 text-orange-500" />
                    </div>
                    <h3 className="text-foreground font-semibold mb-2">Confidence Score</h3>
                    <p className="text-sm text-muted-foreground">Get an overall confidence rating</p>
                  </CardContent>
                </Card>
              </div>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-[#6B62B8]/20 to-background border-border">
                <CardContent className="p-8 text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Ready to analyze your speaking?
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Click the button below to start recording. Speak for 30-60 seconds about any topic.
                  </p>
                  <Button
                    onClick={startRecording}
                    className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] h-14 px-8 text-lg font-semibold"
                  >
                    <Mic2 className="w-5 h-5 mr-2" />
                    Start Recording
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'recording' && (
            <motion.div
              key="recording"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Card className="bg-card border-border">
                <CardContent className="p-12 text-center space-y-8">
                  {/* Recording Indicator */}
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-red-500 font-medium">Recording</span>
                    {isVideo && <Badge variant="secondary">Video On</Badge>}
                  </div>

                  {/* Video Preview */}
                  {isVideo && (
                    <div className="relative mx-auto max-w-md">
                      <div className="aspect-video bg-black rounded-xl overflow-hidden border-2 border-[#C8FF2E]/30">
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute top-2 right-2 flex items-center gap-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                        LIVE
                      </div>
                    </div>
                  )}

                  {/* Waveform - only show for audio */}
                  {!isVideo && <WaveformVisualizer isRecording={isRecording} />}

                  {/* Timer */}
                  <div className="text-7xl font-mono font-bold text-foreground">
                    {formatTime(recordingTime)}
                  </div>

                  {/* Live Filler Word Counter */}
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Live Filler Word Detection</p>
                    <FillerWordCounter words={fillerWords} />
                  </div>

                  {/* Instructions */}
                  <div className="p-6 rounded-xl bg-muted border border-border max-w-xl mx-auto">
                    <p className="text-foreground text-lg mb-2">Speak about any topic:</p>
                    <p className="text-muted-foreground">
                      Introduce yourself, talk about your day, or explain something you are passionate about.
                    </p>
                  </div>

                  {/* Tips */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary">Speak naturally</Badge>
                    <Badge variant="secondary">30-60 seconds</Badge>
                    <Badge variant="secondary">Any topic</Badge>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {/* Panic Button */}
                    <Button
                      onClick={handlePanic}
                      variant="outline"
                      className="border-amber-500/50 text-amber-500 hover:bg-amber-500/10 h-14 px-6"
                    >
                      <AlertCircle className="w-5 h-5 mr-2" />
                      I'm Freezing
                    </Button>
                    
                    {/* Stop Button */}
                    <Button
                      onClick={stopRecording}
                      variant="destructive"
                      className="h-14 px-8"
                    >
                      <StopCircle className="w-6 h-6 mr-2" />
                      Stop & Analyze
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Card className="bg-card border-border">
                <CardContent className="p-12 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-[#C8FF2E]/20 flex items-center justify-center mx-auto animate-pulse">
                    <Sparkles className="w-10 h-10 text-[#C8FF2E]" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Analyzing Your Speech...</h2>
                  <p className="text-muted-foreground">
                    Our AI is evaluating your clarity, vocal quality, musicality, and confidence.
                  </p>
                  <div className="max-w-md mx-auto">
                    <Progress value={66} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'results' && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <FullResults 
                result={result}
                onTryAgain={resetDemo}
                isVideo={isVideo}
                isLoggedIn={hasUnlocked}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Helper function for Tamil detection
function containsTamil(text: string): boolean {
  const tamilRegex = /[\u0B80-\u0BFF]/;
  return tamilRegex.test(text);
}
