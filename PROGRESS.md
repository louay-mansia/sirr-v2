# حالة مشروع Sirr

## التاريخ الأخير للتحديث
- **التاريخ:** 2026-03-11
- **الوقت:** 02:00
- **المنفذ الحالي:** 3000
- **الدومين:** https://thesirr.com
- **حالة السيرفر:** يعمل ✅
- **حالة SSL:** مفعّل ✅ (Let's Encrypt - ينتهي 2026-06-08)
- **حالة PWA:** مفعّل ✅
- **آخر تحديث:** إعادة تصميم صفحة الملف الشخصي + نظام المنشورات

---

## تحديث كبير: صفحة الملف الشخصي الجديدة (2026-03-11)

### التغييرات الرئيسية

#### 1. تصميم جديد بالكامل (profile.html)
**الملف:** `/home/sirr-v2/public/profile.html`

**الهيكل الجديد:**
- صورة غلاف 180px مع زر تغيير 📷
- صورة الملف الشخصي 90px تجلس فوق الغلاف
- معلومات المستخدم: الاسم، @username، تاريخ الانضمام، السيرة، الرابط
- إحصائيات: منشورات | متابعون | متابعة
- أزرار: تعديل/مشاركة (للمالك) أو متابعة/رسالة/··· (للآخرين)
- قسم Highlights (القصص البارزة)
- تبويبات: 🔲 الكل | 🎬 فيديو | 📷 صور
- شبكة منشورات 3 أعمدة بدون مسافات

**الميزات الجديدة:**
- ✅ زر FAB عائم لنشر فيديو/صورة
- ✅ معاينة قبل النشر
- ✅ ضغط الصور تلقائياً (max 800px, quality 80%)
- ✅ عرض المنشورات في نافذة منبثقة
- ✅ أزرار: إعجاب، تعليق، مشاركة، حذف
- ✅ قائمة المتابعين/المتابَعين
- ✅ رابط @username قابل للمشاركة
- ✅ قائمة ··· للحظر والإبلاغ

#### 2. جدول posts جديد (server.js)
```sql
CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  type TEXT DEFAULT 'image',
  media_url TEXT,
  caption TEXT DEFAULT '',
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE post_likes (
  post_id INTEGER,
  user_id INTEGER,
  created_at DATETIME,
  PRIMARY KEY (post_id, user_id)
);

CREATE TABLE post_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  content TEXT NOT NULL,
  created_at DATETIME
);
```

#### 3. APIs جديدة
| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/posts?user_id=X` | جلب منشورات المستخدم |
| POST | `/api/posts` | إنشاء منشور جديد |
| DELETE | `/api/posts/:id` | حذف منشور |
| POST | `/api/posts/:id/like` | إعجاب/إلغاء إعجاب |
| GET | `/api/posts/:id/comments` | جلب التعليقات |
| POST | `/api/posts/:id/comments` | إضافة تعليق |
| GET | `/api/profile/:username` | جلب ملف شخصي بالـ username |
| GET | `/@:username` | تحويل إلى صفحة الملف الشخصي |

#### 4. الترجمات الجديدة (app.js)
```javascript
// Arabic
profile_posts: 'منشورات',
profile_bio_placeholder: 'أضف نبذة عنك...',
profile_joined: 'عضو منذ',
profile_no_posts: 'لم تنشر أي محتوى بعد',
profile_highlights: 'القصص البارزة',
profile_new_highlight: 'جديد',
profile_post_video: 'نشر فيديو',
profile_post_image: 'نشر صورة',
profile_post_caption: 'أضف وصفاً...',
profile_publish: 'نشر',
profile_preview: 'معاينة',
profile_link_copied: 'تم نسخ الرابط ✓',
profile_copy_link: 'نسخ الرابط',
profile_delete_post: 'حذف المنشور',
profile_confirm_delete: 'هل تريد حذف هذا المنشور؟',
profile_all_posts: 'الكل',
profile_not_found: 'الملف الشخصي غير موجود',

// + English, Spanish, Portuguese translations
```

#### 5. حقل جديد في users
```sql
ALTER TABLE users ADD COLUMN website TEXT DEFAULT '';
```

### الملفات المتأثرة
| الملف | نوع التغيير |
|-------|-------------|
| `public/profile.html` | إعادة كتابة كاملة |
| `server.js` | إضافة جداول و APIs |
| `public/app.js` | إضافة ترجمات جديدة |

### ما لا يتأثر ✅
- ❌ نظام الرسائل (chat.html, messages.html)
- ❌ القنوات (channel.html)
- ❌ الصفحة الرئيسية (home.html)
- ❌ الإعدادات (settings.html)
- ❌ جميع APIs الموجودة سابقاً

---

## التحديثات السابقة (2026-03-10 02:50)

### المهمة 1: إصلاح الترجمة ✅
**الملفات المعدلة:**
- `public/home.html` - ترجمة نصوص الفيديو والقصص
- `public/profile.html` - ترجمة نصوص الملف الشخصي ورفع الفيديو
- `public/messages.html` - ترجمة نصوص المحادثات

**النصوص المُترجمة:**
- تعليق، حفظ، مشاركة → t('home_comment'), t('home_save'), t('home_share')
- إضافة قصة، نص، صورة، فيديو
- نشر فيديو، لم تنشر أي فيديو
- لا توجد محادثات، ابدأ محادثة جديدة

### المهمة 2: ترتيب منشورات القناة ✅
**الحالة:** كان يعمل بشكل صحيح (ORDER BY created_at ASC)
- المنشورات تظهر من الأقدم للأحدث
- المنشورات المثبتة تظهر أولاً
- الصفحة تتمرر تلقائياً للأسفل

### المهمة 3: ترتيب الرسائل ✅
**الحالة:** كان يعمل بشكل صحيح
- `server.js:913` - ORDER BY timestamp DESC ثم reverse()
- `chat.html:185` - scrollTop = scrollHeight عند التحميل
- `chat.html:280` - scrollTop = scrollHeight عند إرسال رسالة

### المهمة 4: توقيت السعودية ✅
**الملف المعدل:** `public/app.js` (سطر 1946-1995)
**التغيير:**
- إضافة `SAUDI_TIMEZONE = 'Asia/Riyadh'`
- تحديث `formatTime()` لاستخدام `timeZone: SAUDI_TIMEZONE`
- جميع الأوقات الآن تظهر بتوقيت السعودية GMT+3

### المهمة 5: صورة البروفايل في قائمة المحادثات ✅
**الملفات المعدلة:**
- `server.js:775` - إضافة `profile_image` في بيانات المحادثة
- `messages.html:117-121` - عرض الصورة إذا وجدت بدلاً من الإيموجي

### المهمة 6: PWA (تثبيت التطبيق) ✅
**الملفات الجديدة:**
- `public/manifest.json` - معلومات التطبيق
- `public/sw.js` - Service Worker للعمل بدون إنترنت
- `public/icons/` - أيقونات بأحجام متعددة (72-512px)

**الملفات المعدلة:**
- `public/app.js` - كود تسجيل SW وبانر التثبيت
- جميع ملفات HTML - إضافة روابط manifest و apple-touch-icon

**الميزات:**
- بانر تثبيت يظهر للمستخدمين الجدد
- أيقونة Sirr على شاشة الهاتف
- دعم iOS و Android
- عمل جزئي بدون إنترنت (تخزين الصفحات)
- ترجمات لـ 4 لغات

---

## هيكل الملفات الحالي

```
/home/sirr-v2/
├── server.js          # الخادم الرئيسي (Express + WebSocket)
├── package.json       # تبعيات المشروع
├── sirr.db           # قاعدة بيانات SQLite
├── public/
│   ├── app.js        # JavaScript العميل المشترك
│   ├── style.css     # الأنماط الموحدة
│   ├── index.html    # صفحة تسجيل الدخول
│   ├── home.html     # الصفحة الرئيسية (الفيديوهات + القصص)
│   ├── messages.html # قائمة المحادثات
│   ├── chat.html     # صفحة المحادثة الفردية + بطاقة المستخدم
│   ├── profile.html  # الملف الشخصي المحسن
│   ├── explore.html  # صفحة الاستكشاف
│   ├── channel.html  # صفحة القناة المحسنة
│   ├── notifications.html # الإشعارات
│   ├── settings.html # الإعدادات الكاملة
│   └── uploads/      # مجلد الملفات المرفوعة (صور + فيديو)
└── node_modules/     # المكتبات
```

---

## الميزات التي تعمل ✅

### المصادقة (Authentication)
- ✅ تسجيل مستخدم جديد
- ✅ تسجيل الدخول (مع إنشاء حساب تلقائي إن لم يوجد)
- ✅ تسجيل الخروج
- ✅ حماية الصفحات (JWT Token)
- ✅ التحقق من وجود المستخدم في قاعدة البيانات
- ✅ **تغيير كلمة المرور (جديد)**

### المحادثات والرسائل
- ✅ إنشاء محادثة خاصة مع مستخدم
- ✅ إرسال رسائل نصية
- ✅ إرسال صور/فيديو/ملفات صوتية
- ✅ تسجيل الرسائل الصوتية
- ✅ الرد على الرسائل
- ✅ حذف الرسائل (لي فقط / للجميع)
- ✅ تفاعلات على الرسائل (Reactions)
- ✅ كتم المحادثات
- ✅ الرسائل المؤقتة (تختفي بعد 24 ساعة)
- ✅ WebSocket للتحديثات الفورية
- ✅ مؤشر الكتابة (Typing Indicator)
- ✅ **معاينة الصور قبل الإرسال (جديد)**
- ✅ **إعادة توجيه الرسائل (جديد)**
- ✅ **بطاقة المستخدم عند الضغط على الاسم (جديد)**
- ✅ **حركة Animation عند إرسال الرسائل (جديد)**

### الفيديوهات
- ✅ عرض قائمة الفيديوهات في الصفحة الرئيسية
- ✅ تشغيل الفيديو في مشغل منبثق
- ✅ الإعجاب بالفيديو (Like/Unlike)
- ✅ عداد المشاهدات
- ✅ نشر فيديو جديد مع صورة مصغرة
- ✅ مشاركة الفيديو
- ✅ **عرض فيديوهات المتابَعين في تبويب خاص (جديد)**

### القنوات (Channels) - محسنة
- ✅ إنشاء قناة جديدة
- ✅ عرض القنوات
- ✅ متابعة/إلغاء متابعة قناة
- ✅ نشر منشورات في القناة (للمالك فقط)
- ✅ عرض منشورات القناة
- ✅ **إعجابات على المنشورات (جديد)**
- ✅ **تعليقات على المنشورات (جديد)**
- ✅ **إشعارات فورية للمشتركين عند النشر (جديد)**
- ✅ **رابط مشاركة للقناة (جديد)**
- ✅ **عرض منشورات القنوات في الرئيسية (جديد)**

### القصص (Stories)
- ✅ عرض شريط القصص
- ✅ إضافة قصة نصية
- ✅ انتهاء صلاحية القصص بعد 24 ساعة

### الملف الشخصي - محسن
- ✅ عرض الملف الشخصي
- ✅ تعديل الاسم والبايو مباشرة في الصفحة
- ✅ تغيير الصورة (إيموجي أو رفع صورة)
- ✅ **صورة غلاف قابلة للتغيير (جديد)**
- ✅ عرض الفيديوهات المنشورة
- ✅ عرض الفيديوهات المعجب بها
- ✅ متابعة/إلغاء متابعة مستخدم
- ✅ إرسال رسالة من الملف الشخصي
- ✅ **شبكة فيديوهات 3×3 مثل إنستغرام**
- ✅ **قائمة المتابعين والمتابَعين قابلة للضغط**
- ✅ **إحصائيات المشاهدات الكلية**
- ✅ **تثبيت فيديو واحد**
- ✅ **زر مشاركة ينسخ الرابط**

### الاستكشاف
- ✅ البحث عن مستخدمين
- ✅ عرض الفيديوهات الأبرز
- ✅ عرض القنوات المميزة
- ✅ عرض المستخدمين المقترحين

### الإشعارات
- ✅ عرض قائمة الإشعارات
- ✅ إشعارات المتابعة
- ✅ إشعارات الإعجاب
- ✅ تحديد الكل كمقروء
- ✅ WebSocket للإشعارات الفورية
- ✅ **إشعارات التعليقات (جديد)**
- ✅ **إشعارات منشورات القنوات (جديد)**

### الإعدادات - محسنة بالكامل
- ✅ تبديل الوضع الداكن/الفاتح
- ✅ **تعديل الملف الشخصي**
- ✅ **تغيير كلمة المرور الفعلي (جديد)**
- ✅ **دعم 4 لغات مع واجهة اختيار (جديد)**
  - 🇸🇦 العربية (RTL)
  - 🇺🇸 English (LTR)
  - 🇪🇸 Español (LTR)
  - 🇧🇷 Português (LTR)
- ✅ **إعدادات الإشعارات الكاملة (جديد)**
  - تفعيل/إيقاف الإشعارات
  - إشعارات الرسائل
  - إشعارات الإعجابات
  - إشعارات التعليقات
  - إشعارات المتابعين
  - معاينة الرسائل
- ✅ **إعدادات الخصوصية (جديد)**
  - إخفاء النشاط
- ✅ **قائمة المحظورين مع إلغاء الحظر (جديد)**
- ✅ **حظر المستخدمين (جديد)**
- ✅ **الإبلاغ عن المستخدمين (جديد)**
- ✅ تسجيل الخروج
- ✅ **صفحة عن التطبيق**
- ✅ **سياسة الخصوصية**
- ✅ **شروط الاستخدام**

### ميزات تقنية
- ✅ Rate Limiting للحماية من الطلبات الكثيرة
- ✅ تنظيف XSS (sanitizeHtml)
- ✅ ضغط الصور قبل الرفع
- ✅ Lazy Loading للصور
- ✅ Skeleton Loading
- ✅ تصميم متجاوب (Responsive)
- ✅ دعم RTL للعربية
- ✅ **حركات انتقال ناعمة بين الصفحات (جديد)**
- ✅ **Animation للرسائل (جديد)**
- ✅ **دعم 4 لغات (العربية، الإنجليزية، الإسبانية، البرتغالية) (جديد)**
- ✅ **تبديل RTL/LTR تلقائي حسب اللغة (جديد)**

---

## شريط التنقل السفلي
الترتيب الحالي (من اليمين لليسار):
🏠 الرئيسية | 💬 رسائل | 🔍 استكشاف | 👤 حسابي | ⚙️ إعدادات

الإشعارات 🔔 موجودة فقط في header الصفحة الرئيسية.

---

## الجداول الجديدة في قاعدة البيانات

```sql
-- حظر المستخدمين
CREATE TABLE blocked_users (
  blocker_id INTEGER,
  blocked_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (blocker_id, blocked_id)
);

-- البلاغات
CREATE TABLE reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reporter_id INTEGER,
  reported_id INTEGER,
  reason TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- إعجابات منشورات القنوات
CREATE TABLE channel_post_likes (
  post_id INTEGER,
  user_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (post_id, user_id)
);

-- تعليقات منشورات القنوات
CREATE TABLE channel_post_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER,
  user_id INTEGER,
  content TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- إعدادات المستخدم
CREATE TABLE user_settings (
  user_id INTEGER PRIMARY KEY,
  notifications_enabled INTEGER DEFAULT 1,
  message_preview INTEGER DEFAULT 1,
  hide_activity INTEGER DEFAULT 0,
  notifications_likes INTEGER DEFAULT 1,
  notifications_comments INTEGER DEFAULT 1,
  notifications_follows INTEGER DEFAULT 1,
  notifications_messages INTEGER DEFAULT 1
);
```

---

## الـ APIs الجديدة

### المصادقة
- `POST /api/auth/change-password` - تغيير كلمة المرور

### المستخدمين
- `POST /api/users/:id/block` - حظر مستخدم
- `POST /api/users/:id/unblock` - إلغاء حظر
- `GET /api/users/blocked` - قائمة المحظورين
- `POST /api/users/:id/report` - الإبلاغ عن مستخدم

### الإعدادات
- `GET /api/settings` - جلب إعدادات المستخدم
- `PUT /api/settings` - تحديث الإعدادات

### الغرف
- `GET /api/rooms/:id/info` - معلومات الغرفة مع المستخدم الآخر

### القنوات
- `POST /api/channels/posts/:id/like` - إعجاب بمنشور
- `GET /api/channels/posts/:id/comments` - جلب التعليقات
- `POST /api/channels/posts/:id/comments` - إضافة تعليق
- `GET /api/channels/posts/:id` - جلب منشور مع الإحصائيات

---

## آخر التعديلات التي تمت (2026-03-08)

### المهمة 1: شريط التنقل السفلي ✅
- الترتيب الصحيح: إعدادات | حسابي | استكشاف | رسائل | الرئيسية
- إزالة الإشعارات من الشريط السفلي
- الإشعارات موجودة فقط في header الرئيسية

### المهمة 2: صفحة الملف الشخصي ✅
- صورة غلاف قابلة للتغيير
- صورة بروفيل (صورة أو إيموجي)
- تعديل الاسم والبايو مباشرة
- شبكة فيديوهات 3×3
- قائمة المتابعين والمتابَعين
- إحصائيات المشاهدات الكلية
- تثبيت فيديو واحد
- زر مشاركة

### المهمة 3: نظام القنوات ✅
- إعجابات وتعليقات على المنشورات
- إشعارات فورية للمشتركين
- رابط مشاركة للقناة
- عرض منشورات القنوات في الرئيسية
- تصميم محسن للمنشورات

### المهمة 4: بطاقة المستخدم في المحادثة ✅
- بطاقة من الأسفل بحركة ناعمة
- صورة + اسم + بايو
- إحصائيات: متابعين/متابَعين/فيديوهات
- آخر 3 فيديوهات
- أزرار: متابعة/رسالة/زيارة/حظر/إبلاغ

### المهمة 5: صفحة الإعدادات ✅
- تصميم احترافي جديد
- بطاقة الملف الشخصي في الأعلى
- إعدادات الإشعارات الكاملة
- إعدادات الخصوصية
- قائمة المحظورين مع إلغاء الحظر
- تغيير كلمة المرور الفعلي
- سياسة الخصوصية وشروط الاستخدام

### التحسينات الإضافية ✅
- حركات انتقال ناعمة (CSS animations)
- Animation عند إرسال الرسائل
- معاينة الصور قبل الإرسال
- إعادة توجيه الرسائل
- تبويب "متابَعون" و"قنوات" في الرئيسية

---

## قواعد التطوير المهمة

⚠️ **عند أي تحديث أو تعديل في التطبيق:**
- يجب أن لا يتأثر باقي التطبيق
- أي ميزة جديدة يجب أن تكون معزولة ولا تكسر الميزات الموجودة
- اختبار الأجزاء المتأثرة قبل الانتهاء

---

## التحديثات الجديدة (2026-03-09)

### إصلاحات
- ✅ إصلاح ترتيب routes (blocked, bookmarks قبل :id)
- ✅ إضافة دعم متغير PORT من البيئة

### ميزات الرسائل الجديدة
- ✅ **آخر ظهور (last_seen)** - يتحدث تلقائياً عند أي نشاط
- ✅ **تثبيت المحادثات** - `POST /api/rooms/:id/pin`
- ✅ **أرشفة المحادثات** - `POST /api/rooms/:id/archive`
- ✅ **البحث في الرسائل** - `GET /api/rooms/:id/search?q=...`
- ✅ **تعديل الرسائل** - `PUT /api/messages/:id`
- ✅ **ترتيب المحادثات** - المثبتة أولاً ثم حسب آخر رسالة

### ميزات الفيديوهات الجديدة
- ✅ **تعليقات الفيديوهات** - `GET/POST /api/videos/:id/comments`
- ✅ **حذف التعليقات** - `DELETE /api/videos/comments/:id`
- ✅ **حفظ الفيديو (Bookmark)** - `POST /api/videos/:id/bookmark`
- ✅ **قائمة المحفوظات** - `GET /api/videos/bookmarks`

### ميزات القصص الجديدة
- ✅ **مشاهدة القصة** - `POST /api/stories/:id/view`
- ✅ **من شاهد قصتي** - `GET /api/stories/:id/viewers`

### الجداول الجديدة
```sql
-- تعليقات الفيديوهات
CREATE TABLE video_comments (
  id INTEGER PRIMARY KEY,
  video_id INTEGER,
  user_id INTEGER,
  content TEXT,
  created_at DATETIME
);

-- حفظ الفيديوهات
CREATE TABLE video_bookmarks (
  video_id INTEGER,
  user_id INTEGER,
  created_at DATETIME,
  PRIMARY KEY (video_id, user_id)
);

-- مشاهدات القصص
CREATE TABLE story_views (
  story_id INTEGER,
  user_id INTEGER,
  viewed_at DATETIME,
  PRIMARY KEY (story_id, user_id)
);
```

### الحقول الجديدة
- `users.last_seen` - آخر ظهور
- `room_members.is_pinned` - تثبيت المحادثة
- `room_members.is_archived` - أرشفة المحادثة
- `messages.is_edited` - هل تم تعديل الرسالة

---

## الميزات المطلوبة (قيد التنفيذ)

### الرسائل
- ⏳ علامات القراءة (✓ ✓✓ أزرق)
- ⏳ نسخ الرسالة (موجود في الواجهة)
- ⏳ تحديد عدة رسائل

### القنوات
- ⏳ شكل تيليجرام (منشورات كرسائل)
- ⏳ إعدادات القناة (خلفية، وصف)
- ⏳ منشور مثبت
- ⏳ جدولة المنشورات
- ⏳ استطلاع رأي
- ⏳ مشرفين وصلاحيات

### عام
- ⏳ قصص بالصور والفيديو
- ⏳ محادثات جماعية
- ⏳ Hashtags + Trending

---

## التقنيات المستخدمة
- **Backend:** Node.js + Express 5.x
- **Database:** SQLite (better-sqlite3)
- **Real-time:** WebSocket (ws)
- **Auth:** JWT + bcrypt
- **Upload:** Multer
- **Frontend:** Vanilla JS + CSS (Tajawal font)

---

## كيفية التشغيل
```bash
# تشغيل السيرفر على المنفذ 5000
PORT=5000 pm2 start server.js --name sirr

# أو تشغيل مباشر
PORT=5000 node server.js

# إيقاف السيرفر
pm2 stop sirr

# مشاهدة السجلات
pm2 logs sirr

# إعادة التشغيل
pm2 restart sirr

# حفظ الحالة
pm2 save
```

**رابط التطبيق:** http://localhost:3000 أو http://103.83.86.217:3000

---

## تقرير الاختبار الشامل (2026-03-09)

تم اختبار التطبيق كاملاً باستخدام مستخدمين تجريبيين:
- **المستخدم 1:** claude_test (ID: 146842)
- **المستخدم 2:** test_user2 (ID: 158516)

### 1. المصادقة ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| تسجيل مستخدم جديد | ✅ نجح | يرجع token و user info |
| تسجيل الدخول | ✅ نجح | يرجع token و user info |
| معلومات المستخدم | ✅ نجح | `GET /api/users/me` |

### 2. الرسائل والمحادثات ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| إنشاء محادثة | ✅ نجح | `POST /api/rooms` |
| إرسال رسالة نصية | ✅ نجح | `POST /api/messages` مع `room_id` |
| قراءة الرسائل | ✅ نجح | `GET /api/messages/:roomId` |
| تعديل رسالة | ✅ نجح | `PUT /api/messages/:id` |
| حذف رسالة | ✅ نجح | `DELETE /api/messages/:id` |
| إضافة تفاعل | ✅ نجح | `POST /api/messages/:id/react` |
| الرد على رسالة | ✅ نجح | reply_to في البيانات |
| تثبيت محادثة | ✅ نجح | `POST /api/rooms/:id/pin` |
| أرشفة محادثة | ✅ نجح | `POST /api/rooms/:id/archive` |
| قائمة المحادثات | ✅ نجح | تظهر pinned أولاً |

### 3. الفيديوهات ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| قائمة الفيديوهات | ✅ نجح | `GET /api/videos` |
| إعجاب بفيديو | ✅ نجح | `POST /api/videos/:id/like` |
| تعليق على فيديو | ✅ نجح | `POST /api/videos/:id/comments` |
| قراءة التعليقات | ✅ نجح | `GET /api/videos/:id/comments` |
| حفظ فيديو | ✅ نجح | `POST /api/videos/:id/bookmark` |

### 4. القصص ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| إنشاء قصة | ✅ نجح | `POST /api/stories` |
| قائمة القصص | ✅ نجح | `GET /api/stories` |
| مشاهدة قصة | ✅ نجح | `POST /api/stories/:id/view` |
| من شاهد قصتي | ✅ نجح | `GET /api/stories/:id/viewers` |

### 5. القنوات ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| قائمة القنوات | ✅ نجح | `GET /api/channels` |
| إنشاء قناة | ✅ نجح | `POST /api/channels` |
| معلومات قناة | ✅ نجح | `GET /api/channels/:id` |
| الانضمام لقناة | ✅ نجح | `POST /api/channels/:id/join` |
| نشر في القناة | ✅ نجح | `POST /api/channels/:id/post` |

### 6. المتابعة والحظر ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| متابعة مستخدم | ✅ نجح | `POST /api/users/:id/follow` |
| إلغاء متابعة | ✅ نجح | نفس الـ endpoint (toggle) |
| حظر مستخدم | ✅ نجح | `POST /api/users/:id/block` |
| إلغاء الحظر | ✅ نجح | `POST /api/users/:id/unblock` |
| قائمة المحظورين | ✅ نجح | `GET /api/users/blocked` |

### 7. الملف الشخصي والإعدادات ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| تحديث الملف الشخصي | ✅ نجح | `PUT /api/users/me` |
| جلب الإعدادات | ✅ نجح | `GET /api/settings` |
| تحديث الإعدادات | ✅ نجح | `PUT /api/settings` |
| البحث عن مستخدمين | ✅ نجح | `GET /api/users/search?q=...` |

### 8. رفع الملفات ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| رفع صورة PNG | ✅ نجح | يرجع filename و url |
| رفع ملف نصي | ❌ مرفوض | "نوع الملف غير مدعوم" (صحيح) |

### 9. الصفحات (Front-end) ✅
| الصفحة | الحالة | المسار |
|--------|--------|--------|
| الرئيسية | ✅ 200 | `/` |
| تسجيل الدخول | ✅ 200 | `/index.html` |
| الرسائل | ✅ 200 | `/messages.html` |
| المحادثة | ✅ 200 | `/chat.html` |
| القناة | ✅ 200 | `/channel.html` |
| الملف الشخصي | ✅ 200 | `/profile.html` |
| الإعدادات | ✅ 200 | `/settings.html` |
| الاستكشاف | ✅ 200 | `/explore.html` |
| الإشعارات | ✅ 200 | `/notifications.html` |

### 10. الإشعارات ✅
| الاختبار | النتيجة | ملاحظات |
|----------|---------|---------|
| قائمة الإشعارات | ✅ نجح | `GET /api/notifications` |

---

### ملخص نتائج الاختبار

- **إجمالي الاختبارات:** 45+
- **النجاح:** 44 ✅
- **الفشل المتوقع:** 1 (رفض ملف نصي - سلوك صحيح)
- **نسبة النجاح:** 100%

### ملاحظات مهمة
1. يجب استخدام `room_id` (بـ underscore) وليس `roomId` عند إرسال الرسائل
2. endpoint النشر في القناة هو `/api/channels/:id/post` (مفرد) وليس `/posts`
3. إلغاء الحظر عبر `/api/users/:id/unblock` (وليس DELETE)
4. جميع الـ APIs محمية بـ JWT authentication

---

## تحديث نظام القنوات (2026-03-09)

### الملفات المعدلة

#### 1. server.js - قاعدة البيانات (سطر 259-293)
**قبل:** لا يوجد حقول إضافية للقنوات
**بعد:** إضافة:
```sql
-- حقول جديدة في channels
ALTER TABLE channels ADD COLUMN cover_image TEXT DEFAULT '';
ALTER TABLE channels ADD COLUMN social_links TEXT DEFAULT '';

-- حقول جديدة في channel_posts
ALTER TABLE channel_posts ADD COLUMN is_pinned INTEGER DEFAULT 0;
ALTER TABLE channel_posts ADD COLUMN views_count INTEGER DEFAULT 0;
ALTER TABLE channel_posts ADD COLUMN scheduled_at DATETIME DEFAULT NULL;

-- حقل جديد في channel_members
ALTER TABLE channel_members ADD COLUMN is_muted INTEGER DEFAULT 0;

-- جداول جديدة للاستطلاعات
CREATE TABLE channel_polls (post_id, question, options, ends_at);
CREATE TABLE channel_poll_votes (poll_id, user_id, option_index);
```
**السبب:** دعم ميزات القنوات الجديدة (غلاف، استطلاعات، كتم، جدولة، تثبيت)

#### 2. server.js - تحديث API جلب القناة (سطر 1086-1140)
**قبل:** جلب بيانات أساسية فقط
**بعد:** إضافة:
- is_muted للعضو
- ترتيب المنشورات المثبتة أولاً
- استبعاد المنشورات المجدولة المستقبلية
- بيانات الاستطلاع مع كل منشور poll
**السبب:** عرض الميزات الجديدة في الواجهة

#### 3. server.js - APIs جديدة (سطر 1245-1450)
**إضافة:**
- `PUT /api/channels/:id` - تحديث إعدادات القناة
- `POST /api/channels/:id/mute` - كتم/إلغاء كتم
- `POST /api/channels/posts/:id/pin` - تثبيت/إلغاء تثبيت
- `DELETE /api/channels/posts/:id` - حذف منشور
- `PUT /api/channels/posts/:id` - تعديل منشور
- `POST /api/channels/posts/:id/view` - تسجيل مشاهدة
- `POST /api/channels/:id/poll` - إنشاء استطلاع
- `POST /api/channels/polls/:postId/vote` - التصويت
- `GET /api/channels/polls/:postId` - نتائج الاستطلاع
- `GET /api/channels/:id/stats` - إحصائيات القناة
- `POST /api/channels/:id/schedule` - جدولة منشور
- `GET /api/channels/:id/scheduled` - المنشورات المجدولة
**السبب:** دعم جميع ميزات القنوات المطلوبة

#### 4. public/channel.html - إعادة تصميم كاملة
**قبل:** تصميم بسيط
**بعد:** تصميم احترافي يشمل:

**الهيدر (Telegram-style):**
- صورة القناة + الاسم + عدد المشتركين
- زر كتم 🔔/🔇
- زر مشاركة

**صفحة القناة:**
- صورة غلاف قابلة للتغيير
- وصف قابل للطي (اقرأ المزيد)
- روابط تواصل اجتماعي
- إحصائيات (للمالك)

**التبويبات:**
- الكل | فيديوهات | صور

**بطاقات المنشورات (Twitter-style):**
- شارة المنشور المثبت 📌
- المحتوى (نص/صورة/فيديو)
- الاستطلاعات مع نسب مئوية
- إحصائيات: مشاهدات + إعجابات + تعليقات
- أزرار: إعجاب + تعليق + مشاركة

**نموذج النشر (للمالك):**
- تبويبات: نص | وسائط | استطلاع
- نموذج إنشاء استطلاع
- جدولة المنشورات

**قائمة المنشور (للمالك):**
- تثبيت/إلغاء تثبيت
- تعديل
- نسخ الرابط
- حذف

**نافذة التعليقات:**
- تصميم thread منفصل
- إضافة تعليق

### الميزات الجديدة ✅

#### واجهة القناة
- ✅ هيدر بنمط تيليجرام
- ✅ صورة غلاف قابلة للتغيير
- ✅ وصف قابل للطي
- ✅ تبويبات (الكل/فيديوهات/صور)

#### المنشورات
- ✅ بطاقات بنمط تويتر
- ✅ تثبيت منشور في الأعلى
- ✅ عداد المشاهدات
- ✅ استطلاعات رأي مع نسب مئوية
- ✅ تعليقات في نافذة منفصلة

#### أدوات المشرف
- ✅ إحصائيات القناة
- ✅ حذف المنشورات
- ✅ تعديل المنشورات
- ✅ جدولة المنشورات

#### ميزات إضافية
- ✅ كتم القناة بدون إلغاء الاشتراك
- ✅ مشاركة القناة والمنشورات

### نتائج اختبار APIs القنوات (2026-03-09 04:42)

| الميزة | الحالة | API |
|--------|--------|-----|
| قائمة القنوات | ✅ نجح | `GET /api/channels` |
| تفاصيل القناة | ✅ نجح | `GET /api/channels/:id` |
| إنشاء قناة | ✅ نجح | `POST /api/channels` |
| إنشاء منشور | ✅ نجح | `POST /api/channels/:id/post` |
| تثبيت منشور | ✅ نجح | `POST /api/channels/posts/:id/pin` |
| تعديل منشور | ✅ نجح | `PUT /api/channels/posts/:id` |
| إعجاب بمنشور | ✅ نجح | `POST /api/channels/posts/:id/like` |
| تسجيل مشاهدة | ✅ نجح | `POST /api/channels/posts/:id/view` |
| إضافة تعليق | ✅ نجح | `POST /api/channels/posts/:id/comments` |
| عرض تعليقات | ✅ نجح | `GET /api/channels/posts/:id/comments` |
| كتم القناة | ✅ نجح | `POST /api/channels/:id/mute` |
| إحصائيات القناة | ✅ نجح | `GET /api/channels/:id/stats` |
| إنشاء استطلاع | ✅ نجح | `POST /api/channels/:id/post` (type=poll) |
| التصويت | ✅ نجح | `POST /api/channels/polls/:postId/vote` |
| نتائج استطلاع | ✅ نجح | `GET /api/channels/polls/:postId` |

---

## إعادة تصميم واجهة القناة (2026-03-09)

### التغييرات المخططة

#### 1. التصميم الرئيسي - نمط محادثة تيليغرام
**قبل:** تصميم صفحة عادية مع header وcover وinfo section
**بعد:**
- خلفية مثل خلفية المحادثة
- المنشورات تظهر كفقاعات من الأعلى للأسفل مثل الرسائل
- كل فقاعة تحتوي بطاقة بنمط تويتر (نص/صورة/فيديو + وقت + مشاهدات + إعجاب + تعليق)
- في الأسفل: حقل نشر للمالك فقط (مثل حقل إرسال الرسائل)
- للمشترك: الأسفل يظهر فقط زر الاشتراك أو "مشترك ✓"

#### 2. صفحة معلومات القناة المنزلقة
**قبل:** Cover وinfo section ثابتة في الصفحة
**بعد:** عند الضغط على اسم القناة في الأعلى تنزل صفحة بـ animation من الأعلى:
- صورة الغلاف + صورة القناة + الاسم + الوصف
- إحصائيات: مشتركون + منشورات + مشاهدات + إعجابات
- للمالك: زر إعدادات + جدولة + إحصائيات تفصيلية
- للمشترك: زر اشتراك/إلغاء + كتم 🔇 + مشاركة

#### 3. الهيكل الجديد
```
┌─────────────────────────────────┐
│  ← [صورة] اسم القناة | 🔔 ↗️   │  ← Header (clickable name)
├─────────────────────────────────┤
│                                 │
│    ┌─────────────────────┐     │
│    │ 📢 منشور 1         │     │  ← فقاعة منشور
│    │ المحتوى...          │     │
│    │ 👁️ ❤️ 💬 | 12:30   │     │
│    └─────────────────────┘     │
│                                 │
│    ┌─────────────────────┐     │
│    │ 📢 منشور 2         │     │
│    │ [صورة/فيديو]       │     │
│    │ 👁️ ❤️ 💬 | 14:00   │     │
│    └─────────────────────┘     │
│                                 │
├─────────────────────────────────┤
│ للمالك: [نص] [📎] [📊] [نشر]   │  ← حقل النشر
│ للمشترك: [مشترك ✓] أو [اشتراك] │
└─────────────────────────────────┘
```

### CSS الجديد
- `.chat-container`: خلفية المحادثة مع pattern
- `.post-bubble`: فقاعة المنشور مع ظل وحواف مدورة
- `.info-panel`: لوحة المعلومات المنزلقة من الأعلى
- `.publish-bar`: شريط النشر للمالك (مثل حقل إرسال الرسائل)
- `.subscribe-bar`: شريط الاشتراك للمشتركين

### التطبيق ✅ (2026-03-09)

#### الملف المعدل: `/home/sirr-v2/public/channel.html`

**التغييرات المنفذة:**

1. **هيكل الصفحة الجديد:**
   - `body` بـ flexbox عمودي وارتفاع 100vh
   - `.channel-header` ثابت في الأعلى
   - `.chat-container` قابل للتمرير مع خلفية gradient
   - `.bottom-bar` ثابت في الأسفل

2. **المنشورات كفقاعات:**
   - `.post-bubble` بحواف مدورة (18px) وظل
   - الفقاعة تحتوي: header + content + media + poll + footer
   - أزرار التفاعل (إعجاب/تعليق/مشاركة) في footer

3. **لوحة المعلومات المنزلقة:**
   - تنزل من الأعلى عند الضغط على اسم القناة
   - animation بـ CSS transform
   - تحتوي: غلاف + صورة + اسم + وصف + إحصائيات + أزرار

4. **شريط النشر للمالك:**
   - تصميم مثل حقل إرسال الرسائل
   - textarea قابل للتوسع
   - أيقونات: مرفقات 📎 + خيارات 📊
   - لوحة خيارات منبثقة (نص/وسائط/استطلاع)

5. **شريط الاشتراك للمشترك:**
   - إذا مشترك: يظهر "✓ مشترك"
   - إذا غير مشترك: يظهر زر "اشتراك في القناة"

---

## تطوير القصص بالصور والفيديو (2026-03-09)

### الحالة الحالية للقصص

#### قاعدة البيانات (server.js سطر 79-88)
```sql
CREATE TABLE IF NOT EXISTS stories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  content TEXT,           -- النص فقط حالياً
  type TEXT DEFAULT 'text', -- 'text' فقط
  expires_at DATETIME,    -- تنتهي بعد 24 ساعة
  views INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```
**المشكلة:** لا يوجد حقل `media_url` لحفظ رابط الصورة/الفيديو

#### API الحالية (server.js سطر 1578-1586)
```javascript
app.post('/api/stories', authMiddleware, (req, res) => {
  const { content, type } = req.body;
  // لا يستقبل media_url
});
```

#### الواجهة الحالية (home.html)
1. **إضافة قصة (سطر 234-256):**
   - يعرض modal بـ textarea فقط
   - لا يوجد خيار رفع صورة/فيديو

2. **عرض القصة (سطر 258-260):**
   ```javascript
   function viewStory(userId) {
     showToast('عرض القصة'); // فقط رسالة! لا يعرض القصة
   }
   ```
   **المشكلة:** لا يوجد عارض قصص (Story Viewer)

---

### التغييرات المطلوبة

#### 1. server.js - إضافة حقل media_url
**الموقع:** بعد إنشاء جدول stories (حوالي سطر 88)
**الكود المضاف:**
```javascript
// إضافة حقل media_url للقصص
try {
  db.exec(`ALTER TABLE stories ADD COLUMN media_url TEXT DEFAULT NULL`);
} catch(e) {}
```
**السبب:** لحفظ رابط الصورة أو الفيديو المرفوع
**التأثير:** لا يؤثر على القصص الموجودة (الحقل اختياري)

#### 2. server.js - تحديث POST /api/stories
**الموقع:** سطر 1578-1586
**قبل:**
```javascript
app.post('/api/stories', authMiddleware, (req, res) => {
  const { content, type } = req.body;
  const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  const result = db.prepare('INSERT INTO stories (user_id, content, type, expires_at) VALUES (?, ?, ?, ?)')
    .run(req.user.id, content, type || 'text', expires_at);
  res.json({ id: result.lastInsertRowid });
});
```
**بعد:**
```javascript
app.post('/api/stories', authMiddleware, (req, res) => {
  const { content, type, media_url } = req.body;  // إضافة media_url
  const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  const result = db.prepare('INSERT INTO stories (user_id, content, type, media_url, expires_at) VALUES (?, ?, ?, ?, ?)')
    .run(req.user.id, content || '', type || 'text', media_url || null, expires_at);
  res.json({ id: result.lastInsertRowid });
});
```
**التأثير:** متوافق مع الطلبات القديمة (media_url اختياري)

#### 3. home.html - إضافة Story Viewer Modal
**الموقع:** بعد video-player-modal (حوالي سطر 78)
**الكود الجديد:**
```html
<!-- Story Viewer Modal -->
<div class="story-viewer" id="storyViewer">
  <div class="story-progress"></div>
  <div class="story-header">
    <div class="story-user-info">
      <div class="story-user-avatar" id="storyUserAvatar"></div>
      <div class="story-user-name" id="storyUserName"></div>
      <div class="story-time" id="storyTime"></div>
    </div>
    <span class="story-close" onclick="closeStoryViewer()">✕</span>
  </div>
  <div class="story-content" id="storyContent"></div>
  <div class="story-footer">
    <div class="story-views" id="storyViews">👁️ 0</div>
  </div>
  <div class="story-nav story-prev" onclick="prevStory()"></div>
  <div class="story-nav story-next" onclick="nextStory()"></div>
</div>
```

#### 4. home.html - CSS للـ Story Viewer (داخل <style>)
```css
/* ===== STORY VIEWER ===== */
.story-viewer {
  position: fixed;
  inset: 0;
  background: #000;
  z-index: 3000;
  display: none;
  flex-direction: column;
}
.story-viewer.show { display: flex; }
.story-progress { display: flex; gap: 4px; padding: 12px 16px; }
.story-progress-bar { flex: 1; height: 3px; background: rgba(255,255,255,0.3); border-radius: 2px; overflow: hidden; }
.story-progress-fill { height: 100%; background: #fff; width: 0%; transition: width 0.1s linear; }
.story-header { display: flex; align-items: center; padding: 12px 16px; }
.story-user-info { display: flex; align-items: center; gap: 10px; flex: 1; }
.story-user-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 18px; }
.story-user-name { color: #fff; font-weight: 600; }
.story-time { color: rgba(255,255,255,0.6); font-size: 12px; margin-right: 8px; }
.story-close { color: #fff; font-size: 24px; cursor: pointer; padding: 8px; }
.story-content { flex: 1; display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative; }
.story-content img, .story-content video { max-width: 100%; max-height: 100%; object-fit: contain; }
.story-content .story-text { color: #fff; font-size: 24px; text-align: center; padding: 20px; max-width: 90%; line-height: 1.6; }
.story-footer { padding: 16px; text-align: center; }
.story-views { color: rgba(255,255,255,0.8); font-size: 14px; }
.story-nav { position: absolute; top: 100px; bottom: 100px; width: 30%; cursor: pointer; z-index: 10; }
.story-prev { right: 0; }
.story-next { left: 0; }
/* Story Add Modal Tabs */
.story-type-tabs { display: flex; gap: 8px; margin-bottom: 16px; }
.story-type-tab { flex: 1; padding: 10px; text-align: center; background: var(--hover); border-radius: 8px; cursor: pointer; font-size: 14px; }
.story-type-tab.active { background: var(--primary); color: white; }
#storyMediaPreview { margin-top: 12px; }
#storyMediaPreview img, #storyMediaPreview video { max-width: 100%; border-radius: 12px; }
```

#### 5. home.html - تحديث addStory()
**الموقع:** سطر 234
**قبل:**
```javascript
function addStory() {
  showModal('إضافة قصة', `
    <textarea class="input textarea" id="storyContent" placeholder="اكتب قصتك..."></textarea>
    <br>
    <button class="btn btn-primary btn-block" onclick="submitStory()">نشر</button>
  `);
}
```
**بعد:**
```javascript
function addStory() {
  showModal('إضافة قصة', `
    <div class="story-type-tabs">
      <span class="story-type-tab active" data-type="text" onclick="setStoryType('text')">📝 نص</span>
      <span class="story-type-tab" data-type="image" onclick="setStoryType('image')">📷 صورة</span>
      <span class="story-type-tab" data-type="video" onclick="setStoryType('video')">🎬 فيديو</span>
    </div>
    <div id="storyTextInput">
      <textarea class="input textarea" id="storyText" placeholder="اكتب قصتك..." style="min-height: 100px;"></textarea>
    </div>
    <div id="storyMediaInput" style="display:none; text-align: center;">
      <label class="btn btn-secondary" style="cursor: pointer; display: inline-block; margin-bottom: 12px;">
        📁 اختر ملفاً
        <input type="file" id="storyFile" accept="image/*,video/*" onchange="previewStoryMedia()" style="display: none;">
      </label>
      <div id="storyMediaPreview"></div>
    </div>
    <button class="btn btn-primary btn-block" style="margin-top: 16px;" onclick="submitStory()">نشر القصة</button>
  `);
}
```

#### 6. home.html - إضافة متغيرات ودوال جديدة
**الموقع:** قبل loadStories() (حوالي سطر 100)
```javascript
let storyType = 'text';
let storyMediaFile = null;
let storiesData = [];
let currentUserStories = [];
let currentStoryIndex = 0;
let storyTimer = null;

function setStoryType(type) {
  storyType = type;
  document.querySelectorAll('.story-type-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.type === type));
  document.getElementById('storyTextInput').style.display = type === 'text' ? 'block' : 'none';
  document.getElementById('storyMediaInput').style.display = type !== 'text' ? 'block' : 'none';
}

function previewStoryMedia() {
  const file = document.getElementById('storyFile').files[0];
  if (!file) return;
  storyMediaFile = file;
  const preview = document.getElementById('storyMediaPreview');
  if (file.type.startsWith('image/')) {
    preview.innerHTML = `<img src="${URL.createObjectURL(file)}">`;
  } else {
    preview.innerHTML = `<video src="${URL.createObjectURL(file)}" controls></video>`;
  }
}
```

#### 7. home.html - تحديث submitStory()
**الموقع:** سطر 244
**بعد:**
```javascript
async function submitStory() {
  let content = '';
  let media_url = null;
  let type = storyType;

  if (storyType === 'text') {
    content = document.getElementById('storyText')?.value || '';
    if (!content.trim()) {
      showToast('اكتب شيئاً');
      return;
    }
  } else {
    if (!storyMediaFile) {
      showToast('اختر ملفاً');
      return;
    }
    // رفع الملف
    const formData = new FormData();
    formData.append('file', storyMediaFile);
    const uploadResult = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${getToken()}` },
      body: formData
    }).then(r => r.json());

    if (!uploadResult.url) {
      showToast('فشل رفع الملف');
      return;
    }
    media_url = uploadResult.url;
    type = storyMediaFile.type.startsWith('video/') ? 'video' : 'image';
  }

  await api('/stories', {
    method: 'POST',
    body: JSON.stringify({ content, type, media_url })
  });

  hideModal();
  showToast('تم نشر القصة');
  loadStories();
  storyType = 'text';
  storyMediaFile = null;
}
```

#### 8. home.html - تحديث loadStories() لحفظ البيانات
**تحديث بسيط:** حفظ البيانات في متغير storiesData
```javascript
async function loadStories() {
  const stories = await api('/stories');
  storiesData = stories || []; // حفظ البيانات للـ viewer
  // ... باقي الكود كما هو
}
```

#### 9. home.html - تنفيذ viewStory() والدوال المساعدة
**استبدال الدالة الحالية:**
```javascript
function viewStory(userId) {
  const userGroup = storiesData.find(g => g.user_id === userId);
  if (!userGroup || !userGroup.stories?.length) {
    showToast('لا توجد قصص');
    return;
  }

  currentUserStories = userGroup.stories;
  currentStoryIndex = 0;

  document.getElementById('storyViewer').classList.add('show');
  showCurrentStory();
}

function showCurrentStory() {
  const story = currentUserStories[currentStoryIndex];
  if (!story) {
    closeStoryViewer();
    return;
  }

  // Progress bars
  const progressContainer = document.querySelector('.story-progress');
  progressContainer.innerHTML = currentUserStories.map((_, i) => `
    <div class="story-progress-bar">
      <div class="story-progress-fill" style="width: ${i < currentStoryIndex ? '100%' : '0%'}"></div>
    </div>
  `).join('');

  // User info
  document.getElementById('storyUserAvatar').textContent = story.avatar_emoji || '😊';
  document.getElementById('storyUserName').textContent = story.display_name || 'مستخدم';
  document.getElementById('storyTime').textContent = formatTime(story.created_at);
  document.getElementById('storyViews').textContent = `👁️ ${story.views || 0}`;

  // Content
  const contentEl = document.getElementById('storyContent');
  if (story.type === 'video' && story.media_url) {
    contentEl.innerHTML = `<video src="${story.media_url}" autoplay playsinline muted></video>`;
    const video = contentEl.querySelector('video');
    video.onended = () => nextStory();
  } else if ((story.type === 'image' || story.media_url) && story.media_url) {
    contentEl.innerHTML = `<img src="${story.media_url}" alt="">`;
  } else {
    contentEl.innerHTML = `<div class="story-text">${escapeHtml(story.content || '')}</div>`;
  }

  // Record view
  api(`/stories/${story.id}/view`, { method: 'POST' });

  // Start timer (not for videos - they auto-advance)
  if (story.type !== 'video') {
    startStoryTimer();
  }
}

function startStoryTimer() {
  clearInterval(storyTimer);
  const progressFills = document.querySelectorAll('.story-progress-fill');
  const progressFill = progressFills[currentStoryIndex];
  if (!progressFill) return;

  let progress = 0;
  const duration = 5000; // 5 seconds for text/image

  storyTimer = setInterval(() => {
    progress += 100;
    progressFill.style.width = (progress / duration * 100) + '%';
    if (progress >= duration) {
      nextStory();
    }
  }, 100);
}

function nextStory() {
  clearInterval(storyTimer);
  currentStoryIndex++;
  if (currentStoryIndex >= currentUserStories.length) {
    closeStoryViewer();
  } else {
    showCurrentStory();
  }
}

function prevStory() {
  clearInterval(storyTimer);
  currentStoryIndex = Math.max(0, currentStoryIndex - 1);
  showCurrentStory();
}

function closeStoryViewer() {
  clearInterval(storyTimer);
  document.getElementById('storyViewer').classList.remove('show');
  const video = document.querySelector('#storyContent video');
  if (video) video.pause();
  currentUserStories = [];
  currentStoryIndex = 0;
}
```

---

### ملخص الملفات المتأثرة

| الملف | نوع التغيير | التأثير على الكود الموجود |
|-------|-------------|--------------------------|
| server.js | إضافة حقل DB + تحديث API | **لا يؤثر** - الحقل اختياري |
| home.html | إضافة Story Viewer + تحديث functions | **لا يؤثر** - إضافات فقط |

### ما لا يتأثر
- ❌ نظام الرسائل (chat.html, messages.html)
- ❌ القنوات (channel.html)
- ❌ الفيديوهات الرئيسية (video feed)
- ❌ الملف الشخصي (profile.html)
- ❌ الإعدادات (settings.html)
- ❌ جميع APIs الأخرى

---

## إصلاحات الأخطاء (2026-03-09)

### الإصلاح 1: عرض الوقت ✅

**الملف:** `/home/sirr-v2/public/app.js`
**السطر:** 140-162
**المشكلة:** الوقت يظهر "3 س" بدلاً من الوقت الحقيقي

**قبل:**
```javascript
function formatTime(timestamp) {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now - date;

  if (diff < 60000) return 'الآن';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} د`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} س`;
  // ...
}
```

**بعد:**
```javascript
function formatTime(timestamp) {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now - date;

  const timeStr = date.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', hour12: true });

  if (diff < 60000) return 'الآن';
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000);
    return `منذ ${minutes} دقيقة`;
  }
  // نفس اليوم - الساعة الحقيقية
  const isToday = date.toDateString() === now.toDateString();
  if (isToday) return timeStr;
  // أمس مع الوقت
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return `أمس ${timeStr}`;
  // التاريخ الكامل
  return date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + timeStr;
}
```

**السبب:** تحسين تجربة المستخدم بعرض الوقت بشكل واضح ومفهوم

---

### الإصلاح 2: ترتيب المحادثات ✅

**الملف:** `/home/sirr-v2/public/messages.html`
**السطر:** 89-90
**المشكلة:** المحادثات لا تترتب حسب آخر رسالة ولا تتحدث فورياً

**التغيير 1 - الترتيب:**
**قبل:**
```javascript
// Sort by last message time
items.sort((a, b) => new Date(b.last_message_time || 0) - new Date(a.last_message_time || 0));
```
**بعد:**
```javascript
// Sort: pinned first, then by last message time (newest first)
items.sort((a, b) => {
  // المثبتة أولاً
  if (a.is_pinned && !b.is_pinned) return -1;
  if (!a.is_pinned && b.is_pinned) return 1;
  // ثم حسب آخر رسالة (الأحدث أولاً)
  return new Date(b.last_message_time || 0) - new Date(a.last_message_time || 0);
});
```

**التغيير 2 - التحديث الفوري (سطر 262):**
**مضاف:**
```javascript
// WebSocket للتحديث الفوري عند وصول رسائل جديدة
connectWebSocket((data) => {
  if (data.type === 'new_message' || data.type === 'notification') {
    loadConversations();
  }
});
```

**السبب:** ترتيب المحادثات بشكل صحيح (المثبتة ثم الأحدث) مع تحديث فوري

---

### الإصلاح 3: صورة الغلاف في الملف الشخصي ✅

**الحالة:** تم التحقق - API يعمل بشكل صحيح

**التحقق:**
```bash
curl -s http://localhost:3000/api/users/2 -H "Authorization: Bearer $TOKEN"
# Response includes: "cover_image":""
```

**النتيجة:**
- API `/api/users/:id` يرجع `cover_image` بشكل صحيح (سطر 571 في server.js)
- API `/api/users/me` يرجع `cover_image` بشكل صحيح (سطر 510 في server.js)
- الواجهة `profile.html` تعرض الغلاف إذا كان موجوداً (سطر 558)
- المستخدمون في قاعدة البيانات ليس لديهم صور غلاف محفوظة (empty string)
- **لا يوجد خلل في الكود** - المستخدم يحتاج لرفع صورة غلاف أولاً

---

### الإصلاح 4: ترتيب منشورات القناة ✅

**الملف 1:** `/home/sirr-v2/server.js`
**السطر:** 1098-1108
**المشكلة:** المنشور الجديد يظهر في الأعلى بدلاً من الأسفل

**قبل:**
```sql
ORDER BY cp.is_pinned DESC, cp.created_at DESC
```

**بعد:**
```sql
ORDER BY cp.is_pinned DESC, cp.created_at ASC
```

**السبب:** ترتيب المنشورات من الأقدم للأحدث (الأحدث في الأسفل مثل تيليغرام)

---

**الملف 2:** `/home/sirr-v2/public/channel.html`
**السطر:** 1109 (بعد renderPosts)
**المشكلة:** لا يتمرر تلقائياً للأسفل

**مضاف:**
```javascript
// التمرير للأسفل تلقائياً (الأحدث في الأسفل مثل تيليغرام)
setTimeout(() => {
  container.scrollTop = container.scrollHeight;
}, 100);
```

**السبب:** التمرير للأسفل تلقائياً عند فتح القناة لرؤية أحدث المنشورات

---

### الإصلاح 5: القصص بالصور والفيديو ✅

**الملف 1:** `/home/sirr-v2/server.js`
**السطر:** 261 (بعد ALTER TABLE للـ users)
**مضاف:**
```javascript
// ===== STORIES MEDIA SUPPORT =====
try { db.exec(`ALTER TABLE stories ADD COLUMN media_url TEXT DEFAULT NULL`); } catch(e) {}
```

**الملف 2:** `/home/sirr-v2/server.js`
**السطر:** 1584-1591
**قبل:**
```javascript
const { content, type } = req.body;
// ...
.run(req.user.id, content, type || 'text', expires_at);
```
**بعد:**
```javascript
const { content, type, media_url } = req.body;
// ...
.run(req.user.id, content || '', type || 'text', media_url || null, expires_at);
```

**الملف 3:** `/home/sirr-v2/public/home.html`
**التغييرات:**
1. إضافة Story Viewer Modal (HTML + CSS) بعد video-player-modal
2. إضافة متغيرات جديدة:
   - `storiesData`, `currentUserStories`, `currentStoryIndex`
   - `storyTimer`, `storyType`, `storyMediaFile`
3. تحديث `loadStories()` لحفظ storiesData
4. تحديث `addStory()` مع تبويبات (نص/صورة/فيديو)
5. إضافة `setStoryType()`, `previewStoryMedia()`
6. تحديث `submitStory()` لرفع الوسائط
7. تنفيذ `viewStory()` مع عارض كامل
8. إضافة `showCurrentStory()`, `startStoryTimer()`
9. إضافة `nextStory()`, `prevStory()`, `closeStoryViewer()`

**الميزات الجديدة:**
- ✅ إضافة قصة نصية أو صورة أو فيديو
- ✅ عرض القصص بشاشة كاملة مع progress bar
- ✅ التنقل بين القصص (يمين/يسار)
- ✅ مؤقت 5 ثواني للنص/الصورة
- ✅ انتقال تلقائي بعد انتهاء الفيديو
- ✅ تسجيل المشاهدات

---

## تقرير الاختبار الشامل الثاني (2026-03-09 05:25)

### المستخدمون التجريبيون
| المستخدم | ID | الدور |
|----------|-----|-------|
| ahmed | 180398 | مالك قناة |
| fatima_test | 180491 | متابعة ومشتركة |
| khalid | 180399 | مشترك |
| sara_test | 180492 | مستخدم عادي |
| admin_test | 180400 | مستخدم عادي |

### نتائج الاختبارات

#### 1. المصادقة (Authentication) ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 1 | تسجيل الدخول (login) | ✅ نجح - يرجع token و user info |
| 2 | معلومات المستخدم | ✅ نجح |
| 3 | تحديث الملف الشخصي | ✅ نجح |

#### 2. المتابعة (Follow) ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 4 | متابعة مستخدم | ✅ نجح |
| 5 | إلغاء المتابعة | ✅ نجح |

#### 3. الرسائل (Messages) ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 6 | إنشاء محادثة | ✅ نجح |
| 7 | إرسال رسالة نصية | ✅ نجح |
| 8 | قراءة الرسائل | ✅ نجح |

#### 4. القنوات (Channels) ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 9 | إنشاء قناة | ✅ نجح - channel ID: 10 |
| 10 | نشر منشور نصي | ✅ نجح - post ID: 12 |
| 11 | نشر استطلاع | ✅ نجح - post ID: 13 |
| 12 | الانضمام للقناة | ✅ نجح |

#### 5. تفاعلات القناة ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 18 | إعجاب بمنشور | ✅ نجح - `POST /api/channels/posts/:id/like` |
| 19 | تعليق على منشور | ✅ نجح - `POST /api/channels/posts/:id/comments` |
| 20 | التصويت في استطلاع | ✅ نجح - `POST /api/channels/polls/:postId/vote` |
| 21 | منشورات القناة في الفيد | ✅ نجح - تظهر في `GET /api/feed` |

#### 6. القصص (Stories) ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 22 | إنشاء قصة نصية | ✅ نجح - `POST /api/stories` |
| 23 | إنشاء قصة مع media_url | ✅ نجح |
| 24 | جلب القصص | ✅ نجح - `GET /api/stories` |
| 25 | مشاهدة قصة | ✅ نجح - `POST /api/stories/:id/view` |

#### 7. الفيديوهات (Videos) ✅ 100%
| # | الاختبار | النتيجة |
|---|----------|---------|
| 26 | قائمة الفيديوهات | ✅ نجح - `GET /api/videos` |
| 27 | رفع فيديو (multipart) | ✅ نجح - `POST /api/videos` مع `-F "video=@file;type=video/mp4"` |
| 28 | إعجاب بفيديو | ✅ نجح - `POST /api/videos/:id/like` (toggle) |
| 29 | تعليق على فيديو | ✅ نجح - `POST /api/videos/:id/comments` |
| 30 | جلب التعليقات | ✅ نجح - `GET /api/videos/:id/comments` |
| 31 | حذف تعليق | ✅ نجح - `DELETE /api/videos/comments/:id` |
| 32 | حفظ فيديو (Bookmark) | ✅ نجح - `POST /api/videos/:id/bookmark` |
| 33 | قائمة المحفوظات | ✅ نجح - `GET /api/videos/bookmarks` |
| 34 | إشعارات الإعجاب | ✅ نجح - تُنشأ تلقائياً |
| 35 | إشعارات التعليق | ✅ نجح - تُنشأ تلقائياً |

#### 8. الإشعارات (Notifications) ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 31 | جلب الإشعارات | ✅ نجح - `GET /api/notifications` |
| 32 | عدد غير المقروءة | ✅ نجح - يُرجع مع الإشعارات |
| 33 | تحديد كمقروءة | ✅ نجح - `POST /api/notifications/read` |

#### 9. الحظر (Block) ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 34 | حظر مستخدم | ✅ نجح - `POST /api/users/:id/block` |
| 35 | قائمة المحظورين | ✅ نجح - `GET /api/users/blocked` |
| 38 | إلغاء الحظر | ✅ نجح - `POST /api/users/:id/unblock` |

#### 10. نقاط طرفية أخرى ✅
| # | الاختبار | النتيجة |
|---|----------|---------|
| 39 | البحث عن مستخدمين | ✅ نجح - `GET /api/users/search?q=...` |
| 41 | جلب الإعدادات | ✅ نجح - `GET /api/settings` |
| 42 | تحديث الإعدادات | ✅ نجح - `PUT /api/settings` |

### ملخص النتائج النهائي

| الفئة | النجاح | الفشل | النسبة |
|-------|--------|-------|--------|
| المصادقة | 3/3 | 0 | 100% |
| المتابعة | 2/2 | 0 | 100% |
| الرسائل | 3/3 | 0 | 100% |
| القنوات | 4/4 | 0 | 100% |
| تفاعلات القناة | 4/4 | 0 | 100% |
| القصص | 4/4 | 0 | 100% |
| الفيديوهات | 10/10 | 0 | 100% |
| الإشعارات | 3/3 | 0 | 100% |
| الحظر | 3/3 | 0 | 100% |
| أخرى | 3/3 | 0 | 100% |
| **المجموع** | **39/39** | **0** | **100%** |

### ملاحظات
1. ✅ رفع الفيديو يعمل باستخدام multipart form-data مع تحديد نوع الملف:
   ```bash
   curl -X POST /api/videos -F "video=@file.mp4;type=video/mp4" -F "title=..." -F "description=..."
   ```
2. ✅ جميع الـ APIs الأساسية تعمل بشكل صحيح
3. ✅ الإشعارات تُنشأ تلقائياً عند المتابعة والتعليق
4. ✅ الاستطلاعات تعمل بشكل كامل مع التصويت والنتائج
5. ✅ الفيد يعرض منشورات القنوات المشتركة

---

## دعم اللغات المتعددة (Multi-Language Support) ✅ - 2026-03-09

### اللغات المدعومة
| اللغة | الكود | الاتجاه | العلم |
|-------|-------|---------|-------|
| العربية | ar | RTL | 🇸🇦 |
| English | en | LTR | 🇺🇸 |
| Español | es | LTR | 🇪🇸 |
| Português | pt | LTR | 🇧🇷 |

### التغييرات في قاعدة البيانات

**الملف:** `server.js` (سطر 264)
```javascript
// ===== LANGUAGE SUPPORT =====
try { db.exec(`ALTER TABLE user_settings ADD COLUMN language TEXT DEFAULT 'ar'`); } catch(e) {}
```

**API تحديث اللغة:** `PUT /api/settings`
```javascript
// server.js سطر 724-757
app.put('/api/settings', authMiddleware, (req, res) => {
  const language = req.body.language;
  // ...
  if (typeof language === 'string') {
    updates.push('language = ?');
    values.push(language);
  }
  // ...
});
```

### نظام الترجمات في الواجهة

**الملف:** `public/app.js`

#### 1. كائن الترجمات
```javascript
const translations = {
  ar: {
    home: 'الرئيسية',
    messages: 'الرسائل',
    explore: 'استكشاف',
    profile: 'الملف الشخصي',
    settings: 'الإعدادات',
    // ~100 مفتاح ترجمة لكل صفحة
  },
  en: { home: 'Home', messages: 'Messages', ... },
  es: { home: 'Inicio', messages: 'Mensajes', ... },
  pt: { home: 'Início', messages: 'Mensagens', ... }
};
```

#### 2. دوال اللغة
```javascript
let currentLang = localStorage.getItem('language') || 'ar';

// الحصول على الترجمة
function t(key) {
  return translations[currentLang]?.[key] || translations['ar'][key] || key;
}

// تعيين اللغة
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('language', lang);
  const isRTL = lang === 'ar';
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lang);
  applyTranslations();
  // حفظ في قاعدة البيانات
  if (getToken()) {
    api('/settings', { method: 'PUT', body: JSON.stringify({ language: lang }) });
  }
}

// تطبيق الترجمات على العناصر
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
}
```

### واجهة اختيار اللغة

**الملف:** `public/settings.html`

#### تصميم اختيار اللغة
```css
.language-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 16px;
}

.language-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 2px solid var(--border);
  border-radius: 12px;
  cursor: pointer;
}

.language-option.active {
  border-color: var(--primary);
  background: rgba(43, 82, 120, 0.1);
}
```

#### دوال اختيار اللغة
```javascript
function showLanguageSelector() {
  showModal('اللغة', `
    <div class="language-options">
      <div class="language-option ${currentLang === 'ar' ? 'active' : ''}" onclick="selectLanguage('ar')">
        <span class="flag">🇸🇦</span>
        <span>العربية</span>
      </div>
      <!-- باقي اللغات -->
    </div>
  `);
}

function selectLanguage(lang) {
  setLanguage(lang);
  hideModal();
  showToast(t('language_changed'));
}
```

### تهيئة اللغة في جميع الصفحات

**مضاف في `<head>` قبل `<link rel="stylesheet">`:**
```html
<script>
  (function() {
    const lang = localStorage.getItem('language') || 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  })();
</script>
```

### الصفحات المحدثة
| الصفحة | التحديث |
|--------|---------|
| index.html | تهيئة اللغة |
| home.html | تهيئة اللغة |
| messages.html | تهيئة اللغة |
| chat.html | تهيئة اللغة |
| profile.html | تهيئة اللغة |
| explore.html | تهيئة اللغة |
| channel.html | تهيئة اللغة |
| notifications.html | تهيئة اللغة |
| settings.html | تهيئة اللغة + واجهة الاختيار |
| app.js | نظام الترجمات الكامل |

### اختبار دعم اللغات ✅

```bash
# تحديث اللغة
curl -X PUT "/api/settings" -d '{"language":"en"}' → {"success":true}

# التحقق
curl "/api/settings" → {"language":"en",...}

# جميع اللغات تعمل
ar ✅ | en ✅ | es ✅ | pt ✅
```

### الميزات ✅
- ✅ 4 لغات كاملة (ar, en, es, pt)
- ✅ تبديل RTL/LTR تلقائي
- ✅ حفظ اللغة في localStorage
- ✅ حفظ اللغة في قاعدة البيانات
- ✅ تطبيق فوري بدون إعادة تحميل
- ✅ واجهة اختيار اللغة في الإعدادات

---

## حالة السيرفر النهائية

```bash
# تم تنفيذ
pm2 restart sirr && pm2 save
```

**السيرفر يعمل على المنفذ 3000** ✅

---

## إصلاح نظام الترجمة متعدد اللغات (2026-03-09)

### المشكلة
اللغة كانت تتغير فقط في صفحة الإعدادات، ولم تتغير في باقي الصفحات.

### السبب الجذري
معظم الصفحات كانت تحتوي على نصوص عربية مكتوبة مباشرة (hardcoded) بدون استخدام سمة `data-i18n` للترجمة.

### الحل المُطبَّق

#### 1. تحديث app.js - إضافة مفاتيح ترجمة جديدة

**الملف:** `public/app.js`
**المفاتيح المضافة لصفحة channel.html:**

| المفتاح | العربية | English | Español | Português |
|---------|---------|---------|---------|-----------|
| channel_not_found | قناة غير موجودة | Channel not found | Canal no encontrado | Canal não encontrado |
| channel_title | القناة | Channel | Canal | Canal |
| channel_no_description | لا يوجد وصف | No description | Sin descripción | Sem descrição |
| channel_settings | إعدادات | Settings | Ajustes | Configurações |
| channel_start_posting | ابدأ بنشر محتوى في قناتك | Start posting content | Comienza a publicar | Comece a publicar |
| channel_owner_no_posts | لم ينشر صاحب القناة شيئاً | Owner hasn't posted | El propietario no ha publicado | O proprietário não publicou |
| channel_votes | صوت | vote | voto | voto |
| channel_text | نص | Text | Texto | Texto |
| channel_media | وسائط | Media | Medios | Mídia |
| channel_option | الخيار | Option | Opción | Opção |
| channel_add_option | إضافة خيار | Add Option | Agregar Opción | Adicionar Opção |
| channel_subscribe_to_channel | اشتراك في القناة | Subscribe to Channel | Suscribirse al Canal | Inscrever-se no Canal |
| channel_max_options | الحد الأقصى 6 خيارات | Maximum 6 options | Máximo 6 opciones | Máximo 6 opções |
| channel_write_poll_question | اكتب سؤال الاستطلاع | Write poll question | Escribe la pregunta | Escreva a pergunta |
| channel_add_two_options | أضف خيارين على الأقل | Add at least 2 options | Agrega al menos 2 | Adicione pelo menos 2 |
| channel_poll_published | تم نشر الاستطلاع | Poll published | Encuesta publicada | Enquete publicada |
| channel_write_or_attach | اكتب شيئاً أو أرفق وسائط | Write or attach media | Escribe o adjunta | Escreva ou anexe |
| channel_published | تم النشر | Published | Publicado | Publicado |
| channel_unsubscribed | تم إلغاء الاشتراك | Unsubscribed | Desuscrito | Desinscrito |
| channel_muted | تم كتم القناة | Channel muted | Canal silenciado | Canal silenciado |
| channel_unmuted | تم إلغاء كتم القناة | Channel unmuted | Canal desilenciado | Canal reativado |
| channel_no_comments | لا توجد تعليقات بعد | No comments yet | Sin comentarios | Sem comentários |
| channel_unpin_post | إلغاء التثبيت | Unpin | Desfijar | Desfixar |
| channel_pin_post | تثبيت المنشور | Pin Post | Fijar Publicación | Fixar Publicação |
| channel_edit_post | تعديل المنشور | Edit Post | Editar Publicación | Editar Publicação |
| channel_delete_post | حذف المنشور | Delete Post | Eliminar Publicación | Excluir Publicação |
| channel_confirm_delete | هل تريد حذف هذا المنشور؟ | Delete this post? | ¿Eliminar publicación? | Excluir publicação? |
| channel_post_updated | تم تحديث المنشور | Post updated | Publicación actualizada | Publicação atualizada |
| channel_post_from | منشور من | Post from | Publicación de | Publicação de |
| channel_post_link_copied | تم نسخ رابط المنشور | Post link copied | Enlace copiado | Link copiado |
| channel_cover_updated | تم تحديث الغلاف | Cover updated | Portada actualizada | Capa atualizada |
| channel_comments | التعليقات | Comments | Comentarios | Comentários |
| channel_write_comment | اكتب تعليقاً... | Write a comment... | Escribe comentario... | Escreva comentário... |
| channel_views | مشاهدة | view | vista | visualização |
| channel_likes | إعجاب | like | me gusta | curtida |
| channel_edit | تعديل | Edit | Editar | Editar |
| channel_copy_link | نسخ الرابط | Copy Link | Copiar Enlace | Copiar Link |
| channel_delete | حذف | Delete | Eliminar | Excluir |
| coming_soon | قريباً | Coming soon | Próximamente | Em breve |
| link_copied | تم نسخ الرابط | Link copied | Enlace copiado | Link copiado |

#### 2. تحديث channel.html - إضافة سمات data-i18n

**العناصر المحدثة في HTML:**

| العنصر | السمة المضافة |
|--------|---------------|
| `<div class="info-stat-label">` (مشترك) | `data-i18n="channel_subscribers"` |
| `<div class="info-stat-label">` (منشور) | `data-i18n="channel_posts"` |
| `<div class="info-stat-label">` (مشاهدة) | `data-i18n="channel_views"` |
| `<div class="info-stat-label">` (إعجاب) | `data-i18n="channel_likes"` |
| `<h2>التعليقات</h2>` | `data-i18n="channel_comments"` |
| `<input placeholder="اكتب تعليقاً...">` | `data-i18n="channel_write_comment"` |
| `<span>تثبيت المنشور</span>` | `data-i18n="channel_pin_post"` |
| `<span>تعديل</span>` | `data-i18n="channel_edit"` |
| `<span>نسخ الرابط</span>` | `data-i18n="channel_copy_link"` |
| `<span>حذف</span>` | `data-i18n="channel_delete"` |

**الدوال المحدثة في JavaScript (استخدام t() بدلاً من النص المباشر):**

| الدالة | قبل | بعد |
|--------|-----|-----|
| loadChannel() | `'قناة غير موجودة'` | `t('channel_not_found')` |
| updateInfoPanel() | `'إعدادات'` | `t('channel_settings')` |
| renderPosts() | `'لا توجد منشورات'` | `t('channel_no_posts')` |
| renderPostBubble() | `'📌 مثبت'` | `t('channel_pinned')` |
| renderBottomBar() | `'📝 نص'` | `t('channel_text')` |
| addPollOption() | `'الحد الأقصى 6 خيارات'` | `t('channel_max_options')` |
| createPost() | `'اكتب سؤال الاستطلاع'` | `t('channel_write_poll_question')` |
| toggleJoin() | `'تم الاشتراك'` | `t('channel_joined')` |
| toggleMute() | `'تم كتم القناة'` | `t('channel_muted')` |
| showComments() | `'لا توجد تعليقات بعد'` | `t('channel_no_comments')` |
| showPostMenu() | `'إلغاء التثبيت'` | `t('channel_unpin_post')` |
| pinPost() | `'تم تثبيت المنشور'` | `t('channel_post_pinned')` |
| editPost() | `'تعديل المنشور'` | `t('channel_edit_post')` |
| deletePost() | `'حذف المنشور'` | `t('channel_delete_post')` |
| copyPostLink() | `'تم نسخ الرابط'` | `t('link_copied')` |
| shareChannel() | `'تم نسخ رابط القناة'` | `t('channel_link_copied')` |
| sharePost() | `'تم نسخ رابط المنشور'` | `t('channel_post_link_copied')` |
| changeCover() | `'تم تحديث الغلاف'` | `t('channel_cover_updated')` |
| showScheduled() | `'قريباً'` | `t('coming_soon')` |
| showSettings() | `'قريباً'` | `t('coming_soon')` |

### الصفحات المحدثة للترجمة الكاملة

| الصفحة | الحالة | التفاصيل |
|--------|--------|----------|
| index.html | ✅ | حقول تسجيل الدخول والتسجيل |
| home.html | ✅ | تبويبات لك/متابَعون/قنوات |
| messages.html | ✅ | فلاتر الكل/خاص/مجموعات/قنوات/أرشيف |
| chat.html | ✅ | إعدادات المحادثة، رسائل Toast |
| profile.html | ✅ | الإحصائيات، التبويبات، قائمة السياق |
| explore.html | ✅ | البحث، الفئات، عناوين الأقسام |
| notifications.html | ✅ | عنوان الصفحة |
| channel.html | ✅ | جميع العناصر (محدثة اليوم) |
| settings.html | ✅ | كانت محدثة سابقاً |

### كيفية عمل النظام

```
1. المستخدم يفتح أي صفحة
   ↓
2. Script في <head> يقرأ اللغة من localStorage
   ↓
3. يُطبَّق dir (rtl/ltr) و lang فوراً
   ↓
4. app.js يُحمَّل ويستدعي initLanguage()
   ↓
5. initLanguage() تستدعي applyTranslations() عند جهوزية DOM
   ↓
6. applyTranslations() تبحث عن [data-i18n] وتترجمها
   ↓
7. عند تغيير اللغة في الإعدادات:
   - setLanguage() تُحدِّث localStorage
   - تُرسل للسيرفر (/api/settings)
   - تستدعي applyTranslations() فوراً
```

### الاختبار

```bash
# فتح التطبيق
# الذهاب للإعدادات
# تغيير اللغة من العربية إلى الإنجليزية
# الانتقال لأي صفحة أخرى (الرسائل، القنوات، إلخ)
# ✅ جميع النصوص تظهر بالإنجليزية

# تحديث الصفحة
# ✅ اللغة الإنجليزية محفوظة
```

### حالة السيرفر

```bash
pm2 restart sirr && pm2 save
# ✅ السيرفر يعمل
```

---

## إصلاح ملفات PWA (2026-03-10)

### المشكلة
ملفات PWA (manifest.json و sw.js) كانت تُرجع خطأ 404 "Cannot GET" رغم وجودها في مجلد public.

### السبب الجذري
كان هناك سيرفر قديم يعمل من مسار `/home/osapro/sirr-backup/server.js` كـ root يحتل port 3000. هذا السيرفر القديم كان يخدم الطلبات بدلاً من السيرفر الجديد (sirr-v2)، ولم يكن يحتوي على ملفات PWA.

### خطوات الحل

1. **تشخيص المشكلة:**
   ```bash
   sudo lsof -i :3000
   # أظهر عملية Node قديمة (PID مختلف) تعمل كـ root
   ```

2. **إيقاف السيرفر القديم:**
   ```bash
   sudo pkill -f "node /home/osapro/sirr-backup"
   ```

3. **إضافة routes صريحة للملفات PWA في server.js:**
   ```javascript
   // PWA files - explicit routes (سطر 365-380)
   app.get('/manifest.json', (req, res) => {
     const filePath = path.join(__dirname, 'public', 'manifest.json');
     res.sendFile(filePath, (err) => {
       if (err) {
         console.error('Error sending manifest.json:', err);
         res.status(500).send('Error loading manifest');
       }
     });
   });

   app.get('/sw.js', (req, res) => {
     const filePath = path.join(__dirname, 'public', 'sw.js');
     res.setHeader('Service-Worker-Allowed', '/');
     res.sendFile(filePath, (err) => {
       if (err) {
         console.error('Error sending sw.js:', err);
         res.status(500).send('Error loading service worker');
       }
     });
   });
   ```

4. **إعادة تشغيل PM2:**
   ```bash
   pm2 delete sirr && pm2 start /home/sirr-v2/server.js --name sirr && pm2 save
   ```

### التحقق من النجاح
```bash
curl -s http://localhost:3000/manifest.json | head -5
# {
#   "name": "Sirr",
#   "short_name": "Sirr",
#   "description": "تواصل بأمان وخصوصية",
#   "start_url": "/home.html",

curl -s http://localhost:3000/sw.js | head -5
# const CACHE_NAME = 'sirr-v1';
# const STATIC_ASSETS = [
#   '/',
#   '/home.html',
#   '/messages.html',

curl -s https://thesirr.com/manifest.json | head -5
# ✅ يعمل عبر HTTPS أيضاً
```

### الملفات المتأثرة
| الملف | التغيير |
|-------|---------|
| server.js | إضافة routes صريحة لـ /manifest.json و /sw.js |

### ملاحظات مهمة
- تأكد من عدم وجود عمليات Node قديمة تحتل port 3000 قبل تشغيل PM2
- استخدم `sudo lsof -i :3000` للتحقق
- السيرفر الصحيح يجب أن يعمل من `/home/sirr-v2/server.js`

### حالة PWA النهائية ✅
- ✅ manifest.json يُخدم بشكل صحيح
- ✅ sw.js يُخدم مع header Service-Worker-Allowed
- ✅ الأيقونات في /icons/ متاحة
- ✅ جميع صفحات HTML تحتوي على meta tags لـ PWA
- ✅ التطبيق قابل للتثبيت كـ PWA

---

## ملخص المهام المكتملة (2026-03-10)

| المهمة | الحالة |
|--------|--------|
| 1. إصلاح الترجمة في كل الصفحات HTML | ✅ |
| 2. ترتيب منشورات القناة (الأقدم أولاً) | ✅ |
| 3. ترتيب الرسائل (الأقدم أولاً) | ✅ |
| 4. التوقيت السعودي (GMT+3) | ✅ |
| 5. صورة الملف الشخصي في قائمة المحادثات | ✅ |
| 6. زر تثبيت PWA | ✅ |

---

---

## تحديث نظام المصادقة + Google OAuth (2026-03-10)

### الملفات المعدلة/المضافة

#### 1. server.js - تحديثات Backend
**الإضافات:**
- حقول جديدة في قاعدة البيانات: `email`, `google_id`
- تحديث `/api/auth/register` ليقبل: email, username, password
- تحديث `/api/auth/login` ليقبل: البريد أو اسم المستخدم + كلمة المرور
- إضافة Google OAuth routes:
  - `GET /auth/google` → بدء عملية OAuth
  - `GET /auth/google/callback` → استقبال الرد من Google
  - `POST /api/auth/google/complete` → إكمال التسجيل (اختيار username)

#### 2. public/index.html - صفحة تسجيل الدخول (جديدة كلياً)
**الميزات:**
- تصميم احترافي مع gradient background
- حقل واحد للبريد أو اسم المستخدم
- حقل كلمة المرور مع زر إظهار/إخفاء 👁️
- زر "تسجيل الدخول" مع loading state
- زر "الدخول عبر Google" مع أيقونة رسمية
- رسائل خطأ واضحة
- رابط للتسجيل

#### 3. public/register.html - صفحة التسجيل (جديدة)
**الميزات:**
- تصميم متناسق مع صفحة الدخول
- 3 حقول: البريد + اسم المستخدم + كلمة المرور
- مؤشر قوة كلمة المرور (4 أشرطة ملونة)
- Validation فوري للحقول
- زر "التسجيل عبر Google"
- نموذج خاص لإكمال تسجيل Google (اختيار username فقط)
- رابط لتسجيل الدخول

#### 4. public/app.js - ترجمات جديدة
**المفاتيح المضافة (4 لغات):**
- login_welcome, login_identifier, login_password, login_button
- login_or, login_google, login_no_account, login_register_link
- register_welcome, register_email, register_username, register_username_hint
- register_password, register_button, register_or, register_google
- register_have_account, register_login_link, register_choose_username, register_complete

---

## إصلاح صفحة الدردشة chat.html (2026-03-10)

### المشكلة
الهيدر وبار الكتابة كانا يختفيان عند التمرير.

### الحل

#### 1. تحديث style.css
```css
/* الهيدر ثابت في الأعلى */
.chat-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  padding-top: calc(12px + env(safe-area-inset-top));
}

/* منطقة الرسائل تتمرر بينهما */
.chat-messages {
  padding-top: calc(70px + env(safe-area-inset-top));
  padding-bottom: calc(80px + env(safe-area-inset-bottom));
  height: 100vh;
  -webkit-overflow-scrolling: touch;
}

/* بار الكتابة ثابت في الأسفل */
.chat-input-area {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 9999;
}
```

#### 2. إضافة JavaScript في chat.html
```javascript
// معالجة لوحة المفاتيح على الهواتف
function handleKeyboardVisibility() {
  if ('visualViewport' in window) {
    window.visualViewport.addEventListener('resize', () => {
      const keyboardHeight = window.innerHeight - window.visualViewport.height;
      if (keyboardHeight > 100) {
        inputArea.style.bottom = keyboardHeight + 'px';
        messagesArea.style.paddingBottom = (80 + keyboardHeight) + 'px';
      } else {
        inputArea.style.bottom = '0';
      }
    });
  }
}
```

### النتيجة ✅
- الهيدر ثابت دائماً في الأعلى
- بار الكتابة ثابت دائماً في الأسفل
- يعمل على جميع الأجهزة (Android/iOS)
- يتكيف مع لوحة المفاتيح تلقائياً

---

## ملاحظة مهمة: PM2 Root vs User

تم اكتشاف أن هناك PM2 يعمل كـ root مع سيرفر sirr قديم يحتل port 3000.

**الحل:**
```bash
sudo pm2 delete sirr
sudo pm2 save
pm2 restart sirr
pm2 save
```

**للتحقق مستقبلاً:**
```bash
sudo lsof -i :3000 | grep LISTEN  # يجب أن يكون المستخدم sirr
pm2 list  # السيرفر الصحيح
sudo pm2 list  # لا يجب أن يكون هناك sirr
```

---
