// User-related types
export type MissionType = 
  | 'tech-interview' 
  | 'sales-pitch' 
  | 'conflict-resolution' 
  | 'storytelling' 
  | 'dating';

export type WeaknessType = 
  | 'filler-words' 
  | 'sound-nervous' 
  | 'monotone' 
  | 'weak-language' 
  | 'eye-contact' 
  | 'body-language';

export interface WordCount {
  word: string;
  count: number;
}

export interface PhraseCount {
  phrase: string;
  count: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedAt?: string;
  mission: MissionType;
  weakness: WeaknessType;
  currentLevel: number;
  totalSessions: number;
  streakDays: number;
  bestScore: number;
  commonFillerWords: WordCount[];
  commonWeakPhrases: PhraseCount[];
  averageWpm: number;
  improvementAreas: string[];
  strengths: string[];
}

export interface UserProfileUpdate {
  name?: string;
  avatar?: string;
  mission?: MissionType;
  weakness?: WeaknessType;
}

// Auth types
export interface SignupRequest {
  email: string;
  password: string;
  name: string;
  redirectTo?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  userId: string;
  message: string;
  emailConfirmed: boolean;
}

// Session types
export type SessionType = 'video' | 'audio';
export type PromptType = 'random' | 'specific' | 'free-flow';

export interface CreateSessionRequest {
  type: SessionType;
  promptType: PromptType;
  prompt: string;
  duration: number;
}

export interface CreateSessionResponse {
  sessionId: string;
  status: string;
}

export interface Session {
  id: string;
  type: SessionType;
  promptType: PromptType;
  prompt: string;
  duration: number;
  status: 'created' | 'processing' | 'completed' | 'failed';
  createdAt: string;
}

export interface SessionStatusResponse {
  sessionId: string;
  status: 'processing' | 'completed' | 'failed';
  error?: string;
}

// Feedback types
export interface ClarityFeedback {
  score: number;
  fillerWords: { word: string; count: number }[];
  wpm: number;
  feedback: string;
}

export interface VocalQualityFeedback {
  score: number;
  breathing: string;
  vocalFry: boolean;
  raspiness: boolean;
  feedback: string;
}

export interface MusicalityFeedback {
  score: number;
  pitchVariation: string;
  monotone: boolean;
  feedback: string;
}

export interface BoldnessFeedback {
  score: number;
  weakPhrases: { phrase: string; count: number }[];
  feedback: string;
}

export interface EyeContactFeedback {
  score: number;
  gazeStability: string;
  cameraRatio: number;
  feedback: string;
}

export interface BodyLanguageFeedback {
  score: number;
  posture: string;
  nervousGestures: string[];
  feedback: string;
}

export interface FeedbackReport {
  sessionId: string;
  overallScore: number;
  clarity: ClarityFeedback;
  vocalQuality: VocalQualityFeedback;
  musicality: MusicalityFeedback;
  boldness: BoldnessFeedback;
  eyeContact?: EyeContactFeedback;
  bodyLanguage?: BodyLanguageFeedback;
  personalizedTips: string[];
  nextLevelRecommendation: string;
  recommendedLayer: number;
  strengths: string[];
}

// Assessment types
export interface DemoSkillScores {
  clarity: number;
  vocal: number;
  musicality: number;
  boldness: number;
  pace?: number;
  pauseQuality?: number;
  eyeContact?: number;
  bodyLanguage?: number;
}

export interface DemoTeaserData {
  overallScore: number;
  highlights: string[];
  topDimension: string;
}

export interface DemoSkillSuggestion {
  dimension: string;
  score: number;
  tip: string;
  layerLink: number;
}

export interface DemoAssessmentResult {
  id: string;
  duration: number;
  recordedAt: string;
  scores: DemoSkillScores;
  overallScore: number;
  overallLevel: 'beginner' | 'elementary' | 'intermediate' | 'upper-intermediate' | 'advanced' | 'expert';
  feedback: string;
  suggestions: DemoSkillSuggestion[];
  fillerWords: { word: string; count: number }[];
  weakPhrases: { phrase: string; count: number }[];
  wpm: number;
  recommendedLayer: number;
  teaserData: DemoTeaserData;
  isVideo?: boolean;
}

// Progress types
export interface ProgressData {
  date: string;
  overallScore: number;
  clarity: number;
  vocalQuality: number;
  musicality: number;
  boldness: number;
  eyeContact?: number | null;
  bodyLanguage?: number | null;
}

// History types
export interface HistoryResponse {
  sessions: Session[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Achievement types
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  progress: number;
  target: number;
}

// Preregistration types
export interface PreregistrationRequest {
  email: string;
  name: string;
  interest: 'personal' | 'team' | 'enterprise';
  source?: string;
}

export interface PreregistrationResponse {
  id: string;
  email: string;
  name: string;
  registeredAt: string;
  referralCode: string;
  message: string;
}

export interface SocialShareData {
  platform: 'twitter' | 'linkedin' | 'facebook';
  url: string;
  text: string;
  hashtags: string[];
}

// Live recording types
export interface LiveFillerWord {
  word: string;
  count: number;
}

export interface PanicResponse {
  message: string;
  audioUrl?: string;
}
