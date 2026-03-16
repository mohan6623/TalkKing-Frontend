import type { 
  AuthResponse, 
  UserProfile, 
  Session, 
  CreateSessionRequest, 
  CreateSessionResponse,
  SessionStatusResponse,
  FeedbackReport,
  ProgressData,
  HistoryResponse,
  DemoAssessmentResult,
  SignupRequest,
  LoginRequest,
  UserProfileUpdate,
  Achievement,
  PreregistrationRequest,
  PreregistrationResponse,
  SocialShareData,
} from '@/types';
import { 
  mockUserProfile, 
  mockSessions, 
  mockFeedbackReport, 
  mockProgressData, 
  mockDemoAssessment,
  mockAchievements,
  containsTamil,
  getFriendlyMessage,
} from '@/mocks/data';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Auth Service
export const authService = {
  signup: async (_data: SignupRequest): Promise<AuthResponse> => {
    await delay(800);
    return {
      accessToken: 'mock-jwt-token-' + Date.now(),
      userId: 'user-' + Date.now(),
      message: 'Signup successful! Please check your email to confirm.',
      emailConfirmed: false,
    };
  },

  login: async (_data: LoginRequest): Promise<AuthResponse> => {
    await delay(800);
    
    // For demo purposes, accept any credentials
    return {
      accessToken: 'mock-jwt-token-' + Date.now(),
      userId: mockUserProfile.id,
      message: 'Login successful!',
      emailConfirmed: true,
    };
  },

  logout: async (): Promise<void> => {
    await delay(300);
    // Clear any stored tokens
    localStorage.removeItem('talkking_token');
  },

  demoLogin: async (): Promise<AuthResponse> => {
    await delay(600);
    return {
      accessToken: 'demo-jwt-token-' + Date.now(),
      userId: mockUserProfile.id,
      message: 'Demo login successful!',
      emailConfirmed: true,
    };
  },
};

// User Service
export const userService = {
  getProfile: async (): Promise<UserProfile> => {
    await delay(500);
    return { ...mockUserProfile };
  },

  updateProfile: async (data: UserProfileUpdate): Promise<UserProfile> => {
    await delay(600);
    return { ...mockUserProfile, ...data };
  },
};

// Session Service
export const sessionService = {
  createSession: async (_data: CreateSessionRequest): Promise<CreateSessionResponse> => {
    await delay(400);
    return {
      sessionId: 'session-' + Date.now(),
      status: 'created',
    };
  },

  analyzeSession: async (_sessionId: string, _audioBlob: Blob): Promise<{ taskId: string; status: string; message: string }> => {
    await delay(1000);
    return {
      taskId: 'task-' + Date.now(),
      status: 'processing',
      message: 'Audio analysis started',
    };
  },

  getSessionStatus: async (sessionId: string): Promise<SessionStatusResponse> => {
    await delay(300);
    return {
      sessionId,
      status: 'completed',
    };
  },

  getSession: async (sessionId: string): Promise<Session | undefined> => {
    await delay(300);
    return mockSessions.find(s => s.id === sessionId);
  },
};

// Feedback Service
export const feedbackService = {
  getFeedback: async (sessionId: string): Promise<FeedbackReport> => {
    await delay(600);
    return { ...mockFeedbackReport, sessionId };
  },
};

// Progress Service
export const progressService = {
  getProgress: async (): Promise<ProgressData[]> => {
    await delay(500);
    return [...mockProgressData];
  },
};

// History Service
export const historyService = {
  getHistory: async (page: number = 1, limit: number = 10): Promise<HistoryResponse> => {
    await delay(500);
    const offset = (page - 1) * limit;
    const paginatedSessions = mockSessions.slice(offset, offset + limit);
    
    return {
      sessions: paginatedSessions,
      pagination: {
        page,
        limit,
        total: mockSessions.length,
        totalPages: Math.ceil(mockSessions.length / limit),
      },
    };
  },
};

// Demo Service with friendly feedback
export const demoService = {
  assess: async (_audioBlob: Blob, isVideo: boolean = false, speechText?: string): Promise<DemoAssessmentResult> => {
    await delay(2000); // Simulate AI analysis time
    
    // Detect Tamil in speech if provided
    const isTamil = speechText ? containsTamil(speechText) : false;
    
    // Generate personalized feedback based on detected language
    const validationMsg = getFriendlyMessage(isTamil, 'validation');
    const encouragementMsg = getFriendlyMessage(isTamil, 'encouragement');
    
    const baseResult = { ...mockDemoAssessment };
    
    // Update feedback with friendly tone
    baseResult.feedback = `${validationMsg} Your clarity is strong — you're articulating well. The musicality in your voice keeps things engaging. ${encouragementMsg}`;
    
    // Update suggestions with friendly tone
    baseResult.suggestions = baseResult.suggestions.map(s => ({
      ...s,
      tip: isTamil 
        ? s.tip.replace('.', ' da!').replace('!', ' da!')
        : s.tip,
    }));
    
    // Add video-specific scores if video
    if (isVideo) {
      baseResult.scores.eyeContact = 7.8;
      baseResult.scores.bodyLanguage = 7.2;
    }
    
    baseResult.isVideo = isVideo;
    
    return baseResult;
  },
};

// Achievement Service
export const achievementService = {
  getAchievements: async (): Promise<Achievement[]> => {
    await delay(400);
    return [...mockAchievements];
  },
};

// Preregistration Service
export const preregistrationService = {
  register: async (data: PreregistrationRequest): Promise<PreregistrationResponse> => {
    await delay(800);
    const referralCode = 'TK' + Math.random().toString(36).substring(2, 8).toUpperCase();
    return {
      id: 'prereg-' + Date.now(),
      email: data.email,
      name: data.name,
      registeredAt: new Date().toISOString(),
      referralCode,
      message: 'Successfully registered for early access!',
    };
  },

  getStats: async (): Promise<{ totalRegistrations: number; spotsRemaining: number }> => {
    await delay(400);
    return {
      totalRegistrations: 1247,
      spotsRemaining: 753,
    };
  },
};

// Social Share Service
export const socialShareService = {
  generateShareUrl: (platform: SocialShareData['platform'], referralCode: string): string => {
    const baseUrl = 'https://talkking.app';
    const shareText = encodeURIComponent('Just joined the early access list for TalkKing - AI-powered communication coaching! Speak with confidence, own every room. Join me:');
    const hashtags = encodeURIComponent('TalkKing,CommunicationSkills,PublicSpeaking,AICoaching');
    
    const urls: Record<SocialShareData['platform'], string> = {
      twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(baseUrl + '?ref=' + referralCode)}&hashtags=${hashtags}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(baseUrl + '?ref=' + referralCode)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(baseUrl + '?ref=' + referralCode)}&quote=${shareText}`,
    };
    
    return urls[platform];
  },

  share: (platform: SocialShareData['platform'], referralCode: string): void => {
    const url = socialShareService.generateShareUrl(platform, referralCode);
    const width = 600;
    const height = 400;
    const left = (window.screen.width - width) / 2;
    const top = (window.screen.height - height) / 2;
    
    window.open(
      url,
      `share-${platform}`,
      `width=${width},height=${height},left=${left},top=${top},toolbar=0,location=0,menubar=0`
    );
  },
};

// Live Recording Service
export const liveRecordingService = {
  // Simulate live filler word detection
  detectFillerWords: (transcript: string): { word: string; count: number }[] => {
    const fillers = ['um', 'uh', 'like', 'you know', 'so', 'actually'];
    const counts: { word: string; count: number }[] = [];
    
    fillers.forEach(filler => {
      const regex = new RegExp(`\\b${filler}\\b`, 'gi');
      const matches = transcript.match(regex);
      if (matches && matches.length > 0) {
        counts.push({ word: filler, count: matches.length });
      }
    });
    
    return counts.sort((a, b) => b.count - a.count);
  },

  // Panic button response
  getPanicResponse: (isTamil: boolean = false): { message: string; type: 'calm' | 'encourage' } => {
    const responses = isTamil 
      ? [
          { message: "Take a breath macha, one word at a time. You've got this!", type: 'calm' as const },
          { message: "No tension da, just speak from your heart. You're doing great!", type: 'encourage' as const },
          { message: "Hey, relax da! Breathe in, breathe out. Continue when ready.", type: 'calm' as const },
        ]
      : [
          { message: "Breathe, one word at a time. You've got this!", type: 'calm' as const },
          { message: "No worries, just speak from your heart. You're doing great!", type: 'encourage' as const },
          { message: "Hey, relax! Take a moment. Continue when you're ready.", type: 'calm' as const },
        ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  },
};

// Token management
export const tokenManager = {
  getToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('talkking_token');
    }
    return null;
  },
  
  setToken: (token: string): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('talkking_token', token);
    }
  },
  
  removeToken: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('talkking_token');
    }
  },
  
  isAuthenticated: (): boolean => {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('talkking_token');
    }
    return false;
  },
};
