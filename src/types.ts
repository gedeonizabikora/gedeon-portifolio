export interface UserProfile {
  username: string;
  name: string;
  role: string;
  email: string;
  bio: string;
  githubUrl?: string;
  linkedinUrl?: string;
  avatar?: string;
  isGuest?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SkillItem {
  name: string;
  category: string;
  percentage: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Frontend' | 'Backend' | 'Vue.js' | 'Full Stack';
  description: string;
  technologies: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export interface TimelineItem {
  id: string;
  type: 'experience' | 'education';
  title: string;
  institution: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'replied';
}

export interface AnalyticsStats {
  totalViews: number;
  totalClicks: number;
  devices: Record<string, number>;
  referrers: Record<string, number>;
  timelineData: { date: string; views: number }[];
  elementClicks: { name: string; count: number }[];
}
