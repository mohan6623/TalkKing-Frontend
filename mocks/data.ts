import type { 
  UserProfile, 
  Session, 
  FeedbackReport, 
  ProgressData, 
  DemoAssessmentResult,
  Achievement 
} from '@/types';

// Friendly supportive feedback messages
export const supportiveMessages = {
  validation: [
    "Hey, that was a solid start! You're already showing potential.",
    "Yo, nice work! I can see you're putting in the effort.",
    "Bro, that wasn't bad at all! You've got the foundation.",
    "Hey, you got this! That was a genuine effort.",
  ],
  encouragement: [
    "You're already moving like a king — let's keep going!",
    "No worries, we all start somewhere. The growth is what matters!",
    "Keep at it, you're making progress every single time.",
    "You've got the spark — now let's fan those flames!",
  ],
  tamilValidation: [
    "Macha, that was super da! You're doing great.",
    "Hey da, nice try! You're improving already.",
    "Super macha! That was a solid attempt.",
    "Hey, you're getting better da! Keep it up.",
  ],
  tamilEncouragement: [
    "You're killing it macha! Let's go!",
    "No tension da, you're on the right path!",
    "Super da! You're growing every day.",
    "You've got this macha! Keep pushing!",
  ],
};

// Detect if text contains Tamil
export const containsTamil = (text: string): boolean => {
  const tamilRegex = /[\u0B80-\u0BFF]/;
  return tamilRegex.test(text);
};

// Get friendly message based on context
export const getFriendlyMessage = (isTamil: boolean = false, type: 'validation' | 'encouragement' = 'validation'): string => {
  const messages = isTamil 
    ? (type === 'validation' ? supportiveMessages.tamilValidation : supportiveMessages.tamilEncouragement)
    : (type === 'validation' ? supportiveMessages.validation : supportiveMessages.encouragement);
  return messages[Math.floor(Math.random() * messages.length)];
};

export const mockUserProfile: UserProfile = {
  id: 'user-001',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  joinedAt: '2024-01-15T00:00:00Z',
  mission: 'tech-interview',
  weakness: 'filler-words',
  currentLevel: 3,
  totalSessions: 24,
  streakDays: 7,
  bestScore: 87,
  commonFillerWords: [
    { word: 'um', count: 12 },
    { word: 'like', count: 8 },
    { word: 'you know', count: 5 },
  ],
  commonWeakPhrases: [
    { phrase: 'I think', count: 6 },
    { phrase: 'maybe', count: 4 },
    { phrase: 'sort of', count: 3 },
  ],
  averageWpm: 145,
  improvementAreas: ['Reducing filler words', 'Speaking pace', 'Confidence'],
  strengths: ['Clear articulation', 'Good vocabulary', 'Engaging storytelling'],
};

export const mockSessions: Session[] = [
  {
    id: 'session-001',
    type: 'video',
    promptType: 'specific',
    prompt: 'Tell me about a time you overcame a technical challenge.',
    duration: 62,
    status: 'completed',
    createdAt: '2024-03-10T14:30:00Z',
  },
  {
    id: 'session-002',
    type: 'audio',
    promptType: 'random',
    prompt: 'Explain your favorite hobby to someone who has never heard of it.',
    duration: 45,
    status: 'completed',
    createdAt: '2024-03-08T10:15:00Z',
  },
  {
    id: 'session-003',
    type: 'video',
    promptType: 'specific',
    prompt: 'Pitch your favorite product in 60 seconds.',
    duration: 58,
    status: 'completed',
    createdAt: '2024-03-05T16:45:00Z',
  },
  {
    id: 'session-004',
    type: 'audio',
    promptType: 'free-flow',
    prompt: 'Talk about your career goals.',
    duration: 72,
    status: 'completed',
    createdAt: '2024-03-01T09:00:00Z',
  },
  {
    id: 'session-005',
    type: 'video',
    promptType: 'specific',
    prompt: 'Describe a conflict you resolved at work.',
    duration: 55,
    status: 'completed',
    createdAt: '2024-02-28T11:20:00Z',
  },
];

export const mockFeedbackReport: FeedbackReport = {
  sessionId: 'session-001',
  overallScore: 78,
  clarity: {
    score: 82,
    fillerWords: [
      { word: 'um', count: 5 },
      { word: 'like', count: 3 },
      { word: 'you know', count: 2 },
    ],
    wpm: 145,
    feedback: "Hey, your clarity is solid! You're speaking at a good pace. Just watch those filler words — try pausing instead of saying 'um'. You've got this!",
  },
  vocalQuality: {
    score: 75,
    breathing: 'Good breath control, slight tension at the end',
    vocalFry: false,
    raspiness: false,
    feedback: "Yo, your voice sounds confident! A bit of tension crept in near the end — remember to breathe deep from your diaphragm. No worries, you're doing great!",
  },
  musicality: {
    score: 80,
    pitchVariation: 'Good variation, could use more emphasis on key points',
    monotone: false,
    feedback: "Nice work on the pitch variation! You're not monotone at all. Try emphasizing your key points a bit more — it'll make your message land even better.",
  },
  boldness: {
    score: 72,
    weakPhrases: [
      { phrase: 'I think', count: 4 },
      { phrase: 'maybe', count: 2 },
      { phrase: 'sort of', count: 1 },
    ],
    feedback: "Bro, you're showing confidence! Swap out 'I think' for 'I believe' or just state it directly. You're the expert here — own it!",
  },
  eyeContact: {
    score: 85,
    gazeStability: 'Strong eye contact with camera',
    cameraRatio: 0.78,
    feedback: "Excellent eye contact! You're really connecting with your audience. Keep that camera focus — it builds trust instantly.",
  },
  bodyLanguage: {
    score: 70,
    posture: 'Good posture, some fidgeting with hands',
    nervousGestures: ['Hand fidgeting', 'Shoulder tension'],
    feedback: "Your posture is on point! Those hand movements show you're engaged. Try to keep them purposeful — you've got the energy, now channel it!",
  },
  personalizedTips: [
    "Practice the 'power pause' — replace 'um' with a 1-second silence. It makes you sound more thoughtful!",
    "Record yourself saying 'I believe' instead of 'I think' — feel the difference in authority?",
    "Before speaking, take 3 deep breaths. It calms nerves and improves vocal quality.",
    "Use hand gestures to emphasize key points — they make you more engaging to watch.",
  ],
  nextLevelRecommendation: "You're at Layer 3 — solid intermediate! Focus on eliminating those weak phrases and you'll hit Layer 4 in no time. Keep practicing, you're almost there!",
  recommendedLayer: 4,
  strengths: [
    'Strong eye contact builds audience trust',
    'Good pitch variation keeps listeners engaged',
    'Clear articulation makes you easy to understand',
  ],
};

export const mockProgressData: ProgressData[] = [
  { date: '2024-01-15', overallScore: 62, clarity: 65, vocalQuality: 60, musicality: 58, boldness: 55, eyeContact: 70, bodyLanguage: 60 },
  { date: '2024-01-22', overallScore: 65, clarity: 68, vocalQuality: 63, musicality: 62, boldness: 58, eyeContact: 72, bodyLanguage: 62 },
  { date: '2024-01-29', overallScore: 68, clarity: 70, vocalQuality: 66, musicality: 65, boldness: 62, eyeContact: 74, bodyLanguage: 65 },
  { date: '2024-02-05', overallScore: 70, clarity: 72, vocalQuality: 68, musicality: 67, boldness: 65, eyeContact: 75, bodyLanguage: 67 },
  { date: '2024-02-12', overallScore: 72, clarity: 74, vocalQuality: 70, musicality: 70, boldness: 67, eyeContact: 76, bodyLanguage: 68 },
  { date: '2024-02-19', overallScore: 74, clarity: 76, vocalQuality: 72, musicality: 72, boldness: 70, eyeContact: 77, bodyLanguage: 70 },
  { date: '2024-02-26', overallScore: 75, clarity: 77, vocalQuality: 73, musicality: 74, boldness: 71, eyeContact: 78, bodyLanguage: 71 },
  { date: '2024-03-05', overallScore: 76, clarity: 78, vocalQuality: 74, musicality: 75, boldness: 72, eyeContact: 79, bodyLanguage: 72 },
  { date: '2024-03-10', overallScore: 78, clarity: 80, vocalQuality: 76, musicality: 77, boldness: 74, eyeContact: 80, bodyLanguage: 73 },
  { date: '2024-03-14', overallScore: 80, clarity: 82, vocalQuality: 78, musicality: 79, boldness: 76, eyeContact: 82, bodyLanguage: 75 },
];

export const mockDemoAssessment: DemoAssessmentResult = {
  id: 'demo-' + Date.now(),
  duration: 45,
  recordedAt: new Date().toISOString(),
  scores: {
    clarity: 7.2,
    vocal: 6.8,
    musicality: 7.5,
    boldness: 6.5,
    pace: 7.0,
    pauseQuality: 6.8,
  },
  overallScore: 7.0,
  overallLevel: 'intermediate',
  feedback: "Hey, that was a solid start! Your clarity is strong — you're articulating well. The musicality in your voice keeps things engaging. A few filler words crept in, but no worries, that's totally normal. You're already moving like a king — let's keep going!",
  suggestions: [
    { dimension: 'Clarity', score: 7.2, tip: "Great articulation! Try pausing instead of using 'um' — it'll make you sound even more confident.", layerLink: 2 },
    { dimension: 'Vocal Quality', score: 6.8, tip: "Your voice has good presence. Deep breathing from the diaphragm will add even more power.", layerLink: 2 },
    { dimension: 'Musicality', score: 7.5, tip: "Nice pitch variation! You're naturally engaging — keep that energy up!", layerLink: 3 },
    { dimension: 'Boldness', score: 6.5, tip: "You're showing confidence! Try replacing 'I think' with 'I believe' — small change, big impact.", layerLink: 2 },
    { dimension: 'Pace', score: 7.0, tip: "Good speaking speed! You're easy to follow — just watch out for rushing at the end.", layerLink: 2 },
    { dimension: 'Pause Quality', score: 6.8, tip: "Your pauses are decent. Strategic silence can add weight to your key points.", layerLink: 3 },
  ],
  fillerWords: [
    { word: 'um', count: 4 },
    { word: 'like', count: 2 },
    { word: 'you know', count: 1 },
  ],
  weakPhrases: [
    { phrase: 'I think', count: 3 },
    { phrase: 'maybe', count: 1 },
  ],
  wpm: 142,
  recommendedLayer: 2,
  teaserData: {
    overallScore: 7.0,
    highlights: ['Strong clarity', 'Engaging musicality', 'Good pace'],
    topDimension: 'Musicality',
  },
  isVideo: false,
};

export const mockAchievements: Achievement[] = [
  {
    id: 'first-session',
    title: 'First Steps',
    description: 'Complete your first practice session',
    icon: 'Play',
    unlockedAt: '2024-01-15T00:00:00Z',
    progress: 1,
    target: 1,
  },
  {
    id: 'streak-3',
    title: 'On Fire',
    description: 'Maintain a 3-day practice streak',
    icon: 'Flame',
    unlockedAt: '2024-01-20T00:00:00Z',
    progress: 3,
    target: 3,
  },
  {
    id: 'streak-7',
    title: 'Week Warrior',
    description: 'Maintain a 7-day practice streak',
    icon: 'Trophy',
    unlockedAt: '2024-03-10T00:00:00Z',
    progress: 7,
    target: 7,
  },
  {
    id: 'score-80',
    title: 'Rising Star',
    description: 'Achieve an overall score of 80+',
    icon: 'Star',
    progress: 78,
    target: 80,
  },
  {
    id: 'sessions-10',
    title: 'Dedicated',
    description: 'Complete 10 practice sessions',
    icon: 'Target',
    unlockedAt: '2024-02-15T00:00:00Z',
    progress: 10,
    target: 10,
  },
  {
    id: 'sessions-25',
    title: 'Committed',
    description: 'Complete 25 practice sessions',
    icon: 'Award',
    progress: 24,
    target: 25,
  },
  {
    id: 'no-fillers',
    title: 'Clean Speech',
    description: 'Complete a session with zero filler words',
    icon: 'Sparkles',
    progress: 0,
    target: 1,
  },
  {
    id: 'layer-5',
    title: 'Level Up',
    description: 'Reach Layer 5 in any dimension',
    icon: 'TrendingUp',
    progress: 3,
    target: 5,
  },
];
