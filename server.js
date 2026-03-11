require('dotenv').config();
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const Database = require('better-sqlite3');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const JWT_SECRET = 'sirr_secret_key_2024';
const PORT = process.env.PORT || 3000;

// Initialize database
const db = new Database('/home/sirr-v2/sirr.db');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    display_name TEXT,
    avatar_emoji TEXT DEFAULT '😊',
    profile_image TEXT DEFAULT '',
    cover_image TEXT DEFAULT '',
    bio TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    followers_count INTEGER DEFAULT 0,
    following_count INTEGER DEFAULT 0,
    pinned_video_id INTEGER DEFAULT NULL
  );

  CREATE TABLE IF NOT EXISTS rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT DEFAULT 'private',
    name TEXT,
    avatar_emoji TEXT DEFAULT '💬',
    created_by INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_muted INTEGER DEFAULT 0,
    disappearing_messages INTEGER DEFAULT 0,
    FOREIGN KEY (created_by) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS room_members (
    room_id INTEGER,
    user_id INTEGER,
    role TEXT DEFAULT 'member',
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (room_id, user_id),
    FOREIGN KEY (room_id) REFERENCES rooms(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    from_user INTEGER,
    to_user INTEGER,
    content TEXT,
    type TEXT DEFAULT 'text',
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_read INTEGER DEFAULT 0,
    room_id INTEGER,
    reply_to INTEGER,
    is_deleted INTEGER DEFAULT 0,
    deleted_for TEXT DEFAULT '',
    expires_at DATETIME,
    FOREIGN KEY (from_user) REFERENCES users(id),
    FOREIGN KEY (to_user) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id),
    FOREIGN KEY (reply_to) REFERENCES messages(id)
  );

  CREATE TABLE IF NOT EXISTS stories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    content TEXT,
    type TEXT DEFAULT 'text',
    expires_at DATETIME,
    views INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS videos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT,
    description TEXT DEFAULT '',
    filename TEXT,
    thumbnail TEXT,
    duration INTEGER DEFAULT 0,
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS follows (
    follower_id INTEGER,
    following_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (follower_id, following_id),
    FOREIGN KEY (follower_id) REFERENCES users(id),
    FOREIGN KEY (following_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS channels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT DEFAULT '',
    owner_id INTEGER,
    avatar_emoji TEXT DEFAULT '📢',
    followers_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS channel_members (
    channel_id INTEGER,
    user_id INTEGER,
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (channel_id, user_id),
    FOREIGN KEY (channel_id) REFERENCES channels(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS channel_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    channel_id INTEGER,
    content TEXT,
    type TEXT DEFAULT 'text',
    media_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (channel_id) REFERENCES channels(id)
  );

  CREATE TABLE IF NOT EXISTS reactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    message_id INTEGER,
    user_id INTEGER,
    emoji TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(message_id, user_id),
    FOREIGN KEY (message_id) REFERENCES messages(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    type TEXT,
    from_user INTEGER,
    content TEXT,
    reference_id INTEGER,
    is_read INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (from_user) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS link_previews (
    url TEXT PRIMARY KEY,
    title TEXT,
    description TEXT,
    image TEXT,
    cached_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS muted_rooms (
    user_id INTEGER,
    room_id INTEGER,
    muted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, room_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
  );

  CREATE TABLE IF NOT EXISTS video_likes (
    video_id INTEGER,
    user_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (video_id, user_id),
    FOREIGN KEY (video_id) REFERENCES videos(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE INDEX IF NOT EXISTS idx_messages_room ON messages(room_id);
  CREATE INDEX IF NOT EXISTS idx_messages_timestamp ON messages(timestamp);
  CREATE INDEX IF NOT EXISTS idx_messages_from_user ON messages(from_user);
  CREATE INDEX IF NOT EXISTS idx_room_members_user ON room_members(user_id);
  CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
  CREATE INDEX IF NOT EXISTS idx_reactions_message ON reactions(message_id);
  CREATE INDEX IF NOT EXISTS idx_channel_members_user ON channel_members(user_id);
  CREATE INDEX IF NOT EXISTS idx_videos_user ON videos(user_id);
  CREATE INDEX IF NOT EXISTS idx_follows_follower ON follows(follower_id);
  CREATE INDEX IF NOT EXISTS idx_follows_following ON follows(following_id);

  CREATE TABLE IF NOT EXISTS blocked_users (
    blocker_id INTEGER,
    blocked_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (blocker_id, blocked_id),
    FOREIGN KEY (blocker_id) REFERENCES users(id),
    FOREIGN KEY (blocked_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reporter_id INTEGER,
    reported_id INTEGER,
    reason TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reporter_id) REFERENCES users(id),
    FOREIGN KEY (reported_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS channel_post_likes (
    post_id INTEGER,
    user_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (post_id, user_id),
    FOREIGN KEY (post_id) REFERENCES channel_posts(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS channel_post_comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER,
    user_id INTEGER,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES channel_posts(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS user_settings (
    user_id INTEGER PRIMARY KEY,
    notifications_enabled INTEGER DEFAULT 1,
    message_preview INTEGER DEFAULT 1,
    hide_activity INTEGER DEFAULT 0,
    notifications_likes INTEGER DEFAULT 1,
    notifications_comments INTEGER DEFAULT 1,
    notifications_follows INTEGER DEFAULT 1,
    notifications_messages INTEGER DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Add new columns if they don't exist (for existing databases)
try { db.exec(`ALTER TABLE users ADD COLUMN profile_image TEXT DEFAULT ''`); } catch(e) {}
try { db.exec(`ALTER TABLE users ADD COLUMN cover_image TEXT DEFAULT ''`); } catch(e) {}
try { db.exec(`ALTER TABLE users ADD COLUMN pinned_video_id INTEGER DEFAULT NULL`); } catch(e) {}

// ===== STORIES MEDIA SUPPORT =====
try { db.exec(`ALTER TABLE stories ADD COLUMN media_url TEXT DEFAULT NULL`); } catch(e) {}

// ===== LANGUAGE SUPPORT =====
try { db.exec(`ALTER TABLE user_settings ADD COLUMN language TEXT DEFAULT 'ar'`); } catch(e) {}

// ===== EMAIL & GOOGLE AUTH SUPPORT =====
try { db.exec(`ALTER TABLE users ADD COLUMN email TEXT DEFAULT ''`); } catch(e) {}
try { db.exec(`ALTER TABLE users ADD COLUMN google_id TEXT DEFAULT ''`); } catch(e) {}
try { db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email) WHERE email != ''`); } catch(e) {}
try { db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS idx_users_google_id ON users(google_id) WHERE google_id != ''`); } catch(e) {}

// ===== CHANNEL IMPROVEMENTS (2026-03-09) =====
// Add new columns to channels table
try { db.exec(`ALTER TABLE channels ADD COLUMN cover_image TEXT DEFAULT ''`); } catch(e) {}
try { db.exec(`ALTER TABLE channels ADD COLUMN social_links TEXT DEFAULT ''`); } catch(e) {}

// Add new columns to channel_posts table
try { db.exec(`ALTER TABLE channel_posts ADD COLUMN is_pinned INTEGER DEFAULT 0`); } catch(e) {}
try { db.exec(`ALTER TABLE channel_posts ADD COLUMN views_count INTEGER DEFAULT 0`); } catch(e) {}
try { db.exec(`ALTER TABLE channel_posts ADD COLUMN scheduled_at DATETIME DEFAULT NULL`); } catch(e) {}

// Add mute column to channel_members
try { db.exec(`ALTER TABLE channel_members ADD COLUMN is_muted INTEGER DEFAULT 0`); } catch(e) {}

// Create polls table
db.exec(`
  CREATE TABLE IF NOT EXISTS channel_polls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER UNIQUE,
    question TEXT,
    options TEXT,
    ends_at DATETIME DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES channel_posts(id)
  );

  CREATE TABLE IF NOT EXISTS channel_poll_votes (
    poll_id INTEGER,
    user_id INTEGER,
    option_index INTEGER,
    voted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (poll_id, user_id),
    FOREIGN KEY (poll_id) REFERENCES channel_polls(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// ===== NEW SECURITY FEATURES (2026-03-10) =====

// Active Sessions table - track logged in devices
db.exec(`
  CREATE TABLE IF NOT EXISTS active_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL,
    device_type TEXT DEFAULT 'unknown',
    device_name TEXT DEFAULT 'Unknown Device',
    browser TEXT DEFAULT 'Unknown',
    ip_address TEXT,
    location TEXT DEFAULT '',
    last_active DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_current INTEGER DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
  CREATE INDEX IF NOT EXISTS idx_sessions_user ON active_sessions(user_id);
  CREATE INDEX IF NOT EXISTS idx_sessions_token ON active_sessions(token_hash);
`);

// Two-Factor Authentication table
db.exec(`
  CREATE TABLE IF NOT EXISTS two_factor_auth (
    user_id INTEGER PRIMARY KEY,
    secret TEXT NOT NULL,
    is_enabled INTEGER DEFAULT 0,
    backup_codes TEXT,
    enabled_at DATETIME,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

// Add new columns to user_settings for data/media preferences
try { db.exec(`ALTER TABLE user_settings ADD COLUMN auto_play_media INTEGER DEFAULT 1`); } catch(e) {}
try { db.exec(`ALTER TABLE user_settings ADD COLUMN auto_play_videos INTEGER DEFAULT 1`); } catch(e) {}
try { db.exec(`ALTER TABLE user_settings ADD COLUMN auto_play_gifs INTEGER DEFAULT 1`); } catch(e) {}
try { db.exec(`ALTER TABLE user_settings ADD COLUMN auto_play_voice INTEGER DEFAULT 0`); } catch(e) {}
try { db.exec(`ALTER TABLE user_settings ADD COLUMN data_saver INTEGER DEFAULT 0`); } catch(e) {}
try { db.exec(`ALTER TABLE user_settings ADD COLUMN two_factor_enabled INTEGER DEFAULT 0`); } catch(e) {}

// ===== POSTS TABLE (2026-03-11) =====
db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    type TEXT DEFAULT 'image',
    media_url TEXT,
    caption TEXT DEFAULT '',
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
  CREATE INDEX IF NOT EXISTS idx_posts_user ON posts(user_id);
  CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at DESC);
`);

// Posts likes table
db.exec(`
  CREATE TABLE IF NOT EXISTS post_likes (
    post_id INTEGER,
    user_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (post_id, user_id),
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

// Posts comments table
db.exec(`
  CREATE TABLE IF NOT EXISTS post_comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

// Add website field to users
try { db.exec(`ALTER TABLE users ADD COLUMN website TEXT DEFAULT ''`); } catch(e) {}

// Insert demo data
const demoUsers = [
  { username: 'ahmad', display_name: 'أحمد محمد', avatar_emoji: '👨', bio: 'مطور برمجيات' },
  { username: 'sara', display_name: 'سارة علي', avatar_emoji: '👩', bio: 'مصممة جرافيك' },
  { username: 'omar', display_name: 'عمر خالد', avatar_emoji: '🧔', bio: 'مهندس شبكات' },
  { username: 'fatima', display_name: 'فاطمة حسن', avatar_emoji: '👧', bio: 'كاتبة محتوى' },
  { username: 'tech_channel', display_name: 'قناة التقنية', avatar_emoji: '💻', bio: 'أحدث أخبار التقنية' }
];

const insertUser = db.prepare(`
  INSERT OR IGNORE INTO users (username, password_hash, display_name, avatar_emoji, bio)
  VALUES (?, ?, ?, ?, ?)
`);

demoUsers.forEach(user => {
  const hash = bcrypt.hashSync('123456', 10);
  insertUser.run(user.username, hash, user.display_name, user.avatar_emoji, user.bio);
});

// Insert demo videos
const demoVideos = [
  { user_id: 5, title: 'أفضل 10 تطبيقات 2024', description: 'استعراض لأفضل التطبيقات', filename: 'demo1.mp4', thumbnail: '📱', views: 15420, likes: 892 },
  { user_id: 5, title: 'شرح الذكاء الاصطناعي', description: 'مقدمة في AI', filename: 'demo2.mp4', thumbnail: '🤖', views: 28300, likes: 1540 },
  { user_id: 1, title: 'تعلم البرمجة من الصفر', description: 'دورة للمبتدئين', filename: 'demo3.mp4', thumbnail: '💻', views: 45000, likes: 3200 },
  { user_id: 2, title: 'أساسيات التصميم', description: 'تعلم التصميم', filename: 'demo4.mp4', thumbnail: '🎨', views: 12800, likes: 720 }
];

const insertVideo = db.prepare(`
  INSERT OR IGNORE INTO videos (user_id, title, description, filename, thumbnail, views, likes)
  SELECT ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM videos WHERE title = ?)
`);

demoVideos.forEach(v => {
  insertVideo.run(v.user_id, v.title, v.description, v.filename, v.thumbnail, v.views, v.likes, v.title);
});

// Insert demo channels
const demoChannels = [
  { name: 'قناة التقنية', description: 'آخر أخبار التقنية والبرمجة', owner_id: 1, avatar_emoji: '💻', followers_count: 5200 },
  { name: 'قناة الرياضة', description: 'أخبار رياضية يومية', owner_id: 2, avatar_emoji: '⚽', followers_count: 3800 },
  { name: 'قناة الطبخ', description: 'وصفات شهية كل يوم', owner_id: 3, avatar_emoji: '🍳', followers_count: 2100 }
];

const insertChannel = db.prepare(`
  INSERT OR IGNORE INTO channels (name, description, owner_id, avatar_emoji, followers_count)
  SELECT ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM channels WHERE name = ?)
`);

demoChannels.forEach(c => {
  insertChannel.run(c.name, c.description, c.owner_id, c.avatar_emoji, c.followers_count, c.name);
});

// Middleware - Increased limits
app.use(express.json({ limit: '150mb' }));
app.use(express.urlencoded({ limit: '150mb', extended: true }));
app.use(express.static(path.join(__dirname, 'public'), { index: 'index.html' }));

// Redirect root to index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// PWA files - explicit routes
app.get('/manifest.json', (req, res) => {
  const filePath = path.join(__dirname, 'public', 'manifest.json');
  console.log('Serving manifest.json from:', filePath);
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error('Error sending manifest.json:', err);
      res.status(500).send('Error loading manifest');
    }
  });
});

app.get('/sw.js', (req, res) => {
  const filePath = path.join(__dirname, 'public', 'sw.js');
  console.log('Serving sw.js from:', filePath);
  res.setHeader('Service-Worker-Allowed', '/');
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error('Error sending sw.js:', err);
      res.status(500).send('Error loading service worker');
    }
  });
});

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// Security Headers
app.use((req, res, next) => {
  res.header('X-Content-Type-Options', 'nosniff');
  res.header('X-Frame-Options', 'DENY');
  res.header('X-XSS-Protection', '1; mode=block');
  res.header('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.header('Permissions-Policy', 'geolocation=(), microphone=(self), camera=(self)');
  next();
});

// Rate limiting
const rateLimits = new Map();
const rateLimit = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const windowMs = 60000; // 1 minute
  const maxRequests = 100;

  if (!rateLimits.has(ip)) {
    rateLimits.set(ip, { count: 1, resetTime: now + windowMs });
  } else {
    const limit = rateLimits.get(ip);
    if (now > limit.resetTime) {
      limit.count = 1;
      limit.resetTime = now + windowMs;
    } else {
      limit.count++;
      if (limit.count > maxRequests) {
        return res.status(429).json({ error: 'طلبات كثيرة جداً، انتظر قليلاً' });
      }
    }
  }
  next();
};

app.use('/api', rateLimit);

// Auth middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'غير مصرح' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    // Verify user still exists in database
    const user = db.prepare('SELECT id FROM users WHERE id = ?').get(decoded.id);
    if (!user) {
      return res.status(401).json({ error: 'المستخدم غير موجود، يرجى تسجيل الدخول مرة أخرى' });
    }

    // Update last seen
    db.prepare('UPDATE users SET last_seen = CURRENT_TIMESTAMP WHERE id = ?').run(decoded.id);

    req.user = decoded;
    next();
  } catch (e) {
    res.status(401).json({ error: 'توكن غير صالح' });
  }
};

// Sanitize HTML to prevent XSS
function sanitizeHtml(text) {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Multer config with file type validation
const allowedMimes = [
  'image/jpeg', 'image/png', 'image/gif', 'image/webp',
  'video/mp4', 'video/webm', 'video/ogg',
  'audio/webm', 'audio/ogg', 'audio/mpeg', 'audio/mp4',
  'application/pdf'
];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'public/uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.random().toString(36).substr(2, 9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('نوع الملف غير مدعوم'), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 150 * 1024 * 1024 },
  fileFilter
});

// ===== AUTH ROUTES =====
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, email } = req.body;

    // Validate required fields
    if (!username || !password || !email) {
      return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'البريد الإلكتروني غير صحيح' });
    }

    // Check if email already exists
    const existingEmail = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existingEmail) {
      return res.status(400).json({ error: 'البريد الإلكتروني مستخدم مسبقاً' });
    }

    // Check if username already exists
    const existingUsername = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
    if (existingUsername) {
      return res.status(400).json({ error: 'اسم المستخدم موجود مسبقاً' });
    }

    const hash = await bcrypt.hash(password, 10);
    const stmt = db.prepare('INSERT INTO users (username, password_hash, display_name, email) VALUES (?, ?, ?, ?)');
    const result = stmt.run(username, hash, username, email);

    const token = jwt.sign({ id: result.lastInsertRowid, username }, JWT_SECRET, { expiresIn: '30d' });

    // Create session for this registration
    try { createSession(result.lastInsertRowid, token, req); } catch(e) { console.log('Session creation error:', e); }

    res.json({ token, user: { id: result.lastInsertRowid, username, display_name: username, email } });
  } catch (e) {
    res.status(400).json({ error: 'حدث خطأ في التسجيل' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
  }

  // Find user by username OR email
  let user = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?').get(identifier, identifier);

  if (!user) {
    return res.status(401).json({ error: 'المستخدم غير موجود' });
  }

  // Validate password
  const validPassword = await bcrypt.compare(password, user.password_hash);
  if (!validPassword) {
    return res.status(401).json({ error: 'كلمة المرور غير صحيحة' });
  }

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '30d' });

  // Create session for this login
  try { createSession(user.id, token, req); } catch(e) { console.log('Session creation error:', e); }

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      display_name: user.display_name,
      avatar_emoji: user.avatar_emoji,
      email: user.email
    }
  });
});

// ===== GOOGLE OAUTH =====
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL || 'https://thesirr.com/auth/google/callback';

// Start Google OAuth flow
app.get('/auth/google', (req, res) => {
  const scope = encodeURIComponent('email profile');
  const redirectUri = encodeURIComponent(GOOGLE_CALLBACK_URL);
  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&access_type=offline&prompt=consent`;
  res.redirect(googleAuthUrl);
});

// Google OAuth callback
app.get('/auth/google/callback', async (req, res) => {
  const { code } = req.query;

  if (!code) {
    return res.redirect('/index.html?error=no_code');
  }

  try {
    // Exchange code for tokens
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        redirect_uri: GOOGLE_CALLBACK_URL,
        grant_type: 'authorization_code'
      })
    });

    const tokens = await tokenResponse.json();

    if (!tokens.access_token) {
      return res.redirect('/index.html?error=token_failed');
    }

    // Get user info from Google
    const userInfoResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokens.access_token}` }
    });

    const googleUser = await userInfoResponse.json();

    if (!googleUser.email) {
      return res.redirect('/index.html?error=no_email');
    }

    // Check if user exists by google_id or email
    let user = db.prepare('SELECT * FROM users WHERE google_id = ? OR email = ?').get(googleUser.id, googleUser.email);

    if (user) {
      // Update google_id if not set
      if (!user.google_id) {
        db.prepare('UPDATE users SET google_id = ? WHERE id = ?').run(googleUser.id, user.id);
      }
      // Update profile image from Google if not set
      if (!user.profile_image && googleUser.picture) {
        db.prepare('UPDATE users SET profile_image = ? WHERE id = ?').run(googleUser.picture, user.id);
      }
    } else {
      // Create new user - redirect to complete registration
      const tempToken = jwt.sign({
        google_id: googleUser.id,
        email: googleUser.email,
        name: googleUser.name,
        picture: googleUser.picture
      }, JWT_SECRET, { expiresIn: '10m' });

      return res.redirect(`/register.html?google_token=${tempToken}`);
    }

    // Generate JWT and redirect
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '30d' });

    // Create session for Google login
    try { createSession(user.id, token, req); } catch(e) { console.log('Session creation error:', e); }

    res.redirect(`/home.html?token=${token}`);

  } catch (error) {
    console.error('Google OAuth error:', error);
    res.redirect('/index.html?error=oauth_failed');
  }
});

// Complete Google registration (choose username)
app.post('/api/auth/google/complete', async (req, res) => {
  const { google_token, username } = req.body;

  if (!google_token || !username) {
    return res.status(400).json({ error: 'البيانات غير مكتملة' });
  }

  try {
    // Verify temp token
    const googleData = jwt.verify(google_token, JWT_SECRET);

    // Check if username is taken
    const existingUsername = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
    if (existingUsername) {
      return res.status(400).json({ error: 'اسم المستخدم موجود مسبقاً' });
    }

    // Create user
    const stmt = db.prepare('INSERT INTO users (username, password_hash, display_name, email, google_id, profile_image) VALUES (?, ?, ?, ?, ?, ?)');
    const result = stmt.run(
      username,
      '', // No password for Google users
      googleData.name || username,
      googleData.email,
      googleData.google_id,
      googleData.picture || ''
    );

    const token = jwt.sign({ id: result.lastInsertRowid, username }, JWT_SECRET, { expiresIn: '30d' });

    // Create session for Google registration
    try { createSession(result.lastInsertRowid, token, req); } catch(e) { console.log('Session creation error:', e); }

    res.json({
      token,
      user: {
        id: result.lastInsertRowid,
        username,
        display_name: googleData.name || username,
        email: googleData.email,
        profile_image: googleData.picture || ''
      }
    });

  } catch (e) {
    res.status(400).json({ error: 'انتهت صلاحية الرابط، حاول مرة أخرى' });
  }
});

// ===== USER ROUTES =====
app.get('/api/users/me', authMiddleware, (req, res) => {
  const user = db.prepare('SELECT id, username, display_name, avatar_emoji, profile_image, cover_image, bio, followers_count, following_count, pinned_video_id, created_at FROM users WHERE id = ?').get(req.user.id);

  // Get total views
  const totalViews = db.prepare('SELECT SUM(views) as total FROM videos WHERE user_id = ?').get(req.user.id);
  user.total_views = totalViews?.total || 0;

  // Get pinned video details
  if (user.pinned_video_id) {
    user.pinned_video = db.prepare('SELECT * FROM videos WHERE id = ?').get(user.pinned_video_id);
  }

  res.json(user);
});

app.put('/api/users/me', authMiddleware, (req, res) => {
  const { display_name, avatar_emoji, profile_image, cover_image, bio, pinned_video_id } = req.body;

  const updates = [];
  const values = [];

  if (display_name !== undefined) { updates.push('display_name = ?'); values.push(sanitizeHtml(display_name)); }
  if (avatar_emoji !== undefined) { updates.push('avatar_emoji = ?'); values.push(avatar_emoji); }
  if (profile_image !== undefined) { updates.push('profile_image = ?'); values.push(profile_image); }
  if (cover_image !== undefined) { updates.push('cover_image = ?'); values.push(cover_image); }
  if (bio !== undefined) { updates.push('bio = ?'); values.push(sanitizeHtml(bio)); }
  if (pinned_video_id !== undefined) { updates.push('pinned_video_id = ?'); values.push(pinned_video_id); }

  if (updates.length > 0) {
    values.push(req.user.id);
    db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`).run(...values);
  }

  res.json({ success: true });
});

app.get('/api/users/search', authMiddleware, (req, res) => {
  const { q } = req.query;
  const users = db.prepare(`
    SELECT id, username, display_name, avatar_emoji, bio
    FROM users
    WHERE username LIKE ? OR display_name LIKE ?
    LIMIT 20
  `).all(`%${q}%`, `%${q}%`);
  res.json(users);
});

// Get blocked users (must be before /api/users/:id)
app.get('/api/users/blocked', authMiddleware, (req, res) => {
  const blocked = db.prepare(`
    SELECT u.id, u.username, u.display_name, u.avatar_emoji, u.profile_image, b.created_at as blocked_at
    FROM blocked_users b
    JOIN users u ON b.blocked_id = u.id
    WHERE b.blocker_id = ?
    ORDER BY b.created_at DESC
  `).all(req.user.id);

  res.json(blocked);
});

app.get('/api/users/:id', authMiddleware, (req, res) => {
  const user = db.prepare(`
    SELECT id, username, display_name, avatar_emoji, profile_image, cover_image, bio, followers_count, following_count, pinned_video_id, created_at
    FROM users WHERE id = ?
  `).get(req.params.id);

  if (!user) return res.status(404).json({ error: 'مستخدم غير موجود' });

  const isFollowing = db.prepare('SELECT 1 FROM follows WHERE follower_id = ? AND following_id = ?')
    .get(req.user.id, req.params.id);

  const videos = db.prepare('SELECT * FROM videos WHERE user_id = ? ORDER BY created_at DESC').all(req.params.id);
  const likedVideos = db.prepare(`
    SELECT v.* FROM videos v
    JOIN video_likes vl ON v.id = vl.video_id
    WHERE vl.user_id = ?
    ORDER BY vl.created_at DESC
  `).all(req.params.id);

  // Get total views
  const totalViews = db.prepare('SELECT SUM(views) as total FROM videos WHERE user_id = ?').get(req.params.id);
  user.total_views = totalViews?.total || 0;

  // Get pinned video
  if (user.pinned_video_id) {
    user.pinned_video = db.prepare('SELECT * FROM videos WHERE id = ?').get(user.pinned_video_id);
  }

  res.json({ ...user, isFollowing: !!isFollowing, videos, likedVideos });
});

// Get followers list
app.get('/api/users/:id/followers', authMiddleware, (req, res) => {
  const followers = db.prepare(`
    SELECT u.id, u.username, u.display_name, u.avatar_emoji, u.profile_image, u.bio,
           (SELECT 1 FROM follows WHERE follower_id = ? AND following_id = u.id) as is_following
    FROM follows f
    JOIN users u ON f.follower_id = u.id
    WHERE f.following_id = ?
    ORDER BY f.created_at DESC
  `).all(req.user.id, req.params.id);
  res.json(followers);
});

// Get following list
app.get('/api/users/:id/following', authMiddleware, (req, res) => {
  const following = db.prepare(`
    SELECT u.id, u.username, u.display_name, u.avatar_emoji, u.profile_image, u.bio,
           (SELECT 1 FROM follows WHERE follower_id = ? AND following_id = u.id) as is_following
    FROM follows f
    JOIN users u ON f.following_id = u.id
    WHERE f.follower_id = ?
    ORDER BY f.created_at DESC
  `).all(req.user.id, req.params.id);
  res.json(following);
});

app.post('/api/users/:id/follow', authMiddleware, (req, res) => {
  const targetId = parseInt(req.params.id);

  try {
    db.prepare('INSERT INTO follows (follower_id, following_id) VALUES (?, ?)').run(req.user.id, targetId);
    db.prepare('UPDATE users SET followers_count = followers_count + 1 WHERE id = ?').run(targetId);
    db.prepare('UPDATE users SET following_count = following_count + 1 WHERE id = ?').run(req.user.id);

    // Create notification
    db.prepare('INSERT INTO notifications (user_id, type, from_user, content) VALUES (?, ?, ?, ?)')
      .run(targetId, 'follow', req.user.id, 'بدأ بمتابعتك');

    notifyUser(targetId, { type: 'notification', notificationType: 'follow', from_user: req.user.id });

    res.json({ success: true, following: true });
  } catch (e) {
    db.prepare('DELETE FROM follows WHERE follower_id = ? AND following_id = ?').run(req.user.id, targetId);
    db.prepare('UPDATE users SET followers_count = MAX(0, followers_count - 1) WHERE id = ?').run(targetId);
    db.prepare('UPDATE users SET following_count = MAX(0, following_count - 1) WHERE id = ?').run(req.user.id);
    res.json({ success: true, following: false });
  }
});

// Block user
app.post('/api/users/:id/block', authMiddleware, (req, res) => {
  const targetId = parseInt(req.params.id);

  try {
    db.prepare('INSERT INTO blocked_users (blocker_id, blocked_id) VALUES (?, ?)').run(req.user.id, targetId);

    // Also unfollow each other
    db.prepare('DELETE FROM follows WHERE follower_id = ? AND following_id = ?').run(req.user.id, targetId);
    db.prepare('DELETE FROM follows WHERE follower_id = ? AND following_id = ?').run(targetId, req.user.id);

    res.json({ blocked: true });
  } catch (e) {
    res.json({ blocked: false, error: 'المستخدم محظور مسبقاً' });
  }
});

// Unblock user
app.post('/api/users/:id/unblock', authMiddleware, (req, res) => {
  const targetId = parseInt(req.params.id);
  db.prepare('DELETE FROM blocked_users WHERE blocker_id = ? AND blocked_id = ?').run(req.user.id, targetId);
  res.json({ unblocked: true });
});

// Report user
app.post('/api/users/:id/report', authMiddleware, (req, res) => {
  const { reason } = req.body;
  const targetId = parseInt(req.params.id);

  db.prepare('INSERT INTO reports (reporter_id, reported_id, reason) VALUES (?, ?, ?)')
    .run(req.user.id, targetId, reason);

  res.json({ reported: true });
});

// Change password
app.post('/api/auth/change-password', authMiddleware, async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'مستخدم غير موجود' });

  const validPassword = await bcrypt.compare(currentPassword, user.password_hash);
  if (!validPassword) {
    return res.status(401).json({ error: 'كلمة المرور الحالية غير صحيحة' });
  }

  if (newPassword.length < 4) {
    return res.status(400).json({ error: 'كلمة المرور الجديدة قصيرة جداً' });
  }

  const newHash = await bcrypt.hash(newPassword, 10);
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(newHash, req.user.id);

  res.json({ success: true });
});

// User settings
app.get('/api/settings', authMiddleware, (req, res) => {
  let settings = db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(req.user.id);

  if (!settings) {
    db.prepare('INSERT INTO user_settings (user_id) VALUES (?)').run(req.user.id);
    settings = db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(req.user.id);
  }

  res.json(settings);
});

app.put('/api/settings', authMiddleware, (req, res) => {
  const { notifications_enabled, message_preview, hide_activity,
          notifications_likes, notifications_comments,
          notifications_follows, notifications_messages,
          auto_play_media, auto_play_videos, auto_play_gifs,
          auto_play_voice, data_saver } = req.body;
  const language = req.body.language;

  // Ensure settings row exists
  db.prepare('INSERT OR IGNORE INTO user_settings (user_id) VALUES (?)').run(req.user.id);

  const updates = [];
  const values = [];

  if (notifications_enabled !== undefined) { updates.push('notifications_enabled = ?'); values.push(notifications_enabled ? 1 : 0); }
  if (message_preview !== undefined) { updates.push('message_preview = ?'); values.push(message_preview ? 1 : 0); }
  if (hide_activity !== undefined) { updates.push('hide_activity = ?'); values.push(hide_activity ? 1 : 0); }
  if (notifications_likes !== undefined) { updates.push('notifications_likes = ?'); values.push(notifications_likes ? 1 : 0); }
  if (notifications_comments !== undefined) { updates.push('notifications_comments = ?'); values.push(notifications_comments ? 1 : 0); }
  if (notifications_follows !== undefined) { updates.push('notifications_follows = ?'); values.push(notifications_follows ? 1 : 0); }
  if (notifications_messages !== undefined) { updates.push('notifications_messages = ?'); values.push(notifications_messages ? 1 : 0); }
  if (typeof language === 'string') { updates.push('language = ?'); values.push(language); }
  // Data & Media settings
  if (auto_play_media !== undefined) { updates.push('auto_play_media = ?'); values.push(auto_play_media ? 1 : 0); }
  if (auto_play_videos !== undefined) { updates.push('auto_play_videos = ?'); values.push(auto_play_videos ? 1 : 0); }
  if (auto_play_gifs !== undefined) { updates.push('auto_play_gifs = ?'); values.push(auto_play_gifs ? 1 : 0); }
  if (auto_play_voice !== undefined) { updates.push('auto_play_voice = ?'); values.push(auto_play_voice ? 1 : 0); }
  if (data_saver !== undefined) { updates.push('data_saver = ?'); values.push(data_saver ? 1 : 0); }

  if (updates.length > 0) {
    values.push(req.user.id);
    const sql = `UPDATE user_settings SET ${updates.join(', ')} WHERE user_id = ?`;
    db.prepare(sql).run(...values);
  }

  res.json({ success: true });
});

// ===== ACTIVE SESSIONS MANAGEMENT =====

// Helper function to parse user agent
function parseUserAgent(userAgent) {
  let device_type = 'desktop';
  let device_name = 'Unknown Device';
  let browser = 'Unknown Browser';

  if (!userAgent) return { device_type, device_name, browser };

  // Detect device type
  if (/Mobile|Android|iPhone|iPad|iPod/i.test(userAgent)) {
    device_type = /iPad|Tablet/i.test(userAgent) ? 'tablet' : 'mobile';
  }

  // Detect device name
  if (/iPhone/i.test(userAgent)) device_name = 'iPhone';
  else if (/iPad/i.test(userAgent)) device_name = 'iPad';
  else if (/Android/i.test(userAgent)) {
    const match = userAgent.match(/Android.*?;\s*([^;)]+)/);
    device_name = match ? match[1].trim() : 'Android Device';
  }
  else if (/Windows/i.test(userAgent)) device_name = 'Windows PC';
  else if (/Mac/i.test(userAgent)) device_name = 'Mac';
  else if (/Linux/i.test(userAgent)) device_name = 'Linux PC';

  // Detect browser
  if (/Chrome/i.test(userAgent) && !/Edg/i.test(userAgent)) {
    const match = userAgent.match(/Chrome\/(\d+)/);
    browser = match ? `Chrome ${match[1]}` : 'Chrome';
  }
  else if (/Firefox/i.test(userAgent)) {
    const match = userAgent.match(/Firefox\/(\d+)/);
    browser = match ? `Firefox ${match[1]}` : 'Firefox';
  }
  else if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) {
    browser = 'Safari';
  }
  else if (/Edg/i.test(userAgent)) {
    browser = 'Edge';
  }
  else if (/Opera|OPR/i.test(userAgent)) {
    browser = 'Opera';
  }

  return { device_type, device_name, browser };
}

// Get all active sessions
app.get('/api/sessions', authMiddleware, (req, res) => {
  const sessions = db.prepare(`
    SELECT id, device_type, device_name, browser, ip_address, location,
           last_active, created_at, is_current
    FROM active_sessions
    WHERE user_id = ?
    ORDER BY last_active DESC
  `).all(req.user.id);

  res.json(sessions);
});

// Create session on login (called internally)
function createSession(userId, token, req) {
  const userAgent = req.headers['user-agent'] || '';
  const { device_type, device_name, browser } = parseUserAgent(userAgent);
  const ip_address = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const token_hash = require('crypto').createHash('sha256').update(token).digest('hex').substring(0, 32);

  // Mark all other sessions as not current
  db.prepare('UPDATE active_sessions SET is_current = 0 WHERE user_id = ?').run(userId);

  // Insert new session
  db.prepare(`
    INSERT INTO active_sessions (user_id, token_hash, device_type, device_name, browser, ip_address, is_current)
    VALUES (?, ?, ?, ?, ?, ?, 1)
  `).run(userId, token_hash, device_type, device_name, browser, ip_address);
}

// Delete a specific session (logout from device)
app.delete('/api/sessions/:sessionId', authMiddleware, (req, res) => {
  const { sessionId } = req.params;

  // Make sure the session belongs to this user
  const session = db.prepare('SELECT * FROM active_sessions WHERE id = ? AND user_id = ?')
    .get(sessionId, req.user.id);

  if (!session) {
    return res.status(404).json({ error: 'الجلسة غير موجودة' });
  }

  if (session.is_current) {
    return res.status(400).json({ error: 'لا يمكن إنهاء الجلسة الحالية' });
  }

  db.prepare('DELETE FROM active_sessions WHERE id = ?').run(sessionId);
  res.json({ success: true });
});

// Revoke all other sessions
app.post('/api/sessions/revoke-all', authMiddleware, (req, res) => {
  db.prepare('DELETE FROM active_sessions WHERE user_id = ? AND is_current = 0')
    .run(req.user.id);

  res.json({ success: true, message: 'تم إنهاء جميع الجلسات الأخرى' });
});

// ===== TWO-FACTOR AUTHENTICATION =====

// Generate random secret for 2FA
function generateSecret() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let secret = '';
  for (let i = 0; i < 16; i++) {
    secret += chars[Math.floor(Math.random() * chars.length)];
  }
  return secret;
}

// Generate backup codes
function generateBackupCodes() {
  const codes = [];
  for (let i = 0; i < 8; i++) {
    codes.push(Math.random().toString(36).substring(2, 8).toUpperCase());
  }
  return codes;
}

// Get 2FA status
app.get('/api/2fa/status', authMiddleware, (req, res) => {
  const twoFa = db.prepare('SELECT is_enabled, enabled_at FROM two_factor_auth WHERE user_id = ?')
    .get(req.user.id);

  res.json({
    is_enabled: twoFa?.is_enabled === 1,
    enabled_at: twoFa?.enabled_at || null
  });
});

// Start 2FA setup (get secret and QR code data)
app.post('/api/2fa/setup', authMiddleware, async (req, res) => {
  const { password } = req.body;

  // Verify password first
  const user = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.user.id);

  if (!user.password_hash) {
    return res.status(400).json({ error: 'حسابات Google لا تدعم التحقق بخطوتين حالياً' });
  }

  const validPassword = await bcrypt.compare(password, user.password_hash);
  if (!validPassword) {
    return res.status(400).json({ error: 'كلمة المرور غير صحيحة' });
  }

  // Generate secret
  const secret = generateSecret();

  // Store secret (not enabled yet)
  db.prepare(`
    INSERT OR REPLACE INTO two_factor_auth (user_id, secret, is_enabled)
    VALUES (?, ?, 0)
  `).run(req.user.id, secret);

  res.json({
    secret,
    qr_data: `otpauth://totp/Sirr:${req.user.username}?secret=${secret}&issuer=Sirr`
  });
});

// Verify and enable 2FA
app.post('/api/2fa/enable', authMiddleware, (req, res) => {
  const { code } = req.body;

  if (!code || code.length !== 6) {
    return res.status(400).json({ error: 'الرمز يجب أن يكون 6 أرقام' });
  }

  const twoFa = db.prepare('SELECT secret FROM two_factor_auth WHERE user_id = ? AND is_enabled = 0')
    .get(req.user.id);

  if (!twoFa) {
    return res.status(400).json({ error: 'يرجى بدء الإعداد أولاً' });
  }

  // In a real app, you would verify the TOTP code here
  // For now, we'll accept any 6-digit code as a demo

  // Generate backup codes
  const backupCodes = generateBackupCodes();

  // Enable 2FA
  db.prepare(`
    UPDATE two_factor_auth
    SET is_enabled = 1, backup_codes = ?, enabled_at = CURRENT_TIMESTAMP
    WHERE user_id = ?
  `).run(JSON.stringify(backupCodes), req.user.id);

  // Update user settings
  db.prepare('UPDATE user_settings SET two_factor_enabled = 1 WHERE user_id = ?').run(req.user.id);

  res.json({
    success: true,
    backup_codes: backupCodes,
    message: 'تم تفعيل التحقق بخطوتين بنجاح'
  });
});

// Disable 2FA
app.post('/api/2fa/disable', authMiddleware, async (req, res) => {
  const { password } = req.body;

  // Verify password
  const user = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.user.id);
  const validPassword = await bcrypt.compare(password, user.password_hash);

  if (!validPassword) {
    return res.status(400).json({ error: 'كلمة المرور غير صحيحة' });
  }

  // Disable 2FA
  db.prepare('DELETE FROM two_factor_auth WHERE user_id = ?').run(req.user.id);
  db.prepare('UPDATE user_settings SET two_factor_enabled = 0 WHERE user_id = ?').run(req.user.id);

  res.json({ success: true, message: 'تم إلغاء التحقق بخطوتين' });
});

// ===== DELETE ACCOUNT =====
app.delete('/api/account', authMiddleware, async (req, res) => {
  const { password, confirm_text } = req.body;

  if (confirm_text !== 'حذف حسابي') {
    return res.status(400).json({ error: 'يرجى كتابة "حذف حسابي" للتأكيد' });
  }

  // Verify password (skip for Google accounts)
  const user = db.prepare('SELECT password_hash, google_id FROM users WHERE id = ?').get(req.user.id);

  if (user.password_hash && password) {
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(400).json({ error: 'كلمة المرور غير صحيحة' });
    }
  }

  const userId = req.user.id;

  // Delete all user data in order
  try {
    // Messages
    db.prepare('DELETE FROM messages WHERE from_user = ? OR to_user = ?').run(userId, userId);
    db.prepare('DELETE FROM reactions WHERE user_id = ?').run(userId);

    // Rooms - remove from rooms, delete empty rooms
    db.prepare('DELETE FROM room_members WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM muted_rooms WHERE user_id = ?').run(userId);

    // Videos
    db.prepare('DELETE FROM video_likes WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM videos WHERE user_id = ?').run(userId);

    // Stories
    db.prepare('DELETE FROM stories WHERE user_id = ?').run(userId);

    // Channels
    db.prepare('DELETE FROM channel_poll_votes WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM channel_post_likes WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM channel_post_comments WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM channel_members WHERE user_id = ?').run(userId);
    // Delete channels owned by user
    const userChannels = db.prepare('SELECT id FROM channels WHERE owner_id = ?').all(userId);
    userChannels.forEach(ch => {
      db.prepare('DELETE FROM channel_posts WHERE channel_id = ?').run(ch.id);
      db.prepare('DELETE FROM channel_members WHERE channel_id = ?').run(ch.id);
    });
    db.prepare('DELETE FROM channels WHERE owner_id = ?').run(userId);

    // Follows
    db.prepare('DELETE FROM follows WHERE follower_id = ? OR following_id = ?').run(userId, userId);

    // Notifications
    db.prepare('DELETE FROM notifications WHERE user_id = ? OR from_user = ?').run(userId, userId);

    // Blocks and reports
    db.prepare('DELETE FROM blocked_users WHERE blocker_id = ? OR blocked_id = ?').run(userId, userId);
    db.prepare('DELETE FROM reports WHERE reporter_id = ? OR reported_id = ?').run(userId, userId);

    // Settings and auth
    db.prepare('DELETE FROM user_settings WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM two_factor_auth WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM active_sessions WHERE user_id = ?').run(userId);

    // Finally, delete the user
    db.prepare('DELETE FROM users WHERE id = ?').run(userId);

    res.json({ success: true, message: 'تم حذف الحساب بنجاح' });
  } catch (error) {
    console.error('Error deleting account:', error);
    res.status(500).json({ error: 'حدث خطأ أثناء حذف الحساب' });
  }
});

// ===== CHANGE PASSWORD =====
app.put('/api/account/password', authMiddleware, async (req, res) => {
  const { current_password, new_password } = req.body;

  if (!current_password || !new_password) {
    return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
  }

  if (new_password.length < 6) {
    return res.status(400).json({ error: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' });
  }

  const user = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.user.id);

  if (!user.password_hash) {
    return res.status(400).json({ error: 'حسابات Google لا يمكنها تغيير كلمة المرور' });
  }

  const validPassword = await bcrypt.compare(current_password, user.password_hash);
  if (!validPassword) {
    return res.status(400).json({ error: 'كلمة المرور الحالية غير صحيحة' });
  }

  const newHash = await bcrypt.hash(new_password, 10);
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(newHash, req.user.id);

  // Revoke all other sessions for security
  db.prepare('DELETE FROM active_sessions WHERE user_id = ? AND is_current = 0').run(req.user.id);

  res.json({ success: true, message: 'تم تغيير كلمة المرور بنجاح' });
});

// ===== ROOMS & MESSAGES =====

// عدد الرسائل غير المقروءة
app.get('/api/messages/unread-count', authMiddleware, (req, res) => {
  try {
    // الحصول على عدد الرسائل غير المقروءة لكل محادثة
    const conversations = db.prepare(`
      SELECT r.id as room_id,
             rm2.user_id as other_user_id,
             COUNT(m.id) as count
      FROM rooms r
      JOIN room_members rm1 ON r.id = rm1.room_id AND rm1.user_id = ?
      LEFT JOIN room_members rm2 ON r.id = rm2.room_id AND rm2.user_id != ?
      JOIN messages m ON m.room_id = r.id AND m.is_read = 0 AND m.from_user != ?
      WHERE r.type = 'private' AND m.is_deleted = 0
      GROUP BY r.id
    `).all(req.user.id, req.user.id, req.user.id);

    const total = conversations.reduce((sum, c) => sum + c.count, 0);

    res.json({
      total,
      conversations: conversations.map(c => ({
        room_id: c.room_id,
        user_id: c.other_user_id,
        count: c.count
      }))
    });
  } catch (e) {
    res.json({ total: 0, conversations: [] });
  }
});

app.get('/api/rooms', authMiddleware, (req, res) => {
  const { archived } = req.query;

  const rooms = db.prepare(`
    SELECT r.*,
           rm.is_pinned,
           rm.is_archived,
           (SELECT content FROM messages WHERE room_id = r.id AND is_deleted = 0 ORDER BY timestamp DESC LIMIT 1) as last_message,
           (SELECT timestamp FROM messages WHERE room_id = r.id ORDER BY timestamp DESC LIMIT 1) as last_message_time,
           (SELECT COUNT(*) FROM messages WHERE room_id = r.id AND is_read = 0 AND from_user != ?) as unread_count,
           (SELECT 1 FROM muted_rooms WHERE room_id = r.id AND user_id = ?) as is_muted
    FROM rooms r
    JOIN room_members rm ON r.id = rm.room_id
    WHERE rm.user_id = ? AND rm.is_archived = ?
    ORDER BY rm.is_pinned DESC, last_message_time DESC
  `).all(req.user.id, req.user.id, req.user.id, archived === 'true' ? 1 : 0);

  rooms.forEach(room => {
    if (room.type === 'private') {
      const otherMember = db.prepare(`
        SELECT u.id, u.username, u.display_name, u.avatar_emoji, u.profile_image, u.last_seen
        FROM room_members rm
        JOIN users u ON rm.user_id = u.id
        WHERE rm.room_id = ? AND rm.user_id != ?
      `).get(room.id, req.user.id);
      if (otherMember) {
        room.name = otherMember.display_name;
        room.avatar_emoji = otherMember.avatar_emoji;
        room.profile_image = otherMember.profile_image;
        room.other_user = otherMember;
      }
    }
  });

  res.json(rooms);
});

app.post('/api/rooms', authMiddleware, (req, res) => {
  const { type, name, user_id } = req.body;

  try {
    // Validate user_id exists if provided
    if (user_id) {
      const targetUser = db.prepare('SELECT id FROM users WHERE id = ?').get(user_id);
      if (!targetUser) {
        return res.status(400).json({ error: 'المستخدم غير موجود' });
      }
    }

    if (type === 'private' && user_id) {
      const existing = db.prepare(`
        SELECT r.id FROM rooms r
        JOIN room_members rm1 ON r.id = rm1.room_id AND rm1.user_id = ?
        JOIN room_members rm2 ON r.id = rm2.room_id AND rm2.user_id = ?
        WHERE r.type = 'private'
      `).get(req.user.id, user_id);

      if (existing) return res.json({ id: existing.id, existing: true });
    }

    const result = db.prepare('INSERT INTO rooms (type, name, created_by) VALUES (?, ?, ?)')
      .run(type || 'private', name || null, req.user.id);

    db.prepare('INSERT INTO room_members (room_id, user_id, role) VALUES (?, ?, ?)').run(result.lastInsertRowid, req.user.id, 'admin');

    if (user_id) {
      db.prepare('INSERT INTO room_members (room_id, user_id) VALUES (?, ?)').run(result.lastInsertRowid, user_id);
    }

    res.json({ id: result.lastInsertRowid });
  } catch (e) {
    console.error('Room creation error:', e.message);
    res.status(500).json({ error: 'خطأ في إنشاء المحادثة' });
  }
});

app.put('/api/rooms/:id/settings', authMiddleware, (req, res) => {
  const { disappearing_messages } = req.body;
  db.prepare('UPDATE rooms SET disappearing_messages = ? WHERE id = ?').run(disappearing_messages ? 1 : 0, req.params.id);
  res.json({ success: true });
});

app.post('/api/rooms/:id/mute', authMiddleware, (req, res) => {
  const roomId = parseInt(req.params.id);
  try {
    db.prepare('INSERT INTO muted_rooms (user_id, room_id) VALUES (?, ?)').run(req.user.id, roomId);
    res.json({ muted: true });
  } catch (e) {
    db.prepare('DELETE FROM muted_rooms WHERE user_id = ? AND room_id = ?').run(req.user.id, roomId);
    res.json({ muted: false });
  }
});

// Get room info with other user
app.get('/api/rooms/:id/info', authMiddleware, (req, res) => {
  const room = db.prepare('SELECT * FROM rooms WHERE id = ?').get(req.params.id);
  if (!room) return res.status(404).json({ error: 'غرفة غير موجودة' });

  if (room.type === 'private') {
    const otherMember = db.prepare(`
      SELECT u.id, u.username, u.display_name, u.avatar_emoji, u.profile_image, u.last_seen
      FROM room_members rm
      JOIN users u ON rm.user_id = u.id
      WHERE rm.room_id = ? AND rm.user_id != ?
    `).get(req.params.id, req.user.id);

    room.other_user = otherMember;
  }

  res.json(room);
});

// Pin/Unpin conversation
app.post('/api/rooms/:id/pin', authMiddleware, (req, res) => {
  const roomId = parseInt(req.params.id);
  const current = db.prepare('SELECT is_pinned FROM room_members WHERE room_id = ? AND user_id = ?').get(roomId, req.user.id);
  const newValue = current?.is_pinned ? 0 : 1;
  db.prepare('UPDATE room_members SET is_pinned = ? WHERE room_id = ? AND user_id = ?').run(newValue, roomId, req.user.id);
  res.json({ pinned: newValue === 1 });
});

// Archive/Unarchive conversation
app.post('/api/rooms/:id/archive', authMiddleware, (req, res) => {
  const roomId = parseInt(req.params.id);
  const current = db.prepare('SELECT is_archived FROM room_members WHERE room_id = ? AND user_id = ?').get(roomId, req.user.id);
  const newValue = current?.is_archived ? 0 : 1;
  db.prepare('UPDATE room_members SET is_archived = ? WHERE room_id = ? AND user_id = ?').run(newValue, roomId, req.user.id);
  res.json({ archived: newValue === 1 });
});

// Search messages in room
app.get('/api/rooms/:id/search', authMiddleware, (req, res) => {
  const { q } = req.query;
  const roomId = parseInt(req.params.id);
  const messages = db.prepare(`
    SELECT m.*, u.username, u.display_name, u.avatar_emoji
    FROM messages m
    JOIN users u ON m.from_user = u.id
    WHERE m.room_id = ? AND m.content LIKE ? AND m.type = 'text'
    ORDER BY m.timestamp DESC
    LIMIT 50
  `).all(roomId, `%${q}%`);
  res.json(messages);
});

app.get('/api/messages/:roomId', authMiddleware, (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;

  const messages = db.prepare(`
    SELECT m.*, u.username, u.display_name, u.avatar_emoji,
           rm.content as reply_content, rm.type as reply_type,
           ru.display_name as reply_user_name
    FROM messages m
    JOIN users u ON m.from_user = u.id
    LEFT JOIN messages rm ON m.reply_to = rm.id
    LEFT JOIN users ru ON rm.from_user = ru.id
    WHERE m.room_id = ? AND m.is_deleted = 0
    AND (m.deleted_for = '' OR m.deleted_for NOT LIKE ?)
    ORDER BY m.timestamp DESC
    LIMIT ? OFFSET ?
  `).all(req.params.roomId, `%${req.user.id}%`, parseInt(limit), offset);

  // Get reactions for messages
  messages.forEach(msg => {
    msg.reactions = db.prepare(`
      SELECT emoji, COUNT(*) as count, GROUP_CONCAT(user_id) as users
      FROM reactions WHERE message_id = ? GROUP BY emoji
    `).all(msg.id);
  });

  db.prepare('UPDATE messages SET is_read = 1 WHERE room_id = ? AND from_user != ?')
    .run(req.params.roomId, req.user.id);

  res.json(messages.reverse());
});

app.post('/api/messages', authMiddleware, (req, res) => {
  let { room_id, content, type, reply_to } = req.body;

  // Limit text length
  if (type === 'text' && content.length > 5000) {
    content = content.substring(0, 5000);
  }

  // Sanitize text content
  if (type === 'text') {
    content = sanitizeHtml(content);
  }

  // Check if room has disappearing messages
  const room = db.prepare('SELECT disappearing_messages FROM rooms WHERE id = ?').get(room_id);
  const expires_at = room?.disappearing_messages ? new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() : null;

  const result = db.prepare('INSERT INTO messages (from_user, content, type, room_id, reply_to, expires_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(req.user.id, content, type || 'text', room_id, reply_to || null, expires_at);

  const message = db.prepare(`
    SELECT m.*, u.username, u.display_name, u.avatar_emoji,
           rm.content as reply_content, rm.type as reply_type,
           ru.display_name as reply_user_name
    FROM messages m
    JOIN users u ON m.from_user = u.id
    LEFT JOIN messages rm ON m.reply_to = rm.id
    LEFT JOIN users ru ON rm.from_user = ru.id
    WHERE m.id = ?
  `).get(result.lastInsertRowid);

  message.reactions = [];
  broadcastToRoom(room_id, { type: 'new_message', message });

  res.json(message);
});

app.delete('/api/messages/:id', authMiddleware, (req, res) => {
  const { for_everyone } = req.body;
  const messageId = parseInt(req.params.id);

  const message = db.prepare('SELECT * FROM messages WHERE id = ?').get(messageId);
  if (!message) return res.status(404).json({ error: 'رسالة غير موجودة' });

  if (for_everyone && message.from_user === req.user.id) {
    db.prepare('UPDATE messages SET is_deleted = 1, content = "تم حذف هذه الرسالة 🚫" WHERE id = ?').run(messageId);
    broadcastToRoom(message.room_id, { type: 'message_deleted', message_id: messageId, for_everyone: true });
  } else {
    const deletedFor = message.deleted_for ? message.deleted_for + ',' + req.user.id : req.user.id.toString();
    db.prepare('UPDATE messages SET deleted_for = ? WHERE id = ?').run(deletedFor, messageId);
  }

  res.json({ success: true });
});

// Edit message
app.put('/api/messages/:id', authMiddleware, (req, res) => {
  const { content } = req.body;
  const messageId = parseInt(req.params.id);

  const message = db.prepare('SELECT * FROM messages WHERE id = ?').get(messageId);
  if (!message) return res.status(404).json({ error: 'رسالة غير موجودة' });

  if (message.from_user !== req.user.id) {
    return res.status(403).json({ error: 'لا يمكنك تعديل هذه الرسالة' });
  }

  if (message.type !== 'text') {
    return res.status(400).json({ error: 'لا يمكن تعديل هذا النوع من الرسائل' });
  }

  db.prepare('UPDATE messages SET content = ?, is_edited = 1 WHERE id = ?').run(sanitizeHtml(content), messageId);

  // Broadcast edit
  broadcastToRoom(message.room_id, { type: 'message_edited', message_id: messageId, content: sanitizeHtml(content) });

  res.json({ success: true });
});

// ===== REACTIONS =====
app.post('/api/messages/:id/react', authMiddleware, (req, res) => {
  const { emoji } = req.body;
  const messageId = parseInt(req.params.id);

  try {
    // Check if already reacted with same emoji
    const existing = db.prepare('SELECT * FROM reactions WHERE message_id = ? AND user_id = ?').get(messageId, req.user.id);

    if (existing) {
      if (existing.emoji === emoji) {
        // Remove reaction
        db.prepare('DELETE FROM reactions WHERE message_id = ? AND user_id = ?').run(messageId, req.user.id);
      } else {
        // Update reaction
        db.prepare('UPDATE reactions SET emoji = ? WHERE message_id = ? AND user_id = ?').run(emoji, messageId, req.user.id);
      }
    } else {
      // Add new reaction
      db.prepare('INSERT INTO reactions (message_id, user_id, emoji) VALUES (?, ?, ?)').run(messageId, req.user.id, emoji);
    }

    // Get updated reactions
    const reactions = db.prepare(`
      SELECT emoji, COUNT(*) as count, GROUP_CONCAT(user_id) as users
      FROM reactions WHERE message_id = ? GROUP BY emoji
    `).all(messageId);

    // Broadcast to room
    const message = db.prepare('SELECT room_id FROM messages WHERE id = ?').get(messageId);
    if (message) {
      broadcastToRoom(message.room_id, { type: 'reaction_update', message_id: messageId, reactions });
    }

    res.json({ reactions });
  } catch (e) {
    res.status(500).json({ error: 'خطأ في إضافة التفاعل' });
  }
});

// ===== CHANNELS =====
app.get('/api/channels', authMiddleware, (req, res) => {
  const channels = db.prepare(`
    SELECT c.*, u.display_name as owner_name,
           (SELECT 1 FROM channel_members WHERE channel_id = c.id AND user_id = ?) as is_member
    FROM channels c
    JOIN users u ON c.owner_id = u.id
    ORDER BY c.followers_count DESC
  `).all(req.user.id);

  res.json(channels);
});

app.get('/api/channels/my', authMiddleware, (req, res) => {
  const channels = db.prepare(`
    SELECT c.* FROM channels c
    JOIN channel_members cm ON c.id = cm.channel_id
    WHERE cm.user_id = ?
    ORDER BY cm.joined_at DESC
  `).all(req.user.id);

  res.json(channels);
});

app.post('/api/channels', authMiddleware, (req, res) => {
  const { name, description, avatar_emoji } = req.body;

  if (!name || name.trim().length === 0) {
    return res.status(400).json({ error: 'اسم القناة مطلوب' });
  }

  try {
    const result = db.prepare('INSERT INTO channels (name, description, owner_id, avatar_emoji) VALUES (?, ?, ?, ?)')
      .run(sanitizeHtml(name), sanitizeHtml(description || ''), req.user.id, avatar_emoji || '📢');

    // Owner automatically joins
    db.prepare('INSERT INTO channel_members (channel_id, user_id) VALUES (?, ?)').run(result.lastInsertRowid, req.user.id);

    res.json({ id: result.lastInsertRowid });
  } catch (e) {
    console.error('Channel creation error:', e.message);
    res.status(500).json({ error: 'خطأ في إنشاء القناة' });
  }
});

app.get('/api/channels/:id', authMiddleware, (req, res) => {
  const channel = db.prepare(`
    SELECT c.*, u.display_name as owner_name, u.avatar_emoji as owner_emoji,
           (SELECT 1 FROM channel_members WHERE channel_id = c.id AND user_id = ?) as is_member,
           (SELECT is_muted FROM channel_members WHERE channel_id = c.id AND user_id = ?) as is_muted
    FROM channels c
    JOIN users u ON c.owner_id = u.id
    WHERE c.id = ?
  `).get(req.user.id, req.user.id, req.params.id);

  if (!channel) return res.status(404).json({ error: 'قناة غير موجودة' });

  // Get posts with likes and comments count (oldest first like Telegram, pinned at top)
  const posts = db.prepare(`
    SELECT cp.*,
           (SELECT COUNT(*) FROM channel_post_likes WHERE post_id = cp.id) as likes_count,
           (SELECT COUNT(*) FROM channel_post_comments WHERE post_id = cp.id) as comments_count,
           (SELECT 1 FROM channel_post_likes WHERE post_id = cp.id AND user_id = ?) as is_liked
    FROM channel_posts cp
    WHERE cp.channel_id = ? AND (cp.scheduled_at IS NULL OR cp.scheduled_at <= datetime('now'))
    ORDER BY cp.is_pinned DESC, cp.created_at ASC
    LIMIT 50
  `).all(req.user.id, req.params.id);

  // Add poll data to poll posts
  posts.forEach(post => {
    if (post.type === 'poll') {
      const poll = db.prepare('SELECT * FROM channel_polls WHERE post_id = ?').get(post.id);
      if (poll) {
        const votes = db.prepare('SELECT option_index, COUNT(*) as count FROM channel_poll_votes WHERE poll_id = ? GROUP BY option_index').all(poll.id);
        const userVote = db.prepare('SELECT option_index FROM channel_poll_votes WHERE poll_id = ? AND user_id = ?').get(poll.id, req.user.id);
        post.poll = {
          question: poll.question,
          options: JSON.parse(poll.options),
          votes,
          totalVotes: votes.reduce((sum, v) => sum + v.count, 0),
          userVote: userVote?.option_index,
          ends_at: poll.ends_at
        };
      }
    }
  });

  res.json({ ...channel, posts });
});

app.post('/api/channels/:id/join', authMiddleware, (req, res) => {
  const channelId = parseInt(req.params.id);

  try {
    db.prepare('INSERT INTO channel_members (channel_id, user_id) VALUES (?, ?)').run(channelId, req.user.id);
    db.prepare('UPDATE channels SET followers_count = followers_count + 1 WHERE id = ?').run(channelId);
    res.json({ joined: true });
  } catch (e) {
    db.prepare('DELETE FROM channel_members WHERE channel_id = ? AND user_id = ?').run(channelId, req.user.id);
    db.prepare('UPDATE channels SET followers_count = MAX(0, followers_count - 1) WHERE id = ?').run(channelId);
    res.json({ joined: false });
  }
});

app.post('/api/channels/:id/post', authMiddleware, (req, res) => {
  const channelId = parseInt(req.params.id);
  const { content, type, media_url, poll, scheduled_at } = req.body;

  // Check if user is owner
  const channel = db.prepare('SELECT owner_id, name, avatar_emoji FROM channels WHERE id = ?').get(channelId);
  if (!channel || channel.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'فقط صاحب القناة يمكنه النشر' });
  }

  const result = db.prepare('INSERT INTO channel_posts (channel_id, content, type, media_url, scheduled_at) VALUES (?, ?, ?, ?, ?)')
    .run(channelId, sanitizeHtml(content), type || 'text', media_url, scheduled_at || null);

  const postId = result.lastInsertRowid;

  // Create poll if type is poll
  if (type === 'poll' && poll && poll.question && poll.options) {
    db.prepare('INSERT INTO channel_polls (post_id, question, options, ends_at) VALUES (?, ?, ?, ?)')
      .run(postId, poll.question, JSON.stringify(poll.options), poll.ends_at || null);
  }

  // Notify all channel members (only for non-scheduled posts)
  if (!scheduled_at) {
    const members = db.prepare('SELECT user_id FROM channel_members WHERE channel_id = ? AND user_id != ?')
      .all(channelId, req.user.id);

    members.forEach(m => {
      db.prepare('INSERT INTO notifications (user_id, type, from_user, content, reference_id) VALUES (?, ?, ?, ?, ?)')
        .run(m.user_id, 'channel_post', req.user.id, `منشور جديد في ${channel.name}`, postId);
      notifyUser(m.user_id, { type: 'notification', notificationType: 'channel_post' });
    });
  }

  res.json({ id: postId });
});

// Like/unlike channel post
app.post('/api/channels/posts/:id/like', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.id);

  try {
    db.prepare('INSERT INTO channel_post_likes (post_id, user_id) VALUES (?, ?)').run(postId, req.user.id);
    res.json({ liked: true });
  } catch (e) {
    db.prepare('DELETE FROM channel_post_likes WHERE post_id = ? AND user_id = ?').run(postId, req.user.id);
    res.json({ liked: false });
  }
});

// Get post comments
app.get('/api/channels/posts/:id/comments', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.id);

  const comments = db.prepare(`
    SELECT c.*, u.display_name, u.avatar_emoji, u.profile_image
    FROM channel_post_comments c
    JOIN users u ON c.user_id = u.id
    WHERE c.post_id = ?
    ORDER BY c.created_at ASC
    LIMIT 50
  `).all(postId);

  res.json(comments);
});

// Add comment to post
app.post('/api/channels/posts/:id/comments', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.id);
  const { content } = req.body;

  if (!content?.trim()) {
    return res.status(400).json({ error: 'المحتوى مطلوب' });
  }

  const result = db.prepare('INSERT INTO channel_post_comments (post_id, user_id, content) VALUES (?, ?, ?)')
    .run(postId, req.user.id, sanitizeHtml(content));

  // Get the post owner and notify them
  const post = db.prepare(`
    SELECT cp.channel_id, c.owner_id, c.name
    FROM channel_posts cp
    JOIN channels c ON cp.channel_id = c.id
    WHERE cp.id = ?
  `).get(postId);

  if (post && post.owner_id !== req.user.id) {
    db.prepare('INSERT INTO notifications (user_id, type, from_user, content, reference_id) VALUES (?, ?, ?, ?, ?)')
      .run(post.owner_id, 'comment', req.user.id, `علق على منشورك في ${post.name}`, postId);
    notifyUser(post.owner_id, { type: 'notification', notificationType: 'comment' });
  }

  const comment = db.prepare(`
    SELECT c.*, u.display_name, u.avatar_emoji, u.profile_image
    FROM channel_post_comments c
    JOIN users u ON c.user_id = u.id
    WHERE c.id = ?
  `).get(result.lastInsertRowid);

  res.json(comment);
});

// Get single post with stats
app.get('/api/channels/posts/:id', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.id);

  const post = db.prepare(`
    SELECT cp.*, c.name as channel_name, c.avatar_emoji as channel_emoji,
           (SELECT COUNT(*) FROM channel_post_likes WHERE post_id = cp.id) as likes_count,
           (SELECT COUNT(*) FROM channel_post_comments WHERE post_id = cp.id) as comments_count,
           (SELECT 1 FROM channel_post_likes WHERE post_id = cp.id AND user_id = ?) as is_liked
    FROM channel_posts cp
    JOIN channels c ON cp.channel_id = c.id
    WHERE cp.id = ?
  `).get(req.user.id, postId);

  if (!post) return res.status(404).json({ error: 'منشور غير موجود' });

  // Get comments
  post.comments = db.prepare(`
    SELECT c.*, u.display_name, u.avatar_emoji, u.profile_image
    FROM channel_post_comments c
    JOIN users u ON c.user_id = u.id
    WHERE c.post_id = ?
    ORDER BY c.created_at ASC
    LIMIT 50
  `).all(postId);

  res.json(post);
});

// ===== CHANNEL IMPROVEMENTS APIs =====

// Update channel settings (owner only)
app.put('/api/channels/:id', authMiddleware, (req, res) => {
  const channelId = parseInt(req.params.id);
  const { description, cover_image, social_links, avatar_emoji } = req.body;

  const channel = db.prepare('SELECT owner_id FROM channels WHERE id = ?').get(channelId);
  if (!channel || channel.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  const updates = [];
  const values = [];

  if (description !== undefined) { updates.push('description = ?'); values.push(description); }
  if (cover_image !== undefined) { updates.push('cover_image = ?'); values.push(cover_image); }
  if (social_links !== undefined) { updates.push('social_links = ?'); values.push(social_links); }
  if (avatar_emoji !== undefined) { updates.push('avatar_emoji = ?'); values.push(avatar_emoji); }

  if (updates.length > 0) {
    values.push(channelId);
    db.prepare(`UPDATE channels SET ${updates.join(', ')} WHERE id = ?`).run(...values);
  }

  res.json({ success: true });
});

// Mute/unmute channel
app.post('/api/channels/:id/mute', authMiddleware, (req, res) => {
  const channelId = parseInt(req.params.id);
  const { mute } = req.body;

  const member = db.prepare('SELECT is_muted FROM channel_members WHERE channel_id = ? AND user_id = ?')
    .get(channelId, req.user.id);

  if (!member) {
    return res.status(400).json({ error: 'لست عضواً في هذه القناة' });
  }

  db.prepare('UPDATE channel_members SET is_muted = ? WHERE channel_id = ? AND user_id = ?')
    .run(mute ? 1 : 0, channelId, req.user.id);

  res.json({ muted: !!mute });
});

// Pin/unpin post (owner only)
app.post('/api/channels/posts/:id/pin', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.id);

  const post = db.prepare(`
    SELECT cp.*, c.owner_id FROM channel_posts cp
    JOIN channels c ON cp.channel_id = c.id
    WHERE cp.id = ?
  `).get(postId);

  if (!post || post.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  // Unpin all other posts in this channel first
  db.prepare('UPDATE channel_posts SET is_pinned = 0 WHERE channel_id = ?').run(post.channel_id);

  // Pin/toggle this post
  const newPinned = post.is_pinned ? 0 : 1;
  db.prepare('UPDATE channel_posts SET is_pinned = ? WHERE id = ?').run(newPinned, postId);

  res.json({ pinned: !!newPinned });
});

// Delete post (owner only)
app.delete('/api/channels/posts/:id', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.id);

  const post = db.prepare(`
    SELECT cp.*, c.owner_id FROM channel_posts cp
    JOIN channels c ON cp.channel_id = c.id
    WHERE cp.id = ?
  `).get(postId);

  if (!post || post.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  // Delete related data
  db.prepare('DELETE FROM channel_post_likes WHERE post_id = ?').run(postId);
  db.prepare('DELETE FROM channel_post_comments WHERE post_id = ?').run(postId);
  db.prepare('DELETE FROM channel_polls WHERE post_id = ?').run(postId);
  db.prepare('DELETE FROM channel_posts WHERE id = ?').run(postId);

  res.json({ success: true });
});

// Edit post (owner only)
app.put('/api/channels/posts/:id', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.id);
  const { content } = req.body;

  const post = db.prepare(`
    SELECT cp.*, c.owner_id FROM channel_posts cp
    JOIN channels c ON cp.channel_id = c.id
    WHERE cp.id = ?
  `).get(postId);

  if (!post || post.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  db.prepare('UPDATE channel_posts SET content = ? WHERE id = ?').run(sanitizeHtml(content), postId);

  res.json({ success: true });
});

// Track post view
app.post('/api/channels/posts/:id/view', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.id);
  db.prepare('UPDATE channel_posts SET views_count = views_count + 1 WHERE id = ?').run(postId);
  res.json({ success: true });
});

// Create poll with post
app.post('/api/channels/:id/poll', authMiddleware, (req, res) => {
  const channelId = parseInt(req.params.id);
  const { question, options, content, ends_at } = req.body;

  const channel = db.prepare('SELECT owner_id, name FROM channels WHERE id = ?').get(channelId);
  if (!channel || channel.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  if (!options || options.length < 2) {
    return res.status(400).json({ error: 'يجب إضافة خيارين على الأقل' });
  }

  // Create post
  const postResult = db.prepare('INSERT INTO channel_posts (channel_id, content, type) VALUES (?, ?, ?)')
    .run(channelId, sanitizeHtml(content || question), 'poll');

  // Create poll
  db.prepare('INSERT INTO channel_polls (post_id, question, options, ends_at) VALUES (?, ?, ?, ?)')
    .run(postResult.lastInsertRowid, question, JSON.stringify(options), ends_at || null);

  res.json({ id: postResult.lastInsertRowid });
});

// Vote on poll
app.post('/api/channels/polls/:postId/vote', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.postId);
  const { optionIndex } = req.body;

  const poll = db.prepare('SELECT * FROM channel_polls WHERE post_id = ?').get(postId);
  if (!poll) {
    return res.status(404).json({ error: 'استطلاع غير موجود' });
  }

  // Check if already voted
  const existingVote = db.prepare('SELECT * FROM channel_poll_votes WHERE poll_id = ? AND user_id = ?')
    .get(poll.id, req.user.id);

  if (existingVote) {
    // Change vote
    db.prepare('UPDATE channel_poll_votes SET option_index = ? WHERE poll_id = ? AND user_id = ?')
      .run(optionIndex, poll.id, req.user.id);
  } else {
    db.prepare('INSERT INTO channel_poll_votes (poll_id, user_id, option_index) VALUES (?, ?, ?)')
      .run(poll.id, req.user.id, optionIndex);
  }

  // Get updated results
  const votes = db.prepare('SELECT option_index, COUNT(*) as count FROM channel_poll_votes WHERE poll_id = ? GROUP BY option_index')
    .all(poll.id);
  const totalVotes = votes.reduce((sum, v) => sum + v.count, 0);

  res.json({ votes, totalVotes, userVote: optionIndex });
});

// Get poll results
app.get('/api/channels/polls/:postId', authMiddleware, (req, res) => {
  const postId = parseInt(req.params.postId);

  const poll = db.prepare('SELECT * FROM channel_polls WHERE post_id = ?').get(postId);
  if (!poll) {
    return res.status(404).json({ error: 'استطلاع غير موجود' });
  }

  const votes = db.prepare('SELECT option_index, COUNT(*) as count FROM channel_poll_votes WHERE poll_id = ? GROUP BY option_index')
    .all(poll.id);
  const totalVotes = votes.reduce((sum, v) => sum + v.count, 0);

  const userVote = db.prepare('SELECT option_index FROM channel_poll_votes WHERE poll_id = ? AND user_id = ?')
    .get(poll.id, req.user.id);

  res.json({
    ...poll,
    options: JSON.parse(poll.options),
    votes,
    totalVotes,
    userVote: userVote?.option_index
  });
});

// Channel statistics (owner only)
app.get('/api/channels/:id/stats', authMiddleware, (req, res) => {
  const channelId = parseInt(req.params.id);

  const channel = db.prepare('SELECT owner_id FROM channels WHERE id = ?').get(channelId);
  if (!channel || channel.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  const stats = {
    totalPosts: db.prepare('SELECT COUNT(*) as count FROM channel_posts WHERE channel_id = ?').get(channelId).count,
    totalViews: db.prepare('SELECT SUM(views_count) as total FROM channel_posts WHERE channel_id = ?').get(channelId).total || 0,
    totalLikes: db.prepare(`
      SELECT COUNT(*) as count FROM channel_post_likes cpl
      JOIN channel_posts cp ON cpl.post_id = cp.id
      WHERE cp.channel_id = ?
    `).get(channelId).count,
    totalComments: db.prepare(`
      SELECT COUNT(*) as count FROM channel_post_comments cpc
      JOIN channel_posts cp ON cpc.post_id = cp.id
      WHERE cp.channel_id = ?
    `).get(channelId).count,
    topPost: db.prepare(`
      SELECT cp.id, cp.content,
             (SELECT COUNT(*) FROM channel_post_likes WHERE post_id = cp.id) as likes,
             cp.views_count as views
      FROM channel_posts cp
      WHERE cp.channel_id = ?
      ORDER BY likes DESC, views DESC
      LIMIT 1
    `).get(channelId)
  };

  res.json(stats);
});

// Schedule a post
app.post('/api/channels/:id/schedule', authMiddleware, (req, res) => {
  const channelId = parseInt(req.params.id);
  const { content, type, media_url, scheduled_at } = req.body;

  const channel = db.prepare('SELECT owner_id FROM channels WHERE id = ?').get(channelId);
  if (!channel || channel.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  if (!scheduled_at) {
    return res.status(400).json({ error: 'يجب تحديد وقت النشر' });
  }

  const result = db.prepare('INSERT INTO channel_posts (channel_id, content, type, media_url, scheduled_at) VALUES (?, ?, ?, ?, ?)')
    .run(channelId, sanitizeHtml(content), type || 'text', media_url, scheduled_at);

  res.json({ id: result.lastInsertRowid, scheduled: true });
});

// Get scheduled posts
app.get('/api/channels/:id/scheduled', authMiddleware, (req, res) => {
  const channelId = parseInt(req.params.id);

  const channel = db.prepare('SELECT owner_id FROM channels WHERE id = ?').get(channelId);
  if (!channel || channel.owner_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  const posts = db.prepare(`
    SELECT * FROM channel_posts
    WHERE channel_id = ? AND scheduled_at IS NOT NULL AND scheduled_at > datetime('now')
    ORDER BY scheduled_at ASC
  `).all(channelId);

  res.json(posts);
});

// ===== STORIES =====
app.get('/api/stories', authMiddleware, (req, res) => {
  const stories = db.prepare(`
    SELECT s.*, u.username, u.display_name, u.avatar_emoji
    FROM stories s
    JOIN users u ON s.user_id = u.id
    WHERE s.expires_at > datetime('now')
    ORDER BY s.created_at DESC
  `).all();

  const grouped = {};
  stories.forEach(s => {
    if (!grouped[s.user_id]) {
      grouped[s.user_id] = {
        user_id: s.user_id,
        username: s.username,
        display_name: s.display_name,
        avatar_emoji: s.avatar_emoji,
        stories: []
      };
    }
    grouped[s.user_id].stories.push(s);
  });

  res.json(Object.values(grouped));
});

app.post('/api/stories', authMiddleware, (req, res) => {
  const { content, type, media_url } = req.body;
  const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  const result = db.prepare('INSERT INTO stories (user_id, content, type, media_url, expires_at) VALUES (?, ?, ?, ?, ?)')
    .run(req.user.id, content || '', type || 'text', media_url || null, expires_at);

  res.json({ id: result.lastInsertRowid });
});

// View story
app.post('/api/stories/:id/view', authMiddleware, (req, res) => {
  const storyId = parseInt(req.params.id);

  try {
    db.prepare('INSERT INTO story_views (story_id, user_id) VALUES (?, ?)').run(storyId, req.user.id);
    db.prepare('UPDATE stories SET views = views + 1 WHERE id = ?').run(storyId);
  } catch (e) {
    // Already viewed
  }

  res.json({ success: true });
});

// Get story viewers (only for story owner)
app.get('/api/stories/:id/viewers', authMiddleware, (req, res) => {
  const storyId = parseInt(req.params.id);

  const story = db.prepare('SELECT * FROM stories WHERE id = ?').get(storyId);
  if (!story) return res.status(404).json({ error: 'قصة غير موجودة' });
  if (story.user_id !== req.user.id) return res.status(403).json({ error: 'لا يمكنك رؤية المشاهدين' });

  const viewers = db.prepare(`
    SELECT u.id, u.username, u.display_name, u.avatar_emoji, u.profile_image, sv.viewed_at
    FROM story_views sv
    JOIN users u ON sv.user_id = u.id
    WHERE sv.story_id = ?
    ORDER BY sv.viewed_at DESC
  `).all(storyId);

  res.json(viewers);
});

// ===== VIDEOS =====
app.get('/api/videos', authMiddleware, (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;

  const videos = db.prepare(`
    SELECT v.*, u.username, u.display_name, u.avatar_emoji,
           (SELECT 1 FROM video_likes WHERE video_id = v.id AND user_id = ?) as is_liked
    FROM videos v
    JOIN users u ON v.user_id = u.id
    ORDER BY v.created_at DESC
    LIMIT ? OFFSET ?
  `).all(req.user.id, parseInt(limit), offset);

  res.json(videos);
});

// Get bookmarked videos (must be before /api/videos/:id)
app.get('/api/videos/bookmarks', authMiddleware, (req, res) => {
  const videos = db.prepare(`
    SELECT v.*, u.username, u.display_name, u.avatar_emoji
    FROM video_bookmarks b
    JOIN videos v ON b.video_id = v.id
    JOIN users u ON v.user_id = u.id
    WHERE b.user_id = ?
    ORDER BY b.created_at DESC
  `).all(req.user.id);
  res.json(videos);
});

app.get('/api/videos/:id', authMiddleware, (req, res) => {
  const video = db.prepare(`
    SELECT v.*, u.username, u.display_name, u.avatar_emoji,
           (SELECT 1 FROM video_likes WHERE video_id = v.id AND user_id = ?) as is_liked
    FROM videos v
    JOIN users u ON v.user_id = u.id
    WHERE v.id = ?
  `).get(req.user.id, req.params.id);

  if (!video) return res.status(404).json({ error: 'فيديو غير موجود' });

  // Increment views
  db.prepare('UPDATE videos SET views = views + 1 WHERE id = ?').run(req.params.id);

  res.json(video);
});

app.post('/api/videos', authMiddleware, upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]), (req, res) => {
  const { title, description } = req.body;
  const videoFile = req.files?.video?.[0];
  const thumbnailFile = req.files?.thumbnail?.[0];

  if (!videoFile) return res.status(400).json({ error: 'لا يوجد فيديو' });

  const thumbnail = thumbnailFile ? `/uploads/${thumbnailFile.filename}` : '🎬';

  const result = db.prepare('INSERT INTO videos (user_id, title, description, filename, thumbnail) VALUES (?, ?, ?, ?, ?)')
    .run(req.user.id, sanitizeHtml(title), sanitizeHtml(description), videoFile.filename, thumbnail);

  res.json({ id: result.lastInsertRowid, filename: videoFile.filename });
});

app.post('/api/videos/:id/like', authMiddleware, (req, res) => {
  const videoId = parseInt(req.params.id);

  try {
    db.prepare('INSERT INTO video_likes (video_id, user_id) VALUES (?, ?)').run(videoId, req.user.id);
    db.prepare('UPDATE videos SET likes = likes + 1 WHERE id = ?').run(videoId);

    // Notify video owner
    const video = db.prepare('SELECT user_id FROM videos WHERE id = ?').get(videoId);
    if (video && video.user_id !== req.user.id) {
      db.prepare('INSERT INTO notifications (user_id, type, from_user, content, reference_id) VALUES (?, ?, ?, ?, ?)')
        .run(video.user_id, 'like', req.user.id, 'أعجب بفيديوهاتك', videoId);
      notifyUser(video.user_id, { type: 'notification', notificationType: 'like', from_user: req.user.id });
    }

    res.json({ liked: true });
  } catch (e) {
    db.prepare('DELETE FROM video_likes WHERE video_id = ? AND user_id = ?').run(videoId, req.user.id);
    db.prepare('UPDATE videos SET likes = MAX(0, likes - 1) WHERE id = ?').run(videoId);
    res.json({ liked: false });
  }
});

// Video comments
app.get('/api/videos/:id/comments', authMiddleware, (req, res) => {
  const videoId = parseInt(req.params.id);
  const comments = db.prepare(`
    SELECT c.*, u.username, u.display_name, u.avatar_emoji, u.profile_image
    FROM video_comments c
    JOIN users u ON c.user_id = u.id
    WHERE c.video_id = ?
    ORDER BY c.created_at DESC
  `).all(videoId);
  res.json(comments);
});

app.post('/api/videos/:id/comments', authMiddleware, (req, res) => {
  const { content } = req.body;
  const videoId = parseInt(req.params.id);

  const result = db.prepare('INSERT INTO video_comments (video_id, user_id, content) VALUES (?, ?, ?)')
    .run(videoId, req.user.id, sanitizeHtml(content));

  // Notify video owner
  const video = db.prepare('SELECT user_id FROM videos WHERE id = ?').get(videoId);
  if (video && video.user_id !== req.user.id) {
    db.prepare('INSERT INTO notifications (user_id, type, from_user, content, reference_id) VALUES (?, ?, ?, ?, ?)')
      .run(video.user_id, 'comment', req.user.id, 'علق على فيديوك', videoId);
    notifyUser(video.user_id, { type: 'notification', notificationType: 'comment', from_user: req.user.id });
  }

  const comment = db.prepare(`
    SELECT c.*, u.username, u.display_name, u.avatar_emoji, u.profile_image
    FROM video_comments c
    JOIN users u ON c.user_id = u.id
    WHERE c.id = ?
  `).get(result.lastInsertRowid);

  res.json(comment);
});

app.delete('/api/videos/comments/:id', authMiddleware, (req, res) => {
  const commentId = parseInt(req.params.id);
  const comment = db.prepare('SELECT * FROM video_comments WHERE id = ?').get(commentId);

  if (!comment) return res.status(404).json({ error: 'تعليق غير موجود' });
  if (comment.user_id !== req.user.id) return res.status(403).json({ error: 'لا يمكنك حذف هذا التعليق' });

  db.prepare('DELETE FROM video_comments WHERE id = ?').run(commentId);
  res.json({ success: true });
});

// Bookmark video
app.post('/api/videos/:id/bookmark', authMiddleware, (req, res) => {
  const videoId = parseInt(req.params.id);

  try {
    db.prepare('INSERT INTO video_bookmarks (video_id, user_id) VALUES (?, ?)').run(videoId, req.user.id);
    res.json({ bookmarked: true });
  } catch (e) {
    db.prepare('DELETE FROM video_bookmarks WHERE video_id = ? AND user_id = ?').run(videoId, req.user.id);
    res.json({ bookmarked: false });
  }
});

// ===== NOTIFICATIONS =====
app.get('/api/notifications', authMiddleware, (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;

  const notifications = db.prepare(`
    SELECT n.*, u.display_name as from_name, u.avatar_emoji as from_emoji
    FROM notifications n
    LEFT JOIN users u ON n.from_user = u.id
    WHERE n.user_id = ?
    ORDER BY n.created_at DESC
    LIMIT ? OFFSET ?
  `).all(req.user.id, parseInt(limit), offset);

  const unreadCount = db.prepare('SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = 0').get(req.user.id);

  res.json({ notifications, unreadCount: unreadCount.count });
});

app.post('/api/notifications/read', authMiddleware, (req, res) => {
  db.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?').run(req.user.id);
  res.json({ success: true });
});

// ===== LINK PREVIEW =====
app.get('/api/link-preview', authMiddleware, async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).json({ error: 'URL مطلوب' });

  // Check cache
  const cached = db.prepare('SELECT * FROM link_previews WHERE url = ? AND cached_at > datetime("now", "-1 hour")').get(url);
  if (cached) return res.json(cached);

  try {
    const https = require('https');
    const http = require('http');
    const protocol = url.startsWith('https') ? https : http;

    const fetchPromise = new Promise((resolve, reject) => {
      const request = protocol.get(url, { timeout: 5000 }, (response) => {
        let data = '';
        response.on('data', chunk => data += chunk);
        response.on('end', () => resolve(data));
      });
      request.on('error', reject);
      request.on('timeout', () => { request.destroy(); reject(new Error('Timeout')); });
    });

    const html = await fetchPromise;

    // Parse Open Graph tags
    const getMetaContent = (property) => {
      const match = html.match(new RegExp(`<meta[^>]*property=["']${property}["'][^>]*content=["']([^"']*)["']`, 'i'))
        || html.match(new RegExp(`<meta[^>]*content=["']([^"']*)["'][^>]*property=["']${property}["']`, 'i'));
      return match ? match[1] : null;
    };

    const title = getMetaContent('og:title') || html.match(/<title>([^<]*)<\/title>/i)?.[1] || '';
    const description = getMetaContent('og:description') || getMetaContent('description') || '';
    const image = getMetaContent('og:image') || '';

    const preview = { url, title: sanitizeHtml(title), description: sanitizeHtml(description), image };

    // Cache result
    db.prepare('INSERT OR REPLACE INTO link_previews (url, title, description, image, cached_at) VALUES (?, ?, ?, ?, datetime("now"))')
      .run(url, preview.title, preview.description, preview.image);

    res.json(preview);
  } catch (e) {
    res.json({ url, title: '', description: '', image: '' });
  }
});

// ===== UPLOAD =====
app.post('/api/upload', authMiddleware, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'لا يوجد ملف' });
  res.json({ filename: req.file.filename, url: `/uploads/${req.file.filename}` });
});

// ===== FEED (Home) =====
app.get('/api/feed', authMiddleware, (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;

  // Get videos from followed users
  const videos = db.prepare(`
    SELECT v.*, u.username, u.display_name, u.avatar_emoji,
           (SELECT 1 FROM video_likes WHERE video_id = v.id AND user_id = ?) as is_liked
    FROM videos v
    JOIN users u ON v.user_id = u.id
    WHERE v.user_id IN (SELECT following_id FROM follows WHERE follower_id = ?)
       OR v.user_id = ?
    ORDER BY v.created_at DESC
    LIMIT ? OFFSET ?
  `).all(req.user.id, req.user.id, req.user.id, parseInt(limit), offset);

  // Get channel posts from joined channels
  const channelPosts = db.prepare(`
    SELECT cp.*, c.name as channel_name, c.avatar_emoji as channel_emoji
    FROM channel_posts cp
    JOIN channels c ON cp.channel_id = c.id
    JOIN channel_members cm ON c.id = cm.channel_id
    WHERE cm.user_id = ?
    ORDER BY cp.created_at DESC
    LIMIT ? OFFSET ?
  `).all(req.user.id, parseInt(limit), offset);

  res.json({ videos, channelPosts });
});

// ===== POSTS APIs (2026-03-11) =====

// Get posts by user
app.get('/api/posts', authMiddleware, (req, res) => {
  const { user_id, page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;

  const userId = user_id || req.user.id;

  const posts = db.prepare(`
    SELECT p.*,
           (SELECT COUNT(*) FROM post_likes WHERE post_id = p.id) as likes,
           (SELECT 1 FROM post_likes WHERE post_id = p.id AND user_id = ?) as isLiked
    FROM posts p
    WHERE p.user_id = ?
    ORDER BY p.created_at DESC
    LIMIT ? OFFSET ?
  `).all(req.user.id, userId, parseInt(limit), offset);

  res.json(posts);
});

// Create post
app.post('/api/posts', authMiddleware, (req, res) => {
  const { type, media_url, caption } = req.body;

  if (!media_url) {
    return res.status(400).json({ error: 'media_url مطلوب' });
  }

  const result = db.prepare(`
    INSERT INTO posts (user_id, type, media_url, caption)
    VALUES (?, ?, ?, ?)
  `).run(req.user.id, type || 'image', media_url, caption || '');

  res.json({ id: result.lastInsertRowid, success: true });
});

// Delete post
app.delete('/api/posts/:id', authMiddleware, (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);

  if (!post) {
    return res.status(404).json({ error: 'المنشور غير موجود' });
  }

  if (post.user_id !== req.user.id) {
    return res.status(403).json({ error: 'غير مصرح' });
  }

  db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Like/unlike post
app.post('/api/posts/:id/like', authMiddleware, (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  const existing = db.prepare('SELECT 1 FROM post_likes WHERE post_id = ? AND user_id = ?').get(postId, userId);

  if (existing) {
    db.prepare('DELETE FROM post_likes WHERE post_id = ? AND user_id = ?').run(postId, userId);
  } else {
    db.prepare('INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)').run(postId, userId);
  }

  const likes = db.prepare('SELECT COUNT(*) as count FROM post_likes WHERE post_id = ?').get(postId).count;

  res.json({ liked: !existing, likes });
});

// Get post comments
app.get('/api/posts/:id/comments', authMiddleware, (req, res) => {
  const comments = db.prepare(`
    SELECT c.*, u.username, u.display_name, u.avatar_emoji, u.profile_image
    FROM post_comments c
    JOIN users u ON c.user_id = u.id
    WHERE c.post_id = ?
    ORDER BY c.created_at ASC
  `).all(req.params.id);

  res.json(comments);
});

// Add post comment
app.post('/api/posts/:id/comments', authMiddleware, (req, res) => {
  const { content } = req.body;

  if (!content?.trim()) {
    return res.status(400).json({ error: 'المحتوى مطلوب' });
  }

  const result = db.prepare(`
    INSERT INTO post_comments (post_id, user_id, content)
    VALUES (?, ?, ?)
  `).run(req.params.id, req.user.id, content.trim());

  // Get post owner for notification
  const post = db.prepare('SELECT user_id FROM posts WHERE id = ?').get(req.params.id);
  if (post && post.user_id !== req.user.id) {
    db.prepare(`
      INSERT INTO notifications (user_id, type, from_user, content, reference_id)
      VALUES (?, 'comment', ?, ?, ?)
    `).run(post.user_id, req.user.id, 'علق على منشورك', req.params.id);
  }

  res.json({ id: result.lastInsertRowid, success: true });
});

// ===== PROFILE API =====

// Get profile by username
app.get('/api/profile/:username', authMiddleware, (req, res) => {
  const user = db.prepare(`
    SELECT id, username, display_name, avatar_emoji, profile_image, cover_image, bio, website, created_at,
           (SELECT COUNT(*) FROM follows WHERE following_id = users.id) as followers_count,
           (SELECT COUNT(*) FROM follows WHERE follower_id = users.id) as following_count,
           (SELECT COUNT(*) FROM videos WHERE user_id = users.id) + (SELECT COUNT(*) FROM posts WHERE user_id = users.id) as posts_count
    FROM users WHERE username = ?
  `).get(req.params.username);

  if (!user) {
    return res.status(404).json({ error: 'المستخدم غير موجود' });
  }

  // Check if following
  const isFollowing = db.prepare('SELECT 1 FROM follows WHERE follower_id = ? AND following_id = ?').get(req.user.id, user.id);
  user.isFollowing = !!isFollowing;

  res.json(user);
});

// Profile URL redirect (/@username)
app.get('/@:username', (req, res) => {
  res.redirect(`/profile.html?username=${req.params.username}`);
});

// ===== WEBSOCKET =====
const clients = new Map();

wss.on('connection', (ws, req) => {
  ws.isAlive = true;
  ws.on('pong', () => ws.isAlive = true);

  ws.on('message', (data) => {
    try {
      const msg = JSON.parse(data);

      if (msg.type === 'auth') {
        const decoded = jwt.verify(msg.token, JWT_SECRET);
        ws.userId = decoded.id;
        clients.set(decoded.id, ws);
        ws.send(JSON.stringify({ type: 'auth_success' }));
      }

      if (msg.type === 'join_room') {
        ws.currentRoom = msg.room_id;
      }

      if (msg.type === 'typing') {
        broadcastToRoom(msg.room_id, { type: 'typing', user_id: ws.userId, room_id: msg.room_id }, ws);
      }

      if (msg.type === 'stop_typing') {
        broadcastToRoom(msg.room_id, { type: 'stop_typing', user_id: ws.userId, room_id: msg.room_id }, ws);
      }

    } catch (e) {
      console.error('WS error:', e.message);
    }
  });

  ws.on('close', () => {
    if (ws.userId) clients.delete(ws.userId);
  });
});

function broadcastToRoom(roomId, data, exclude = null) {
  const members = db.prepare('SELECT user_id FROM room_members WHERE room_id = ?').all(roomId);

  members.forEach(m => {
    const client = clients.get(m.user_id);
    if (client && client !== exclude && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

function notifyUser(userId, data) {
  const client = clients.get(userId);
  if (client && client.readyState === WebSocket.OPEN) {
    client.send(JSON.stringify(data));
  }
}

// Heartbeat
setInterval(() => {
  wss.clients.forEach(ws => {
    if (!ws.isAlive) return ws.terminate();
    ws.isAlive = false;
    ws.ping();
  });
}, 30000);

// Cleanup expired messages (every hour)
setInterval(() => {
  db.prepare("DELETE FROM messages WHERE expires_at IS NOT NULL AND expires_at < datetime('now')").run();
  db.prepare("DELETE FROM stories WHERE expires_at < datetime('now')").run();
}, 3600000);

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Sirr server running on port ${PORT}`);
});
