"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Mic2, 
  Video, 
  StopCircle, 
  Play, 
  RefreshCw,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Hand,
  Activity,
  Timer,
} from 'lucide-react';
import { sessionService, liveRecordingService } from '@/services/mockApi';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const MISSIONS = [
  { id: 'tech-interview', label: 'Tech Interview', icon: '💻' },
  { id: 'sales-pitch', label: 'Sales Pitch', icon: '📈' },
  { id: 'conflict-resolution', label: 'Conflict Resolution', icon: '🤝' },
  { id: 'storytelling', label: 'Storytelling', icon: '📚' },
  { id: 'dating', label: 'Dating', icon: '💕' },
];

const PROMPTS: Record<string, string[]> = {
  'tech-interview': [
    'Tell me about a time you overcame a technical challenge.',
    'Explain a complex technical concept to a non-technical person.',
    'Describe your approach to debugging a critical production issue.',
    'How do you handle disagreements with team members about technical decisions?',
  ],
  'sales-pitch': [
    'Pitch your favorite product in 60 seconds.',
    'Convince me to switch from our current solution to yours.',
    'Sell me this pen.',
    'How would you handle a price objection?',
  ],
  'conflict-resolution': [
    'Tell me about a time you had a conflict with a coworker.',
    'How would you handle a team member who is not pulling their weight?',
    'Describe a situation where you had to give difficult feedback.',
  ],
  'storytelling': [
    'Tell a story that demonstrates your leadership skills.',
    'Share an experience that changed your perspective.',
    'Narrate a memorable travel experience.',
  ],
  'dating': [
    'Tell me about yourself.',
    'What are you passionate about?',
    'Describe your perfect weekend.',
  ],
};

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

export default function SessionPage() {
  const router = useRouter();
  const [step, setStep] = useState<'setup' | 'recording' | 'review'>('setup');
  const [mission, setMission] = useState('');
  const [sessionType, setSessionType] = useState<'audio' | 'video'>('audio');
  const [prompt, setPrompt] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [sessionId, setSessionId] = useState('');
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
      transcriptIntervalRef.current = setInterval(() => {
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

  const generatePrompt = () => {
    if (!mission) return;
    const prompts = PROMPTS[mission] || [];
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    setPrompt(randomPrompt);
  };

  const startRecording = async () => {
    try {
      // Create session first
      const session = await sessionService.createSession({
        type: sessionType,
        promptType: 'specific',
        prompt,
        duration: 0,
      });
      setSessionId(session.sessionId);

      // Get media stream
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: sessionType === 'video',
      });

      // Set up video preview if video is enabled
      if (sessionType === 'video' && videoRef.current) {
        videoRef.current.srcObject = stream;
        setVideoStream(stream);
      }

      // Create media recorder
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: sessionType === 'video' ? 'video/webm' : 'audio/webm' });
        
        // Clean up video stream
        if (videoStream) {
          videoStream.getTracks().forEach(track => track.stop());
          setVideoStream(null);
        }
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }
        
        await sessionService.analyzeSession(session.sessionId, blob);
        setStep('review');
        toast.success('Recording completed!', {
          description: 'Your session is being analyzed.',
        });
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
        description: 'Please check your camera and microphone permissions.',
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

  const selectedMission = MISSIONS.find(m => m.id === mission);

  return (
    <div className="space-y-6">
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
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground">Practice Session</h1>
        <p className="text-muted-foreground mt-2">
          Choose your mission and start practicing
        </p>
      </div>

      {step === 'setup' && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C8FF2E]" />
              Configure Your Session
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Select your practice scenario and recording type
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Mission Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Select Mission</label>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {MISSIONS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setMission(m.id);
                      setPrompt('');
                    }}
                    className={`p-4 rounded-xl border transition-all duration-200 text-left ${
                      mission === m.id
                        ? 'border-[#C8FF2E] bg-[#C8FF2E]/10'
                        : 'border-border bg-muted hover:bg-muted/80'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{m.icon}</span>
                    <span className={`font-medium ${mission === m.id ? 'text-[#C8FF2E]' : 'text-foreground'}`}>
                      {m.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Session Type */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Recording Type</label>
              <div className="flex gap-3">
                <button
                  onClick={() => setSessionType('video')}
                  className={`flex-1 p-4 rounded-xl border transition-all duration-200 flex items-center justify-center gap-2 ${
                    sessionType === 'video'
                      ? 'border-[#C8FF2E] bg-[#C8FF2E]/10'
                      : 'border-border bg-muted hover:bg-muted/80'
                  }`}
                >
                  <Video className={`w-5 h-5 ${sessionType === 'video' ? 'text-[#C8FF2E]' : 'text-foreground'}`} />
                  <span className={sessionType === 'video' ? 'text-[#C8FF2E]' : 'text-foreground'}>Video</span>
                </button>
                <button
                  onClick={() => setSessionType('audio')}
                  className={`flex-1 p-4 rounded-xl border transition-all duration-200 flex items-center justify-center gap-2 ${
                    sessionType === 'audio'
                      ? 'border-[#C8FF2E] bg-[#C8FF2E]/10'
                      : 'border-border bg-muted hover:bg-muted/80'
                  }`}
                >
                  <Mic2 className={`w-5 h-5 ${sessionType === 'audio' ? 'text-[#C8FF2E]' : 'text-foreground'}`} />
                  <span className={sessionType === 'audio' ? 'text-[#C8FF2E]' : 'text-foreground'}>Audio Only</span>
                </button>
              </div>
            </div>

            {/* Prompt */}
            {mission && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground">Your Prompt</label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={generatePrompt}
                    className="text-[#C8FF2E] hover:text-[#C8FF2E] hover:bg-[#C8FF2E]/10"
                  >
                    <RefreshCw className="w-4 h-4 mr-1" />
                    New Prompt
                  </Button>
                </div>
                <div className="p-4 rounded-xl bg-muted border border-border">
                  {prompt ? (
                    <p className="text-foreground text-lg">{prompt}</p>
                  ) : (
                    <button
                      onClick={generatePrompt}
                      className="w-full py-8 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Sparkles className="w-6 h-6 mx-auto mb-2" />
                      Click to generate a prompt
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Start Button */}
            <Button
              onClick={startRecording}
              disabled={!mission || !prompt}
              className="w-full bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] h-12 font-semibold disabled:opacity-50"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Recording
            </Button>
          </CardContent>
        </Card>
      )}

      {step === 'recording' && (
        <Card className="bg-card border-border">
          <CardContent className="p-8 text-center space-y-8">
            {/* Recording Indicator */}
            <div className="flex items-center justify-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-500 font-medium">Recording</span>
              {sessionType === 'video' && <Badge variant="secondary">Video On</Badge>}
            </div>

            {/* Video Preview */}
            {sessionType === 'video' && (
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
            {sessionType === 'audio' && <WaveformVisualizer isRecording={isRecording} />}

            {/* Timer */}
            <div className="text-6xl font-mono font-bold text-foreground">
              {formatTime(recordingTime)}
            </div>

            {/* Live Filler Word Counter */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Live Filler Word Detection</p>
              <FillerWordCounter words={fillerWords} />
            </div>

            {/* Prompt Display */}
            <div className="p-6 rounded-xl bg-muted border border-border max-w-2xl mx-auto">
              <p className="text-sm text-muted-foreground mb-2">Your Prompt:</p>
              <p className="text-foreground text-lg">{prompt}</p>
            </div>

            {/* Mission Badge */}
            <div className="flex justify-center">
              <Badge className="bg-muted text-foreground border-border">
                {selectedMission?.icon} {selectedMission?.label}
              </Badge>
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
                I&apos;m Freezing
              </Button>
              
              {/* Stop Button */}
              <Button
                onClick={stopRecording}
                variant="destructive"
                className="h-14 px-8"
              >
                <StopCircle className="w-6 h-6 mr-2" />
                Stop Recording
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 'review' && (
        <Card className="bg-card border-border">
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-[#C8FF2E]/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-[#C8FF2E]" />
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-foreground">Recording Complete!</h2>
              <p className="text-muted-foreground mt-2">
                Your session has been recorded and is being analyzed.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => router.push(`/feedback/${sessionId}`)}
                className="bg-[#C8FF2E] text-[#0B0B0D] hover:bg-[#b8ef1e] h-12 px-6"
              >
                View Feedback
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setStep('setup');
                  setMission('');
                  setPrompt('');
                  setRecordingTime(0);
                }}
                className="border-border text-foreground hover:bg-muted h-12 px-6"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                New Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Helper function for Tamil detection
function containsTamil(text: string): boolean {
  const tamilRegex = /[\u0B80-\u0BFF]/;
  return tamilRegex.test(text);
}
