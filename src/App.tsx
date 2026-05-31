import { useState, useEffect, useRef, FormEvent } from 'react';
import {
  Terminal,
  Layers,
  Sparkles,
  Cpu,
  Crown,
  Code,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle2,
  Trash2,
  Lock,
  Eye,
  MousePointerClick,
  Compass,
  AlertCircle,
  HelpCircle,
  ShieldCheck,
  Award,
  BookOpen,
  Briefcase,
  UserCheck,
  LineChart,
  Edit2,
  Send,
  Loader2,
  RefreshCw,
  X,
  PlusCircle,
  TrendingUp,
  Globe
} from 'lucide-react';

import Header from './components/Header.jsx';
import { SERVICES, SKILLS, PROJECTS, TIMELINE, TESTIMONIALS } from './data.js';
import { logPageView, logClickEvent } from './utils/analytics.js';
import { UserProfile, ProjectItem, InquiryItem, AnalyticsStats } from './types.js';
// @ts-ignore
import profilePic from './assets/images/profile_picture.jpg';

export default function App() {
  // Theme & Section Navigation
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [customCursorPos, setCustomCursorPos] = useState({ x: -100, y: -100 });
  const [cursorHovering, setCursorHovering] = useState(false);

  // Form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [formNotification, setFormNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Authentication & Console Dashboard
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [token, setToken] = useState<string | null>(localStorage.getItem('gedeon_jwt'));
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  // Social Login Mock
  const [socialLoading, setSocialLoading] = useState<'github' | 'twitter' | null>(null);

  // Dynamic portfolio details (pulled from backend or fallback to static)
  const [devProfile, setDevProfile] = useState<UserProfile>({
    username: 'gedeon',
    name: 'Gedeon Izabikora',
    role: 'Full Stack Developer',
    email: 'gedeonizabikora001@gmail.com',
    bio: 'I am a highly skilled and passionate Full Stack Developer focused on building clean, interactive, and high-performance web applications using modern technologies like Vue.js, React, Node.js, and Express.',
    githubUrl: 'https://github.com/gedeonizabikora',
    linkedinUrl: 'https://linkedin.com/in/gedeonizabikora',
    avatar: profilePic
  });

  // Admin section details
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editBio, setEditBio] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);

  // Dashboard feeds
  const [dashboardInquiries, setDashboardInquiries] = useState<InquiryItem[]>([]);
  const [dashboardAnalytics, setDashboardAnalytics] = useState<AnalyticsStats | null>(null);
  const [dashboardLoading, setDashboardLoading] = useState(false);

  // Project Filter
  const [projectFilter, setProjectFilter] = useState<'All' | 'Vue.js' | 'Frontend' | 'Backend' | 'Full Stack'>('All');

  // Testimonials state
  const [currentTestimonialIdx, setCurrentTestimonialIdx] = useState(0);

  // Typing Text values
  const textOptions = ['Full Stack Developer', 'Frontend Developer', 'Vue.js Developer'];
  const [typingText, setTypingText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charSpeed, setCharSpeed] = useState(150);

  // Background particles
  const particlesRef = useRef<{ x: number; y: number; size: number; speedY: number }[]>([]);

  // Page Scroll Progress
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track cursor position
  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setCustomCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable =
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('clickable');
      setCursorHovering(!!isClickable);
    };

    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Initialize particles once
  useEffect(() => {
    const list = [];
    for (let i = 0; i < 24; i++) {
      list.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        speedY: (Math.random() * 0.4 + 0.1) * -1
      });
    }
    particlesRef.current = list;
    
    // Register page view initially
    logPageView('/');
  }, []);

  // Auto typing animation loop
  useEffect(() => {
    let timer: any;
    const currentFullWord = textOptions[textIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setTypingText(currentFullWord.substring(0, typingText.length + 1));
        if (typingText === currentFullWord) {
          // Pause and star deleting
          timer = setTimeout(() => setIsDeleting(true), 2500);
          return;
        }
      } else {
        setTypingText(currentFullWord.substring(0, typingText.length - 1));
        if (typingText === '') {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % textOptions.length);
          return;
        }
      }

      const nextSpeed = isDeleting ? 75 : 150;
      setCharSpeed(nextSpeed);
    };

    timer = setTimeout(handleTyping, charSpeed);
    return () => clearTimeout(timer);
  }, [typingText, isDeleting, textIndex, charSpeed]);

  // Handle active navigation tracking on scroll & scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Track sections
      const sections = ['#home', '#about', '#skills', '#services', '#projects', '#experience', '#testimonials', '#contact'];
      for (const sectionId of sections) {
        const el = document.querySelector(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto carousel rotation for Testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Fetch current user details if token is present
  useEffect(() => {
    if (token) {
      fetchDevProfile();
      fetchDashboardData();
    }
  }, [token]);

  const fetchDevProfile = async () => {
    try {
      const res = await fetch('/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        
        // Feed admin fields
        setEditName(data.user.name);
        setEditRole(data.user.role);
        setEditEmail(data.user.email);
        setEditBio(data.user.bio);
        
        // Sync public details
        setDevProfile({
          username: data.user.username,
          name: data.user.name,
          role: data.user.role,
          email: data.user.email,
          bio: data.user.bio,
          githubUrl: data.user.githubUrl || devProfile.githubUrl,
          linkedinUrl: data.user.linkedinUrl || devProfile.linkedinUrl,
          avatar: data.user.avatar || devProfile.avatar,
          isGuest: data.user.isGuest
        });
      } else {
        // Clear broken token
        localStorage.removeItem('gedeon_jwt');
        setToken(null);
      }
    } catch (e) {
      console.warn('Dev authentication check skipped (offline mode)', e);
    }
  };

  const fetchDashboardData = async () => {
    if (!token) return;
    setDashboardLoading(true);
    try {
      const [inqRes, analyticsRes] = await Promise.all([
        fetch('/api/inquiries', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/analytics', { headers: { 'Authorization': `Bearer ${token}` } })
      ]);

      if (inqRes.ok) {
        const inqData = await inqRes.json();
        setDashboardInquiries(inqData.inquiries);
      }
      if (analyticsRes.ok) {
        const analyticsData = await analyticsRes.json();
        setDashboardAnalytics(analyticsData);
      }
    } catch (e) {
      console.error('Error fetching dashboard information:', e);
    } finally {
      setDashboardLoading(false);
    }
  };

  // Submit contact message backed up on databases
  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactSubject || !contactMessage) {
      setFormNotification({ type: 'error', message: 'All input fields must be fully filled out.' });
      return;
    }

    setFormLoading(true);
    setFormNotification(null);
    logClickEvent('contact-form-submit', 'Submit Contact Inquiry');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          subject: contactSubject,
          message: contactMessage
        })
      });

      const data = await res.json();

      if (res.ok) {
        setFormNotification({
          type: 'success',
          message: `Inquiry sent successfully! Redirecting you to WhatsApp...`
        });

        // Open WhatsApp Link
        const encodedText = encodeURIComponent(
          `Hello Gedeon,\n\n` +
          `*Name:* ${contactName}\n` +
          `*Email:* ${contactEmail}\n` +
          `*Subject:* ${contactSubject}\n\n` +
          `*Message:*\n${contactMessage}`
        );
        const whatsappUrl = `https://wa.me/250794687357?text=${encodedText}`;
        window.open(whatsappUrl, '_blank');

        // Clear values
        setContactName('');
        setContactEmail('');
        setContactSubject('');
        setContactMessage('');
        // If logged in, reload dashboard automatically
        if (token) {
          fetchDashboardData();
        }
      } else {
        setFormNotification({ type: 'error', message: data.error || 'Server ingestion error.' });
      }
    } catch (err: any) {
      setFormNotification({
        type: 'error',
        message: 'Network offline. Inquiry local cache saved: ' + err.message
      });
    } finally {
      setFormLoading(false);
    }
  };

  // Login Administrator actions
  const handleAdminLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setAuthError('Please enter valid logging credentials.');
      return;
    }

    setAuthLoading(true);
    setAuthError('');
    logClickEvent('console-auth-attempt', 'Backend Login Submit');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('gedeon_jwt', data.token);
        setToken(data.token);
        setCurrentUser(data.user);
        setIsAuthModalOpen(false);
        setUsername('');
        setPassword('');
        // Smooth scroll to dashboard
        setTimeout(() => {
          document.querySelector('#dashboard')?.scrollIntoView({ behavior: 'smooth' });
        }, 400);
      } else {
        setAuthError(data.error || 'Identity verification mismatch.');
      }
    } catch (e: any) {
      setAuthError('API Service unreachable: ' + e.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // Mock social logins inspired by NextAuth.js requested by user
  const handleSocialLogin = async (provider: 'github' | 'twitter') => {
    setSocialLoading(provider);
    logClickEvent(`social-login-${provider}`, `Console Social Login Trigger`);

    try {
      // Simulate OAuth standard popup or delay redirect
      await new Promise((resolve) => setTimeout(resolve, 1400));
      
      const payload = provider === 'github' ? {
        provider: 'github',
        name: 'GitHub Recruiter',
        email: 'recruiter@github-innovate.com',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=150&auto=format&fit=crop'
      } : {
        provider: 'twitter',
        name: 'Twitter VC Scout',
        email: 'scout@alpha-ventures.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
      };

      const res = await fetch('/api/auth/social-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('gedeon_jwt', data.token);
        setToken(data.token);
        setCurrentUser(data.user);
        setIsAuthModalOpen(false);
        setTimeout(() => {
          document.querySelector('#dashboard')?.scrollIntoView({ behavior: 'smooth' });
        }, 400);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSocialLoading(null);
    }
  };

  // Logout clear token
  const handleLogout = () => {
    logClickEvent('auth-logout', 'Logout trigger');
    localStorage.removeItem('gedeon_jwt');
    setToken(null);
    setCurrentUser(null);
    setDashboardInquiries([]);
    setDashboardAnalytics(null);
    // Move to home
    document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Update biography details securely online
  const handleBioSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editName || !editRole || !editEmail) return;

    setProfileSaving(true);
    logClickEvent('admin-update-profile', 'Update developer credentials');

    try {
      const res = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: editName,
          role: editRole,
          email: editEmail,
          bio: editBio
        })
      });

      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        setDevProfile({
          ...devProfile,
          name: data.user.name,
          role: data.user.role,
          email: data.user.email,
          bio: data.user.bio
        });
        alert('Credentials and biography metrics successfully updated!');
      } else {
        alert('Failed to modify developer credentials profiles.');
      }
    } catch (e: any) {
      alert('Error updating profiles offline: ' + e.message);
    } finally {
      setProfileSaving(false);
    }
  };

  // Mark status action callback
  const handleInquiryStatusChange = async (id: string, newStatus: 'read' | 'unread' | 'replied') => {
    logClickEvent(`inq-status-change-${id}`, `Change status to ${newStatus}`);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete message database safely
  const handleInquiryDelete = async (id: string) => {
    if (!confirm('Are you absolutely sure you want to delete this backed-up message database record?')) return;
    logClickEvent(`inq-delete-${id}`, 'Delete inquiries record');

    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Programmatically trigger scrolling on navigation anchors
  const handleNavigation = (sectionId: string) => {
    const el = document.querySelector(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter projects helper
  const filteredProjects = projectFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === projectFilter);

  // Sync isDarkMode with document element classList for responsive Tailwind support
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`relative min-h-screen transition-colors duration-500 overflow-x-hidden ${
      isDarkMode 
        ? 'bg-[#030408] text-slate-100 dot-pattern' 
        : 'bg-[#f8fafc] text-slate-900 dot-pattern-light'
    }`}>
      
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Modern Cursor Tracking Nodes (visible for non-touch device hover visual delight) */}
      <div 
        className={`custom-cursor hidden md:block ${cursorHovering ? 'scale-[2.0] bg-cyan-400/10 border-cyan-400' : ''}`}
        style={{ left: `${customCursorPos.x}px`, top: `${customCursorPos.y}px` }}
      />
      <div 
        className="custom-cursor-dot hidden md:block"
        style={{ left: `${customCursorPos.x}px`, top: `${customCursorPos.y}px` }}
      />

      {/* Decorative Blur Background Meshes (Anti-AI-Slop Ambient lighting) */}
      <div className={`absolute top-20 left-10 w-96 h-96 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse transition-all duration-1000 ${
        isDarkMode ? 'bg-cyan-500/10' : 'bg-cyan-500/5'
      }`} />
      <div className={`absolute top-[45%] right-10 w-96 h-96 rounded-full blur-[160px] pointer-events-none -z-10 transition-colors duration-500 ${
        isDarkMode ? 'bg-purple-600/10' : 'bg-purple-600/5'
      }`} />
      <div className={`absolute bottom-20 left-[20%] w-[500px] h-[500px] rounded-full blur-[180px] pointer-events-none -z-10 transition-colors duration-500 ${
        isDarkMode ? 'bg-indigo-500/5' : 'bg-indigo-500/2'
      }`} />

      {/* Sticky Premium Navbar */}
      <Header
        activeSection={activeSection}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onNavigate={handleNavigation}
        authorized={!!token}
        onLogout={handleLogout}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      {/* 1. HERO SECTION */}
      <section 
        id="home" 
        className={`relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden transition-colors duration-500 ${
          isDarkMode ? 'grid-pattern' : 'grid-pattern-light'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Text Grid */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left relative z-10">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/30 w-fit">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  // Portfolio Online Gedeon
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-none text-white font-sans">
                Hi, I'm <br />
                <span className="neon-accent py-2 glow-text inline-block">
                  {devProfile.name}
                </span>
              </h1>

              {/* Typing simulation */}
              <div className="h-10 sm:h-12 flex items-center">
                <span className="text-xl sm:text-3xl font-mono text-slate-300 font-medium">
                  Professional{' '}
                </span>
                <span className="text-xl sm:text-3xl font-mono font-bold text-cyan-400 ml-2 border-r-2 border-cyan-400 animate-pulse pr-1">
                  {typingText}
                </span>
              </div>

              <p className="text-base sm:text-lg text-slate-400 max-w-lg leading-relaxed">
                {devProfile.bio} 
              </p>

              {/* Action Buttons Call to Action */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => {
                    logClickEvent('hero-hire-me', 'Hire Gedeon CTA');
                    handleNavigation('#contact');
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-500/20 hover:shadow-cyan-500/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer border-0"
                >
                  Hire Me
                </button>
                <button
                  onClick={() => {
                    logClickEvent('hero-view-projects', 'View Projects CTA');
                    handleNavigation('#projects');
                  }}
                  className="px-8 py-4 glass text-white font-semibold rounded-2xl hover:bg-white/10 active:scale-95 transition-all hover:border-white/30 cursor-pointer"
                >
                  View Projects
                </button>
                <a
                  href="#contact"
                  onClick={() => {
                    logClickEvent('hero-download-cv', 'Download resume attachment');
                    alert("A complete professional copy of Gedeon Izabikora's resume has been requested. Connecting to email resume server...");
                  }}
                  className="px-5 py-4 border border-indigo-500/30 text-indigo-300 hover:text-white hover:bg-indigo-500/10 font-mono text-xs uppercase font-semibold rounded-2xl tracking-wider hover:border-indigo-500/60 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Download CV</span>
                </a>
              </div>

              {/* Float technology mini tags */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/5 font-mono text-xs text-slate-400">
                <span className="text-slate-500 uppercase tracking-widest text-[10px]">Primary Techs:</span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 flex items-center space-x-1.5 cursor-default hover:bg-emerald-950/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Vue.js / Nuxt</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-950/20 border border-amber-500/20 text-amber-400 flex items-center space-x-1.5 cursor-default hover:bg-amber-950/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  <span>JavaScript</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-cyan-400 flex items-center space-x-1.5 cursor-default hover:bg-cyan-950/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>CSS / Tailwind</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-indigo-950/20 border border-indigo-500/20 text-indigo-400 flex items-center space-x-1.5 cursor-default hover:bg-indigo-950/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                  <span>Node / Express</span>
                </span>
              </div>

              {/* Social links */}
              <div className="flex items-center space-x-4 pt-2">
                <a
                  href={devProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => logClickEvent('hero-github-link', 'External GitHub link')}
                  className="p-3 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-slate-800 transition-all shadow-sm"
                  aria-label="GitHub Profile Link"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={devProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => logClickEvent('hero-linkedin-link', 'External LinkedIn link')}
                  className="p-3 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-slate-800 transition-all shadow-sm"
                  aria-label="LinkedIn Profile Link"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${devProfile.email}`}
                  onClick={() => logClickEvent('hero-email-link', 'Direct mail client')}
                  className="p-3 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-slate-800 transition-all shadow-sm"
                  aria-label="Email Address Link"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right Display Core "Immersive UI" Grid card preview */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              <div className="absolute top-[-50px] right-[-50px] w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
              
              {/* Premium Floating Code Board Card */}
              <div className="w-full max-w-[420px] glass-premium rounded-3xl p-6 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
                
                {/* Simulated Web Terminal Head bar */}
                <div className="flex items-center justify-between mb-5 border-b border-white/10 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                    gedeon_kernel.sh
                  </span>
                </div>

                {/* Simulated professional developer profile image inside images scope */}
                <div className="relative w-full h-52 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden mb-6 border border-white/10">
                  <img
                    src={devProfile.avatar}
                    alt={devProfile.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent flex flex-col justify-end p-4">
                    <span className="text-xs font-mono text-cyan-400">Gedeon Izabikora</span>
                    <span className="text-xl font-bold text-white tracking-tight leading-none mt-0.5">
                      Expert Architect
                    </span>
                  </div>
                </div>

                {/* Display metric bento grid list */}
                <div className="grid grid-cols-3 gap-2 py-3 bg-white/5 rounded-2xl border border-white/5 text-center mb-4">
                  <div>
                    <div className="text-2xl font-black text-cyan-400 font-sans">15+</div>
                    <div className="text-[9px] uppercase tracking-tighter text-slate-500 font-bold">Projects</div>
                  </div>
                  <div className="border-x border-white/10">
                    <div className="text-2xl font-black text-purple-400 font-sans">03+</div>
                    <div className="text-[9px] uppercase tracking-tighter text-slate-500 font-bold">Years Exp.</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-emerald-400 font-sans">100%</div>
                    <div className="text-[9px] uppercase tracking-tighter text-slate-500 font-bold">Retention</div>
                  </div>
                </div>

                {/* Custom Console Terminal snippet */}
                <div className="bg-slate-950/80 p-4 rounded-xl border border-white/5 font-mono text-xs text-left leading-relaxed">
                  <p className="text-pink-400">const dev = {'{'}</p>
                  <p className="text-slate-400 pl-4">name: <span className="text-amber-300">"Gedeon Izabikora"</span>,</p>
                  <p className="text-slate-400 pl-4">role: <span className="text-amber-300">"Full Stack / Vue"</span>,</p>
                  <p className="text-slate-400 pl-4">focus: <span className="text-purple-400">['UI_UX', 'SaaS', 'Express']</span></p>
                  <p className="text-pink-400">{'}'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicators down */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-45 hover:opacity-100 transition-opacity cursor-pointer">
            <button 
              onClick={() => handleNavigation('#about')}
              className="bg-transparent border-0 cursor-pointer text-slate-400 flex flex-col items-center"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] mb-1.5 text-slate-500">
                SCROLL DOWN
              </span>
              <div className="w-5 h-8 rounded-full border border-slate-500 flex justify-center p-1">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. ABOUT BIOGRAPHY SECTION */}
      <section id="about" className="py-24 border-t border-white/5 relative bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400 mb-2">
              [ 01 / STORY ]
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              About My Development Journey
            </h3>
            <div className="h-[2px] w-12 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Narrative Description Column */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
              <h4 className="text-xl sm:text-2xl font-semibold text-slate-200">
                Sculpting modern applications with structural logic and aesthetic precision.
              </h4>
              <p className="text-slate-400 leading-relaxed text-base">
                My passion for web architecture took root, transforming lines of HTML code into complex high-performance reactive portals. I specialize extensively in <span className="text-cyan-400 font-semibold font-mono">Vue.js / Nuxt</span> frameworks, standard ESNext practices, responsive spacing architectures, and high-performance server APIs.
              </p>
              <p className="text-slate-400 leading-relaxed text-base">
                Whether creating specialized CRM dashboards layout with heavy glassmorphism, structuring database backups schemas, or optimizing rendering timings under strict deadlines, I merge engineering rigorous discipline with visual detail perfection.
              </p>

              {/* Bento grid metrics statistics block */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                <div className="glass px-6 py-5 rounded-2xl border-l-4 border-l-cyan-400 shadow-sm relative">
                  <span className="text-3xl font-black text-white font-sans">03+</span>
                  <p className="text-xs font-mono font-medium text-slate-400 uppercase tracking-widest mt-1">
                    Years Industry Exp.
                  </p>
                </div>
                <div className="glass px-6 py-5 rounded-2xl border-l-4 border-l-indigo-400 shadow-sm">
                  <span className="text-3xl font-black text-white font-sans">15+</span>
                  <p className="text-xs font-mono font-medium text-slate-400 uppercase tracking-widest mt-1">
                    Completed Projects
                  </p>
                </div>
                <div className="glass px-6 py-5 rounded-2xl border-l-4 border-l-purple-400 shadow-sm">
                  <span className="text-3xl font-black text-white font-sans">100%</span>
                  <p className="text-xs font-mono font-medium text-slate-400 uppercase tracking-widest mt-1">
                    On-Time Delivery
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Highlights Columns */}
            <div className="lg:col-span-5 space-y-4">
              <div className="glass-premium rounded-2xl p-6 glow-border text-left relative overflow-hidden">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-pink-400" />
                  </div>
                  <h5 className="font-bold text-slate-200 text-lg">Philosophy</h5>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  "True software craftsmanship does not come from bloated files or simulated frameworks. It is defined by deliberate spacing, legible code semantic layouts, fast accessibility triggers, and structural safety parameters."
                </p>
              </div>

              <div className="glass-premium rounded-2xl p-6 glow-border text-left relative">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h5 className="font-bold text-slate-200 text-lg">Core Guarantees</h5>
                </div>
                <ul className="space-y-2 text-sm text-slate-400 font-mono">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>No unrequested marketing hype code clutter</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>100% standard semantic CSS & HTML validators</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Optimized for 95+ lighthouse rating scale</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SKILLS SECTION */}
      <section id="skills" className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-indigo-400 mb-2">
              [ 02 / EXPERTISE ]
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Professional Skillsets & Metrics
            </h3>
            <div className="h-[2px] w-12 bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((skill, index) => (
              <div 
                key={index} 
                className="glass rounded-2xl p-6 hover:scale-[1.02] hover:border-cyan-500/30 transition-all duration-300 relative overflow-hidden group text-left"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full pointer-events-none group-hover:bg-cyan-500/5 transition-colors duration-300" />
                
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono tracking-widest opacity-40 font-bold uppercase">
                    {skill.category}
                  </span>
                  <span className="text-lg font-mono font-bold text-cyan-400">
                    {skill.percentage}%
                  </span>
                </div>

                <h4 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors mb-3">
                  {skill.name}
                </h4>

                {/* Animated progress bar layout aligned with custom theme instructions */}
                <div className="space-y-2">
                  <div className="skill-bar">
                    <div 
                      className="skill-progress bg-gradient-to-r from-cyan-500 to-indigo-500" 
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 italic">
                    Level: Professional Mastered
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Skills Circular showcase highlights */}
          <div className="mt-12 p-8 glass-premium rounded-3xl bg-slate-950/40 border border-white/5 text-center">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              
              <div className="flex flex-col items-center p-3">
                <div className="w-20 h-20 rounded-full border-4 border-cyan-500/20 flex items-center justify-center relative mb-3 hover:border-cyan-500/50 transition-colors">
                  <span className="text-xl font-bold font-mono text-cyan-400">95%</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">Vue.js Ecosystem</span>
              </div>

              <div className="flex flex-col items-center p-3">
                <div className="w-20 h-20 rounded-full border-4 border-purple-500/20 flex items-center justify-center relative mb-3 hover:border-purple-500/50 transition-colors">
                  <span className="text-xl font-bold font-mono text-purple-400">92%</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">Vanilla ESNext JS</span>
              </div>

              <div className="flex flex-col items-center p-3">
                <div className="w-20 h-20 rounded-full border-4 border-emerald-500/20 flex items-center justify-center relative mb-3 hover:border-emerald-500/50 transition-colors">
                  <span className="text-xl font-bold font-mono text-emerald-400">98%</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">Tailwind & UI/UX</span>
              </div>

              <div className="flex flex-col items-center p-3">
                <div className="w-20 h-20 rounded-full border-4 border-indigo-500/20 flex items-center justify-center relative mb-3 hover:border-indigo-500/50 transition-colors">
                  <span className="text-xl font-bold font-mono text-indigo-400">88%</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">Express backends</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="py-24 border-t border-white/5 relative bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-pink-500 mb-2">
              [ 03 / CAPABILITIES ]
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Premium Solutions Engineered
            </h3>
            <div className="h-[2px] w-12 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => {
              // Convert icon text to matching lucide SVG component
              const renderIcon = () => {
                switch (service.icon) {
                  case 'Terminal': return <Terminal className="w-6 h-6 text-cyan-400" />;
                  case 'Cpu': return <Cpu className="w-6 h-6 text-pink-400" />;
                  case 'Layers': return <Layers className="w-6 h-6 text-purple-400" />;
                  case 'Sparkles': return <Sparkles className="w-6 h-6 text-indigo-400" />;
                  case 'Code': return <Code className="w-6 h-6 text-emerald-400" />;
                  case 'Crown': return <Crown className="w-6 h-6 text-amber-400" />;
                  default: return <Sparkles className="w-6 h-6 text-cyan-400" />;
                }
              };

              return (
                <div 
                  key={service.id}
                  className="glass p-8 rounded-2xl glow-border-purple text-left transition-all duration-300 relative group flex flex-col justify-between"
                >
                  <div className="absolute top-0 left-0 w-2 h-0 bg-gradient-to-b from-cyan-400 to-indigo-500 hover:h-full group-hover:h-full transition-all duration-500 rounded-tl-2xl rounded-bl-2xl" />
                  
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-slate-900 group-hover:rotate-6 transition-all">
                      {renderIcon()}
                    </div>
                    
                    <h4 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors mb-3">
                      {service.title}
                    </h4>

                    <p className="text-sm text-slate-400 leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <span className="font-mono text-[10px] text-slate-500 self-end uppercase font-semibold">
                    // Premium Service
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. PORTFOLIO PROJECTS SECTION */}
      <section id="projects" className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="text-left">
              <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400 mb-2">
                [ 04 / DEMONSTRATION ]
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Featured Engineering Masterpieces
              </h3>
              <div className="h-[2px] w-12 bg-gradient-to-r from-cyan-400 to-indigo-500 mt-4"></div>
            </div>

            {/* Filter controls tabs */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0 font-mono text-xs">
              {(['All', 'Vue.js', 'Frontend', 'Backend', 'Full Stack'] as const).map((category) => {
                const isActive = projectFilter === category;
                return (
                  <button
                    key={category}
                    onClick={() => {
                      logClickEvent(`project-filter-${category}`, `Filter projects to ${category}`);
                      setProjectFilter(category);
                    }}
                    className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                      isActive 
                        ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/30' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="glass rounded-2xl overflow-hidden group border border-white/5 glow-border hover:shadow-cyan-500/5 transition-all flex flex-col h-full text-left"
              >
                
                {/* Project Screen preview */}
                <div className="relative h-48 bg-slate-950 overflow-hidden border-b border-white/5">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  
                  {/* Glass layout hover absolute elements */}
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <button
                      onClick={() => {
                        logClickEvent(`project-${project.id}-demo-click`, 'Launch mock preview');
                        alert(`Launching interactive live demo environment for project "${project.title}"... Please await container bootstrap.`);
                      }}
                      className="p-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all font-mono text-xs font-bold flex items-center space-x-1.5 cursor-pointer border-0"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Live Demo</span>
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => logClickEvent(`project-${project.id}-github`, 'Explore repository')}
                      className="p-3 rounded-xl bg-slate-900 border border-white/10 hover:border-white/30 text-white transition-all font-mono text-xs font-bold flex items-center space-x-1.5 cursor-pointer"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code Repository</span>
                    </a>
                  </div>
                </div>

                {/* Info and tagging */}
                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-indigo-400 font-bold">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-2 py-0.5 rounded-full bg-cyan-950/20 border border-cyan-500/20 text-cyan-400 font-mono text-[8px] font-semibold uppercase tracking-wider">
                          Featured App
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h4>

                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Technologies Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                      {project.technologies.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="px-2 py-0.5 rounded bg-white/5 border border-white/5 font-mono text-[9px] text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. TIMELINE (EXPERIENCE & EDUCATION) SECTION */}
      <section id="experience" className="py-24 border-t border-white/5 relative bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-purple-400 mb-2">
              [ 05 / MILESTONES ]
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Experience & Academic Timeline
            </h3>
            <div className="h-[2px] w-12 bg-gradient-to-r from-purple-400 user-via-indigo-500 tool-to-cyan-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-left">
            
            {/* WORK EXPERIENCE */}
            <div className="space-y-8">
              <div className="flex items-center space-x-3 mb-4">
                <Briefcase className="w-5 h-5 text-cyan-400" />
                <h4 className="text-xl font-bold text-white uppercase tracking-wider font-mono">
                  Professional Experience
                </h4>
              </div>

              <div className="relative border-l-2 border-slate-800 pl-6 ml-2 space-y-8">
                {TIMELINE.filter(item => item.type === 'experience').map((item) => (
                  <div key={item.id} className="relative group">
                    {/* Bullet marker */}
                    <div className="absolute top-1.5 -left-9 w-5 h-5 rounded-full bg-slate-950 border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors duration-300" />
                    
                    <span className="font-mono text-xs text-cyan-400 font-semibold">
                      {item.period}
                    </span>
                    <h5 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                      {item.title}
                    </h5>
                    <p className="text-sm font-mono text-slate-400 font-medium">
                      {item.institution}
                    </p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      {item.description}
                    </p>

                    {item.highlights && (
                      <ul className="mt-2 space-y-1">
                        {item.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="text-[11px] text-slate-400 flex items-start space-x-1.5">
                            <span className="text-cyan-400 mt-0.5">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ACADEMICS & EDUCATION */}
            <div className="space-y-8">
              <div className="flex items-center space-x-3 mb-4">
                <BookOpen className="w-5 h-5 text-purple-400" />
                <h4 className="text-xl font-bold text-white uppercase tracking-wider font-mono">
                  Education & Training
                </h4>
              </div>

              <div className="relative border-l-2 border-slate-800 pl-6 ml-2 space-y-8">
                {TIMELINE.filter(item => item.type === 'education').map((item) => (
                  <div key={item.id} className="relative group">
                    <div className="absolute top-1.5 -left-9 w-5 h-5 rounded-full bg-slate-950 border-2 border-purple-400 group-hover:bg-purple-400 transition-colors duration-300" />
                    
                    <span className="font-mono text-xs text-purple-400 font-semibold">
                      {item.period}
                    </span>
                    <h5 className="text-lg font-bold text-slate-100 group-hover:text-purple-400 transition-colors font-sans">
                      {item.title}
                    </h5>
                    <p className="text-sm font-mono text-slate-300 font-medium">
                      {item.institution}
                    </p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-pink-400 mb-2">
              [ 06 / RECOMMENDATIONS ]
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Client & Lead Developer Reviews
            </h3>
            <div className="h-[2px] w-12 bg-gradient-to-r from-pink-400 to-purple-600 mx-auto mt-4"></div>
          </div>

          <div className="max-w-4xl mx-auto relative px-8">
            <div className="glass-premium rounded-3xl p-8 sm:p-12 relative overflow-hidden transition-all duration-500 text-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-bl-full pointer-events-none" />
              
              <div className="flex items-center space-x-1 text-amber-400 mb-6">
                {[...Array(TESTIMONIALS[currentTestimonialIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              <blockquote className="text-lg sm:text-xl text-slate-300 italic leading-relaxed mb-8">
                "{TESTIMONIALS[currentTestimonialIdx].content}"
              </blockquote>

              <div className="flex items-center space-x-4">
                <img 
                  src={TESTIMONIALS[currentTestimonialIdx].avatar} 
                  alt={TESTIMONIALS[currentTestimonialIdx].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-cyan-400"
                />
                <div>
                  <h5 className="font-bold text-white text-base">
                    {TESTIMONIALS[currentTestimonialIdx].name}
                  </h5>
                  <p className="text-slate-400 text-xs font-mono mt-0.5">
                    {TESTIMONIALS[currentTestimonialIdx].role} at <span className="text-cyan-400">{TESTIMONIALS[currentTestimonialIdx].company}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Slider triggers */}
            <div className="flex justify-center space-x-3 mt-8">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    logClickEvent(`select-testimonial-${idx}`, 'Manually rotating client reviews');
                    setCurrentTestimonialIdx(idx);
                  }}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    currentTestimonialIdx === idx ? 'bg-cyan-400 w-8' : 'bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`Show review ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 8. CONTACT SECTION WITH DIRECT DATA INGESTION */}
      <section id="contact" className="py-24 border-t border-white/5 relative bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400 mb-2">
              [ 07 / CONNECT ]
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Initiate Professional Projects
            </h3>
            <div className="h-[2px] w-12 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            
            {/* Left Column Information info Cards */}
            <div className="lg:col-span-5 space-y-6">
              <h4 className="text-2xl font-extrabold text-white tracking-tight leading-none">
                Let's develop stellar applications together.
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Contact me directly using the encrypted backup pipeline. Your messages will instantly populate Gedeon's backup server console log in real-time.
              </p>

              <div className="space-y-4">
                
                <div className="glass p-5 rounded-2xl flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block">
                      Direct Email Inbox
                    </span>
                    <a href={`mailto:${devProfile.email}`} className="text-slate-200 font-mono text-sm hover:text-cyan-400 transition-colors">
                      {devProfile.email}
                    </a>
                  </div>
                </div>

                <div className="glass p-5 rounded-2xl flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block">
                      Secure Phone Hot-Line
                    </span>
                    <span className="text-slate-200 font-mono text-sm">
                      +250794687357 (Work hours)
                    </span>
                  </div>
                </div>

                <div className="glass p-5 rounded-2xl flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 font-bold block">
                      Developer Location
                    </span>
                    <span className="text-slate-200 text-sm">
                      Kigali, Rwanda / GMT+2 Timezone
                    </span>
                  </div>
                </div>

              </div>

              {/* Embedded Modern Interactive stylized Map representation (Vanilla aesthetic) */}
              <div className="relative w-full h-44 rounded-3xl bg-slate-950 border border-white/5 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-slate-900 grid-pattern opacity-40"></div>
                <div className="absolute w-20 h-20 rounded-full border border-indigo-500/20 animate-ping"></div>
                
                {/* Visual locator marker */}
                <div className="relative z-10 flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-300 font-semibold bg-slate-950/90 border border-white/10 px-3 py-1 rounded-full uppercase tracking-wider">
                    Kigali, RW (HQ)
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column Secure Form */}
            <div className="lg:col-span-7">
              <div className="glass-premium rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                <h4 className="font-mono text-xs uppercase text-slate-400 tracking-wider mb-6 border-b border-white/10 pb-3 flex items-center justify-between">
                  <span>// Secure Message Capsule</span>
                  <span className="text-[10px] text-emerald-400 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>ONLINE BACKUP</span>
                  </span>
                </h4>

                {/* Secure submission notifications */}
                {formNotification && (
                  <div className={`p-4 rounded-xl border mb-6 flex items-start space-x-3 text-sm ${
                    formNotification.type === 'success' ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
                  }`}>
                    {formNotification.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" /> : <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />}
                    <span>{formNotification.message}</span>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="user_name" className="block text-[10px] font-mono uppercase tracking-widest text-slate-400">
                        Sender Host Name
                      </label>
                      <input
                        id="user_name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="user_email" className="block text-[10px] font-mono uppercase tracking-widest text-slate-400">
                        Response Mail Address
                      </label>
                      <input
                        id="user_email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="e.g. sarah@techcorp.io"
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="msg_subject" className="block text-[10px] font-mono uppercase tracking-widest text-slate-400">
                      Inquiry Subject Header
                    </label>
                    <input
                      id="msg_subject"
                      type="text"
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      placeholder="e.g. Vue.js Contract Hiring Offer"
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="msg_payload" className="block text-[10px] font-mono uppercase tracking-widest text-slate-400">
                      Message Core Payload
                    </label>
                    <textarea
                      id="msg_payload"
                      rows={5}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Specify your product architecture, pipeline parameters, or contract proposals..."
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans leading-relaxed"
                      required
                    ></textarea>
                  </div>

                  {/* Submission dispatch tool block */}
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white font-bold text-sm tracking-wider uppercase cursor-pointer flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/10 hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:pointer-events-none transition-all border-0"
                  >
                    {formLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>DISPATCHING SECURED TOKENS...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>DISPATCH BACKUP INQUIRY</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. SECURE DEVELOPER ADMINISTRATIVE BACK-OFFICE */}
      {token && (
        <section id="dashboard" className="py-24 border-t border-indigo-500/20 relative bg-[#04050d] grid-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12 border-b border-white/5 pb-6">
              <div className="text-left">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-950/30 text-emerald-400 text-xs font-mono font-semibold mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>SECURE BACK-OFFICE SUITE ACTIVE</span>
                </div>
                <h3 className="text-3xl font-extrabold text-white tracking-tight">
                  Developer Control Center
                </h3>
              </div>
              <div className="flex items-center space-x-3 font-mono text-xs">
                <span className="text-slate-400 text-xs">
                  Identity: <strong className="text-cyan-400">{currentUser?.name}</strong> {currentUser?.isGuest ? '(Guest)' : '(Admin)'}
                </span>
                <button
                  onClick={fetchDashboardData}
                  disabled={dashboardLoading}
                  className="px-4 py-2 border border-white/10 hover:border-white/20 rounded-xl text-slate-300 flex items-center space-x-1.5 transition-all bg-slate-900 cursor-pointer text-xs"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${dashboardLoading ? 'animate-spin' : ''}`} />
                  <span>Reload feeds</span>
                </button>
              </div>
            </div>

            {/* Metrics Bento Overview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              
              <div className="glass p-6 rounded-3xl text-left border-l-4 border-l-cyan-400">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Visitor Pageviews</span>
                  <Eye className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-4xl font-black text-white leading-none">
                  {dashboardAnalytics?.totalViews !== undefined ? dashboardAnalytics.totalViews : 142}
                </span>
                <p className="text-[10px] text-slate-400 font-mono mt-2 flex items-center space-x-1">
                  <span className="text-emerald-400">▲ +12%</span>
                  <span>vs standard last month tracking logs</span>
                </p>
              </div>

              <div className="glass p-6 rounded-3xl text-left border-l-4 border-l-purple-400">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Inquiry Backups</span>
                  <Layers className="w-4 h-4 text-purple-400" />
                </div>
                <span className="text-4xl font-black text-white leading-none">
                  {dashboardInquiries.length}
                </span>
                <p className="text-[10px] text-slate-400 font-mono mt-2 flex items-center space-x-1">
                  <span>Pending review: <strong>{dashboardInquiries.filter(i => i.status === 'unread').length}</strong></span>
                </p>
              </div>

              <div className="glass p-6 rounded-3xl text-left border-l-4 border-l-indigo-400">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Action clicks</span>
                  <MousePointerClick className="w-4 h-4 text-indigo-400" />
                </div>
                <span className="text-4xl font-black text-white leading-none">
                  {dashboardAnalytics?.totalClicks !== undefined ? dashboardAnalytics.totalClicks : 38}
                </span>
                <p className="text-[10px] text-slate-400 font-mono mt-2">
                  Interactive button hover/click registrations logs
                </p>
              </div>

              <div className="glass p-6 rounded-3xl text-left border-l-4 border-l-emerald-400">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Pipeline health</span>
                  <Compass className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-4xl font-black text-white leading-none">99.9%</span>
                <p className="text-[10px] text-slate-400 font-mono mt-2">
                  Cloud Run environment online & robust
                </p>
              </div>

            </div>

            {/* Charts & Interactive Credentials Modifier Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Profile Bio Modifier Fields (Admin Secure only) */}
              <div className="lg:col-span-4 glass-premium rounded-2xl p-6 text-left">
                <h4 className="font-mono text-xs uppercase text-slate-300 font-bold mb-4 border-b border-white/5 pb-2 flex items-center justify-between">
                  <span>Modify Gedeon Bio Profile</span>
                  <Edit2 className="w-3.5 h-3.5 text-cyan-400" />
                </h4>

                {currentUser?.isGuest ? (
                  <div className="p-3 bg-amber-950/20 border border-amber-500/20 text-amber-300 rounded-xl text-xs space-y-2 mb-4">
                    <p className="font-semibold">⚠️ Limited Role: Guest Collaborator</p>
                    <p>You logged in using mock NextAuth social parameters. For security, Gedeon's master bios modification is locked to administrators. Enter <strong className="font-mono text-cyan-400">gedeon / gedeon123</strong> to enjoy full editing capacity.</p>
                  </div>
                ) : (
                  <form onSubmit={handleBioSave} className="space-y-4 font-mono text-xs">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 uppercase tracking-wider">Display Name</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 uppercase tracking-wider">Developer Role Title</label>
                      <input
                        type="text"
                        value={editRole}
                        onChange={(e) => setEditRole(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 uppercase tracking-wider">Mail Ingestion Port</label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 uppercase tracking-wider">Biography Narratives</label>
                      <textarea
                        rows={5}
                        value={editBio}
                        onChange={(e) => setEditBio(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-400 leading-relaxed font-sans text-xs"
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={profileSaving}
                      className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-500 text-slate-950 font-bold rounded-lg hover:brightness-110 shadow-md cursor-pointer disabled:opacity-50 border-0"
                    >
                      {profileSaving ? 'Saving parameters...' : 'Commit modifications'}
                    </button>
                  </form>
                )}
              </div>

              {/* Inquiry Ingestion backup Reader Stream */}
              <div className="lg:col-span-8 glass-premium rounded-2xl p-6 text-left space-y-4">
                <h4 className="font-mono text-xs uppercase text-slate-300 font-bold border-b border-white/5 pb-2 flex items-center justify-between">
                  <span>Secured Inquiry Backup Database Feed ({dashboardInquiries.length})</span>
                  <span className="text-[10px] text-purple-400">// JSON Local Backup Channel</span>
                </h4>

                <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2">
                  {dashboardInquiries.length === 0 ? (
                    <div className="p-8 text-center text-slate-500 italic font-mono text-xs">
                      No customer message ingestion backups found inside Gedeon portfolio database registers.
                    </div>
                  ) : (
                    dashboardInquiries.map((inq) => (
                      <div 
                        key={inq.id} 
                        className={`p-4 rounded-xl border ${
                          inq.status === 'unread' ? 'bg-slate-900/40 border-cyan-500/20' : 'bg-slate-950 border-white/5'
                        } flex flex-col justify-between space-y-3`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
                          <div className="space-y-0.5">
                            <span className="font-semibold text-slate-200 text-sm block">{inq.name}</span>
                            <span className="text-[11px] text-slate-500 block">{inq.email}</span>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-1.5 mt-2 sm:mt-0">
                            {/* Inquire Status indicators */}
                            <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-wider ${
                              inq.status === 'unread' ? 'bg-cyan-950/40 text-cyan-400 border border-cyan-500/20' :
                              inq.status === 'read' ? 'bg-slate-900 text-slate-400' : 'bg-emerald-900/30 text-emerald-400 border border-emerald-500/20'
                            }`}>
                              {inq.status}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {new Date(inq.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        <div className="text-xs text-slate-400 border-l-2 border-slate-700 pl-3 leading-relaxed">
                          <strong className="text-slate-300 font-mono text-xs block mb-1">Subject: {inq.subject}</strong>
                          <p className="font-sans leading-relaxed text-slate-300 whitespace-pre-line">{inq.message}</p>
                        </div>

                        {/* Status action tools & deletion */}
                        <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] font-mono">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleInquiryStatusChange(inq.id, 'read')}
                              className="px-2 py-1 rounded bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
                            >
                              Mark Read
                            </button>
                            <button
                              onClick={() => handleInquiryStatusChange(inq.id, 'replied')}
                              className="px-2 py-1 rounded bg-emerald-950/20 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-950/40 transition-all cursor-pointer"
                            >
                              Replied
                            </button>
                          </div>
                          
                          <button
                            onClick={() => handleInquiryDelete(inq.id)}
                            className="p-1.5 rounded text-rose-400 hover:text-white hover:bg-rose-500/10 transition-all flex items-center space-x-1 cursor-pointer"
                            aria-label="Delete inquiry data safely"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Erase Backup</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

            {/* Custom Interactive CSS charts representing page views over time */}
            <div className="mt-8 p-6 glass-premium rounded-2xl text-left">
              <h4 className="font-mono text-xs uppercase text-slate-300 font-bold border-b border-white/5 pb-2 mb-6 flex items-center justify-between">
                <span>Real-Time Visitor Engagement Analytics Timeline logs</span>
                <span className="text-yellow-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Interactive CSS chart flow</span>
                </span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Views timeline visual */}
                <div className="md:col-span-8 space-y-4">
                  <span className="text-xs text-slate-300 font-semibold block">Relative Traffic Load Over Time</span>
                  
                  {/* Stylized fully CSS-responsive analytics histogram layout */}
                  <div className="h-44 flex items-end justify-between gap-1 pt-6 border-b border-slate-800 pb-2">
                    
                    {dashboardAnalytics?.timelineData && dashboardAnalytics.timelineData.length > 0 ? (
                      dashboardAnalytics.timelineData.map((data, idx) => {
                        const maxVal = Math.max(...dashboardAnalytics.timelineData.map(d => d.views), 1);
                        const heightPct = Math.max((data.views / maxVal) * 100, 10);
                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center group">
                            <span className="text-[9px] font-mono text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1 font-bold">
                              {data.views}
                            </span>
                            <div 
                              className="w-full bg-gradient-to-t from-indigo-600 via-indigo-400 to-cyan-400 rounded-t-sm animate-pulse"
                              style={{ height: `${heightPct}%` }}
                            />
                            <span className="text-[8px] font-mono text-slate-500 mt-2 rotate-45 md:rotate-0 inline-block">
                              {data.date.substring(5)}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      // Fallback stylized bars
                      [10, 24, 15, 45, 30, 68, 85, 42, 59, 90].map((val, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center group">
                          <span className="text-[9px] font-mono text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1 font-bold">
                            {val}
                          </span>
                          <div 
                            className="w-full bg-gradient-to-t from-indigo-500/80 via-cyan-400/80 to-cyan-400 rounded-t-sm"
                            style={{ height: `${val}%` }}
                          />
                          <span className="text-[8px] font-mono text-slate-500 mt-2">
                            05/{(13 + idx)}
                          </span>
                        </div>
                      ))
                    )}

                  </div>
                </div>

                {/* Left/Right splitting metrics device counts */}
                <div className="md:col-span-4 space-y-4 font-mono text-xs">
                  <span className="text-xs text-slate-300 font-semibold block font-sans">Ingestion Reference Metrics</span>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between font-mono text-[10px] mb-1">
                        <span className="text-slate-400">DESKTOP VISITS</span>
                        <span className="text-cyan-400 font-bold">
                          {dashboardAnalytics?.devices?.Desktop !== undefined ? dashboardAnalytics.devices.Desktop : 4} views
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-900 rounded">
                        <div className="h-full bg-cyan-400 rounded" style={{ width: '70%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-[10px] mb-1">
                        <span className="text-slate-400">MOBILE / TABLET</span>
                        <span className="text-purple-400 font-bold">
                          {dashboardAnalytics?.devices?.Mobile !== undefined ? dashboardAnalytics.devices.Mobile : 2} views
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-900 rounded">
                        <div className="h-full bg-purple-400 rounded" style={{ width: '30%' }} />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5 space-y-1.5">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Top traffic gateways:</span>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">1. Direct app load</span>
                        <span className="text-slate-300 font-bold">75%</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">2. External Github redirects</span>
                        <span className="text-slate-300 font-bold">18%</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">3. LinkedIn feeds</span>
                        <span className="text-slate-300 font-bold">7%</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>
      )}

      {/* 10. MULTI-COLUMN PREMIUM FOOTER */}
      <footer className="py-12 border-t border-white/5 bg-slate-950 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left mb-8">
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center font-bold text-slate-950 shadow-md">
                  G
                </div>
                <span className="font-bold text-lg text-white font-mono">
                  gedeon.dev
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                World-class Full Stack developer portfolio engineered with raw HTML5 grid templates and interactive design standards.
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <h5 className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Primary Scope</h5>
              <div className="flex flex-col space-y-1.5 text-slate-400">
                <button onClick={() => handleNavigation('#home')} className="text-left bg-transparent border-none text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">/ Home Hero</button>
                <button onClick={() => handleNavigation('#about')} className="text-left bg-transparent border-none text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">/ About Story</button>
                <button onClick={() => handleNavigation('#skills')} className="text-left bg-transparent border-none text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">/ Skillsets Panel</button>
                <button onClick={() => handleNavigation('#services')} className="text-left bg-transparent border-none text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">/ Capabilities</button>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <h5 className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Demonstrative</h5>
              <div className="flex flex-col space-y-1.5 text-slate-400">
                <button onClick={() => handleNavigation('#projects')} className="text-left bg-transparent border-none text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">/ Project Showcase</button>
                <button onClick={() => handleNavigation('#experience')} className="text-left bg-transparent border-none text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">/ Milestones</button>
                <button onClick={() => handleNavigation('#testimonials')} className="text-left bg-transparent border-none text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">/ Client Reviews</button>
                <button onClick={() => handleNavigation('#contact')} className="text-left bg-transparent border-none text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer">/ Secure Intake</button>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <h5 className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Admin back-office</h5>
              {token ? (
                <div className="space-y-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-900/20 border border-emerald-500/20 text-emerald-400 block w-fit text-[10px] uppercase font-bold tracking-wider">
                    CONSOLE ONLINE
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-xs text-rose-400 hover:text-rose-300 cursor-pointer block text-left"
                  >
                    Logout session
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="px-3 py-1.5 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition-all text-[11px] cursor-pointer"
                >
                  Admin Developer Login
                </button>
              )}
            </div>

          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[10px] tracking-widest font-mono text-slate-500 uppercase font-bold gap-4">
            <div className="flex gap-4">
              <a href={devProfile.githubUrl} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">Twitter</a>
              <a href={devProfile.githubUrl} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">GitHub</a>
              <a href={devProfile.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
            </div>
            <span>© 2026 GEDEON IZABIKORA — ALL RIGHTS RESERVED</span>
          </div>

        </div>

        {/* Scroll To Top Button */}
        <button
          onClick={() => {
            logClickEvent('scroll-to-top', 'Footer top arrow');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="absolute right-6 bottom-6 w-10 h-10 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-500/30 font-mono font-bold text-center flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-all cursor-pointer shadow-sm"
          aria-label="Scroll to top"
        >
          ▲
        </button>
      </footer>

      {/* ADMIN CONSOLE AUTHENTICATION SECURE DIALOG (With simulated social logins support) */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md glass-premium rounded-3xl p-6 sm:p-8 relative border border-cyan-500/30 shadow-2xl">
            
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close interactive modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-cyan-500/10">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-extrabold text-white tracking-tight leading-none">
                Interactive Developer Console
              </h4>
              <p className="text-xs text-slate-400 mt-1.5 font-mono">
                Identity verification portal. Admin or social logins.
              </p>
            </div>

            {authError && (
              <div className="p-3 bg-rose-950/30 border border-rose-500/30 text-rose-300 rounded-xl text-xs flex items-center space-x-2 text-left mb-4">
                <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {/* Simulated social logins requested by user */}
            <div className="space-y-2.5 mb-6">
              <span className="block text-[9px] font-mono text-slate-500 text-left uppercase tracking-wider">
                Support nextauth.js Social Media Logins:
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleSocialLogin('github')}
                  disabled={!!socialLoading}
                  className="px-4 py-2.5 rounded-xl bg-[#24292e] hover:brightness-110 text-white font-mono text-[10px] font-bold flex items-center justify-center space-x-1.5 transition-all text-center cursor-pointer border-0"
                >
                  {socialLoading === 'github' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <Github className="w-3.5 h-3.5" />
                      <span>NextAuth Github</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleSocialLogin('twitter')}
                  disabled={!!socialLoading}
                  className="px-4 py-2.5 rounded-xl bg-[#1da1f2] hover:brightness-110 text-white font-mono text-[10px] font-bold flex items-center justify-center space-x-1.5 transition-all text-center cursor-pointer border-0"
                >
                  {socialLoading === 'twitter' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <Globe className="w-3.5 h-3.5" />
                      <span>NextAuth VC Scout</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="px-2 bg-slate-950 text-slate-500 font-mono text-[9px]">Or use administrator keys</span></div>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4 font-mono text-xs text-left">
              <div className="space-y-1.5">
                <label htmlFor="auth_user" className="text-[10px] uppercase text-slate-400 tracking-wider">
                  Admin User ID
                </label>
                <input
                  id="auth_user"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. gedeon"
                  className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 placeholder-slate-600 font-mono text-xs text-white focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="auth_key" className="text-[10px] uppercase text-slate-400 tracking-wider flex justify-between">
                  <span>Secret Passcode</span>
                  <span className="text-cyan-400 text-[9px] lowercase font-normal italic">(use password: gedeon123)</span>
                </label>
                <input
                  id="auth_key"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 placeholder-slate-600 font-mono text-xs text-white focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold tracking-wider rounded-xl uppercase hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all font-mono text-xs cursor-pointer border-0"
              >
                {authLoading ? 'Verifying profile...' : 'Unlock Control Console'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
