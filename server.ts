import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db, verifyToken, generateToken, hashPassword } from './server/db.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // CORS-like header for local sandbox testing
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  });

  // Authentication Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authorization header is missing or malformed' });
    }
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ error: 'Token is invalid or expired' });
    }
    req.username = decoded.username;
    next();
  };

  // --- API ROUTES ---

  // Contact Intake Submission
  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields (name, email, subject, message) are required.' });
    }

    try {
      const savedInquiry = db.addInquiry({ name, email, subject, message });
      
      // Simulate direct email sending
      console.log(`[EMAIL DISPATCH] sending to Gedeon (gedeonizabikora001@gmail.com) from ${name} <${email}>:`);
      console.log(`[SUBJECT]: ${subject}`);
      console.log(`[BODY]: ${message}`);

      return res.json({
        success: true,
        message: 'Inquiry received and backed up securely on the database.',
        inquiry: savedInquiry,
        emailDispatched: true
      });
    } catch (e: any) {
      return res.status(500).json({ error: 'Database pipeline failure: ' + e.message });
    }
  });

  // Analytics logging
  app.post('/api/analytics/view', (req, res) => {
    const { path: viewPath, referrer, device, browser } = req.body;
    try {
      const loggedView = db.logView({
        path: viewPath || '/',
        referrer: referrer || 'Direct',
        device: device || 'Desktop',
        browser: browser || 'Unknown Browser'
      });
      return res.json({ success: true, loggedView });
    } catch (e) {
      return res.status(500).json({ error: 'Analytics failure' });
    }
  });

  app.post('/api/analytics/click', (req, res) => {
    const { elementId, text, page } = req.body;
    try {
      if (!elementId) return res.status(400).json({ error: 'elementId is required' });
      const loggedClick = db.logClick({
        elementId,
        text: text || '',
        page: page || '/'
      });
      return res.json({ success: true, loggedClick });
    } catch (e) {
      return res.status(500).json({ error: 'Analytics failure' });
    }
  });

  // Guest Social Media Mock Login Support
  app.post('/api/auth/social-login', (req, res) => {
    const { provider, name, email, avatar } = req.body;
    if (!provider || !email) {
      return res.status(400).json({ error: 'Missing provider or user email' });
    }
    // Social Login creates guest token
    const token = generateToken(`guest_${email}`);
    return res.json({
      success: true,
      token,
      user: {
        username: `guest_${email}`,
        name: name || 'Social Contributor',
        role: 'Guest Collaborator',
        email,
        avatar: avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
        isGuest: true
      }
    });
  });

  // Auth registration (optional, for safety)
  app.post('/api/auth/register', (req, res) => {
    const { username, password, name, email, role } = req.body;
    if (!username || !password || !name || !email) {
      return res.status(400).json({ error: 'Username, password, name, and email are required.' });
    }
    
    const existing = db.getUserByUsername(username);
    if (existing) {
      return res.status(400).json({ error: 'A developer account already exists with that username.' });
    }

    const newUser = {
      id: 'u-' + Math.random().toString(36).substr(2, 9),
      username: username.toLowerCase(),
      passwordHash: hashPassword(password),
      name,
      role: role || 'Full Stack Developer',
      email,
      bio: `I am the newly registered profile for ${name}.`,
    };

    db.getUsers().push(newUser);
    // Auto sync
    const token = generateToken(newUser.username);
    return res.json({
      success: true,
      token,
      user: {
        username: newUser.username,
        name: newUser.name,
        role: newUser.role,
        email: newUser.email,
        bio: newUser.bio
      }
    });
  });

  // Admin login API
  app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password details are required.' });
    }

    const user = db.getUserByUsername(username);
    if (!user || user.passwordHash !== hashPassword(password)) {
      return res.status(401).json({ error: 'Invalid developer credentials. Verification failed.' });
    }

    const token = generateToken(user.username);
    return res.json({
      success: true,
      token,
      user: {
        username: user.username,
        name: user.name,
        role: user.role,
        email: user.email,
        bio: user.bio,
        githubUrl: user.githubUrl,
        linkedinUrl: user.linkedinUrl,
        avatar: user.avatar
      }
    });
  });

  // Fetch current user details
  app.get('/api/auth/me', authenticate, (req: any, res) => {
    const user = db.getUserByUsername(req.username);
    if (!user) {
      // Check if temporary social guest
      if (req.username.startsWith('guest_')) {
        const decodedEmail = req.username.replace('guest_', '');
        return res.json({
          user: {
            username: req.username,
            name: 'Social Contributor',
            role: 'Guest Collaborator',
            email: decodedEmail,
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
            isGuest: true
          }
        });
      }
      return res.status(404).json({ error: 'Developer profile not found.' });
    }
    return res.json({
      user: {
        username: user.username,
        name: user.name,
        role: user.role,
        email: user.email,
        bio: user.bio,
        githubUrl: user.githubUrl,
        linkedinUrl: user.linkedinUrl,
        avatar: user.avatar
      }
    });
  });

  // Edit professional profile info (Secure dashboard action)
  app.post('/api/auth/profile', authenticate, (req: any, res) => {
    const { name, role, email, bio, githubUrl, linkedinUrl, avatar } = req.body;
    const updated = db.updateUserProfile(req.username, {
      name, role, email, bio, githubUrl, linkedinUrl, avatar
    });

    if (!updated) {
      return res.status(404).json({ error: 'Profile cannot be updated.' });
    }

    return res.json({ success: true, user: updated });
  });

  // Get Inquiries (Secure backup reader)
  app.get('/api/inquiries', authenticate, (req, res) => {
    return res.json({ inquiries: db.getInquiries() });
  });

  // Mark inquiry status
  app.put('/api/inquiries/:id', authenticate, (req, res) => {
    const { status } = req.body;
    if (!status || !['read', 'unread', 'replied'].includes(status)) {
      return res.status(400).json({ error: 'Valid status is required' });
    }
    const updated = db.updateInquiryStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Inquiry backup not found' });
    }
    return res.json({ success: true, inquiry: updated });
  });

  // Delete single Backup message
  app.delete('/api/inquiries/:id', authenticate, (req, res) => {
    const deleted = db.deleteInquiry(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Inquiry backup not found' });
    }
    return res.json({ success: true, message: 'Inquiry backup erased safely.' });
  });

  // Analytics aggregate fetch (Secure dashboard feed)
  app.get('/api/analytics', authenticate, (req, res) => {
    const data = db.getAnalytics();
    
    // Simple calculation helpers
    const totalViews = data.views.length;
    const totalClicks = data.clicks.length;

    // Device split
    const devices = data.views.reduce((acc: any, view) => {
      acc[view.device] = (acc[view.device] || 0) + 1;
      return acc;
    }, {});

    // Referrer split
    const referrers = data.views.reduce((acc: any, view) => {
      acc[view.referrer] = (acc[view.referrer] || 0) + 1;
      return acc;
    }, {});

    // Browse views over time (grouped by date)
    const viewTimeline = data.views.reduce((acc: any, view) => {
      const date = view.timestamp.split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});

    const timelineData = Object.keys(viewTimeline).map(date => ({
      date,
      views: viewTimeline[date]
    })).sort((a,b) => a.date.localeCompare(b.date));

    // Popular elements clicked
    const elementClicks = data.clicks.reduce((acc: any, click) => {
      acc[click.text || click.elementId] = (acc[click.text || click.elementId] || 0) + 1;
      return acc;
    }, {});

    return res.json({
      totalViews,
      totalClicks,
      devices,
      referrers,
      timelineData,
      elementClicks: Object.keys(elementClicks).map(name => ({ name, count: elementClicks[name] })).sort((a,b) => b.count - a.count)
    });
  });

  // Serve Vite static index in production / proxy development static files
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`World-Class Portfolio Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
