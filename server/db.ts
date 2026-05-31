import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

interface User {
  id: string;
  username: string;
  passwordHash: string;
  name: string;
  role: string;
  email: string;
  bio: string;
  avatar?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'replied';
}

interface PageView {
  id: string;
  path: string;
  referrer: string;
  device: string;
  browser: string;
  timestamp: string;
}

interface ClickEvent {
  id: string;
  elementId: string;
  text: string;
  page: string;
  timestamp: string;
}

interface DbSchema {
  users: User[];
  inquiries: Inquiry[];
  analytics: {
    views: PageView[];
    clicks: ClickEvent[];
  };
}

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// SHA256 password utilities
export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + 'gedeon_secret_salt_2026').digest('hex');
}

// Generate secure random tokens
export function generateToken(username: string): string {
  const payload = JSON.stringify({ username, exp: Date.now() + 24 * 60 * 60 * 1000 });
  const cipher = crypto.createCipheriv('aes-256-cbc', crypto.scryptSync('gedeon_key_token', 'salt', 32), Buffer.alloc(16, 0));
  let encrypted = cipher.update(payload, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

export function verifyToken(token: string): { username: string } | null {
  try {
    const decipher = crypto.createDecipheriv('aes-256-cbc', crypto.scryptSync('gedeon_key_token', 'salt', 32), Buffer.alloc(16, 0));
    let decrypted = decipher.update(token, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    const data = JSON.parse(decrypted);
    if (data.exp < Date.now()) {
      return null; // Expired
    }
    return { username: data.username };
  } catch (e) {
    return null;
  }
}

class Database {
  private data: DbSchema = {
    users: [],
    inquiries: [],
    analytics: {
      views: [],
      clicks: []
    }
  };

  constructor() {
    this.init();
  }

  private init() {
    try {
      const dir = path.dirname(DB_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      if (fs.existsSync(DB_PATH)) {
        const fileContent = fs.readFileSync(DB_PATH, 'utf8');
        this.data = JSON.parse(fileContent);
      } else {
        // Initial Seed Data
        this.data = {
          users: [
            {
              id: 'u1',
              username: 'gedeon',
              passwordHash: hashPassword('gedeon123'),
              name: 'Gedeon Izabikora',
              role: 'Full Stack & Vue.js Developer',
              email: 'gedeonizabikora001@gmail.com',
              bio: 'I am a highly skilled and passionate Full Stack Developer focused on building clean, interactive, and high-performance web applications using modern technologies like Vue.js, React, Node.js, and Express.',
              githubUrl: 'https://github.com/gedeonizabikora',
              linkedinUrl: 'https://linkedin.com/in/gedeonizabikora',
              avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop'
            }
          ],
          inquiries: [
            {
              id: 'inq-1',
              name: 'Sarah Jenkins',
              email: 'sarah.j@techcorp.io',
              subject: 'Vue.js Enterprise Project',
              message: 'Hi Gedeon, we loved your portfolio! We have an opening for a frontend role or contract project and we want to discuss your Vue.js experience. Let us know when you are free for a call.',
              createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
              status: 'unread'
            },
            {
              id: 'inq-2',
              name: 'Alex Rivera',
              email: 'alex.rivera@designops.co',
              subject: 'UI/UX Interactive Audit',
              message: 'Gedeon, your portfolio animations are stellar. Can you help us design a custom glassmorphic layout for our upcoming web portal? Looking forward to your quote!',
              createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
              status: 'unread'
            }
          ],
          analytics: {
            views: [
              { id: 'v1', path: '/', referrer: 'Direct', device: 'Desktop', browser: 'Chrome', timestamp: new Date(Date.now() - 48*3600*1000).toISOString() },
              { id: 'v2', path: '/', referrer: 'GitHub', device: 'Desktop', browser: 'Safari', timestamp: new Date(Date.now() - 36*3600*1000).toISOString() },
              { id: 'v3', path: '/', referrer: 'LinkedIn', device: 'Mobile', browser: 'Chrome Mobile', timestamp: new Date(Date.now() - 24*3600*1000).toISOString() },
              { id: 'v4', path: '/', referrer: 'Direct', device: 'Desktop', browser: 'Firefox', timestamp: new Date(Date.now() - 10*3600*1000).toISOString() },
              { id: 'v5', path: '/', referrer: 'Google', device: 'Mobile', browser: 'Safari Mobile', timestamp: new Date(Date.now() - 2*3600*1000).toISOString() }
            ],
            clicks: [
              { id: 'c1', elementId: 'view-projects-btn', text: 'View Projects', page: '/', timestamp: new Date(Date.now() - 10 * 3600 * 1000).toISOString() },
              { id: 'c2', elementId: 'download-cv-btn', text: 'Download CV', page: '/', timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString() }
            ]
          }
        };
        this.save();
      }
    } catch (e) {
      console.error('Error initializing data store:', e);
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), 'utf8');
    } catch (e) {
      console.error('Error saving data store:', e);
    }
  }

  // User Actions
  public getUsers() {
    return this.data.users;
  }

  public getUserByUsername(username: string) {
    return this.data.users.find(u => u.username.toLowerCase() === username.toLowerCase());
  }

  public updateUserProfile(username: string, profile: Partial<Omit<User, 'id' | 'username' | 'passwordHash'>>) {
    const user = this.getUserByUsername(username);
    if (user) {
      Object.assign(user, profile);
      this.save();
      return user;
    }
    return null;
  }

  public updateUserPassword(username: string, oldPass: string, newPass: string) {
    const user = this.getUserByUsername(username);
    if (user && user.passwordHash === hashPassword(oldPass)) {
      user.passwordHash = hashPassword(newPass);
      this.save();
      return true;
    }
    return false;
  }

  // Inquiry Actions
  public getInquiries() {
    return this.data.inquiries;
  }

  public addInquiry(inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) {
    const newInq: Inquiry = {
      ...inquiry,
      id: 'inq-' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: 'unread'
    };
    this.data.inquiries.unshift(newInq);
    this.save();
    return newInq;
  }

  public updateInquiryStatus(id: string, status: 'unread' | 'read' | 'replied') {
    const inq = this.data.inquiries.find(i => i.id === id);
    if (inq) {
      inq.status = status;
      this.save();
      return inq;
    }
    return null;
  }

  public deleteInquiry(id: string) {
    const initialLength = this.data.inquiries.length;
    this.data.inquiries = this.data.inquiries.filter(i => i.id !== id);
    if (this.data.inquiries.length !== initialLength) {
      this.save();
      return true;
    }
    return false;
  }

  // Analytics Actions
  public getAnalytics() {
    return this.data.analytics;
  }

  public logView(view: Omit<PageView, 'id' | 'timestamp'>) {
    const newView: PageView = {
      ...view,
      id: 'v-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    this.data.analytics.views.push(newView);
    // Limit store size to 1000 entries
    if (this.data.analytics.views.length > 1000) {
      this.data.analytics.views.shift();
    }
    this.save();
    return newView;
  }

  public logClick(click: Omit<ClickEvent, 'id' | 'timestamp'>) {
    const newClick: ClickEvent = {
      ...click,
      id: 'c-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    this.data.analytics.clicks.push(newClick);
    if (this.data.analytics.clicks.length > 1000) {
      this.data.analytics.clicks.shift();
    }
    this.save();
    return newClick;
  }
}

export const db = new Database();
