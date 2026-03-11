# توثيق مشروع Sirr - Express.js

## معلومات المشروع

- **المسار:** `/home/sirr-v2`
- **التقنية:** Express.js + Node.js + Vanilla JavaScript
- **قاعدة البيانات:** SQLite (better-sqlite3)
- **الموقع:** https://thesirr.com
- **المنفذ:** 3000

---

## التحديثات المنفذة (10 مارس 2026)

### 1. إصلاح نظام الترجمة (i18n)

**المشكلة:** مفاتيح الترجمة مثل `login_identifier` تظهر كنص بدلاً من الترجمة في Chrome

**الحل:**
- تحديث نظام كشف اللغة بترتيب أولويات صحيح
- إضافة ترجمات فورية (inline) قبل تحميل app.js

**ملف:** `/home/sirr-v2/public/app.js`

```javascript
// ترتيب كشف اللغة:
// 1. sirr_lang من localStorage
// 2. language من localStorage (للتوافق)
// 3. لغة المتصفح navigator.language
// 4. العربية كـ fallback افتراضي

function detectLanguage() {
  const sirrLang = localStorage.getItem('sirr_lang');
  if (sirrLang && translations[sirrLang]) return sirrLang;

  const savedLang = localStorage.getItem('language');
  if (savedLang && translations[savedLang]) return savedLang;

  const browserLang = navigator.language?.split('-')[0];
  if (browserLang && translations[browserLang]) return browserLang;

  return 'ar'; // Default
}
```

**الترجمات المتوفرة:**
| المفتاح | العربية | الإنجليزية |
|---------|---------|------------|
| login_identifier | اسم المستخدم أو البريد الإلكتروني | Username or Email |
| login_or | أو | or |
| login_google | الدخول عبر Google | Continue with Google |
| login_no_account | ليس لديك حساب؟ | Don't have an account? |
| login_register_link | سجّل الآن | Sign up |

---

### 2. شعار جديد (SVG بدلاً من Emoji)

**المشكلة:** إيموجي القفل 🔒 يظهر بشكل مختلف على كل جهاز

**الحل:** شعار SVG مخصص بحرف "S"

**الكود:**
```html
<div class="auth-logo-icon">
  <svg viewBox="0 0 50 50" fill="none">
    <path d="M25 8C18 8 13 12 13 17C13 22 17 24 25 26C33 28 37 30 37 35C37 40 32 44 25 44C18 44 13 40 13 35"
          stroke="white" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="25" cy="17" r="3" fill="white"/>
    <circle cx="25" cy="35" r="3" fill="white"/>
  </svg>
</div>
```

**التصميم:**
- دائرة بتدرج بنفسجي `#6366f1` → `#4f46e5`
- حرف "S" أبيض بداخلها
- توهج بنفسجي متحرك حولها
- `border-radius: 28px`

---

### 3. خلفية الجزيئات المتحركة (Particles)

**الميزات:**
- 50 جزيء بألوان بنفسجية/بيضاء شفافة
- خطوط متصلة عند اقتراب الجزيئات (مسافة 100px)
- حركة بطيئة وسلسة
- ألوان: `#6366f1`, `#8b5cf6`, `#a5b4fc`, `rgba(255,255,255,0.8)`

**الكود:**
```javascript
class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.2;
    const colors = ['#6366f1', '#8b5cf6', '#a5b4fc', 'rgba(255,255,255,0.8)'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
}

function connectParticles() {
  const maxDistance = 100;
  // رسم خطوط بين الجزيئات القريبة
}
```

---

### 4. واجهة تسجيل الصوت المحسنة

**الملف:** `/home/sirr-v2/public/chat.html`

**الأزرار الجديدة:**
| الزر | الوظيفة | الأيقونة |
|------|--------|----------|
| إلغاء | حذف التسجيل | 🗑️ |
| إيقاف مؤقت | Pause/Resume | ⏸️/▶️ |
| إيقاف | إنهاء التسجيل | ⏹️ |
| إرسال | إرسال الصوت | ➤ |

**المتغيرات:**
```javascript
let isRecording = false;
let isPaused = false;
let recordingSeconds = 0;
let pendingAudioBlob = null;
```

**الدوال:**
- `startVoiceRecord()` - بدء التسجيل
- `togglePauseRecording()` - إيقاف مؤقت/استئناف
- `stopAndPreviewRecording()` - إيقاف ومعاينة
- `sendVoiceRecording()` - إرسال الرسالة الصوتية
- `cancelVoiceRecord()` - إلغاء التسجيل

---

### 5. تفعيل إشعارات Push

**الملفات:**
- `/home/sirr-v2/public/sw.js` - Service Worker
- `/home/sirr-v2/public/app.js` - دوال الإشعارات
- `/home/sirr-v2/public/settings.html` - إعدادات الإشعارات

**الدوال الرئيسية:**
```javascript
isNotificationsSupported()      // التحقق من الدعم
requestNotificationPermission() // طلب الإذن
registerServiceWorker()         // تسجيل SW
showLocalNotification()         // عرض إشعار محلي
showMessageNotification()       // إشعار رسالة جديدة
```

**سلوك الإشعارات:**
- لا تظهر إذا كان المستخدم يشاهد المحادثة
- تظهر فقط للرسائل من الآخرين
- النقر يفتح المحادثة المعنية

---

### 6. تصميم صفحات الدخول/التسجيل

**الملفات:**
- `/home/sirr-v2/public/index.html`
- `/home/sirr-v2/public/register.html`

**عناصر التصميم:**
1. **Glassmorphism:**
   ```css
   background: rgba(20, 20, 40, 0.7);
   backdrop-filter: blur(20px);
   ```

2. **Gradient Orbs:**
   ```css
   .orb-1 { background: radial-gradient(circle, #6366f1, transparent); }
   .orb-2 { background: radial-gradient(circle, #8b5cf6, transparent); }
   .orb-3 { background: radial-gradient(circle, #4f46e5, transparent); }
   ```

3. **تأثير Shimmer:**
   ```css
   @keyframes shimmer {
     0% { left: -100%; }
     100% { left: 100%; }
   }
   ```

4. **توهج الشعار:**
   ```css
   box-shadow:
     0 10px 40px rgba(99, 102, 241, 0.5),
     0 0 60px rgba(99, 102, 241, 0.3);
   ```

---

## هيكل الملفات

```
/home/sirr-v2/
├── server.js                    # الخادم الرئيسي (Express)
├── package.json
├── DOCUMENTATION.md             # هذا الملف
├── data/
│   └── sirr.db                  # قاعدة البيانات SQLite
├── public/
│   ├── index.html               # صفحة تسجيل الدخول
│   ├── register.html            # صفحة التسجيل
│   ├── home.html                # الصفحة الرئيسية
│   ├── messages.html            # قائمة المحادثات
│   ├── chat.html                # صفحة الدردشة
│   ├── profile.html             # الملف الشخصي
│   ├── settings.html            # الإعدادات
│   ├── explore.html             # الاستكشاف
│   ├── channel.html             # صفحة القناة
│   ├── notifications.html       # الإشعارات
│   ├── app.js                   # JavaScript الرئيسي
│   ├── style.css                # الأنماط
│   ├── sw.js                    # Service Worker
│   ├── manifest.json            # PWA Manifest
│   ├── uploads/                 # الملفات المرفوعة
│   └── icons/                   # أيقونات التطبيق
└── node_modules/
```

---

## إعدادات الخادم

**Nginx:** `/etc/nginx/sites-available/thesirr.com`

```nginx
server {
    server_name thesirr.com www.thesirr.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
    }

    client_max_body_size 100M;

    listen 443 ssl;
    ssl_certificate /etc/letsencrypt/live/thesirr.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/thesirr.com/privkey.pem;
}
```

---

## أوامر التشغيل

```bash
# تشغيل الخادم
cd /home/sirr-v2
node server.js

# أو بـ sudo
sudo -u sirr node server.js

# إعادة تشغيل (إذا كان يعمل)
sudo pkill -f "node.*server.js"
sudo -u sirr node server.js &

# التحقق من التشغيل
sudo lsof -i :3000
```

---

## الألوان المستخدمة

| الاسم | القيمة | الاستخدام |
|-------|--------|-----------|
| Primary | `#6366f1` | الأزرار، التوهج |
| Primary Dark | `#4f46e5` | التدرجات |
| Purple Light | `#8b5cf6` | الجزيئات، الأورب |
| Purple Pale | `#a5b4fc` | النصوص الفاتحة |
| Background | `#0a0a1a` | خلفية الصفحة |
| Card | `rgba(20, 20, 40, 0.7)` | البطاقات |
| Success | `#10b981` | قوة كلمة المرور |
| Error | `#ef4444` | رسائل الخطأ |

---

## متغيرات البيئة

```env
PORT=3000
JWT_SECRET=your_jwt_secret
DATABASE_PATH=./data/sirr.db
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=https://thesirr.com/auth/google/callback
```

---

## ملاحظات مهمة

1. **قاعدة البيانات:** `/home/sirr-v2/data/sirr.db`
2. **الملفات المرفوعة:** `/home/sirr-v2/public/uploads`
3. **المنفذ:** 3000
4. **المستخدم:** `sirr`
5. **الصلاحيات:** تم تطبيق `chmod 750` على المجلد لمنع وصول المستخدمين الآخرين

---

## التحديثات الجديدة (10 مارس 2026 - الجزء 2)

### 7. التحقق بخطوتين (2FA)

**الجداول الجديدة:**
```sql
CREATE TABLE two_factor_auth (
  user_id INTEGER PRIMARY KEY,
  secret TEXT NOT NULL,
  is_enabled INTEGER DEFAULT 0,
  backup_codes TEXT,
  enabled_at DATETIME
);
```

**APIs:**
| Endpoint | Method | الوصف |
|----------|--------|-------|
| `/api/2fa/status` | GET | حالة التحقق بخطوتين |
| `/api/2fa/setup` | POST | بدء الإعداد (يتطلب كلمة المرور) |
| `/api/2fa/enable` | POST | تفعيل بعد إدخال الرمز |
| `/api/2fa/disable` | POST | إلغاء التفعيل |

---

### 8. إدارة الجلسات النشطة

**الجداول الجديدة:**
```sql
CREATE TABLE active_sessions (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  token_hash TEXT,
  device_type TEXT,
  device_name TEXT,
  browser TEXT,
  ip_address TEXT,
  location TEXT,
  last_active DATETIME,
  is_current INTEGER
);
```

**APIs:**
| Endpoint | Method | الوصف |
|----------|--------|-------|
| `/api/sessions` | GET | قائمة الجلسات النشطة |
| `/api/sessions/:id` | DELETE | إنهاء جلسة محددة |
| `/api/sessions/revoke-all` | POST | إنهاء جميع الجلسات الأخرى |

---

### 9. إعدادات البيانات والوسائط

**الأعمدة الجديدة في user_settings:**
```sql
auto_play_media INTEGER DEFAULT 1
auto_play_videos INTEGER DEFAULT 1
auto_play_gifs INTEGER DEFAULT 1
auto_play_voice INTEGER DEFAULT 0
data_saver INTEGER DEFAULT 0
two_factor_enabled INTEGER DEFAULT 0
```

---

### 10. حذف الحساب

**API:**
| Endpoint | Method | الوصف |
|----------|--------|-------|
| `/api/account` | DELETE | حذف الحساب نهائياً |
| `/api/account/password` | PUT | تغيير كلمة المرور |

**ما يتم حذفه:**
- جميع الرسائل والمحادثات
- الفيديوهات والقصص
- القنوات والمنشورات
- المتابعين والمتابَعين
- الإشعارات والإعدادات

---

### 11. Security Headers

**Headers المضافة:**
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(self), camera=(self)
```

---

## الأخطاء الشائعة والحلول

| المشكلة | السبب | الحل |
|---------|-------|------|
| مفاتيح الترجمة تظهر كنص | كشف اللغة يفشل | تحديث detectLanguage() |
| الإيموجي يظهر مختلف | اختلاف الأنظمة | استخدام SVG |
| الإشعارات لا تعمل | لم يُطلب الإذن | تفعيل من الإعدادات |
| WebSocket ينقطع | Nginx timeout | زيادة proxy_read_timeout |

---

*آخر تحديث: 10 مارس 2026*
