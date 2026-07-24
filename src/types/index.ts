export type Language = 'en' | 'ha' | 'yo' | 'ig';

export type SkillCategory = 'vocational' | 'digital' | 'all';

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Course {
  id: string;
  title: string;
  title_ha?: string;
  title_yo?: string;
  title_ig?: string;
  description: string;
  category: SkillCategory;
  level: CourseLevel;
  thumbnail: string;
  duration: string;
  lessons: Lesson[];
  instructor: string;
  rating: number;
  enrolledCount: number;
  xpReward: number;
  hasVideo: boolean;
  hasAudio: boolean;
  hasPDF: boolean;
  tags: string[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  audioUrl?: string;
  pdfUrl?: string;
  content: string;
  quiz?: Quiz;
  completed: boolean;
}

export interface Quiz {
  id: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface Roadmap {
  id: string;
  title: string;
  goal: string;
  duration: string;
  steps: RoadmapStep[];
  createdAt: string;
}

export interface RoadmapStep {
  day: number;
  title: string;
  description: string;
  resources: string[];
  completed: boolean;
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  title_ha?: string;
  title_yo?: string;
  title_ig?: string;
  avatar: string;
  specialty: string;
  location: string;
  experience: string;
  rating: number;
  verified: boolean;
  available: boolean;
  bio: string;
  price: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  type: 'full-time' | 'part-time' | 'contract' | 'apprenticeship' | 'grant';
  location: string;
  salary: string;
  description: string;
  requirements: string[];
  postedAt: string;
  deadline: string;
  category: string;
  logo?: string;
}

export interface Badge {
  id: string;
  name: string;
  name_ha?: string;
  name_yo?: string;
  name_ig?: string;
  description: string;
  icon: string;
  xpRequired: number;
  unlocked: boolean;
}

export interface GamificationState {
  xp: number;
  streak: number;
  lastActiveDate: string;
  badges: Badge[];
  level: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
  bio: string;
  avatar: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  likes: number;
  comments: number;
  tags: string[];
  createdAt: string;
  liked: boolean;
}

export interface AppNotification {
  id: string;
  type: 'achievement' | 'course' | 'job' | 'mentor' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: 'learner' | 'admin';
  xp_points: number;
  streak_days: number;
  skill_level: string;
  target_role?: string;
  experience_level?: string;
  location?: string;
  skills: string[];
  bio?: string;
  created_at: string;
}

export interface AppState {
  darkMode: boolean;
  language: Language;
  user: UserProfile;
  authUser: AuthUser | null;
  session: any | null;
  gamification: GamificationState;
  enrolledCourses: string[];
  completedLessons: string[];
  completedCourses: string[];
  roadmaps: Roadmap[];
  bookmarks: string[];
  notifications: AppNotification[];
  communityPosts: CommunityPost[];
  appliedJobs: string[];
}