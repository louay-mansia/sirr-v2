# البرومبت الأول: إعداد السيرفر والمستخدم الجديد + نسخ المشروع
# ═══════════════════════════════════════════════════════════════
# أرسل هذا أولاً لـ Claude Code
# ═══════════════════════════════════════════════════════════════

أنا مطور جديد في مشروع Sirr. قبل أي تعديل، نفّذ الخطوات التالية بالترتيب:

## المهمة 1: إنشاء مستخدم جديد

```bash
# أنشئ مستخدم osapro مع صلاحيات sudo
sudo adduser osapro --gecos "" --disabled-password
echo "osapro:OsaPro2026!" | sudo chpasswd
sudo usermod -aG sudo osapro

# أنشئ مجلد المشروع
sudo mkdir -p /home/osapro/sirr-nextjs
sudo chown -R osapro:osapro /home/osapro/sirr-nextjs
```

## المهمة 2: نسخ المشروع الحالي كنسخة احتياطية

```bash
# انسخ المشروع القديم كاملاً كـ backup
sudo cp -r /home/sirr-v2 /home/osapro/sirr-backup
sudo chown -R osapro:osapro /home/osapro/sirr-backup

# انسخ قاعدة البيانات أيضاً
sudo cp /home/sirr-v2/*.db /home/osapro/sirr-backup/ 2>/dev/null || true
```

## المهمة 3: تثبيت المتطلبات لـ Next.js

```bash
# تأكد من وجود Node.js 18+ 
node -v

# إذا الإصدار أقل من 18، ثبّت الإصدار الجديد
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# تأكد من PM2
sudo npm install -g pm2

# انتقل لمجلد المشروع الجديد
cd /home/osapro/sirr-nextjs
```

## المهمة 4: اقرأ كود المشروع الحالي بالكامل

قبل التحويل، اقرأ كل ملفات المشروع الحالي:
```bash
# اقرأ server.js
cat /home/sirr-v2/server.js

# اقرأ كل ملفات HTML
find /home/sirr-v2/public -name "*.html" -exec echo "=== {} ===" \; -exec cat {} \;

# اقرأ كل ملفات JS
find /home/sirr-v2/public -name "*.js" -exec echo "=== {} ===" \; -exec cat {} \;

# اقرأ كل ملفات CSS
find /home/sirr-v2/public -name "*.css" -exec echo "=== {} ===" \; -exec cat {} \;

# اقرأ package.json
cat /home/sirr-v2/package.json

# اقرأ هيكل الملفات
find /home/sirr-v2 -not -path "*/node_modules/*" -not -path "*/.git/*" | head -100

# اقرأ قاعدة البيانات (الجداول)
sqlite3 /home/sirr-v2/*.db ".tables" 2>/dev/null || true
sqlite3 /home/sirr-v2/*.db ".schema" 2>/dev/null || true
```

اعطني ملخص كامل عن:
1. كل الملفات الموجودة
2. كل الـ API endpoints
3. كل جداول قاعدة البيانات وأعمدتها
4. كل المميزات المبرمجة حالياً
5. أي مشاكل أو أخطاء تلاحظها في الكود الحالي

⚠️ لا تبدأ بالتحويل الآن — فقط اقرأ وأعطني التقرير الكامل.


# البرومبت الثاني: تحويل المشروع كاملاً إلى TypeScript + Next.js
# ═══════════════════════════════════════════════════════════════
# أرسل هذا بعد انتهاء البرومبت الأول والحصول على تقرير الكود
# ═══════════════════════════════════════════════════════════════

الآن حوّل مشروع Sirr بالكامل إلى TypeScript + Next.js مع الحفاظ على كل ميزة موجودة حالياً بدون نقصان أي شيء.

## التقنيات الجديدة (Tech Stack)

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + CSS Modules للتخصيص
- **Database:** SQLite مع better-sqlite3 (نفس قاعدة البيانات الحالية)
- **Auth:** JWT مع HTTP-only cookies (أفضل أمنياً من localStorage)
- **Real-time:** WebSocket مع custom server
- **State Management:** React Context + useReducer
- **Font:** Tajawal من Google Fonts
- **Icons:** Lucide React
- **Process Manager:** PM2

## هيكل المشروع المطلوب

```
/home/osapro/sirr-nextjs/
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── server.ts                    # Custom server (WebSocket + Next.js)
├── ecosystem.config.js          # PM2 config
├── .env.local                   # Environment variables
├── prisma/ أو db/
│   ├── schema.ts               # Database schema & initialization
│   └── index.ts                # Database connection singleton
├── lib/
│   ├── auth.ts                 # JWT utilities
│   ├── websocket.ts            # WebSocket server logic
│   ├── validators.ts           # Input validation (zod)
│   ├── security.ts             # XSS protection, rate limiting
│   └── utils.ts                # Helper functions
├── types/
│   └── index.ts                # All TypeScript interfaces & types
├── contexts/
│   ├── AuthContext.tsx          # Authentication state
│   ├── WebSocketContext.tsx     # WebSocket connection state
│   ├── ThemeContext.tsx         # Dark/Light mode
│   └── SettingsContext.tsx      # User settings state
├── components/
│   ├── ui/                     # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Avatar.tsx
│   │   ├── Modal.tsx
│   │   ├── Toggle.tsx
│   │   ├── Skeleton.tsx
│   │   └── BottomNav.tsx
│   ├── chat/
│   │   ├── ChatBubble.tsx      # فقاعة الرسالة
│   │   ├── ChatInput.tsx       # حقل الكتابة + إرسال
│   │   ├── ChatHeader.tsx      # رأس المحادثة
│   │   ├── ChatList.tsx        # قائمة المحادثات
│   │   ├── ChatItem.tsx        # عنصر محادثة واحد
│   │   ├── MessageReaction.tsx # ردود الفعل
│   │   ├── TypingIndicator.tsx # مؤشر الكتابة
│   │   ├── VoiceMessage.tsx    # رسالة صوتية
│   │   ├── MediaMessage.tsx    # رسالة وسائط
│   │   └── LinkPreview.tsx     # معاينة الروابط
│   ├── channel/
│   │   ├── ChannelList.tsx
│   │   ├── ChannelView.tsx
│   │   └── ChannelPost.tsx
│   └── settings/               # (سيتم بناؤها في البرومبت الثالث)
│       └── SettingsLayout.tsx
├── app/
│   ├── layout.tsx              # Root layout (RTL, fonts, providers)
│   ├── page.tsx                # Redirect to login or home
│   ├── globals.css
│   ├── login/
│   │   └── page.tsx            # صفحة تسجيل الدخول
│   ├── (main)/                 # Group layout مع BottomNav
│   │   ├── layout.tsx          # Layout مع النافبار السفلي
│   │   ├── home/
│   │   │   └── page.tsx        # الصفحة الرئيسية
│   │   ├── messages/
│   │   │   └── page.tsx        # قائمة المحادثات
│   │   ├── explore/
│   │   │   └── page.tsx        # صفحة الاستكشاف
│   │   ├── profile/
│   │   │   └── page.tsx        # الملف الشخصي
│   │   └── settings/
│   │       └── page.tsx        # الإعدادات (سيتم تفصيلها لاحقاً)
│   ├── chat/
│   │   └── [userId]/
│   │       └── page.tsx        # صفحة الدردشة مع مستخدم
│   ├── channel/
│   │   └── [channelId]/
│   │       └── page.tsx        # صفحة القناة
│   └── api/
│       ├── auth/
│       │   ├── login/route.ts
│       │   ├── register/route.ts
│       │   ├── logout/route.ts
│       │   └── me/route.ts
│       ├── users/
│       │   ├── route.ts        # Search users
│       │   └── [id]/route.ts   # Get user profile
│       ├── messages/
│       │   ├── route.ts        # Get/Send messages
│       │   └── [chatId]/route.ts
│       ├── channels/
│       │   ├── route.ts        # List/Create channels
│       │   └── [id]/
│       │       ├── route.ts
│       │       └── posts/route.ts
│       ├── upload/
│       │   └── route.ts        # File upload
│       └── notifications/
│           └── route.ts        # Web Push
├── public/
│   ├── manifest.json           # PWA manifest
│   ├── sw.js                   # Service Worker
│   └── uploads/                # Uploaded files
└── middleware.ts                # Auth middleware (protect routes)
```

## قاعدة البيانات — أضف هذه الجداول والأعمدة الجديدة

حافظ على البيانات الموجودة! لا تحذف أي جدول — فقط أضف الجديد وعدّل الحالي:

```sql
-- جدول المستخدمين (حدّث الحالي)
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    display_name TEXT,
    password_hash TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    avatar TEXT DEFAULT NULL,
    bio TEXT DEFAULT '',
    is_online BOOLEAN DEFAULT 0,
    hide_online_status BOOLEAN DEFAULT 0,
    is_private_account BOOLEAN DEFAULT 0,
    two_factor_enabled BOOLEAN DEFAULT 0,
    two_factor_secret TEXT,
    theme TEXT DEFAULT 'dark',
    language TEXT DEFAULT 'ar',
    notifications_enabled BOOLEAN DEFAULT 1,
    notification_sound BOOLEAN DEFAULT 1,
    notification_vibrate BOOLEAN DEFAULT 1,
    notification_preview BOOLEAN DEFAULT 1,
    auto_play_media BOOLEAN DEFAULT 1,
    data_saver BOOLEAN DEFAULT 0,
    last_seen DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- جدول الرسائل (حدّث الحالي)
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    from_user INTEGER NOT NULL,
    to_user INTEGER NOT NULL,
    content TEXT,
    message_type TEXT DEFAULT 'text',
    media_url TEXT,
    media_type TEXT,
    reply_to INTEGER,
    is_read BOOLEAN DEFAULT 0,
    is_disappearing BOOLEAN DEFAULT 0,
    disappear_at DATETIME,
    reactions TEXT DEFAULT '{}',
    link_preview TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (from_user) REFERENCES users(id),
    FOREIGN KEY (to_user) REFERENCES users(id)
);

-- جدول القنوات
CREATE TABLE IF NOT EXISTS channels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    avatar TEXT,
    owner_id INTEGER NOT NULL,
    is_public BOOLEAN DEFAULT 1,
    subscribers_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id)
);

-- جدول منشورات القنوات
CREATE TABLE IF NOT EXISTS channel_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    channel_id INTEGER NOT NULL,
    author_id INTEGER NOT NULL,
    content TEXT,
    media_url TEXT,
    media_type TEXT,
    views_count INTEGER DEFAULT 0,
    reactions TEXT DEFAULT '{}',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (channel_id) REFERENCES channels(id),
    FOREIGN KEY (author_id) REFERENCES users(id)
);

-- جدول اشتراكات القنوات
CREATE TABLE IF NOT EXISTS channel_subscribers (
    channel_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (channel_id, user_id)
);

-- جدول طلبات المتابعة (للحسابات الخاصة)
CREATE TABLE IF NOT EXISTS follow_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    from_user INTEGER NOT NULL,
    to_user INTEGER NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (from_user) REFERENCES users(id),
    FOREIGN KEY (to_user) REFERENCES users(id)
);

-- جدول جهات الاتصال/المتابعين
CREATE TABLE IF NOT EXISTS contacts (
    user_id INTEGER NOT NULL,
    contact_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, contact_id)
);

-- جدول الأجهزة للإشعارات
CREATE TABLE IF NOT EXISTS push_subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    endpoint TEXT NOT NULL,
    keys TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- جدول الجلسات النشطة
CREATE TABLE IF NOT EXISTS active_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL,
    device_info TEXT,
    ip_address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## التصميم المطلوب

### الألوان (Dark Theme — الافتراضي)
```
--bg-primary: #0F1923        (خلفية رئيسية)
--bg-secondary: #17212B      (خلفية ثانوية)
--bg-tertiary: #1E2C3A       (خلفية ثالثية)
--accent: #2B5278            (اللون الرئيسي — أزرق تيليغرام)
--accent-light: #3A6A9B
--text-primary: #FFFFFF
--text-secondary: #8696A0
--bubble-sent: #2B5278       (فقاعة المرسل)
--bubble-received: #1E2C3A   (فقاعة المستقبل)
--border: #2A3942
--danger: #E74C3C
--success: #2ECC71
--warning: #F39C12
```

### الألوان (Light Theme)
```
--bg-primary: #FFFFFF
--bg-secondary: #F0F2F5
--bg-tertiary: #E9EDEF
--accent: #0088CC
--text-primary: #111B21
--text-secondary: #667781
--bubble-sent: #D9FDD3
--bubble-received: #FFFFFF
--border: #E9EDEF
```

### القواعد العامة
- **RTL أولاً** — كل النصوص والتخطيط من اليمين لليسار
- **خط Tajawal** لكل النصوص العربية
- **Responsive** — يعمل على كل الشاشات (خصوصاً Samsung Galaxy)
- **Bottom Navigation** بـ 5 تبويبات: الرئيسية / الرسائل / الاستكشاف / الملف الشخصي / الإعدادات
- **Smooth animations** — transitions ناعمة بين الصفحات
- **Skeleton loading** — تحميل هيكلي لكل الصفحات

## الأمان (مهم جداً)
- **XSS Protection:** sanitize كل المدخلات
- **CSRF Protection:** tokens على كل الطلبات
- **Rate Limiting:** حد أقصى 100 طلب/دقيقة لكل مستخدم
- **Input Validation:** zod لكل المدخلات
- **JWT في HTTP-only cookies** — ليس localStorage
- **Password Hashing:** bcrypt مع 12 rounds
- **File Upload:** تحقق من نوع وحجم الملفات (max 10MB)
- **SQL Injection:** استخدم prepared statements دائماً

## Custom Server (لدعم WebSocket مع Next.js)

أنشئ `server.ts` يجمع Next.js + WebSocket:
```typescript
// server.ts — يجب أن يعمل مع PM2
import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { WebSocketServer } from 'ws';
import { setupWebSocket } from './lib/websocket';

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();
const PORT = parseInt(process.env.PORT || '3000');

app.prepare().then(() => {
    const server = createServer((req, res) => {
        const parsedUrl = parse(req.url!, true);
        handle(req, res, parsedUrl);
    });

    const wss = new WebSocketServer({ server });
    setupWebSocket(wss);

    server.listen(PORT, () => {
        console.log(`> Sirr running on http://localhost:${PORT}`);
    });
});
```

## المميزات التي يجب نقلها حرفياً (كلها!)

1. ✅ تسجيل دخول باسم المستخدم + كلمة مرور (إنشاء حساب تلقائي إذا جديد)
2. ✅ مراسلة فورية عبر WebSocket (بدون تحديث الصفحة)
3. ✅ مشاركة وسائط (صور، فيديو، صوت، ملفات)
4. ✅ دعم PWA (تثبيت كتطبيق على الجهاز)
5. ✅ إشعارات Web Push
6. ✅ وضع داكن/فاتح (مع حفظ التفضيل)
7. ✅ ترتيب المحادثات حسب الأحدث
8. ✅ قنوات (Channels) — إنشاء، اشتراك، نشر
9. ✅ رسائل صوتية (تسجيل + تشغيل)
10. ✅ ردود فعل (Reactions) على الرسائل
11. ✅ مؤشر الكتابة (Typing indicator)
12. ✅ رسائل مختفية (Disappearing messages)
13. ✅ معاينة الروابط (Link previews)
14. ✅ نشر فيديوهات
15. ✅ تحميل هيكلي (Skeleton loading)
16. ✅ حماية Rate limiting + XSS

## بعد الانتهاء من بناء المشروع:

```bash
# انتقل للمجلد
cd /home/osapro/sirr-nextjs

# ثبّت المكتبات
npm install

# ابنِ المشروع
npm run build

# أوقف التطبيق القديم (بحذر!)
pm2 stop sirr 2>/dev/null || true

# شغّل التطبيق الجديد
pm2 start ecosystem.config.js

# احفظ إعدادات PM2
pm2 save

# تأكد أنه يعمل
curl http://localhost:3000
```

## ecosystem.config.js:
```javascript
module.exports = {
    apps: [{
        name: 'sirr-nextjs',
        script: 'node_modules/.bin/ts-node',
        args: 'server.ts',
        cwd: '/home/osapro/sirr-nextjs',
        env: {
            NODE_ENV: 'production',
            PORT: 3000
        },
        instances: 1,
        autorestart: true,
        max_memory_restart: '500M'
    }]
};
```

⚠️ تأكد أن:
1. كل المميزات الـ 16 تعمل بدون أخطاء
2. قاعدة البيانات القديمة تم ترحيل بياناتها
3. التطبيق يعمل على port 3000
4. الـ WebSocket يعمل للمراسلة الفورية
5. التصميم RTL وعربي بالكامل
6. أعطني رابط التجربة + لقطة شاشة للنتيجة

# البرومبت الثالث: بناء صفحة الإعدادات الاحترافية
# ═══════════════════════════════════════════════════════════════
# أرسل هذا بعد انتهاء البرومبت الثاني والتأكد أن المشروع يعمل
# ═══════════════════════════════════════════════════════════════

الآن أضف صفحة إعدادات احترافية لمشروع Sirr الموجود في /home/osapro/sirr-nextjs

⚠️ قاعدة ذهبية: لا تكسر أو تغير أي ميزة موجودة حالياً — فقط أضف الجديد.

## هيكل ملفات الإعدادات الجديدة

```
app/(main)/settings/
├── page.tsx                      # الصفحة الرئيسية للإعدادات
├── account/
│   ├── page.tsx                  # قسم حسابي
│   ├── edit-profile/
│   │   └── page.tsx              # تعديل الملف الشخصي
│   ├── change-password/
│   │   └── page.tsx              # تغيير كلمة المرور
│   ├── account-info/
│   │   └── page.tsx              # معلومات حسابي
│   ├── change-contact/
│   │   └── page.tsx              # تغيير الهاتف/الإيميل
│   └── delete-account/
│       └── page.tsx              # حذف الحساب
├── privacy/
│   ├── page.tsx                  # الخصوصية والأمان
│   ├── private-account/
│   │   └── page.tsx              # تحويل لحساب خاص
│   ├── two-factor/
│   │   └── page.tsx              # التحقق بخطوتين
│   ├── online-status/
│   │   └── page.tsx              # إخفاء الاتصال
│   ├── blocked-users/
│   │   └── page.tsx              # المستخدمون المحظورون
│   ├── active-sessions/
│   │   └── page.tsx              # الجلسات النشطة
│   └── read-receipts/
│       └── page.tsx              # إخفاء علامات القراءة
├── appearance/
│   └── page.tsx                  # المظهر واللغة
├── notifications/
│   └── page.tsx                  # الإشعارات
└── data-media/
    └── page.tsx                  # البيانات والوسائط

components/settings/
├── SettingsLayout.tsx            # Layout مشترك (عنوان + زر رجوع)
├── SettingsGroup.tsx             # مجموعة خيارات
├── SettingsItem.tsx              # عنصر خيار واحد
├── SettingsToggle.tsx            # خيار تبديل (on/off)
├── SettingsSelect.tsx            # خيار اختيار من قائمة
├── SettingsHeader.tsx            # رأس القسم مع أيقونة
├── ProfileEditor.tsx             # محرر الملف الشخصي
├── AvatarUploader.tsx            # رفع صورة البروفايل
├── PasswordStrength.tsx          # مؤشر قوة كلمة المرور
├── TwoFactorSetup.tsx            # إعداد التحقق بخطوتين
├── SessionCard.tsx               # بطاقة جلسة نشطة
├── BlockedUserCard.tsx           # بطاقة مستخدم محظور
├── DangerZone.tsx                # منطقة الخطر (حذف الحساب)
└── ConfirmDialog.tsx             # نافذة تأكيد
```

## API Routes الجديدة

```
app/api/settings/
├── profile/route.ts              # GET & PUT — الملف الشخصي
├── password/route.ts             # PUT — تغيير كلمة المرور
├── avatar/route.ts               # POST — رفع صورة
├── privacy/route.ts              # GET & PUT — إعدادات الخصوصية
├── notifications/route.ts        # GET & PUT — إعدادات الإشعارات
├── appearance/route.ts           # GET & PUT — المظهر واللغة
├── data-media/route.ts           # GET & PUT — البيانات والوسائط
├── two-factor/
│   ├── setup/route.ts            # POST — إنشاء مفتاح 2FA
│   ├── verify/route.ts           # POST — تأكيد الكود
│   └── disable/route.ts         # POST — تعطيل 2FA
├── sessions/
│   ├── route.ts                  # GET — قائمة الجلسات
│   └── [id]/route.ts            # DELETE — إنهاء جلسة
├── blocked/
│   ├── route.ts                  # GET — قائمة المحظورين
│   └── [userId]/route.ts        # POST & DELETE — حظر/إلغاء حظر
├── follow-requests/
│   ├── route.ts                  # GET — طلبات المتابعة
│   └── [id]/route.ts            # PUT — قبول/رفض
└── delete-account/route.ts       # DELETE — حذف الحساب نهائياً
```

---

## القسم 1: الصفحة الرئيسية للإعدادات (settings/page.tsx)

تصميم مشابه لتيليغرام:
- **في الأعلى:** صورة المستخدم الكبيرة (دائرية) + اسم العرض + اليوزرنيم + زر تعديل الملف الشخصي
- **تحتها:** أقسام الإعدادات كبطاقات

```
┌─────────────────────────────┐
│  ←  الإعدادات               │  (عنوان + زر رجوع)
├─────────────────────────────┤
│    ┌──────┐                 │
│    │ صورة │  اسم المستخدم   │  (صورة كبيرة + اسم)
│    │      │  @username       │
│    └──────┘                 │
├─────────────────────────────┤
│  👤  حسابي              >   │
│  🔒  الخصوصية والأمان   >   │
│  🎨  المظهر واللغة      >   │
│  🔔  الإشعارات          >   │
│  📊  البيانات والوسائط  >   │
├─────────────────────────────┤
│  ❓  المساعدة والدعم    >   │
│  ℹ️  حول Sirr           >   │
├─────────────────────────────┤
│  🚪  تسجيل الخروج           │  (أحمر)
└─────────────────────────────┘
```

كل بطاقة/خيار:
- أيقونة ملونة (Lucide React) على اليمين
- نص العنوان واضح
- سهم < على اليسار يشير أن فيه صفحة فرعية
- عند الضغط → انتقال سلس (slide animation) للصفحة الفرعية

---

## القسم 2: حسابي (settings/account/page.tsx)

```
┌─────────────────────────────┐
│  ←  حسابي                   │
├─────────────────────────────┤
│  ✏️  تعديل الملف الشخصي  > │
│  🔑  تغيير كلمة المرور   > │
│  ℹ️  معلومات حسابي       > │
│  📱  تغيير رقم الهاتف    > │
│  📧  تغيير البريد         > │
├─────────────────────────────┤
│  🚪  تسجيل الخروج           │  (أحمر)
│  🗑️  حذف حسابي              │  (أحمر غامق + تأكيد)
└─────────────────────────────┘
```

### 2.1 تعديل الملف الشخصي (edit-profile/page.tsx)
- صورة البروفايل كبيرة مع زر كاميرا لتغييرها (يفتح اختيار ملف)
- حقل الاسم المعروض (display_name) — قابل للتعديل
- حقل اليوزرنيم (@username) — قابل للتعديل مع تحقق فوري من التوفر
- حقل النبذة/البايو (bio) — textarea مع عداد أحرف (max 150)
- زر "حفظ" ثابت في الأعلى (يظهر فقط عند وجود تغييرات)
- زر "رجوع" — إذا فيه تغييرات غير محفوظة يظهر تأكيد "تجاهل التغييرات؟"
- تحقق فوري: اليوزرنيم (3-30 حرف، أحرف وأرقام و _ فقط)
- Crop/resize للصورة قبل الرفع (max 2MB)

### 2.2 تغيير كلمة المرور (change-password/page.tsx)
- حقل كلمة المرور الحالية
- حقل كلمة المرور الجديدة مع مؤشر قوة (ضعيفة/متوسطة/قوية) بألوان
- حقل تأكيد كلمة المرور الجديدة
- زر إظهار/إخفاء كلمة المرور (عين)
- شروط: 8 أحرف minimum، حرف كبير، رقم، رمز خاص
- بعد التغيير الناجح → رسالة نجاح + رجوع تلقائي

### 2.3 معلومات حسابي (account-info/page.tsx)
- اليوزرنيم
- البريد الإلكتروني (مقنّع: m***@gmail.com)
- رقم الهاتف (مقنّع: +966***1234)
- تاريخ إنشاء الحساب
- عدد الرسائل المرسلة
- عدد المحادثات
- عدد القنوات المشترك فيها
- مساحة التخزين المستخدمة

### 2.4 حذف الحساب (delete-account/page.tsx)
- تحذير أحمر كبير: "هذا الإجراء نهائي ولا يمكن التراجع عنه"
- قائمة ما سيُحذف: الرسائل، المحادثات، القنوات، الملفات
- حقل كتابة "حذف حسابي" للتأكيد
- حقل كلمة المرور
- عداد تنازلي 10 ثواني قبل تفعيل زر الحذف
- بعد الحذف → حذف كل البيانات من DB + تسجيل خروج + redirect للصفحة الرئيسية

---

## القسم 3: الخصوصية والأمان (settings/privacy/page.tsx)

```
┌─────────────────────────────┐
│  ←  الخصوصية والأمان        │
├─────────────────────────────┤
│  الخصوصية                    │  (عنوان فرعي)
│  🔒  حساب خاص        [  🔘] │  (toggle)
│  👁️  إخفاء آخر ظهور  [  🔘] │  (toggle)
│  ✓✓  إخفاء علامة القراءة [🔘]│  (toggle)
│  ✍️  إخفاء مؤشر الكتابة [🔘]│  (toggle)
├─────────────────────────────┤
│  الأمان                      │  (عنوان فرعي)
│  🔐  التحقق بخطوتين     >   │
│  📱  الجلسات النشطة     >   │
│  🚫  المستخدمون المحظورون > │
├─────────────────────────────┤
│  المحادثات                   │
│  ⏱️  الرسائل المختفية    >   │  (المدة الافتراضية)
│  🔗  معاينة الروابط  [  🔘] │  (toggle)
└─────────────────────────────┘
```

### 3.1 الحساب الخاص (مثل انستقرام)
عند التفعيل:
- لا يستطيع أحد إرسال رسائل إلا بعد الموافقة على طلب المتابعة
- تظهر صفحة "طلبات المتابعة" مع أزرار قبول/رفض
- الملف الشخصي لا يظهر للغرباء
- شرح واضح للمستخدم عند التفعيل: "عند تفعيل الحساب الخاص، لن يتمكن الآخرون من مراسلتك أو رؤية ملفك الشخصي إلا بعد موافقتك"

### 3.2 إخفاء حالة الاتصال
عند التفعيل:
- لا يظهر "متصل الآن" أو "آخر ظهور" لأي مستخدم آخر
- يختفي المؤشر الأخضر بجانب الاسم
- ملاحظة: "عند إخفاء حالتك، لن تتمكن أنت أيضاً من رؤية حالة الآخرين"

### 3.3 التحقق بخطوتين (two-factor/page.tsx)
- توليد QR Code + مفتاح نصي (TOTP)
- المستخدم يمسح الـ QR بتطبيق مثل Google Authenticator
- إدخال كود التحقق لتفعيل 2FA
- أكواد احتياطية (8 أكواد) يجب حفظها
- إمكانية تعطيل 2FA (يتطلب كلمة المرور + كود)

### 3.4 الجلسات النشطة (active-sessions/page.tsx)
- قائمة كل الأجهزة المتصلة
- كل جلسة تعرض: نوع الجهاز + المتصفح + IP + تاريخ آخر نشاط
- الجلسة الحالية معلّمة بـ "هذا الجهاز"
- زر "إنهاء الجلسة" لكل جهاز آخر
- زر "إنهاء جميع الجلسات الأخرى" (أحمر)

### 3.5 المستخدمون المحظورون (blocked-users/page.tsx)
- قائمة المستخدمين المحظورين مع صورة + اسم
- زر "إلغاء الحظر" لكل مستخدم
- إذا القائمة فارغة → "لا يوجد مستخدمون محظورون"

### 3.6 خيارات إضافية احترافية (أضفها من فهمك للمشروع)
- إخفاء علامات القراءة (✓✓ لا تتحول لأزرق)
- إخفاء مؤشر الكتابة (الآخرون لا يرون "يكتب...")
- المدة الافتراضية للرسائل المختفية (إيقاف / 24 ساعة / 7 أيام / 30 يوم)

---

## القسم 4: المظهر واللغة (settings/appearance/page.tsx)

```
┌─────────────────────────────┐
│  ←  المظهر واللغة           │
├─────────────────────────────┤
│  المظهر                      │
│  🌙  الوضع الداكن    [  🔘] │
│  🌞  الوضع الفاتح    [    ] │
│  📱  تلقائي (حسب النظام) [ ]│
├─────────────────────────────┤
│  اللغة                       │
│  🌐  اللغة              >   │
│      العربية ✓               │
│      English                 │
├─────────────────────────────┤
│  حجم الخط                    │
│  🔤  حجم النص           >   │
│      صغير / عادي / كبير      │
└─────────────────────────────┘
```

- الثيمات: داكن (افتراضي) / فاتح / تلقائي (حسب إعدادات الجهاز)
- التبديل يحدث فوراً بدون إعادة تحميل (React Context)
- اللغة: العربية (RTL) / English (LTR) — يغير اتجاه كل الصفحات
- حجم الخط: صغير (14px) / عادي (16px) / كبير (18px)
- كل التغييرات تُحفظ فوراً في قاعدة البيانات + cookie

---

## القسم 5: الإشعارات (settings/notifications/page.tsx)

```
┌─────────────────────────────┐
│  ←  الإشعارات               │
├─────────────────────────────┤
│  الإشعارات العامة            │
│  🔔  تفعيل الإشعارات [  🔘] │
│  📳  الاهتزاز        [  🔘] │
│  👁️  معاينة الرسالة  [  🔘] │
├─────────────────────────────┤
│  الأصوات                     │
│  🔊  صوت الإشعار      [  🔘]│
│  🔊  صوت الرسائل      [  🔘]│
│  🔊  صوت المجموعات    [  🔘]│
│  🔊  صوت القنوات      [  🔘]│
├─────────────────────────────┤
│  التنبيهات الخاصة           │
│  📌  الإشارات فقط     [    ]│
│  🔇  كتم الكل مؤقتاً   >   │
│      (ساعة / 8 ساعات / يوم) │
└─────────────────────────────┘
```

- كل toggle يحفظ فوراً في قاعدة البيانات
- "معاينة الرسالة" → يعرض نص الرسالة في الإشعار أو فقط "رسالة جديدة"
- "كتم الكل مؤقتاً" → يوقف كل الإشعارات لفترة محددة ثم يعود تلقائياً
- إذا الإشعارات معطلة من المتصفح → رسالة تطلب التفعيل مع زر "السماح"

---

## القسم 6: البيانات والوسائط (settings/data-media/page.tsx)

```
┌─────────────────────────────┐
│  ←  البيانات والوسائط       │
├─────────────────────────────┤
│  التشغيل التلقائي           │
│  ▶️  صور                [🔘]│
│  ▶️  فيديو              [🔘]│
│  ▶️  GIF                [🔘]│
│  ▶️  رسائل صوتية       [🔘]│
├─────────────────────────────┤
│  توفير البيانات             │
│  📊  وضع توفير البيانات [🔘]│
│  📝  الوصف: تقليل جودة     │
│      الصور والفيديو تلقائياً │
├─────────────────────────────┤
│  التخزين                     │
│  💾  مساحة التخزين المستخدمة │
│      ████████░░  156 MB      │
│  🗑️  مسح الذاكرة المؤقتة   │
│  🗑️  مسح كل الوسائط    >   │
└─────────────────────────────┘
```

- "وضع توفير البيانات" مثل تويتر/X:
  - يوقف التحميل التلقائي للصور والفيديو
  - يعرض placeholder مع زر "اضغط للتحميل"
  - يقلل جودة الصور المرسلة
- "مساحة التخزين" → progress bar يعرض المساحة المستخدمة
- "مسح الذاكرة المؤقتة" → يحذف الملفات المؤقتة مع تأكيد
- "مسح كل الوسائط" → يحذف كل الصور والفيديو المحملة (تأكيد مزدوج)

---

## متطلبات التصميم العامة للإعدادات

1. **Animations:** انتقال سلس (slide from left/right) بين الصفحات الفرعية
2. **Loading states:** Skeleton loading عند تحميل البيانات
3. **Success/Error toasts:** رسائل نجاح/خطأ أنيقة (أسفل الشاشة)
4. **Confirmation dialogs:** لكل إجراء خطير (حذف، تسجيل خروج، مسح)
5. **Optimistic updates:** التغييرات تظهر فوراً ثم تُحفظ في الخلفية
6. **Auto-save:** كل toggle يحفظ تلقائياً بدون زر حفظ
7. **Responsive:** يعمل على كل الشاشات
8. **RTL:** كامل من اليمين لليسار
9. **Accessible:** كل عنصر له aria-label مناسب

## بعد الانتهاء:

1. تأكد أن كل خيار في الإعدادات يعمل برمجياً (ليس شكلي فقط)
2. تأكد أن التغييرات تُحفظ في قاعدة البيانات
3. تأكد أن الخصوصية (حساب خاص، إخفاء الاتصال) تعمل فعلياً في المحادثات
4. تأكد أن كل المميزات القديمة الـ 16 لا تزال تعمل بدون أي مشكلة
5. أعطني ملخص كامل لكل ما تم إنجازه + أي مشاكل واجهتها
