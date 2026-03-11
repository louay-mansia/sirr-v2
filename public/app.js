// ===== TRANSLATIONS =====
const translations = {
  ar: {
    // Navigation
    nav_home: 'الرئيسية',
    nav_messages: 'رسائل',
    nav_explore: 'استكشاف',
    nav_profile: 'حسابي',
    nav_settings: 'إعدادات',

    // Settings page
    settings_title: 'الإعدادات',
    settings_edit_profile: 'تعديل الملف الشخصي',
    settings_account: 'الحساب',
    settings_change_password: 'تغيير كلمة المرور',
    settings_change_password_desc: 'تحديث كلمة المرور الخاصة بك',
    settings_appearance: 'المظهر',
    settings_dark_mode: 'الوضع الداكن',
    settings_dark_mode_desc: 'تفعيل المظهر الداكن',
    settings_language: 'اللغة',
    settings_language_desc: 'اختر لغة التطبيق',
    settings_notifications: 'الإشعارات',
    settings_notifications_enable: 'تفعيل الإشعارات',
    settings_notifications_enable_desc: 'استلام جميع الإشعارات',
    settings_messages: 'الرسائل',
    settings_messages_desc: 'إشعارات الرسائل الجديدة',
    settings_likes: 'الإعجابات',
    settings_likes_desc: 'إشعارات الإعجاب بمحتواك',
    settings_comments: 'التعليقات',
    settings_comments_desc: 'إشعارات التعليقات الجديدة',
    settings_followers: 'المتابعون الجدد',
    settings_followers_desc: 'إشعارات المتابعة',
    settings_preview: 'معاينة الرسائل',
    settings_preview_desc: 'عرض محتوى الرسالة في الإشعار',
    settings_privacy: 'الخصوصية والأمان',
    settings_hide_activity: 'إخفاء النشاط',
    settings_hide_activity_desc: 'إخفاء حالة الاتصال والظهور',
    settings_blocked: 'المستخدمون المحظورون',
    settings_blocked_count: 'مستخدم',
    settings_about: 'حول التطبيق',
    settings_about_sirr: 'عن Sirr',
    settings_privacy_policy: 'سياسة الخصوصية',
    settings_terms: 'شروط الاستخدام',
    settings_logout: 'تسجيل الخروج',
    settings_logout_confirm: 'هل تريد تسجيل الخروج؟',
    settings_cancel: 'إلغاء',
    settings_made_with: 'صُنع بـ ❤️',

    // Password change
    password_current: 'كلمة المرور الحالية',
    password_current_placeholder: 'أدخل كلمة المرور الحالية',
    password_new: 'كلمة المرور الجديدة',
    password_new_placeholder: 'أدخل كلمة المرور الجديدة',
    password_confirm: 'تأكيد كلمة المرور',
    password_confirm_placeholder: 'أعد إدخال كلمة المرور',
    password_save: 'حفظ',
    password_required: 'جميع الحقول مطلوبة',
    password_mismatch: 'كلمات المرور غير متطابقة',
    password_short: 'كلمة المرور قصيرة جداً',
    password_changed: 'تم تغيير كلمة المرور بنجاح',

    // Login page
    login_title: 'مرحباً بك في Sirr',
    login_welcome: 'مرحباً بعودتك',
    login_identifier: 'اسم المستخدم أو البريد',
    login_identifier_placeholder: 'أدخل اسم المستخدم أو البريد',
    login_password: 'كلمة المرور',
    login_password_placeholder: 'أدخل كلمة المرور',
    login_button: 'تسجيل الدخول',
    login_submit: 'دخول',
    login_or: 'أو',
    login_google: 'الدخول عبر Google',
    login_no_account: 'ليس لديك حساب؟',
    login_register_link: 'سجّل الآن',

    // Register page
    register_welcome: 'أنشئ حسابك الآن',
    register_email: 'البريد الإلكتروني',
    register_username: 'اسم المستخدم',
    register_username_hint: 'سيظهر كـ @username',
    register_password: 'كلمة المرور',
    register_button: 'إنشاء حساب',
    register_or: 'أو',
    register_google: 'التسجيل عبر Google',
    register_have_account: 'لديك حساب؟',
    register_login_link: 'سجّل دخولك',
    register_choose_username: 'اختر اسم المستخدم',
    register_complete: 'إكمال التسجيل',

    // Blocked users
    blocked_empty: 'لا يوجد مستخدمون محظورون',
    unblock: 'إلغاء الحظر',
    unblocked: 'تم إلغاء الحظر',

    // About
    about_tagline: 'تواصل بأمان وخصوصية',
    about_desc: 'Sirr هو تطبيق تواصل اجتماعي عربي يجمع بين الرسائل الفورية ومشاركة المحتوى. صُمم ليكون سريعاً وآمناً وسهل الاستخدام.',
    about_features: 'الميزات الرئيسية:',
    about_messaging: 'رسائل فورية مع الرد والتفاعلات',
    about_channels: 'قنوات للنشر والمتابعة',
    about_videos: 'مشاركة الفيديوهات',
    about_stories: 'القصص المؤقتة',
    about_voice: 'الرسائل الصوتية',
    about_dark_mode: 'الوضع الداكن',
    about_privacy: 'الخصوصية والأمان',

    // Theme
    theme_dark_enabled: 'تم تفعيل الوضع الداكن',
    theme_light_enabled: 'تم تفعيل الوضع الفاتح',

    // Messages page
    messages_title: 'المحادثات',
    messages_search: 'بحث في المحادثات...',
    messages_empty: 'لا توجد محادثات',
    messages_start: 'ابدأ محادثة جديدة',
    messages_new: 'محادثة جديدة',
    messages_pinned: 'مثبتة',
    messages_archived: 'مؤرشفة',

    // Chat page
    chat_type_message: 'اكتب رسالة...',
    chat_reply: 'رد',
    chat_copy: 'نسخ',
    chat_forward: 'إعادة توجيه',
    chat_edit: 'تعديل',
    chat_delete_all: 'حذف للجميع',
    chat_delete_me: 'حذف لي فقط',
    chat_typing: 'يكتب...',
    chat_online: 'متصل الآن',
    chat_last_seen: 'آخر ظهور',

    // Home page
    home_title: 'الرئيسية',
    home_videos: 'فيديوهات',
    home_following: 'متابَعون',
    home_channels: 'قنوات',
    home_add_story: 'إضافة قصة',
    home_story_text: 'نص',
    home_story_image: 'صورة',
    home_story_video: 'فيديو',
    home_story_placeholder: 'اكتب قصتك...',
    home_publish: 'نشر',

    // Profile page
    profile_title: 'الملف الشخصي',
    profile_follow: 'متابعة',
    profile_following: 'متابَع',
    profile_unfollow: 'إلغاء المتابعة',
    profile_message: 'رسالة',
    profile_share: 'مشاركة',
    profile_followers: 'متابعون',
    profile_following_count: 'متابَعون',
    profile_videos: 'فيديوهات',
    profile_views: 'مشاهدات',
    profile_my_videos: 'فيديوهاتي',
    profile_liked: 'أعجبني',
    profile_edit: 'تعديل الملف الشخصي',
    profile_block: 'حظر',
    profile_report: 'إبلاغ',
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

    // Explore page
    explore_title: 'استكشاف',
    explore_search: 'بحث عن مستخدمين...',
    explore_trending: 'الأكثر رواجاً',
    explore_channels: 'قنوات مميزة',
    explore_suggested: 'مقترحون',

    // Channel page
    channel_subscribe: 'اشتراك',
    channel_subscribed: 'مشترك',
    channel_unsubscribe: 'إلغاء الاشتراك',
    channel_subscribers: 'مشترك',
    channel_owner: 'المالك',
    channel_mute: 'كتم',
    channel_unmute: 'إلغاء الكتم',
    channel_share: 'مشاركة',
    channel_write_post: 'اكتب منشوراً...',
    channel_publish: 'نشر',
    channel_poll: 'استطلاع',
    channel_schedule: 'جدولة',

    // Notifications page
    notifications_title: 'الإشعارات',
    notifications_empty: 'لا توجد إشعارات',
    notifications_mark_read: 'تحديد الكل كمقروء',
    notifications_follow: 'بدأ بمتابعتك',
    notifications_like: 'أعجب بمحتواك',
    notifications_comment: 'علق على منشورك',

    // Common
    loading: 'جاري التحميل...',
    error: 'حدث خطأ',
    success: 'تم بنجاح',
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تعديل',
    close: 'إغلاق',
    send: 'إرسال',
    search: 'بحث',
    now: 'الآن',
    ago_minutes: 'منذ {n} دقيقة',
    yesterday: 'أمس',

    // Login
    login_title: 'تسجيل الدخول',
    login_username: 'اسم المستخدم',
    login_password: 'كلمة المرور',
    login_button: 'دخول',
    login_welcome: 'مرحباً بك في Sirr',
    login_desc: 'تواصل مع أصدقائك بأمان',
    login_tab: 'دخول',
    register_tab: 'تسجيل',
    register_display_name: 'الاسم الظاهر',
    register_button: 'إنشاء حساب',
    username_placeholder: 'أدخل اسم المستخدم',
    password_placeholder: 'أدخل كلمة المرور',
    choose_username: 'اختر اسم مستخدم',
    full_name: 'اسمك الكامل',
    choose_password: 'اختر كلمة مرور',

    // Home page extras
    home_for_you: 'لك',
    home_my_story: 'قصتي',
    home_views: 'مشاهدة',
    home_comment: 'تعليق',
    home_share: 'مشاركة',
    home_save: 'حفظ',
    home_comments: 'التعليقات',
    home_add_comment: 'أضف تعليقاً...',
    home_no_videos: 'لا توجد فيديوهات',
    home_no_videos_desc: 'ابدأ بمتابعة القنوات لرؤية المحتوى',
    home_no_posts: 'لا توجد منشورات',
    home_no_posts_desc: 'اشترك في قنوات لرؤية منشوراتها هنا',
    home_no_following: 'لا توجد فيديوهات',
    home_no_following_desc: 'تابع مستخدمين لرؤية فيديوهاتهم هنا',
    home_write_story: 'اكتب شيئاً',
    home_choose_file: 'اختر ملفاً',
    home_publish_story: 'نشر القصة',
    home_story_published: 'تم نشر القصة',
    home_file_upload_failed: 'فشل رفع الملف',
    home_no_stories: 'لا توجد قصص',
    home_video_saved: 'تم حفظ الفيديو',
    home_video_unsaved: 'تم إزالة الفيديو من المحفوظات',
    home_comment_added: 'تم إضافة التعليق',
    home_no_comments: 'لا توجد تعليقات بعد',

    // Messages page extras
    messages_all: 'الكل',
    messages_private: 'خاص',
    messages_groups: 'مجموعات',
    messages_channels: 'قنوات',
    messages_archive: 'الأرشيف',
    messages_no_messages: 'لا توجد رسائل',
    messages_create_channel: 'إنشاء قناة',
    messages_new_chat: 'محادثة جديدة',
    messages_search_placeholder: 'بحث...',
    messages_no_results: 'لا توجد نتائج',
    messages_channel_name: 'اسم القناة',
    messages_channel_desc: 'وصف مختصر للقناة',
    messages_channel_icon: 'الأيقونة',
    messages_choose: 'اختر',
    messages_create: 'إنشاء القناة',
    messages_enter_name: 'أدخل اسم القناة',
    messages_channel_created: 'تم إنشاء القناة',

    // Chat page extras
    chat_title: 'المحادثة',
    chat_start: 'ابدأ المحادثة',
    chat_send_message: 'أرسل رسالة للبدء',
    chat_settings: 'إعدادات المحادثة',
    chat_wallpaper: 'خلفية المحادثة',
    chat_wallpaper_colors: 'ألوان',
    chat_wallpaper_gradients: 'تدرجات',
    chat_wallpaper_image: 'صورة من الجهاز',
    chat_wallpaper_choose: 'اختر صورة',
    chat_wallpaper_reset: 'إعادة تعيين',
    chat_wallpaper_saved: 'تم حفظ الخلفية',
    chat_wallpaper_reset_done: 'تم إعادة تعيين الخلفية',
    chat_pin: 'تثبيت المحادثة',
    chat_mute: 'كتم المحادثة',
    chat_disappearing: 'رسائل مؤقتة (24 ساعة)',
    chat_search: 'البحث في الرسائل',
    chat_archive: 'أرشفة المحادثة',
    chat_pinned: 'تم تثبيت المحادثة',
    chat_unpinned: 'تم إلغاء التثبيت',
    chat_archived: 'تم أرشفة المحادثة',
    chat_unarchived: 'تم إلغاء الأرشفة',
    chat_muted: 'تم كتم المحادثة',
    chat_unmuted: 'تم إلغاء الكتم',
    chat_disappearing_on: 'تم تفعيل الرسائل المؤقتة',
    chat_disappearing_off: 'تم إلغاء الرسائل المؤقتة',
    chat_message_deleted: 'تم حذف هذه الرسالة 🚫',
    chat_delete_message: 'تم حذف الرسالة',
    chat_message_copied: 'تم نسخ الرسالة',
    chat_edit_message: 'تعديل الرسالة',
    chat_message_edited: 'تم تعديل الرسالة',
    chat_edited_badge: '(تم التعديل)',
    chat_no_search_results: 'لا توجد نتائج',
    chat_cannot_edit: 'لا يمكن تعديل هذه الرسالة',
    chat_forward_title: 'إعادة توجيه',
    chat_forwarded: 'تم إعادة التوجيه',
    chat_no_conversations: 'لا توجد محادثات',
    chat_upload_error: 'خطأ في رفع الملف',
    chat_cancel: 'إلغاء ❌',
    chat_add_caption: 'أضف تعليقاً...',
    chat_view_profile: 'عرض الملف',
    chat_block_user: 'حظر المستخدم',
    chat_block_confirm: 'هل تريد حظر',
    chat_block_desc: 'لن يتمكن من رؤية ملفك الشخصي أو إرسال رسائل إليك.',
    chat_blocked: 'تم حظر المستخدم',
    chat_report_title: 'الإبلاغ عن المستخدم',
    chat_report_reason: 'اختر سبب الإبلاغ:',
    chat_report_spam: 'محتوى مزعج',
    chat_report_harassment: 'مضايقة أو تنمر',
    chat_report_inappropriate: 'محتوى غير لائق',
    chat_report_fake: 'حساب مزيف',
    chat_reported: 'تم إرسال البلاغ',
    chat_user_load_error: 'لا يمكن تحميل معلومات المستخدم',
    chat_data_error: 'خطأ في تحميل البيانات',
    chat_last_videos: 'آخر الفيديوهات',
    chat_image_upload_error: 'خطأ في رفع الصورة',

    // Profile page extras
    profile_edit_bio: 'أضف نبذة عنك...',
    profile_no_videos: 'لم تنشر أي فيديو بعد',
    profile_no_likes: 'لا توجد إعجابات',
    profile_upload_video: '+ نشر فيديو',
    profile_change_photo: 'تغيير الصورة الشخصية',
    profile_upload_photo: 'رفع صورة',
    profile_choose_emoji: 'اختر إيموجي',
    profile_cover_updated: 'تم تحديث الغلاف',
    profile_avatar_updated: 'تم تحديث الصورة',
    profile_saved: 'تم الحفظ',
    profile_no_users: 'لا يوجد مستخدمون',
    profile_video_pinned: 'تم تثبيت الفيديو',
    profile_link_copied: 'تم نسخ رابط الفيديو',
    profile_error: 'خطأ في تحميل الملف الشخصي',
    profile_upload_title: 'نشر فيديو جديد',
    profile_video_title: 'عنوان الفيديو',
    profile_enter_title: 'أدخل عنواناً للفيديو',
    profile_description: 'الوصف',
    profile_description_placeholder: 'وصف مختصر...',
    profile_video_file: 'ملف الفيديو (MP4/WebM - حتى 100MB)',
    profile_choose_video: '📹 اختر فيديو',
    profile_thumbnail: 'صورة مصغرة (اختياري)',
    profile_choose_thumbnail: '🖼️ اختر صورة',
    profile_uploading: 'جارٍ الرفع...',
    profile_publish: 'نشر الفيديو',
    profile_enter_video_title: 'أدخل عنوان الفيديو',
    profile_choose_video_file: 'اختر ملف فيديو',
    profile_size_limit: 'حجم الفيديو يتجاوز 100MB',
    profile_published: 'تم نشر الفيديو',
    profile_upload_error: 'خطأ في رفع الفيديو',
    profile_connection_error: 'خطأ في الاتصال',
    profile_pinned_video: 'فيديو مثبت',
    profile_pin_video: 'تثبيت الفيديو',
    profile_delete_video: 'حذف',
    profile_delete_confirm: 'هل تريد حذف هذا الفيديو؟',
    profile_delete_coming: 'سيتم تنفيذ حذف الفيديو قريباً',

    // Explore page extras
    explore_search_placeholder: '🔍 ابحث عن فيديوهات، قنوات، مستخدمين...',
    explore_all: 'الكل',
    explore_tech: 'تقنية',
    explore_music: 'موسيقى',
    explore_entertainment: 'ترفيه',
    explore_education: 'تعليم',
    explore_sports: 'رياضة',
    explore_top_videos: 'أبرز الفيديوهات',
    explore_featured_channels: 'قنوات مميزة',
    explore_suggested_users: 'مستخدمون مقترحون',
    explore_follower: 'متابع',
    explore_follow: 'متابعة',
    explore_following_btn: 'متابَع',
    explore_no_results: 'لا توجد نتائج',
    explore_try_different: 'جرب كلمات بحث مختلفة',
    explore_results: 'نتائج البحث',

    // Notifications extras
    notifications_no: 'لا توجد إشعارات',
    notifications_appear: 'ستظهر الإشعارات هنا عند وصولها',
    notifications_marked: 'تم تحديد الكل كمقروء',
    notifications_started_following: 'بدأ بمتابعتك',
    notifications_liked_video: 'أعجب بفيديوهاتك',
    notifications_replied: 'رد على رسالتك',
    notifications_mentioned: 'أشار إليك',

    // Channel page
    channel_page: 'القناة',
    channel_info: 'معلومات القناة',
    channel_posts: 'المنشورات',
    channel_all: 'الكل',
    channel_videos_tab: 'فيديوهات',
    channel_photos: 'صور',
    channel_pinned: '📌 مثبت',
    channel_poll_question: 'السؤال',
    channel_poll_options: 'الخيارات',
    channel_poll_add_option: '+ إضافة خيار',
    channel_poll_create: 'إنشاء الاستطلاع',
    channel_poll_vote: 'صوت',
    channel_poll_votes: 'أصوات',
    channel_schedule_title: 'جدولة المنشور',
    channel_schedule_date: 'التاريخ والوقت',
    channel_schedule_btn: 'جدولة',
    channel_scheduled: 'تمت الجدولة',
    channel_post_pinned: 'تم تثبيت المنشور',
    channel_post_unpinned: 'تم إلغاء تثبيت المنشور',
    channel_post_deleted: 'تم حذف المنشور',
    channel_post_edited: 'تم تعديل المنشور',
    channel_link_copied: 'تم نسخ الرابط',
    channel_joined: 'تم الاشتراك',
    channel_left: 'تم إلغاء الاشتراك',
    channel_muted_msg: 'تم كتم القناة',
    channel_unmuted_msg: 'تم إلغاء كتم القناة',
    channel_no_posts: 'لا توجد منشورات بعد',
    channel_stats: 'إحصائيات القناة',
    channel_total_views: 'إجمالي المشاهدات',
    channel_total_likes: 'إجمالي الإعجابات',
    channel_total_comments: 'إجمالي التعليقات',
    channel_read_more: 'اقرأ المزيد',
    channel_comment_placeholder: 'اكتب تعليقاً...',
    channel_not_found: 'قناة غير موجودة',
    channel_title: 'القناة',
    channel_no_description: 'لا يوجد وصف',
    channel_settings: 'إعدادات',
    channel_start_posting: 'ابدأ بنشر محتوى في قناتك',
    channel_owner_no_posts: 'لم ينشر صاحب القناة شيئاً بعد',
    channel_votes: 'صوت',
    channel_text: 'نص',
    channel_media: 'وسائط',
    channel_option: 'الخيار',
    channel_add_option: 'إضافة خيار',
    channel_subscribe_to_channel: 'اشتراك في القناة',
    channel_max_options: 'الحد الأقصى 6 خيارات',
    channel_write_poll_question: 'اكتب سؤال الاستطلاع',
    channel_add_two_options: 'أضف خيارين على الأقل',
    channel_poll_published: 'تم نشر الاستطلاع',
    channel_write_or_attach: 'اكتب شيئاً أو أرفق وسائط',
    channel_published: 'تم النشر',
    channel_unsubscribed: 'تم إلغاء الاشتراك',
    channel_muted: 'تم كتم القناة',
    channel_unmuted: 'تم إلغاء كتم القناة',
    channel_no_comments: 'لا توجد تعليقات بعد',
    channel_unpin_post: 'إلغاء التثبيت',
    channel_pin_post: 'تثبيت المنشور',
    channel_edit_post: 'تعديل المنشور',
    channel_delete_post: 'حذف المنشور',
    channel_confirm_delete: 'هل تريد حذف هذا المنشور؟',
    channel_post_updated: 'تم تحديث المنشور',
    channel_post_from: 'منشور من',
    channel_post_link_copied: 'تم نسخ رابط المنشور',
    channel_cover_updated: 'تم تحديث الغلاف',
    channel_comments: 'التعليقات',
    channel_write_comment: 'اكتب تعليقاً...',
    channel_views: 'مشاهدة',
    channel_likes: 'إعجاب',
    channel_edit: 'تعديل',
    channel_copy_link: 'نسخ الرابط',
    channel_delete: 'حذف',
    coming_soon: 'قريباً',
    link_copied: 'تم نسخ الرابط',

    // PWA
    pwa_install_title: 'ثبّت Sirr',
    pwa_install_desc: 'أضف التطبيق لشاشتك الرئيسية',
    pwa_install: 'تثبيت',
    pwa_installed: 'تم تثبيت التطبيق!',
    pwa_ios_instructions: 'لتثبيت Sirr على جهازك:',

    // New Settings (2026-03-10)
    settings_my_account: 'حسابي',
    settings_my_account_desc: 'معلوماتك الشخصية وكلمة المرور',
    settings_privacy_security: 'الخصوصية والأمان',
    settings_privacy_security_desc: 'التحكم في من يراك ويتواصل معك',
    settings_appearance_language: 'المظهر واللغة',
    settings_appearance_language_desc: 'الثيم والخط ولغة التطبيق',
    settings_notifications_desc: 'إدارة الإشعارات والتنبيهات',
    settings_data_media: 'البيانات والوسائط',
    settings_data_media_desc: 'التخزين والتنزيل التلقائي',

    // Edit Profile
    settings_edit_profile_title: 'تعديل الملف الشخصي',
    settings_display_name: 'الاسم المعروض',
    settings_display_name_hint: 'هذا الاسم سيظهر للآخرين',
    settings_username: 'اسم المستخدم',
    settings_username_hint: 'أحرف إنجليزية وأرقام و _ فقط',
    settings_bio: 'النبذة',
    settings_bio_placeholder: 'أضف نبذة عنك...',
    settings_change_avatar: 'اضغط لتغيير الصورة',
    settings_save_changes: 'حفظ التغييرات',
    settings_profile_saved: 'تم حفظ التغييرات',
    settings_avatar_updated: 'تم تحديث الصورة بنجاح',

    // Account Info
    settings_account_info: 'معلومات حسابي',
    settings_account_info_desc: 'تفاصيل الحساب والإحصائيات',
    settings_user_id: 'معرف المستخدم',
    settings_email: 'البريد الإلكتروني',
    settings_join_date: 'تاريخ الانضمام',
    settings_followers_count: 'المتابعون',
    settings_total_views: 'إجمالي المشاهدات',
    settings_account_private_note: 'هذه المعلومات خاصة بحسابك ولا تُشارك مع أي طرف ثالث',

    // Two Factor Auth
    settings_two_factor: 'التحقق بخطوتين',
    settings_two_factor_enabled: 'مفعّل',
    settings_two_factor_disabled: 'غير مفعّل',
    settings_two_factor_enable: 'تفعيل التحقق بخطوتين',
    settings_two_factor_disable: 'إلغاء التحقق بخطوتين',
    settings_two_factor_protected: 'حسابك محمي بطبقة أمان إضافية',
    settings_two_factor_not_enabled: 'أضف طبقة حماية إضافية لحسابك',
    settings_two_factor_protection: 'حماية من الاختراق',
    settings_two_factor_protection_desc: 'حتى لو حصل شخص على كلمة مرورك',
    settings_two_factor_phone: 'رموز من هاتفك',
    settings_two_factor_phone_desc: 'استخدم Google Authenticator أو Authy',
    settings_two_factor_backup: 'رموز احتياطية',
    settings_two_factor_backup_desc: 'في حال فقدت هاتفك',
    settings_two_factor_enter_password: 'أدخل كلمة المرور للتأكد من هويتك',
    settings_two_factor_enter_secret: 'أدخل الرمز السري في تطبيق المصادقة',
    settings_two_factor_enter_code: 'الرمز المكون من 6 أرقام',
    settings_two_factor_confirm: 'تأكيد وتفعيل',
    settings_two_factor_success: 'تم تفعيل التحقق بخطوتين بنجاح',
    settings_two_factor_disable_warning: 'إلغاء التحقق بخطوتين سيجعل حسابك أقل أماناً',
    settings_two_factor_disabled_success: 'تم إلغاء التحقق بخطوتين',

    // Active Sessions
    settings_active_sessions: 'الجلسات النشطة',
    settings_active_sessions_desc: 'إدارة الأجهزة المتصلة',
    settings_sessions_info: 'هذه قائمة بجميع الأجهزة التي سجلت الدخول إلى حسابك',
    settings_current_session: 'الجلسة الحالية',
    settings_end_session: 'إنهاء',
    settings_end_all_sessions: 'إنهاء جميع الجلسات الأخرى',
    settings_session_ended: 'تم إنهاء الجلسة',
    settings_all_sessions_ended: 'تم إنهاء جميع الجلسات الأخرى',
    settings_no_sessions: 'لا توجد جلسات نشطة',
    settings_active_now: 'نشط الآن',
    settings_minutes_ago: 'منذ {n} دقيقة',
    settings_hours_ago: 'منذ {n} ساعة',
    settings_days_ago: 'منذ {n} يوم',

    // Data & Media
    settings_auto_play: 'التشغيل التلقائي',
    settings_auto_play_images: 'تحميل الصور تلقائياً',
    settings_auto_play_images_desc: 'تحميل الصور عند فتح المحادثات',
    settings_auto_play_videos: 'تشغيل الفيديو تلقائياً',
    settings_auto_play_videos_desc: 'تشغيل الفيديوهات بدون صوت',
    settings_auto_play_gifs: 'تشغيل GIF تلقائياً',
    settings_auto_play_gifs_desc: 'تشغيل الصور المتحركة',
    settings_data_saver: 'توفير البيانات',
    settings_data_saver_mode: 'وضع توفير البيانات',
    settings_data_saver_desc: 'تقليل جودة الوسائط لتوفير البيانات',
    settings_storage: 'التخزين',
    settings_clear_cache: 'مسح الذاكرة المؤقتة',
    settings_clear_cache_desc: 'حذف الملفات المؤقتة',
    settings_cache_cleared: 'تم مسح الذاكرة المؤقتة بنجاح',

    // Delete Account
    settings_delete_account: 'حذف الحساب',
    settings_delete_account_desc: 'حذف حسابك وجميع بياناتك نهائياً',
    settings_danger_zone: 'منطقة الخطر',
    settings_delete_warning: 'تحذير هام',
    settings_delete_warning_desc: 'حذف الحساب إجراء دائم ولا يمكن التراجع عنه',
    settings_delete_consequence_1: 'سيتم حذف جميع رسائلك',
    settings_delete_consequence_2: 'سيتم حذف قنواتك ومنشوراتك',
    settings_delete_consequence_3: 'سيتم حذف فيديوهاتك وقصصك',
    settings_delete_consequence_4: 'لا يمكن استعادة الحساب',
    settings_delete_enter_password: 'أدخل كلمة المرور للتأكيد',
    settings_delete_confirm_text: 'اكتب "حذف حسابي" للتأكيد النهائي',
    settings_delete_button: 'حذف حسابي نهائياً',
    settings_delete_confirm_required: 'يرجى كتابة "حذف حسابي" للتأكيد',

    // Notifications Settings
    settings_notifications_general: 'عام',
    settings_notifications_types: 'أنواع الإشعارات',
    settings_notifications_not_enabled: 'الإشعارات غير مفعلة',
    settings_notifications_enable_browser: 'لتلقي الإشعارات، يجب السماح للمتصفح بإرسالها',
    settings_notifications_allow: 'السماح بالإشعارات',
    settings_notifications_enabled_toast: 'تم تفعيل الإشعارات',

    // Appearance
    settings_appearance_theme: 'المظهر',
    settings_dark_mode_enabled: 'تم تفعيل الوضع الداكن',
    settings_light_mode_enabled: 'تم تفعيل الوضع الفاتح',
    settings_language_changed: 'تم تغيير اللغة',

    // Common
    settings_continue: 'متابعة',
    settings_back: 'رجوع',
    settings_confirm: 'تأكيد',
    settings_user: 'المستخدم',
    settings_users: 'مستخدم',

    // Edit Profile
    settings_edit_profile_title: 'تعديل الملف الشخصي',
    settings_edit_profile_desc: 'الاسم، الصورة، النبذة',
    settings_edit_avatar_hint: 'اضغط لتغيير الصورة',
    settings_display_name: 'الاسم المعروض',
    settings_enter_name: 'أدخل اسمك',
    settings_display_name_hint: 'هذا الاسم سيظهر للآخرين',
    settings_username: 'اسم المستخدم',
    settings_username_hint: 'أحرف إنجليزية وأرقام و _ فقط',
    settings_bio: 'النبذة',
    settings_bio_placeholder: 'أضف نبذة عنك...',
    settings_save_changes: 'حفظ التغييرات',

    // Account Info
    settings_account_info: 'معلومات حسابي',
    settings_account_info_desc: 'تفاصيل الحساب والإحصائيات',
    settings_user_id: 'معرف المستخدم',
    settings_email: 'البريد الإلكتروني',
    settings_join_date: 'تاريخ الانضمام',
    settings_followers: 'المتابعون',
    settings_total_views: 'إجمالي المشاهدات',
    settings_info_private: 'هذه المعلومات خاصة بحسابك ولا تُشارك مع أي طرف ثالث',

    // Change Password
    settings_current_password: 'كلمة المرور الحالية',
    settings_enter_current_password: 'أدخل كلمة المرور الحالية',
    settings_new_password: 'كلمة المرور الجديدة',
    settings_enter_new_password: 'أدخل كلمة المرور الجديدة',
    settings_password_hint: '6 أحرف على الأقل',
    settings_confirm_password: 'تأكيد كلمة المرور',
    settings_reenter_password: 'أعد إدخال كلمة المرور',
    settings_save_password: 'حفظ كلمة المرور',

    // Delete Account
    settings_delete_warning_title: 'تحذير هام',
    settings_delete_warning_text: 'حذف الحساب إجراء دائم ولا يمكن التراجع عنه',
    settings_delete_messages: 'سيتم حذف جميع رسائلك',
    settings_delete_channels: 'سيتم حذف قنواتك ومنشوراتك',
    settings_delete_videos: 'سيتم حذف فيديوهاتك وقصصك',
    settings_delete_no_recovery: 'لا يمكن استعادة الحساب',
    settings_delete_type_confirm: 'اكتب "حذف حسابي" للتأكيد النهائي',
    settings_delete_type_hint: 'اكتب "حذف حسابي"',
    settings_delete_permanently: '🗑️ حذف حسابي نهائياً',

    // Privacy & Security
    settings_security: 'الأمان',
    settings_two_factor_disabled: 'غير مفعّل',
    settings_two_factor_enabled: '✅ مفعّل',
    settings_active_sessions_desc: 'إدارة الأجهزة المتصلة',
    settings_blocked_users: 'المستخدمون المحظورون',
    settings_sessions_info: 'هذه قائمة بجميع الأجهزة التي سجلت الدخول إلى حسابك',

    // Notifications
    settings_notif_disabled: 'الإشعارات غير مفعلة',
    settings_notif_allow_hint: 'لتلقي الإشعارات، يجب السماح للمتصفح بإرسالها',
    settings_notif_allow: 'السماح بالإشعارات',
    settings_general: 'عام',
    settings_enable_notifications: 'تفعيل الإشعارات',
    settings_enable_notifications_desc: 'استلام جميع الإشعارات',
    settings_message_preview: 'معاينة الرسائل',
    settings_message_preview_desc: 'عرض محتوى الرسالة في الإشعار',
    settings_notification_types: 'أنواع الإشعارات',
    settings_notif_messages: 'الرسائل',
    settings_notif_messages_desc: 'إشعارات الرسائل الجديدة',
    settings_notif_likes: 'الإعجابات',
    settings_notif_likes_desc: 'إشعارات الإعجاب بمحتواك',
    settings_notif_comments: 'التعليقات',
    settings_notif_comments_desc: 'إشعارات التعليقات الجديدة',
    settings_notif_follows: 'المتابعون الجدد',
    settings_notif_follows_desc: 'إشعارات المتابعة',

    // Settings Additional
    settings_image_size_error: 'حجم الصورة يجب أن يكون أقل من 5MB',
    settings_upload_failed: 'فشل رفع الصورة',
    settings_name_required: 'الاسم المعروض مطلوب',
    settings_allow_notifications_browser: 'يرجى السماح بالإشعارات من إعدادات المتصفح',
    settings_delete_confirm_phrase: 'حذف حسابي',
    not_specified: 'غير محدد',

    // 2FA Additional
    settings_2fa_enter_code: 'أدخل الرمز المكون من 6 أرقام',
    settings_2fa_enabled_success: 'تم تفعيل التحقق بخطوتين بنجاح',
    settings_2fa_disable_title: 'إلغاء التحقق بخطوتين',
    settings_2fa_disable_warning: 'إلغاء التحقق بخطوتين سيجعل حسابك أقل أماناً',
    settings_2fa_disable_confirm: 'إلغاء التفعيل',
    settings_2fa_disabled_success: 'تم إلغاء التحقق بخطوتين',
    settings_enter_password: 'أدخل كلمة المرور',
    password: 'كلمة المرور',

    // Sessions
    sessions_empty: 'لا توجد جلسات نشطة',
    sessions_active_now: 'نشط الآن',
    sessions_ago: 'منذ',
    sessions_minutes: 'دقيقة',
    sessions_hours: 'ساعة',
    sessions_days: 'يوم',
    sessions_current: 'الجلسة الحالية',
    sessions_end: 'إنهاء',
    sessions_end_all: 'إنهاء جميع الجلسات الأخرى',
    sessions_ended: 'تم إنهاء الجلسة',
    sessions_all_ended: 'تم إنهاء جميع الجلسات الأخرى',

    // Appearance
    settings_appearance: 'المظهر',

    // Additional settings keys (2026-03-10)
    settings_two_factor_off: 'غير مفعّل',
    settings_two_factor_on: 'مفعّل',
    settings_notifications_disabled: 'الإشعارات معطّلة',
    settings_notifications_allow_desc: 'فعّل الإذن من المتصفح لاستقبال الإشعارات'
  },

  en: {
    // Navigation
    nav_home: 'Home',
    nav_messages: 'Messages',
    nav_explore: 'Explore',
    nav_profile: 'Profile',
    nav_settings: 'Settings',

    // Settings page
    settings_title: 'Settings',
    settings_edit_profile: 'Edit Profile',
    settings_account: 'Account',
    settings_change_password: 'Change Password',
    settings_change_password_desc: 'Update your password',
    settings_appearance: 'Appearance',
    settings_dark_mode: 'Dark Mode',
    settings_dark_mode_desc: 'Enable dark theme',
    settings_language: 'Language',
    settings_language_desc: 'Choose app language',
    settings_notifications: 'Notifications',
    settings_notifications_enable: 'Enable Notifications',
    settings_notifications_enable_desc: 'Receive all notifications',
    settings_messages: 'Messages',
    settings_messages_desc: 'New message notifications',
    settings_likes: 'Likes',
    settings_likes_desc: 'Notifications when someone likes your content',
    settings_comments: 'Comments',
    settings_comments_desc: 'New comment notifications',
    settings_followers: 'New Followers',
    settings_followers_desc: 'Follow notifications',
    settings_preview: 'Message Preview',
    settings_preview_desc: 'Show message content in notification',
    settings_privacy: 'Privacy & Security',
    settings_hide_activity: 'Hide Activity',
    settings_hide_activity_desc: 'Hide online status',
    settings_blocked: 'Blocked Users',
    settings_blocked_count: 'users',
    settings_about: 'About',
    settings_about_sirr: 'About Sirr',
    settings_privacy_policy: 'Privacy Policy',
    settings_terms: 'Terms of Service',
    settings_logout: 'Log Out',
    settings_logout_confirm: 'Do you want to log out?',
    settings_cancel: 'Cancel',
    settings_made_with: 'Made with ❤️',

    // Password change
    password_current: 'Current Password',
    password_current_placeholder: 'Enter current password',
    password_new: 'New Password',
    password_new_placeholder: 'Enter new password',
    password_confirm: 'Confirm Password',
    password_confirm_placeholder: 'Re-enter password',
    password_save: 'Save',
    password_required: 'All fields are required',
    password_mismatch: 'Passwords do not match',
    password_short: 'Password is too short',
    password_changed: 'Password changed successfully',

    // Login page
    login_title: 'Welcome to Sirr',
    login_welcome: 'Welcome back',
    login_identifier: 'Username or Email',
    login_identifier_placeholder: 'Enter username or email',
    login_password: 'Password',
    login_password_placeholder: 'Enter your password',
    login_button: 'Sign In',
    login_submit: 'Login',
    login_or: 'or',
    login_google: 'Continue with Google',
    login_no_account: "Don't have an account?",
    login_register_link: 'Sign up',

    // Register page
    register_welcome: 'Create your account',
    register_email: 'Email',
    register_username: 'Username',
    register_username_hint: 'Will appear as @username',
    register_password: 'Password',
    register_button: 'Create Account',
    register_or: 'or',
    register_google: 'Sign up with Google',
    register_have_account: 'Already have an account?',
    register_login_link: 'Sign in',
    register_choose_username: 'Choose a username',
    register_complete: 'Complete Registration',

    // Blocked users
    blocked_empty: 'No blocked users',
    unblock: 'Unblock',
    unblocked: 'Unblocked',

    // About
    about_tagline: 'Connect safely and privately',
    about_desc: 'Sirr is an Arabic social media app combining instant messaging and content sharing. Designed to be fast, secure, and easy to use.',
    about_features: 'Main Features:',
    about_messaging: 'Instant messaging with replies and reactions',
    about_channels: 'Channels for publishing and following',
    about_videos: 'Video sharing',
    about_stories: 'Temporary stories',
    about_voice: 'Voice messages',
    about_dark_mode: 'Dark mode',
    about_privacy: 'Privacy and security',

    // Theme
    theme_dark_enabled: 'Dark mode enabled',
    theme_light_enabled: 'Light mode enabled',

    // Messages page
    messages_title: 'Conversations',
    messages_search: 'Search conversations...',
    messages_empty: 'No conversations',
    messages_start: 'Start a new conversation',
    messages_new: 'New Chat',
    messages_pinned: 'Pinned',
    messages_archived: 'Archived',

    // Chat page
    chat_type_message: 'Type a message...',
    chat_reply: 'Reply',
    chat_copy: 'Copy',
    chat_forward: 'Forward',
    chat_edit: 'Edit',
    chat_delete_all: 'Delete for everyone',
    chat_delete_me: 'Delete for me',
    chat_typing: 'typing...',
    chat_online: 'Online',
    chat_last_seen: 'Last seen',

    // Home page
    home_title: 'Home',
    home_videos: 'Videos',
    home_following: 'Following',
    home_channels: 'Channels',
    home_add_story: 'Add Story',
    home_story_text: 'Text',
    home_story_image: 'Image',
    home_story_video: 'Video',
    home_story_placeholder: 'Write your story...',
    home_publish: 'Publish',

    // Profile page
    profile_title: 'Profile',
    profile_follow: 'Follow',
    profile_following: 'Following',
    profile_unfollow: 'Unfollow',
    profile_message: 'Message',
    profile_share: 'Share',
    profile_followers: 'Followers',
    profile_following_count: 'Following',
    profile_videos: 'Videos',
    profile_views: 'Views',
    profile_my_videos: 'My Videos',
    profile_liked: 'Liked',
    profile_edit: 'Edit Profile',
    profile_block: 'Block',
    profile_report: 'Report',
    profile_posts: 'Posts',
    profile_bio_placeholder: 'Add a bio...',
    profile_joined: 'Member since',
    profile_no_posts: 'No posts yet',
    profile_highlights: 'Highlights',
    profile_new_highlight: 'New',
    profile_post_video: 'Post Video',
    profile_post_image: 'Post Image',
    profile_post_caption: 'Add a caption...',
    profile_publish: 'Publish',
    profile_preview: 'Preview',
    profile_link_copied: 'Link copied ✓',
    profile_copy_link: 'Copy Link',
    profile_delete_post: 'Delete Post',
    profile_confirm_delete: 'Delete this post?',
    profile_all_posts: 'All',
    profile_not_found: 'Profile not found',

    // Explore page
    explore_title: 'Explore',
    explore_search: 'Search for users...',
    explore_trending: 'Trending',
    explore_channels: 'Featured Channels',
    explore_suggested: 'Suggested',

    // Channel page
    channel_subscribe: 'Subscribe',
    channel_subscribed: 'Subscribed',
    channel_unsubscribe: 'Unsubscribe',
    channel_subscribers: 'subscribers',
    channel_owner: 'Owner',
    channel_mute: 'Mute',
    channel_unmute: 'Unmute',
    channel_share: 'Share',
    channel_write_post: 'Write a post...',
    channel_publish: 'Publish',
    channel_poll: 'Poll',
    channel_schedule: 'Schedule',

    // Notifications page
    notifications_title: 'Notifications',
    notifications_empty: 'No notifications',
    notifications_mark_read: 'Mark all as read',
    notifications_follow: 'started following you',
    notifications_like: 'liked your content',
    notifications_comment: 'commented on your post',

    // Common
    loading: 'Loading...',
    error: 'An error occurred',
    success: 'Success',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    send: 'Send',
    search: 'Search',
    now: 'Now',
    ago_minutes: '{n} minutes ago',
    yesterday: 'Yesterday',

    // Login
    login_title: 'Login',
    login_username: 'Username',
    login_password: 'Password',
    login_button: 'Login',
    login_welcome: 'Welcome to Sirr',
    login_desc: 'Connect with friends safely',
    login_tab: 'Login',
    register_tab: 'Register',
    register_display_name: 'Display Name',
    register_button: 'Create Account',
    username_placeholder: 'Enter username',
    password_placeholder: 'Enter password',
    choose_username: 'Choose username',
    full_name: 'Your full name',
    choose_password: 'Choose password',

    // Home page extras
    home_for_you: 'For You',
    home_my_story: 'My Story',
    home_views: 'views',
    home_comment: 'Comment',
    home_share: 'Share',
    home_save: 'Save',
    home_comments: 'Comments',
    home_add_comment: 'Add a comment...',
    home_no_videos: 'No videos',
    home_no_videos_desc: 'Follow channels to see content',
    home_no_posts: 'No posts',
    home_no_posts_desc: 'Subscribe to channels to see their posts',
    home_no_following: 'No videos',
    home_no_following_desc: 'Follow users to see their videos',
    home_write_story: 'Write something',
    home_choose_file: 'Choose file',
    home_publish_story: 'Publish Story',
    home_story_published: 'Story published',
    home_file_upload_failed: 'File upload failed',
    home_no_stories: 'No stories',
    home_video_saved: 'Video saved',
    home_video_unsaved: 'Video removed from saved',
    home_comment_added: 'Comment added',
    home_no_comments: 'No comments yet',

    // Messages page extras
    messages_all: 'All',
    messages_private: 'Private',
    messages_groups: 'Groups',
    messages_channels: 'Channels',
    messages_archive: 'Archive',
    messages_no_messages: 'No messages',
    messages_create_channel: 'Create Channel',
    messages_new_chat: 'New Chat',
    messages_search_placeholder: 'Search...',
    messages_no_results: 'No results',
    messages_channel_name: 'Channel Name',
    messages_channel_desc: 'Short description',
    messages_channel_icon: 'Icon',
    messages_choose: 'Choose',
    messages_create: 'Create Channel',
    messages_enter_name: 'Enter channel name',
    messages_channel_created: 'Channel created',

    // Chat page extras
    chat_title: 'Chat',
    chat_start: 'Start Chat',
    chat_send_message: 'Send a message to start',
    chat_settings: 'Chat Settings',
    chat_wallpaper: 'Chat Wallpaper',
    chat_wallpaper_colors: 'Colors',
    chat_wallpaper_gradients: 'Gradients',
    chat_wallpaper_image: 'Image from Device',
    chat_wallpaper_choose: 'Choose Image',
    chat_wallpaper_reset: 'Reset',
    chat_wallpaper_saved: 'Wallpaper saved',
    chat_wallpaper_reset_done: 'Wallpaper reset',
    chat_pin: 'Pin Chat',
    chat_mute: 'Mute Chat',
    chat_disappearing: 'Disappearing Messages (24h)',
    chat_search: 'Search Messages',
    chat_archive: 'Archive Chat',
    chat_pinned: 'Chat pinned',
    chat_unpinned: 'Chat unpinned',
    chat_archived: 'Chat archived',
    chat_unarchived: 'Chat unarchived',
    chat_muted: 'Chat muted',
    chat_unmuted: 'Chat unmuted',
    chat_disappearing_on: 'Disappearing messages enabled',
    chat_disappearing_off: 'Disappearing messages disabled',
    chat_message_deleted: 'This message was deleted 🚫',
    chat_delete_message: 'Message deleted',
    chat_message_copied: 'Message copied',
    chat_edit_message: 'Edit Message',
    chat_message_edited: 'Message edited',
    chat_edited_badge: '(edited)',
    chat_no_search_results: 'No results',
    chat_cannot_edit: 'Cannot edit this message',
    chat_forward_title: 'Forward',
    chat_forwarded: 'Forwarded',
    chat_no_conversations: 'No conversations',
    chat_upload_error: 'Upload error',
    chat_cancel: 'Cancel ❌',
    chat_add_caption: 'Add caption...',
    chat_view_profile: 'View Profile',
    chat_block_user: 'Block User',
    chat_block_confirm: 'Block',
    chat_block_desc: 'They won\'t be able to see your profile or message you.',
    chat_blocked: 'User blocked',
    chat_report_title: 'Report User',
    chat_report_reason: 'Choose reason:',
    chat_report_spam: 'Spam',
    chat_report_harassment: 'Harassment',
    chat_report_inappropriate: 'Inappropriate content',
    chat_report_fake: 'Fake account',
    chat_reported: 'Report sent',
    chat_user_load_error: 'Cannot load user info',
    chat_data_error: 'Error loading data',
    chat_last_videos: 'Recent Videos',
    chat_image_upload_error: 'Image upload error',

    // Profile page extras
    profile_edit_bio: 'Add bio...',
    profile_no_videos: 'No videos yet',
    profile_no_likes: 'No likes',
    profile_upload_video: '+ Upload Video',
    profile_change_photo: 'Change Profile Photo',
    profile_upload_photo: 'Upload Photo',
    profile_choose_emoji: 'Choose Emoji',
    profile_cover_updated: 'Cover updated',
    profile_avatar_updated: 'Photo updated',
    profile_saved: 'Saved',
    profile_no_users: 'No users',
    profile_video_pinned: 'Video pinned',
    profile_link_copied: 'Link copied',
    profile_error: 'Error loading profile',
    profile_upload_title: 'Upload New Video',
    profile_video_title: 'Video Title',
    profile_enter_title: 'Enter video title',
    profile_description: 'Description',
    profile_description_placeholder: 'Short description...',
    profile_video_file: 'Video File (MP4/WebM - up to 100MB)',
    profile_choose_video: '📹 Choose Video',
    profile_thumbnail: 'Thumbnail (optional)',
    profile_choose_thumbnail: '🖼️ Choose Image',
    profile_uploading: 'Uploading...',
    profile_publish: 'Publish Video',
    profile_enter_video_title: 'Enter video title',
    profile_choose_video_file: 'Choose video file',
    profile_size_limit: 'Video exceeds 100MB',
    profile_published: 'Video published',
    profile_upload_error: 'Upload error',
    profile_connection_error: 'Connection error',
    profile_pinned_video: 'Pinned Video',
    profile_pin_video: 'Pin Video',
    profile_delete_video: 'Delete',
    profile_delete_confirm: 'Delete this video?',
    profile_delete_coming: 'Delete feature coming soon',

    // Explore page extras
    explore_search_placeholder: '🔍 Search videos, channels, users...',
    explore_all: 'All',
    explore_tech: 'Tech',
    explore_music: 'Music',
    explore_entertainment: 'Entertainment',
    explore_education: 'Education',
    explore_sports: 'Sports',
    explore_top_videos: 'Top Videos',
    explore_featured_channels: 'Featured Channels',
    explore_suggested_users: 'Suggested Users',
    explore_follower: 'follower',
    explore_follow: 'Follow',
    explore_following_btn: 'Following',
    explore_no_results: 'No results',
    explore_try_different: 'Try different keywords',
    explore_results: 'Search Results',

    // Notifications extras
    notifications_no: 'No notifications',
    notifications_appear: 'Notifications will appear here',
    notifications_marked: 'All marked as read',
    notifications_started_following: 'started following you',
    notifications_liked_video: 'liked your video',
    notifications_replied: 'replied to your message',
    notifications_mentioned: 'mentioned you',

    // Channel page
    channel_page: 'Channel',
    channel_info: 'Channel Info',
    channel_posts: 'Posts',
    channel_all: 'All',
    channel_videos_tab: 'Videos',
    channel_photos: 'Photos',
    channel_pinned: '📌 Pinned',
    channel_poll_question: 'Question',
    channel_poll_options: 'Options',
    channel_poll_add_option: '+ Add Option',
    channel_poll_create: 'Create Poll',
    channel_poll_vote: 'vote',
    channel_poll_votes: 'votes',
    channel_schedule_title: 'Schedule Post',
    channel_schedule_date: 'Date and Time',
    channel_schedule_btn: 'Schedule',
    channel_scheduled: 'Scheduled',
    channel_post_pinned: 'Post pinned',
    channel_post_unpinned: 'Post unpinned',
    channel_post_deleted: 'Post deleted',
    channel_post_edited: 'Post edited',
    channel_link_copied: 'Link copied',
    channel_joined: 'Subscribed',
    channel_left: 'Unsubscribed',
    channel_muted_msg: 'Channel muted',
    channel_unmuted_msg: 'Channel unmuted',
    channel_no_posts: 'No posts yet',
    channel_stats: 'Channel Statistics',
    channel_total_views: 'Total Views',
    channel_total_likes: 'Total Likes',
    channel_total_comments: 'Total Comments',
    channel_read_more: 'Read more',
    channel_comment_placeholder: 'Write a comment...',
    channel_not_found: 'Channel not found',
    channel_title: 'Channel',
    channel_no_description: 'No description',
    channel_settings: 'Settings',
    channel_start_posting: 'Start posting content on your channel',
    channel_owner_no_posts: 'The owner hasn\'t posted anything yet',
    channel_votes: 'vote',
    channel_text: 'Text',
    channel_media: 'Media',
    channel_option: 'Option',
    channel_add_option: 'Add Option',
    channel_subscribe_to_channel: 'Subscribe to Channel',
    channel_max_options: 'Maximum 6 options',
    channel_write_poll_question: 'Write poll question',
    channel_add_two_options: 'Add at least 2 options',
    channel_poll_published: 'Poll published',
    channel_write_or_attach: 'Write something or attach media',
    channel_published: 'Published',
    channel_unsubscribed: 'Unsubscribed',
    channel_muted: 'Channel muted',
    channel_unmuted: 'Channel unmuted',
    channel_no_comments: 'No comments yet',
    channel_unpin_post: 'Unpin',
    channel_pin_post: 'Pin Post',
    channel_edit_post: 'Edit Post',
    channel_delete_post: 'Delete Post',
    channel_confirm_delete: 'Delete this post?',
    channel_post_updated: 'Post updated',
    channel_post_from: 'Post from',
    channel_post_link_copied: 'Post link copied',
    channel_cover_updated: 'Cover updated',
    channel_comments: 'Comments',
    channel_write_comment: 'Write a comment...',
    channel_views: 'view',
    channel_likes: 'like',
    channel_edit: 'Edit',
    channel_copy_link: 'Copy Link',
    channel_delete: 'Delete',
    coming_soon: 'Coming soon',
    link_copied: 'Link copied',

    // PWA
    pwa_install_title: 'Install Sirr',
    pwa_install_desc: 'Add to your home screen',
    pwa_install: 'Install',
    pwa_installed: 'App installed!',
    pwa_ios_instructions: 'To install Sirr on your device:',

    // New Settings (2026-03-10)
    settings_my_account: 'My Account',
    settings_my_account_desc: 'Personal info and password',
    settings_privacy_security: 'Privacy & Security',
    settings_privacy_security_desc: 'Control who can see and contact you',
    settings_appearance_language: 'Appearance & Language',
    settings_appearance_language_desc: 'Theme, font and app language',
    settings_notifications_desc: 'Manage notifications and alerts',
    settings_data_media: 'Data & Media',
    settings_data_media_desc: 'Storage and auto-download settings',

    // Edit Profile
    settings_edit_profile_title: 'Edit Profile',
    settings_display_name: 'Display Name',
    settings_display_name_hint: 'This name will be visible to others',
    settings_username: 'Username',
    settings_username_hint: 'English letters, numbers and _ only',
    settings_bio: 'Bio',
    settings_bio_placeholder: 'Add a bio...',
    settings_change_avatar: 'Tap to change photo',
    settings_save_changes: 'Save Changes',
    settings_profile_saved: 'Changes saved',
    settings_avatar_updated: 'Photo updated successfully',

    // Account Info
    settings_account_info: 'Account Info',
    settings_account_info_desc: 'Account details and statistics',
    settings_user_id: 'User ID',
    settings_email: 'Email',
    settings_join_date: 'Join Date',
    settings_followers_count: 'Followers',
    settings_total_views: 'Total Views',
    settings_account_private_note: 'This information is private and not shared with third parties',

    // Two Factor Auth
    settings_two_factor: 'Two-Factor Authentication',
    settings_two_factor_enabled: 'Enabled',
    settings_two_factor_disabled: 'Disabled',
    settings_two_factor_enable: 'Enable Two-Factor',
    settings_two_factor_disable: 'Disable Two-Factor',
    settings_two_factor_protected: 'Your account is protected with an extra layer of security',
    settings_two_factor_not_enabled: 'Add an extra layer of protection to your account',
    settings_two_factor_protection: 'Protection from hacking',
    settings_two_factor_protection_desc: 'Even if someone gets your password',
    settings_two_factor_phone: 'Codes from your phone',
    settings_two_factor_phone_desc: 'Use Google Authenticator or Authy',
    settings_two_factor_backup: 'Backup codes',
    settings_two_factor_backup_desc: 'In case you lose your phone',
    settings_two_factor_enter_password: 'Enter your password to verify your identity',
    settings_two_factor_enter_secret: 'Enter the secret code in your authenticator app',
    settings_two_factor_enter_code: '6-digit code',
    settings_two_factor_confirm: 'Confirm and Enable',
    settings_two_factor_success: 'Two-factor authentication enabled successfully',
    settings_two_factor_disable_warning: 'Disabling two-factor will make your account less secure',
    settings_two_factor_disabled_success: 'Two-factor authentication disabled',

    // Active Sessions
    settings_active_sessions: 'Active Sessions',
    settings_active_sessions_desc: 'Manage connected devices',
    settings_sessions_info: 'This is a list of all devices logged into your account',
    settings_current_session: 'Current Session',
    settings_end_session: 'End',
    settings_end_all_sessions: 'End All Other Sessions',
    settings_session_ended: 'Session ended',
    settings_all_sessions_ended: 'All other sessions ended',
    settings_no_sessions: 'No active sessions',
    settings_active_now: 'Active now',
    settings_minutes_ago: '{n} minutes ago',
    settings_hours_ago: '{n} hours ago',
    settings_days_ago: '{n} days ago',

    // Data & Media
    settings_auto_play: 'Auto-play',
    settings_auto_play_images: 'Auto-load images',
    settings_auto_play_images_desc: 'Load images when opening chats',
    settings_auto_play_videos: 'Auto-play videos',
    settings_auto_play_videos_desc: 'Play videos without sound',
    settings_auto_play_gifs: 'Auto-play GIFs',
    settings_auto_play_gifs_desc: 'Play animated images',
    settings_data_saver: 'Data Saver',
    settings_data_saver_mode: 'Data Saver Mode',
    settings_data_saver_desc: 'Reduce media quality to save data',
    settings_storage: 'Storage',
    settings_clear_cache: 'Clear Cache',
    settings_clear_cache_desc: 'Delete temporary files',
    settings_cache_cleared: 'Cache cleared successfully',

    // Delete Account
    settings_delete_account: 'Delete Account',
    settings_delete_account_desc: 'Permanently delete your account and all data',
    settings_danger_zone: 'Danger Zone',
    settings_delete_warning: 'Important Warning',
    settings_delete_warning_desc: 'Deleting your account is permanent and cannot be undone',
    settings_delete_consequence_1: 'All your messages will be deleted',
    settings_delete_consequence_2: 'Your channels and posts will be deleted',
    settings_delete_consequence_3: 'Your videos and stories will be deleted',
    settings_delete_consequence_4: 'Account cannot be recovered',
    settings_delete_enter_password: 'Enter your password to confirm',
    settings_delete_confirm_text: 'Type "delete my account" to confirm',
    settings_delete_button: 'Delete My Account Permanently',
    settings_delete_confirm_required: 'Please type "delete my account" to confirm',

    // Notifications Settings
    settings_notifications_general: 'General',
    settings_notifications_types: 'Notification Types',
    settings_notifications_not_enabled: 'Notifications not enabled',
    settings_notifications_enable_browser: 'To receive notifications, allow the browser to send them',
    settings_notifications_allow: 'Allow Notifications',
    settings_notifications_enabled_toast: 'Notifications enabled',

    // Appearance
    settings_appearance_theme: 'Theme',
    settings_dark_mode_enabled: 'Dark mode enabled',
    settings_light_mode_enabled: 'Light mode enabled',
    settings_language_changed: 'Language changed',

    // Common
    settings_continue: 'Continue',
    settings_back: 'Back',
    settings_confirm: 'Confirm',
    settings_user: 'User',
    settings_users: 'users',

    // Edit Profile
    settings_edit_profile_title: 'Edit Profile',
    settings_edit_profile_desc: 'Name, photo, bio',
    settings_edit_avatar_hint: 'Tap to change photo',
    settings_display_name: 'Display Name',
    settings_enter_name: 'Enter your name',
    settings_display_name_hint: 'This name will be visible to others',
    settings_username: 'Username',
    settings_username_hint: 'Letters, numbers, and _ only',
    settings_bio: 'Bio',
    settings_bio_placeholder: 'Add a bio about yourself...',
    settings_save_changes: 'Save Changes',

    // Account Info
    settings_account_info: 'Account Info',
    settings_account_info_desc: 'Account details and statistics',
    settings_user_id: 'User ID',
    settings_email: 'Email',
    settings_join_date: 'Join Date',
    settings_followers: 'Followers',
    settings_total_views: 'Total Views',
    settings_info_private: 'This information is private and not shared with third parties',

    // Change Password
    settings_current_password: 'Current Password',
    settings_enter_current_password: 'Enter current password',
    settings_new_password: 'New Password',
    settings_enter_new_password: 'Enter new password',
    settings_password_hint: 'At least 6 characters',
    settings_confirm_password: 'Confirm Password',
    settings_reenter_password: 'Re-enter password',
    settings_save_password: 'Save Password',

    // Delete Account
    settings_delete_warning_title: 'Important Warning',
    settings_delete_warning_text: 'Deleting your account is permanent and cannot be undone',
    settings_delete_messages: 'All your messages will be deleted',
    settings_delete_channels: 'Your channels and posts will be deleted',
    settings_delete_videos: 'Your videos and stories will be deleted',
    settings_delete_no_recovery: 'Account cannot be recovered',
    settings_delete_type_confirm: 'Type "delete my account" to confirm',
    settings_delete_type_hint: 'Type "delete my account"',
    settings_delete_permanently: '🗑️ Delete My Account Permanently',

    // Privacy & Security
    settings_security: 'Security',
    settings_blocked_users: 'Blocked Users',

    // Notifications
    settings_notif_disabled: 'Notifications not enabled',
    settings_notif_allow_hint: 'To receive notifications, allow the browser to send them',
    settings_notif_allow: 'Allow Notifications',
    settings_general: 'General',
    settings_enable_notifications: 'Enable Notifications',
    settings_enable_notifications_desc: 'Receive all notifications',
    settings_message_preview: 'Message Preview',
    settings_message_preview_desc: 'Show message content in notification',
    settings_notification_types: 'Notification Types',
    settings_notif_messages: 'Messages',
    settings_notif_messages_desc: 'New message notifications',
    settings_notif_likes: 'Likes',
    settings_notif_likes_desc: 'Notifications when someone likes your content',
    settings_notif_comments: 'Comments',
    settings_notif_comments_desc: 'New comment notifications',
    settings_notif_follows: 'New Followers',
    settings_notif_follows_desc: 'Follow notifications',

    // Settings Additional
    settings_image_size_error: 'Image size must be less than 5MB',
    settings_upload_failed: 'Failed to upload image',
    settings_name_required: 'Display name is required',
    settings_allow_notifications_browser: 'Please allow notifications in browser settings',
    settings_delete_confirm_phrase: 'Delete my account',
    not_specified: 'Not specified',

    // 2FA Additional
    settings_2fa_enter_code: 'Enter the 6-digit code',
    settings_2fa_enabled_success: 'Two-factor authentication enabled successfully',
    settings_2fa_disable_title: 'Disable Two-Factor Authentication',
    settings_2fa_disable_warning: 'Disabling two-factor authentication will make your account less secure',
    settings_2fa_disable_confirm: 'Disable',
    settings_2fa_disabled_success: 'Two-factor authentication disabled',
    settings_enter_password: 'Enter password',
    password: 'Password',

    // Sessions
    sessions_empty: 'No active sessions',
    sessions_active_now: 'Active now',
    sessions_ago: 'ago',
    sessions_minutes: 'minutes',
    sessions_hours: 'hours',
    sessions_days: 'days',
    sessions_current: 'Current session',
    sessions_end: 'End',
    sessions_end_all: 'End all other sessions',
    sessions_ended: 'Session ended',
    sessions_all_ended: 'All other sessions ended',

    // Appearance
    settings_appearance: 'Appearance',

    // Additional settings keys (2026-03-10)
    settings_two_factor_off: 'Disabled',
    settings_two_factor_on: 'Enabled',
    settings_notifications_disabled: 'Notifications Disabled',
    settings_notifications_allow_desc: 'Enable browser permission to receive notifications'
  },

  es: {
    // Navigation
    nav_home: 'Inicio',
    nav_messages: 'Mensajes',
    nav_explore: 'Explorar',
    nav_profile: 'Perfil',
    nav_settings: 'Ajustes',

    // Settings page
    settings_title: 'Ajustes',
    settings_edit_profile: 'Editar perfil',
    settings_account: 'Cuenta',
    settings_change_password: 'Cambiar contraseña',
    settings_change_password_desc: 'Actualizar tu contraseña',
    settings_appearance: 'Apariencia',
    settings_dark_mode: 'Modo oscuro',
    settings_dark_mode_desc: 'Activar tema oscuro',
    settings_language: 'Idioma',
    settings_language_desc: 'Elegir idioma de la app',
    settings_notifications: 'Notificaciones',
    settings_notifications_enable: 'Activar notificaciones',
    settings_notifications_enable_desc: 'Recibir todas las notificaciones',
    settings_messages: 'Mensajes',
    settings_messages_desc: 'Notificaciones de nuevos mensajes',
    settings_likes: 'Me gusta',
    settings_likes_desc: 'Notificaciones de me gusta',
    settings_comments: 'Comentarios',
    settings_comments_desc: 'Notificaciones de nuevos comentarios',
    settings_followers: 'Nuevos seguidores',
    settings_followers_desc: 'Notificaciones de seguimiento',
    settings_preview: 'Vista previa',
    settings_preview_desc: 'Mostrar contenido en notificación',
    settings_privacy: 'Privacidad y seguridad',
    settings_hide_activity: 'Ocultar actividad',
    settings_hide_activity_desc: 'Ocultar estado en línea',
    settings_blocked: 'Usuarios bloqueados',
    settings_blocked_count: 'usuarios',
    settings_about: 'Acerca de',
    settings_about_sirr: 'Sobre Sirr',
    settings_privacy_policy: 'Política de privacidad',
    settings_terms: 'Términos de servicio',
    settings_logout: 'Cerrar sesión',
    settings_logout_confirm: '¿Quieres cerrar sesión?',
    settings_cancel: 'Cancelar',
    settings_made_with: 'Hecho con ❤️',

    // Password change
    password_current: 'Contraseña actual',
    password_current_placeholder: 'Ingresa contraseña actual',
    password_new: 'Nueva contraseña',
    password_new_placeholder: 'Ingresa nueva contraseña',
    password_confirm: 'Confirmar contraseña',
    password_confirm_placeholder: 'Reingresa contraseña',
    password_save: 'Guardar',
    password_required: 'Todos los campos son obligatorios',
    password_mismatch: 'Las contraseñas no coinciden',
    password_short: 'Contraseña muy corta',
    password_changed: 'Contraseña cambiada exitosamente',

    // Login page
    login_title: 'Bienvenido a Sirr',
    login_welcome: 'Bienvenido de nuevo',
    login_identifier: 'Usuario o correo',
    login_identifier_placeholder: 'Ingresa usuario o correo',
    login_password: 'Contraseña',
    login_password_placeholder: 'Ingresa tu contraseña',
    login_button: 'Iniciar sesión',
    login_submit: 'Entrar',
    login_or: 'o',
    login_google: 'Continuar con Google',
    login_no_account: '¿No tienes cuenta?',
    login_register_link: 'Regístrate',

    // Register page
    register_welcome: 'Crea tu cuenta',
    register_email: 'Correo electrónico',
    register_username: 'Nombre de usuario',
    register_username_hint: 'Aparecerá como @usuario',
    register_password: 'Contraseña',
    register_button: 'Crear cuenta',
    register_or: 'o',
    register_google: 'Registrarse con Google',
    register_have_account: '¿Ya tienes cuenta?',
    register_login_link: 'Inicia sesión',
    register_choose_username: 'Elige un nombre de usuario',
    register_complete: 'Completar registro',

    // Blocked users
    blocked_empty: 'No hay usuarios bloqueados',
    unblock: 'Desbloquear',
    unblocked: 'Desbloqueado',

    // About
    about_tagline: 'Conéctate de forma segura y privada',
    about_desc: 'Sirr es una app de redes sociales árabe que combina mensajería instantánea y compartir contenido.',
    about_features: 'Características principales:',
    about_messaging: 'Mensajería instantánea con respuestas y reacciones',
    about_channels: 'Canales para publicar y seguir',
    about_videos: 'Compartir videos',
    about_stories: 'Historias temporales',
    about_voice: 'Mensajes de voz',
    about_dark_mode: 'Modo oscuro',
    about_privacy: 'Privacidad y seguridad',

    // Theme
    theme_dark_enabled: 'Modo oscuro activado',
    theme_light_enabled: 'Modo claro activado',

    // Messages page
    messages_title: 'Conversaciones',
    messages_search: 'Buscar conversaciones...',
    messages_empty: 'No hay conversaciones',
    messages_start: 'Iniciar nueva conversación',
    messages_new: 'Nuevo chat',
    messages_pinned: 'Fijado',
    messages_archived: 'Archivado',

    // Chat page
    chat_type_message: 'Escribe un mensaje...',
    chat_reply: 'Responder',
    chat_copy: 'Copiar',
    chat_forward: 'Reenviar',
    chat_edit: 'Editar',
    chat_delete_all: 'Eliminar para todos',
    chat_delete_me: 'Eliminar para mí',
    chat_typing: 'escribiendo...',
    chat_online: 'En línea',
    chat_last_seen: 'Última vez',

    // Home page
    home_title: 'Inicio',
    home_videos: 'Videos',
    home_following: 'Siguiendo',
    home_channels: 'Canales',
    home_add_story: 'Agregar historia',
    home_story_text: 'Texto',
    home_story_image: 'Imagen',
    home_story_video: 'Video',
    home_story_placeholder: 'Escribe tu historia...',
    home_publish: 'Publicar',

    // Profile page
    profile_title: 'Perfil',
    profile_follow: 'Seguir',
    profile_following: 'Siguiendo',
    profile_unfollow: 'Dejar de seguir',
    profile_message: 'Mensaje',
    profile_share: 'Compartir',
    profile_followers: 'Seguidores',
    profile_following_count: 'Siguiendo',
    profile_videos: 'Videos',
    profile_views: 'Vistas',
    profile_my_videos: 'Mis videos',
    profile_liked: 'Me gusta',
    profile_edit: 'Editar perfil',
    profile_block: 'Bloquear',
    profile_report: 'Reportar',
    profile_posts: 'Publicaciones',
    profile_bio_placeholder: 'Añade una biografía...',
    profile_joined: 'Miembro desde',
    profile_no_posts: 'Sin publicaciones aún',
    profile_highlights: 'Destacados',
    profile_new_highlight: 'Nuevo',
    profile_post_video: 'Publicar video',
    profile_post_image: 'Publicar imagen',
    profile_post_caption: 'Añade una descripción...',
    profile_publish: 'Publicar',
    profile_preview: 'Vista previa',
    profile_link_copied: 'Enlace copiado ✓',
    profile_copy_link: 'Copiar enlace',
    profile_delete_post: 'Eliminar publicación',
    profile_confirm_delete: '¿Eliminar esta publicación?',
    profile_all_posts: 'Todo',
    profile_not_found: 'Perfil no encontrado',

    // Explore page
    explore_title: 'Explorar',
    explore_search: 'Buscar usuarios...',
    explore_trending: 'Tendencias',
    explore_channels: 'Canales destacados',
    explore_suggested: 'Sugeridos',

    // Channel page
    channel_subscribe: 'Suscribirse',
    channel_subscribed: 'Suscrito',
    channel_unsubscribe: 'Cancelar suscripción',
    channel_subscribers: 'suscriptores',
    channel_owner: 'Propietario',
    channel_mute: 'Silenciar',
    channel_unmute: 'Desilenciar',
    channel_share: 'Compartir',
    channel_write_post: 'Escribe una publicación...',
    channel_publish: 'Publicar',
    channel_poll: 'Encuesta',
    channel_schedule: 'Programar',

    // Notifications page
    notifications_title: 'Notificaciones',
    notifications_empty: 'No hay notificaciones',
    notifications_mark_read: 'Marcar todo como leído',
    notifications_follow: 'comenzó a seguirte',
    notifications_like: 'le gustó tu contenido',
    notifications_comment: 'comentó tu publicación',

    // Common
    loading: 'Cargando...',
    error: 'Ocurrió un error',
    success: 'Éxito',
    save: 'Guardar',
    cancel: 'Cancelar',
    delete: 'Eliminar',
    edit: 'Editar',
    close: 'Cerrar',
    send: 'Enviar',
    search: 'Buscar',
    now: 'Ahora',
    ago_minutes: 'hace {n} minutos',
    yesterday: 'Ayer',

    // Login
    login_title: 'Iniciar sesión',
    login_username: 'Nombre de usuario',
    login_password: 'Contraseña',
    login_button: 'Entrar',
    login_welcome: 'Bienvenido a Sirr',
    login_desc: 'Conéctate con amigos de forma segura',
    login_tab: 'Entrar',
    register_tab: 'Registrar',
    register_display_name: 'Nombre visible',
    register_button: 'Crear cuenta',
    username_placeholder: 'Ingresa usuario',
    password_placeholder: 'Ingresa contraseña',
    choose_username: 'Elige un usuario',
    full_name: 'Tu nombre completo',
    choose_password: 'Elige contraseña',

    // Home page extras
    home_for_you: 'Para ti',
    home_my_story: 'Mi historia',
    home_views: 'vistas',
    home_comment: 'Comentar',
    home_share: 'Compartir',
    home_save: 'Guardar',
    home_comments: 'Comentarios',
    home_add_comment: 'Agregar comentario...',
    home_no_videos: 'No hay videos',
    home_no_videos_desc: 'Sigue canales para ver contenido',
    home_no_posts: 'No hay publicaciones',
    home_no_posts_desc: 'Suscríbete a canales para ver sus publicaciones',
    home_no_following: 'No hay videos',
    home_no_following_desc: 'Sigue usuarios para ver sus videos',
    home_write_story: 'Escribe algo',
    home_choose_file: 'Elegir archivo',
    home_publish_story: 'Publicar historia',
    home_story_published: 'Historia publicada',
    home_file_upload_failed: 'Error al subir archivo',
    home_no_stories: 'No hay historias',
    home_video_saved: 'Video guardado',
    home_video_unsaved: 'Video eliminado de guardados',
    home_comment_added: 'Comentario agregado',
    home_no_comments: 'Sin comentarios aún',

    // Messages page extras
    messages_all: 'Todo',
    messages_private: 'Privado',
    messages_groups: 'Grupos',
    messages_channels: 'Canales',
    messages_archive: 'Archivo',
    messages_no_messages: 'Sin mensajes',
    messages_create_channel: 'Crear Canal',
    messages_new_chat: 'Nuevo Chat',
    messages_search_placeholder: 'Buscar...',
    messages_no_results: 'Sin resultados',
    messages_channel_name: 'Nombre del canal',
    messages_channel_desc: 'Descripción breve',
    messages_channel_icon: 'Icono',
    messages_choose: 'Elegir',
    messages_create: 'Crear Canal',
    messages_enter_name: 'Ingresa nombre del canal',
    messages_channel_created: 'Canal creado',

    // Chat page extras
    chat_title: 'Chat',
    chat_start: 'Iniciar Chat',
    chat_send_message: 'Envía un mensaje para comenzar',
    chat_settings: 'Ajustes del Chat',
    chat_wallpaper: 'Fondo del Chat',
    chat_wallpaper_colors: 'Colores',
    chat_wallpaper_gradients: 'Degradados',
    chat_wallpaper_image: 'Imagen del dispositivo',
    chat_wallpaper_choose: 'Elegir imagen',
    chat_wallpaper_reset: 'Restablecer',
    chat_wallpaper_saved: 'Fondo guardado',
    chat_wallpaper_reset_done: 'Fondo restablecido',
    chat_pin: 'Fijar Chat',
    chat_mute: 'Silenciar Chat',
    chat_disappearing: 'Mensajes temporales (24h)',
    chat_search: 'Buscar Mensajes',
    chat_archive: 'Archivar Chat',
    chat_pinned: 'Chat fijado',
    chat_unpinned: 'Chat desfijado',
    chat_archived: 'Chat archivado',
    chat_unarchived: 'Chat desarchivado',
    chat_muted: 'Chat silenciado',
    chat_unmuted: 'Chat desilenciado',
    chat_disappearing_on: 'Mensajes temporales activados',
    chat_disappearing_off: 'Mensajes temporales desactivados',
    chat_message_deleted: 'Este mensaje fue eliminado 🚫',
    chat_delete_message: 'Mensaje eliminado',
    chat_message_copied: 'Mensaje copiado',
    chat_edit_message: 'Editar Mensaje',
    chat_message_edited: 'Mensaje editado',
    chat_edited_badge: '(editado)',
    chat_no_search_results: 'Sin resultados',
    chat_cannot_edit: 'No se puede editar este mensaje',
    chat_forward_title: 'Reenviar',
    chat_forwarded: 'Reenviado',
    chat_no_conversations: 'Sin conversaciones',
    chat_upload_error: 'Error al subir',
    chat_cancel: 'Cancelar ❌',
    chat_add_caption: 'Agregar texto...',
    chat_view_profile: 'Ver Perfil',
    chat_block_user: 'Bloquear Usuario',
    chat_block_confirm: 'Bloquear',
    chat_block_desc: 'No podrá ver tu perfil ni enviarte mensajes.',
    chat_blocked: 'Usuario bloqueado',
    chat_report_title: 'Reportar Usuario',
    chat_report_reason: 'Elige razón:',
    chat_report_spam: 'Spam',
    chat_report_harassment: 'Acoso',
    chat_report_inappropriate: 'Contenido inapropiado',
    chat_report_fake: 'Cuenta falsa',
    chat_reported: 'Reporte enviado',
    chat_user_load_error: 'No se puede cargar info del usuario',
    chat_data_error: 'Error al cargar datos',
    chat_last_videos: 'Videos Recientes',
    chat_image_upload_error: 'Error al subir imagen',

    // Profile page extras
    profile_edit_bio: 'Agregar bio...',
    profile_no_videos: 'Sin videos aún',
    profile_no_likes: 'Sin me gusta',
    profile_upload_video: '+ Subir Video',
    profile_change_photo: 'Cambiar Foto de Perfil',
    profile_upload_photo: 'Subir Foto',
    profile_choose_emoji: 'Elegir Emoji',
    profile_cover_updated: 'Portada actualizada',
    profile_avatar_updated: 'Foto actualizada',
    profile_saved: 'Guardado',
    profile_no_users: 'Sin usuarios',
    profile_video_pinned: 'Video fijado',
    profile_link_copied: 'Enlace copiado',
    profile_error: 'Error al cargar perfil',
    profile_upload_title: 'Subir Nuevo Video',
    profile_video_title: 'Título del Video',
    profile_enter_title: 'Ingresa título del video',
    profile_description: 'Descripción',
    profile_description_placeholder: 'Descripción breve...',
    profile_video_file: 'Archivo de Video (MP4/WebM - hasta 100MB)',
    profile_choose_video: '📹 Elegir Video',
    profile_thumbnail: 'Miniatura (opcional)',
    profile_choose_thumbnail: '🖼️ Elegir Imagen',
    profile_uploading: 'Subiendo...',
    profile_publish: 'Publicar Video',
    profile_enter_video_title: 'Ingresa título del video',
    profile_choose_video_file: 'Elige archivo de video',
    profile_size_limit: 'Video excede 100MB',
    profile_published: 'Video publicado',
    profile_upload_error: 'Error al subir',
    profile_connection_error: 'Error de conexión',
    profile_pinned_video: 'Video Fijado',
    profile_pin_video: 'Fijar Video',
    profile_delete_video: 'Eliminar',
    profile_delete_confirm: '¿Eliminar este video?',
    profile_delete_coming: 'Función de eliminar próximamente',

    // Explore page extras
    explore_search_placeholder: '🔍 Buscar videos, canales, usuarios...',
    explore_all: 'Todo',
    explore_tech: 'Tecnología',
    explore_music: 'Música',
    explore_entertainment: 'Entretenimiento',
    explore_education: 'Educación',
    explore_sports: 'Deportes',
    explore_top_videos: 'Videos Destacados',
    explore_featured_channels: 'Canales Destacados',
    explore_suggested_users: 'Usuarios Sugeridos',
    explore_follower: 'seguidor',
    explore_follow: 'Seguir',
    explore_following_btn: 'Siguiendo',
    explore_no_results: 'Sin resultados',
    explore_try_different: 'Prueba otras palabras',
    explore_results: 'Resultados',

    // Notifications extras
    notifications_no: 'Sin notificaciones',
    notifications_appear: 'Las notificaciones aparecerán aquí',
    notifications_marked: 'Todo marcado como leído',
    notifications_started_following: 'comenzó a seguirte',
    notifications_liked_video: 'le gustó tu video',
    notifications_replied: 'respondió a tu mensaje',
    notifications_mentioned: 'te mencionó',

    // Channel page
    channel_page: 'Canal',
    channel_info: 'Info del Canal',
    channel_posts: 'Publicaciones',
    channel_all: 'Todo',
    channel_videos_tab: 'Videos',
    channel_photos: 'Fotos',
    channel_pinned: '📌 Fijado',
    channel_poll_question: 'Pregunta',
    channel_poll_options: 'Opciones',
    channel_poll_add_option: '+ Agregar Opción',
    channel_poll_create: 'Crear Encuesta',
    channel_poll_vote: 'voto',
    channel_poll_votes: 'votos',
    channel_schedule_title: 'Programar Publicación',
    channel_schedule_date: 'Fecha y Hora',
    channel_schedule_btn: 'Programar',
    channel_scheduled: 'Programado',
    channel_post_pinned: 'Publicación fijada',
    channel_post_unpinned: 'Publicación desfijada',
    channel_post_deleted: 'Publicación eliminada',
    channel_post_edited: 'Publicación editada',
    channel_link_copied: 'Enlace copiado',
    channel_joined: 'Suscrito',
    channel_left: 'Desuscrito',
    channel_muted_msg: 'Canal silenciado',
    channel_unmuted_msg: 'Canal desilenciado',
    channel_no_posts: 'Sin publicaciones aún',
    channel_stats: 'Estadísticas del Canal',
    channel_total_views: 'Vistas Totales',
    channel_total_likes: 'Me gusta Totales',
    channel_total_comments: 'Comentarios Totales',
    channel_read_more: 'Leer más',
    channel_comment_placeholder: 'Escribe un comentario...',
    channel_not_found: 'Canal no encontrado',
    channel_title: 'Canal',
    channel_no_description: 'Sin descripción',
    channel_settings: 'Ajustes',
    channel_start_posting: 'Comienza a publicar contenido en tu canal',
    channel_owner_no_posts: 'El propietario no ha publicado nada aún',
    channel_votes: 'voto',
    channel_text: 'Texto',
    channel_media: 'Medios',
    channel_option: 'Opción',
    channel_add_option: 'Agregar Opción',
    channel_subscribe_to_channel: 'Suscribirse al Canal',
    channel_max_options: 'Máximo 6 opciones',
    channel_write_poll_question: 'Escribe la pregunta de la encuesta',
    channel_add_two_options: 'Agrega al menos 2 opciones',
    channel_poll_published: 'Encuesta publicada',
    channel_write_or_attach: 'Escribe algo o adjunta medios',
    channel_published: 'Publicado',
    channel_unsubscribed: 'Desuscrito',
    channel_muted: 'Canal silenciado',
    channel_unmuted: 'Canal desilenciado',
    channel_no_comments: 'Sin comentarios aún',
    channel_unpin_post: 'Desfijar',
    channel_pin_post: 'Fijar Publicación',
    channel_edit_post: 'Editar Publicación',
    channel_delete_post: 'Eliminar Publicación',
    channel_confirm_delete: '¿Eliminar esta publicación?',
    channel_post_updated: 'Publicación actualizada',
    channel_post_from: 'Publicación de',
    channel_post_link_copied: 'Enlace de publicación copiado',
    channel_cover_updated: 'Portada actualizada',
    channel_comments: 'Comentarios',
    channel_write_comment: 'Escribe un comentario...',
    channel_views: 'vista',
    channel_likes: 'me gusta',
    channel_edit: 'Editar',
    channel_copy_link: 'Copiar Enlace',
    channel_delete: 'Eliminar',
    coming_soon: 'Próximamente',
    link_copied: 'Enlace copiado',

    // PWA
    pwa_install_title: 'Instalar Sirr',
    pwa_install_desc: 'Agregar a pantalla de inicio',
    pwa_install: 'Instalar',
    pwa_installed: 'App instalada!',
    pwa_ios_instructions: 'Para instalar Sirr en tu dispositivo:',

    // New Settings (2026-03-10)
    settings_my_account: 'Mi Cuenta',
    settings_my_account_desc: 'Tu información personal y contraseña',
    settings_privacy_security: 'Privacidad y Seguridad',
    settings_privacy_security_desc: 'Controla quién puede verte y contactarte',
    settings_appearance_language: 'Apariencia e Idioma',
    settings_appearance_language_desc: 'Tema, fuente e idioma de la app',
    settings_notifications_desc: 'Administrar notificaciones y alertas',
    settings_data_media: 'Datos y Multimedia',
    settings_data_media_desc: 'Almacenamiento y descarga automática',

    // Edit Profile
    settings_edit_profile_title: 'Editar Perfil',
    settings_edit_profile_desc: 'Nombre, foto, biografía',
    settings_edit_avatar_hint: 'Toca para cambiar foto',
    settings_display_name: 'Nombre para mostrar',
    settings_enter_name: 'Ingresa tu nombre',
    settings_display_name_hint: 'Este nombre será visible para otros',
    settings_username: 'Nombre de usuario',
    settings_username_hint: 'Solo letras, números y _',
    settings_bio: 'Biografía',
    settings_bio_placeholder: 'Agrega una biografía...',
    settings_save_changes: 'Guardar Cambios',

    // Account Info
    settings_account_info: 'Info de Cuenta',
    settings_account_info_desc: 'Detalles y estadísticas de la cuenta',
    settings_user_id: 'ID de Usuario',
    settings_email: 'Correo electrónico',
    settings_join_date: 'Fecha de registro',
    settings_followers: 'Seguidores',
    settings_total_views: 'Vistas totales',
    settings_info_private: 'Esta información es privada y no se comparte con terceros',

    // Change Password
    settings_current_password: 'Contraseña Actual',
    settings_enter_current_password: 'Ingresa contraseña actual',
    settings_new_password: 'Nueva Contraseña',
    settings_enter_new_password: 'Ingresa nueva contraseña',
    settings_password_hint: 'Mínimo 6 caracteres',
    settings_confirm_password: 'Confirmar Contraseña',
    settings_reenter_password: 'Reingresa contraseña',
    settings_save_password: 'Guardar Contraseña',

    // Delete Account
    settings_delete_account: 'Eliminar Cuenta',
    settings_delete_account_desc: 'Eliminar tu cuenta permanentemente',
    settings_danger_zone: 'Zona de Peligro',
    settings_delete_warning_title: 'Advertencia Importante',
    settings_delete_warning_text: 'Eliminar la cuenta es permanente y no se puede deshacer',
    settings_delete_messages: 'Todos tus mensajes serán eliminados',
    settings_delete_channels: 'Tus canales y publicaciones serán eliminados',
    settings_delete_videos: 'Tus videos e historias serán eliminados',
    settings_delete_no_recovery: 'La cuenta no se puede recuperar',
    settings_delete_enter_password: 'Ingresa tu contraseña para confirmar',
    settings_delete_type_confirm: 'Escribe "eliminar mi cuenta" para confirmar',
    settings_delete_type_hint: 'Escribe "eliminar mi cuenta"',
    settings_delete_permanently: '🗑️ Eliminar Mi Cuenta Permanentemente',

    // Privacy & Security
    settings_security: 'Seguridad',
    settings_two_factor: 'Autenticación de Dos Factores',
    settings_two_factor_disabled: 'Desactivado',
    settings_two_factor_enabled: '✅ Activado',
    settings_active_sessions: 'Sesiones Activas',
    settings_active_sessions_desc: 'Administrar dispositivos conectados',
    settings_blocked_users: 'Usuarios Bloqueados',
    settings_sessions_info: 'Esta es una lista de todos los dispositivos conectados a tu cuenta',

    // Notifications
    settings_notif_disabled: 'Notificaciones desactivadas',
    settings_notif_allow_hint: 'Para recibir notificaciones, permite que el navegador las envíe',
    settings_notif_allow: 'Permitir Notificaciones',
    settings_general: 'General',
    settings_enable_notifications: 'Activar Notificaciones',
    settings_enable_notifications_desc: 'Recibir todas las notificaciones',
    settings_message_preview: 'Vista Previa de Mensajes',
    settings_message_preview_desc: 'Mostrar contenido del mensaje en la notificación',
    settings_notification_types: 'Tipos de Notificaciones',
    settings_notif_messages: 'Mensajes',
    settings_notif_messages_desc: 'Notificaciones de nuevos mensajes',
    settings_notif_likes: 'Me Gusta',
    settings_notif_likes_desc: 'Notificaciones cuando alguien da me gusta a tu contenido',
    settings_notif_comments: 'Comentarios',
    settings_notif_comments_desc: 'Notificaciones de nuevos comentarios',
    settings_notif_follows: 'Nuevos Seguidores',
    settings_notif_follows_desc: 'Notificaciones de seguimiento',

    // Settings Additional
    settings_image_size_error: 'El tamaño de la imagen debe ser menor a 5MB',
    settings_upload_failed: 'Error al subir la imagen',
    settings_name_required: 'El nombre para mostrar es requerido',
    settings_allow_notifications_browser: 'Por favor permite las notificaciones en la configuración del navegador',
    settings_delete_confirm_phrase: 'Eliminar mi cuenta',
    not_specified: 'No especificado',

    // 2FA Additional
    settings_2fa_enter_code: 'Ingresa el código de 6 dígitos',
    settings_2fa_enabled_success: 'Autenticación de dos factores activada exitosamente',
    settings_2fa_disable_title: 'Desactivar Autenticación de Dos Factores',
    settings_2fa_disable_warning: 'Desactivar la autenticación de dos factores hará tu cuenta menos segura',
    settings_2fa_disable_confirm: 'Desactivar',
    settings_2fa_disabled_success: 'Autenticación de dos factores desactivada',
    settings_enter_password: 'Ingresa la contraseña',
    password: 'Contraseña',

    // Sessions
    sessions_empty: 'No hay sesiones activas',
    sessions_active_now: 'Activo ahora',
    sessions_ago: 'hace',
    sessions_minutes: 'minutos',
    sessions_hours: 'horas',
    sessions_days: 'días',
    sessions_current: 'Sesión actual',
    sessions_end: 'Cerrar',
    sessions_end_all: 'Cerrar todas las otras sesiones',
    sessions_ended: 'Sesión cerrada',
    sessions_all_ended: 'Todas las otras sesiones cerradas',

    // Appearance
    settings_appearance: 'Apariencia',
    settings_user: 'Usuario',
    settings_users: 'usuarios',

    // Additional settings keys (2026-03-10)
    settings_two_factor_off: 'Desactivado',
    settings_two_factor_on: 'Activado',
    settings_notifications_disabled: 'Notificaciones desactivadas',
    settings_notifications_allow_desc: 'Activa el permiso del navegador para recibir notificaciones'
  },

  pt: {
    // Navigation
    nav_home: 'Início',
    nav_messages: 'Mensagens',
    nav_explore: 'Explorar',
    nav_profile: 'Perfil',
    nav_settings: 'Configurações',

    // Settings page
    settings_title: 'Configurações',
    settings_edit_profile: 'Editar perfil',
    settings_account: 'Conta',
    settings_change_password: 'Alterar senha',
    settings_change_password_desc: 'Atualizar sua senha',
    settings_appearance: 'Aparência',
    settings_dark_mode: 'Modo escuro',
    settings_dark_mode_desc: 'Ativar tema escuro',
    settings_language: 'Idioma',
    settings_language_desc: 'Escolher idioma do app',
    settings_notifications: 'Notificações',
    settings_notifications_enable: 'Ativar notificações',
    settings_notifications_enable_desc: 'Receber todas as notificações',
    settings_messages: 'Mensagens',
    settings_messages_desc: 'Notificações de novas mensagens',
    settings_likes: 'Curtidas',
    settings_likes_desc: 'Notificações de curtidas',
    settings_comments: 'Comentários',
    settings_comments_desc: 'Notificações de novos comentários',
    settings_followers: 'Novos seguidores',
    settings_followers_desc: 'Notificações de seguimento',
    settings_preview: 'Visualização prévia',
    settings_preview_desc: 'Mostrar conteúdo na notificação',
    settings_privacy: 'Privacidade e segurança',
    settings_hide_activity: 'Ocultar atividade',
    settings_hide_activity_desc: 'Ocultar status online',
    settings_blocked: 'Usuários bloqueados',
    settings_blocked_count: 'usuários',
    settings_about: 'Sobre',
    settings_about_sirr: 'Sobre Sirr',
    settings_privacy_policy: 'Política de privacidade',
    settings_terms: 'Termos de serviço',
    settings_logout: 'Sair',
    settings_logout_confirm: 'Deseja sair?',
    settings_cancel: 'Cancelar',
    settings_made_with: 'Feito com ❤️',

    // Password change
    password_current: 'Senha atual',
    password_current_placeholder: 'Digite a senha atual',
    password_new: 'Nova senha',
    password_new_placeholder: 'Digite a nova senha',
    password_confirm: 'Confirmar senha',
    password_confirm_placeholder: 'Redigite a senha',
    password_save: 'Salvar',
    password_required: 'Todos os campos são obrigatórios',
    password_mismatch: 'As senhas não coincidem',
    password_short: 'Senha muito curta',
    password_changed: 'Senha alterada com sucesso',

    // Login page
    login_title: 'Bem-vindo ao Sirr',
    login_welcome: 'Bem-vindo de volta',
    login_identifier: 'Usuário ou e-mail',
    login_identifier_placeholder: 'Digite usuário ou e-mail',
    login_password: 'Senha',
    login_password_placeholder: 'Digite sua senha',
    login_button: 'Entrar',
    login_submit: 'Entrar',
    login_or: 'ou',
    login_google: 'Continuar com Google',
    login_no_account: 'Não tem conta?',
    login_register_link: 'Cadastre-se',

    // Register page
    register_welcome: 'Crie sua conta',
    register_email: 'E-mail',
    register_username: 'Nome de usuário',
    register_username_hint: 'Aparecerá como @usuário',
    register_password: 'Senha',
    register_button: 'Criar conta',
    register_or: 'ou',
    register_google: 'Cadastrar com Google',
    register_have_account: 'Já tem uma conta?',
    register_login_link: 'Faça login',
    register_choose_username: 'Escolha um nome de usuário',
    register_complete: 'Completar cadastro',

    // Blocked users
    blocked_empty: 'Nenhum usuário bloqueado',
    unblock: 'Desbloquear',
    unblocked: 'Desbloqueado',

    // About
    about_tagline: 'Conecte-se com segurança e privacidade',
    about_desc: 'Sirr é um app de mídia social árabe que combina mensagens instantâneas e compartilhamento de conteúdo.',
    about_features: 'Recursos principais:',
    about_messaging: 'Mensagens instantâneas com respostas e reações',
    about_channels: 'Canais para publicar e seguir',
    about_videos: 'Compartilhamento de vídeos',
    about_stories: 'Stories temporários',
    about_voice: 'Mensagens de voz',
    about_dark_mode: 'Modo escuro',
    about_privacy: 'Privacidade e segurança',

    // Theme
    theme_dark_enabled: 'Modo escuro ativado',
    theme_light_enabled: 'Modo claro ativado',

    // Messages page
    messages_title: 'Conversas',
    messages_search: 'Buscar conversas...',
    messages_empty: 'Nenhuma conversa',
    messages_start: 'Iniciar nova conversa',
    messages_new: 'Novo chat',
    messages_pinned: 'Fixado',
    messages_archived: 'Arquivado',

    // Chat page
    chat_type_message: 'Digite uma mensagem...',
    chat_reply: 'Responder',
    chat_copy: 'Copiar',
    chat_forward: 'Encaminhar',
    chat_edit: 'Editar',
    chat_delete_all: 'Excluir para todos',
    chat_delete_me: 'Excluir para mim',
    chat_typing: 'digitando...',
    chat_online: 'Online',
    chat_last_seen: 'Visto por último',

    // Home page
    home_title: 'Início',
    home_videos: 'Vídeos',
    home_following: 'Seguindo',
    home_channels: 'Canais',
    home_add_story: 'Adicionar story',
    home_story_text: 'Texto',
    home_story_image: 'Imagem',
    home_story_video: 'Vídeo',
    home_story_placeholder: 'Escreva seu story...',
    home_publish: 'Publicar',

    // Profile page
    profile_title: 'Perfil',
    profile_follow: 'Seguir',
    profile_following: 'Seguindo',
    profile_unfollow: 'Deixar de seguir',
    profile_message: 'Mensagem',
    profile_share: 'Compartilhar',
    profile_followers: 'Seguidores',
    profile_following_count: 'Seguindo',
    profile_videos: 'Vídeos',
    profile_views: 'Visualizações',
    profile_my_videos: 'Meus vídeos',
    profile_liked: 'Curtidos',
    profile_edit: 'Editar perfil',
    profile_block: 'Bloquear',
    profile_report: 'Denunciar',
    profile_posts: 'Publicações',
    profile_bio_placeholder: 'Adicione uma biografia...',
    profile_joined: 'Membro desde',
    profile_no_posts: 'Sem publicações ainda',
    profile_highlights: 'Destaques',
    profile_new_highlight: 'Novo',
    profile_post_video: 'Publicar vídeo',
    profile_post_image: 'Publicar imagem',
    profile_post_caption: 'Adicione uma legenda...',
    profile_publish: 'Publicar',
    profile_preview: 'Visualizar',
    profile_link_copied: 'Link copiado ✓',
    profile_copy_link: 'Copiar link',
    profile_delete_post: 'Excluir publicação',
    profile_confirm_delete: 'Excluir esta publicação?',
    profile_all_posts: 'Tudo',
    profile_not_found: 'Perfil não encontrado',

    // Explore page
    explore_title: 'Explorar',
    explore_search: 'Buscar usuários...',
    explore_trending: 'Em alta',
    explore_channels: 'Canais em destaque',
    explore_suggested: 'Sugeridos',

    // Channel page
    channel_subscribe: 'Inscrever-se',
    channel_subscribed: 'Inscrito',
    channel_unsubscribe: 'Cancelar inscrição',
    channel_subscribers: 'inscritos',
    channel_owner: 'Proprietário',
    channel_mute: 'Silenciar',
    channel_unmute: 'Ativar som',
    channel_share: 'Compartilhar',
    channel_write_post: 'Escreva uma publicação...',
    channel_publish: 'Publicar',
    channel_poll: 'Enquete',
    channel_schedule: 'Agendar',

    // Notifications page
    notifications_title: 'Notificações',
    notifications_empty: 'Nenhuma notificação',
    notifications_mark_read: 'Marcar tudo como lido',
    notifications_follow: 'começou a seguir você',
    notifications_like: 'curtiu seu conteúdo',
    notifications_comment: 'comentou sua publicação',

    // Common
    loading: 'Carregando...',
    error: 'Ocorreu um erro',
    success: 'Sucesso',
    save: 'Salvar',
    cancel: 'Cancelar',
    delete: 'Excluir',
    edit: 'Editar',
    close: 'Fechar',
    send: 'Enviar',
    search: 'Buscar',
    now: 'Agora',
    ago_minutes: 'há {n} minutos',
    yesterday: 'Ontem',

    // Login
    login_title: 'Entrar',
    login_username: 'Nome de usuário',
    login_password: 'Senha',
    login_button: 'Entrar',
    login_welcome: 'Bem-vindo ao Sirr',
    login_desc: 'Conecte-se com amigos com segurança',
    login_tab: 'Entrar',
    register_tab: 'Registrar',
    register_display_name: 'Nome de exibição',
    register_button: 'Criar conta',
    username_placeholder: 'Digite usuário',
    password_placeholder: 'Digite senha',
    choose_username: 'Escolha um usuário',
    full_name: 'Seu nome completo',
    choose_password: 'Escolha senha',

    // Home page extras
    home_for_you: 'Para você',
    home_my_story: 'Meu story',
    home_views: 'visualizações',
    home_comment: 'Comentar',
    home_share: 'Compartilhar',
    home_save: 'Salvar',
    home_comments: 'Comentários',
    home_add_comment: 'Adicionar comentário...',
    home_no_videos: 'Sem vídeos',
    home_no_videos_desc: 'Siga canais para ver conteúdo',
    home_no_posts: 'Sem publicações',
    home_no_posts_desc: 'Inscreva-se em canais para ver suas publicações',
    home_no_following: 'Sem vídeos',
    home_no_following_desc: 'Siga usuários para ver seus vídeos',
    home_write_story: 'Escreva algo',
    home_choose_file: 'Escolher arquivo',
    home_publish_story: 'Publicar story',
    home_story_published: 'Story publicado',
    home_file_upload_failed: 'Falha ao enviar arquivo',
    home_no_stories: 'Sem stories',
    home_video_saved: 'Vídeo salvo',
    home_video_unsaved: 'Vídeo removido dos salvos',
    home_comment_added: 'Comentário adicionado',
    home_no_comments: 'Sem comentários ainda',

    // Messages page extras
    messages_all: 'Tudo',
    messages_private: 'Privado',
    messages_groups: 'Grupos',
    messages_channels: 'Canais',
    messages_archive: 'Arquivo',
    messages_no_messages: 'Sem mensagens',
    messages_create_channel: 'Criar Canal',
    messages_new_chat: 'Novo Chat',
    messages_search_placeholder: 'Buscar...',
    messages_no_results: 'Sem resultados',
    messages_channel_name: 'Nome do canal',
    messages_channel_desc: 'Descrição breve',
    messages_channel_icon: 'Ícone',
    messages_choose: 'Escolher',
    messages_create: 'Criar Canal',
    messages_enter_name: 'Digite nome do canal',
    messages_channel_created: 'Canal criado',

    // Chat page extras
    chat_title: 'Chat',
    chat_start: 'Iniciar Chat',
    chat_send_message: 'Envie uma mensagem para começar',
    chat_settings: 'Configurações do Chat',
    chat_wallpaper: 'Papel de Parede',
    chat_wallpaper_colors: 'Cores',
    chat_wallpaper_gradients: 'Gradientes',
    chat_wallpaper_image: 'Imagem do dispositivo',
    chat_wallpaper_choose: 'Escolher imagem',
    chat_wallpaper_reset: 'Redefinir',
    chat_wallpaper_saved: 'Papel de parede salvo',
    chat_wallpaper_reset_done: 'Papel de parede redefinido',
    chat_pin: 'Fixar Chat',
    chat_mute: 'Silenciar Chat',
    chat_disappearing: 'Mensagens temporárias (24h)',
    chat_search: 'Buscar Mensagens',
    chat_archive: 'Arquivar Chat',
    chat_pinned: 'Chat fixado',
    chat_unpinned: 'Chat desfixado',
    chat_archived: 'Chat arquivado',
    chat_unarchived: 'Chat desarquivado',
    chat_muted: 'Chat silenciado',
    chat_unmuted: 'Chat reativado',
    chat_disappearing_on: 'Mensagens temporárias ativadas',
    chat_disappearing_off: 'Mensagens temporárias desativadas',
    chat_message_deleted: 'Esta mensagem foi excluída 🚫',
    chat_delete_message: 'Mensagem excluída',
    chat_message_copied: 'Mensagem copiada',
    chat_edit_message: 'Editar Mensagem',
    chat_message_edited: 'Mensagem editada',
    chat_edited_badge: '(editado)',
    chat_no_search_results: 'Sem resultados',
    chat_cannot_edit: 'Não é possível editar esta mensagem',
    chat_forward_title: 'Encaminhar',
    chat_forwarded: 'Encaminhado',
    chat_no_conversations: 'Sem conversas',
    chat_upload_error: 'Erro ao enviar',
    chat_cancel: 'Cancelar ❌',
    chat_add_caption: 'Adicionar legenda...',
    chat_view_profile: 'Ver Perfil',
    chat_block_user: 'Bloquear Usuário',
    chat_block_confirm: 'Bloquear',
    chat_block_desc: 'Não poderá ver seu perfil ou enviar mensagens.',
    chat_blocked: 'Usuário bloqueado',
    chat_report_title: 'Denunciar Usuário',
    chat_report_reason: 'Escolha o motivo:',
    chat_report_spam: 'Spam',
    chat_report_harassment: 'Assédio',
    chat_report_inappropriate: 'Conteúdo impróprio',
    chat_report_fake: 'Conta falsa',
    chat_reported: 'Denúncia enviada',
    chat_user_load_error: 'Não foi possível carregar info do usuário',
    chat_data_error: 'Erro ao carregar dados',
    chat_last_videos: 'Vídeos Recentes',
    chat_image_upload_error: 'Erro ao enviar imagem',

    // Profile page extras
    profile_edit_bio: 'Adicionar bio...',
    profile_no_videos: 'Sem vídeos ainda',
    profile_no_likes: 'Sem curtidas',
    profile_upload_video: '+ Enviar Vídeo',
    profile_change_photo: 'Alterar Foto de Perfil',
    profile_upload_photo: 'Enviar Foto',
    profile_choose_emoji: 'Escolher Emoji',
    profile_cover_updated: 'Capa atualizada',
    profile_avatar_updated: 'Foto atualizada',
    profile_saved: 'Salvo',
    profile_no_users: 'Sem usuários',
    profile_video_pinned: 'Vídeo fixado',
    profile_link_copied: 'Link copiado',
    profile_error: 'Erro ao carregar perfil',
    profile_upload_title: 'Enviar Novo Vídeo',
    profile_video_title: 'Título do Vídeo',
    profile_enter_title: 'Digite título do vídeo',
    profile_description: 'Descrição',
    profile_description_placeholder: 'Descrição breve...',
    profile_video_file: 'Arquivo de Vídeo (MP4/WebM - até 100MB)',
    profile_choose_video: '📹 Escolher Vídeo',
    profile_thumbnail: 'Miniatura (opcional)',
    profile_choose_thumbnail: '🖼️ Escolher Imagem',
    profile_uploading: 'Enviando...',
    profile_publish: 'Publicar Vídeo',
    profile_enter_video_title: 'Digite título do vídeo',
    profile_choose_video_file: 'Escolha arquivo de vídeo',
    profile_size_limit: 'Vídeo excede 100MB',
    profile_published: 'Vídeo publicado',
    profile_upload_error: 'Erro ao enviar',
    profile_connection_error: 'Erro de conexão',
    profile_pinned_video: 'Vídeo Fixado',
    profile_pin_video: 'Fixar Vídeo',
    profile_delete_video: 'Excluir',
    profile_delete_confirm: 'Excluir este vídeo?',
    profile_delete_coming: 'Função de excluir em breve',

    // Explore page extras
    explore_search_placeholder: '🔍 Buscar vídeos, canais, usuários...',
    explore_all: 'Tudo',
    explore_tech: 'Tecnologia',
    explore_music: 'Música',
    explore_entertainment: 'Entretenimento',
    explore_education: 'Educação',
    explore_sports: 'Esportes',
    explore_top_videos: 'Vídeos em Destaque',
    explore_featured_channels: 'Canais em Destaque',
    explore_suggested_users: 'Usuários Sugeridos',
    explore_follower: 'seguidor',
    explore_follow: 'Seguir',
    explore_following_btn: 'Seguindo',
    explore_no_results: 'Sem resultados',
    explore_try_different: 'Tente outras palavras',
    explore_results: 'Resultados',

    // Notifications extras
    notifications_no: 'Sem notificações',
    notifications_appear: 'Notificações aparecerão aqui',
    notifications_marked: 'Tudo marcado como lido',
    notifications_started_following: 'começou a seguir você',
    notifications_liked_video: 'curtiu seu vídeo',
    notifications_replied: 'respondeu sua mensagem',
    notifications_mentioned: 'mencionou você',

    // Channel page
    channel_page: 'Canal',
    channel_info: 'Info do Canal',
    channel_posts: 'Publicações',
    channel_all: 'Tudo',
    channel_videos_tab: 'Vídeos',
    channel_photos: 'Fotos',
    channel_pinned: '📌 Fixado',
    channel_poll_question: 'Pergunta',
    channel_poll_options: 'Opções',
    channel_poll_add_option: '+ Adicionar Opção',
    channel_poll_create: 'Criar Enquete',
    channel_poll_vote: 'voto',
    channel_poll_votes: 'votos',
    channel_schedule_title: 'Agendar Publicação',
    channel_schedule_date: 'Data e Hora',
    channel_schedule_btn: 'Agendar',
    channel_scheduled: 'Agendado',
    channel_post_pinned: 'Publicação fixada',
    channel_post_unpinned: 'Publicação desfixada',
    channel_post_deleted: 'Publicação excluída',
    channel_post_edited: 'Publicação editada',
    channel_link_copied: 'Link copiado',
    channel_joined: 'Inscrito',
    channel_left: 'Desinscrito',
    channel_muted_msg: 'Canal silenciado',
    channel_unmuted_msg: 'Canal reativado',
    channel_no_posts: 'Sem publicações ainda',
    channel_stats: 'Estatísticas do Canal',
    channel_total_views: 'Visualizações Totais',
    channel_total_likes: 'Curtidas Totais',
    channel_total_comments: 'Comentários Totais',
    channel_read_more: 'Ler mais',
    channel_comment_placeholder: 'Escreva um comentário...',
    channel_not_found: 'Canal não encontrado',
    channel_title: 'Canal',
    channel_no_description: 'Sem descrição',
    channel_settings: 'Configurações',
    channel_start_posting: 'Comece a publicar conteúdo no seu canal',
    channel_owner_no_posts: 'O proprietário ainda não publicou nada',
    channel_votes: 'voto',
    channel_text: 'Texto',
    channel_media: 'Mídia',
    channel_option: 'Opção',
    channel_add_option: 'Adicionar Opção',
    channel_subscribe_to_channel: 'Inscrever-se no Canal',
    channel_max_options: 'Máximo 6 opções',
    channel_write_poll_question: 'Escreva a pergunta da enquete',
    channel_add_two_options: 'Adicione pelo menos 2 opções',
    channel_poll_published: 'Enquete publicada',
    channel_write_or_attach: 'Escreva algo ou anexe mídia',
    channel_published: 'Publicado',
    channel_unsubscribed: 'Desinscrito',
    channel_muted: 'Canal silenciado',
    channel_unmuted: 'Canal reativado',
    channel_no_comments: 'Sem comentários ainda',
    channel_unpin_post: 'Desfixar',
    channel_pin_post: 'Fixar Publicação',
    channel_edit_post: 'Editar Publicação',
    channel_delete_post: 'Excluir Publicação',
    channel_confirm_delete: 'Excluir esta publicação?',
    channel_post_updated: 'Publicação atualizada',
    channel_post_from: 'Publicação de',
    channel_post_link_copied: 'Link da publicação copiado',
    channel_cover_updated: 'Capa atualizada',
    channel_comments: 'Comentários',
    channel_write_comment: 'Escreva um comentário...',
    channel_views: 'visualização',
    channel_likes: 'curtida',
    channel_edit: 'Editar',
    channel_copy_link: 'Copiar Link',
    channel_delete: 'Excluir',
    coming_soon: 'Em breve',
    link_copied: 'Link copiado',

    // PWA
    pwa_install_title: 'Instalar Sirr',
    pwa_install_desc: 'Adicionar à tela inicial',
    pwa_install: 'Instalar',
    pwa_installed: 'App instalado!',
    pwa_ios_instructions: 'Para instalar Sirr no seu dispositivo:',

    // New Settings (2026-03-10)
    settings_my_account: 'Minha Conta',
    settings_my_account_desc: 'Suas informações pessoais e senha',
    settings_privacy_security: 'Privacidade e Segurança',
    settings_privacy_security_desc: 'Controle quem pode ver e contactar você',
    settings_appearance_language: 'Aparência e Idioma',
    settings_appearance_language_desc: 'Tema, fonte e idioma do app',
    settings_notifications_desc: 'Gerenciar notificações e alertas',
    settings_data_media: 'Dados e Mídia',
    settings_data_media_desc: 'Armazenamento e download automático',

    // Edit Profile
    settings_edit_profile_title: 'Editar Perfil',
    settings_edit_profile_desc: 'Nome, foto, biografia',
    settings_edit_avatar_hint: 'Toque para mudar a foto',
    settings_display_name: 'Nome de Exibição',
    settings_enter_name: 'Digite seu nome',
    settings_display_name_hint: 'Este nome será visível para outros',
    settings_username: 'Nome de usuário',
    settings_username_hint: 'Apenas letras, números e _',
    settings_bio: 'Biografia',
    settings_bio_placeholder: 'Adicione uma biografia...',
    settings_save_changes: 'Salvar Alterações',

    // Account Info
    settings_account_info: 'Info da Conta',
    settings_account_info_desc: 'Detalhes e estatísticas da conta',
    settings_user_id: 'ID do Usuário',
    settings_email: 'E-mail',
    settings_join_date: 'Data de cadastro',
    settings_followers: 'Seguidores',
    settings_total_views: 'Visualizações totais',
    settings_info_private: 'Esta informação é privada e não é compartilhada com terceiros',

    // Change Password
    settings_current_password: 'Senha Atual',
    settings_enter_current_password: 'Digite a senha atual',
    settings_new_password: 'Nova Senha',
    settings_enter_new_password: 'Digite a nova senha',
    settings_password_hint: 'Mínimo 6 caracteres',
    settings_confirm_password: 'Confirmar Senha',
    settings_reenter_password: 'Redigite a senha',
    settings_save_password: 'Salvar Senha',

    // Delete Account
    settings_delete_account: 'Excluir Conta',
    settings_delete_account_desc: 'Excluir sua conta permanentemente',
    settings_danger_zone: 'Zona de Perigo',
    settings_delete_warning_title: 'Aviso Importante',
    settings_delete_warning_text: 'Excluir a conta é permanente e não pode ser desfeito',
    settings_delete_messages: 'Todas as suas mensagens serão excluídas',
    settings_delete_channels: 'Seus canais e publicações serão excluídos',
    settings_delete_videos: 'Seus vídeos e stories serão excluídos',
    settings_delete_no_recovery: 'A conta não pode ser recuperada',
    settings_delete_enter_password: 'Digite sua senha para confirmar',
    settings_delete_type_confirm: 'Digite "excluir minha conta" para confirmar',
    settings_delete_type_hint: 'Digite "excluir minha conta"',
    settings_delete_permanently: '🗑️ Excluir Minha Conta Permanentemente',

    // Privacy & Security
    settings_security: 'Segurança',
    settings_two_factor: 'Autenticação de Dois Fatores',
    settings_two_factor_disabled: 'Desativado',
    settings_two_factor_enabled: '✅ Ativado',
    settings_active_sessions: 'Sessões Ativas',
    settings_active_sessions_desc: 'Gerenciar dispositivos conectados',
    settings_blocked_users: 'Usuários Bloqueados',
    settings_sessions_info: 'Esta é uma lista de todos os dispositivos conectados à sua conta',

    // Notifications
    settings_notif_disabled: 'Notificações desativadas',
    settings_notif_allow_hint: 'Para receber notificações, permita que o navegador as envie',
    settings_notif_allow: 'Permitir Notificações',
    settings_general: 'Geral',
    settings_enable_notifications: 'Ativar Notificações',
    settings_enable_notifications_desc: 'Receber todas as notificações',
    settings_message_preview: 'Prévia de Mensagens',
    settings_message_preview_desc: 'Mostrar conteúdo da mensagem na notificação',
    settings_notification_types: 'Tipos de Notificações',
    settings_notif_messages: 'Mensagens',
    settings_notif_messages_desc: 'Notificações de novas mensagens',
    settings_notif_likes: 'Curtidas',
    settings_notif_likes_desc: 'Notificações quando alguém curtir seu conteúdo',
    settings_notif_comments: 'Comentários',
    settings_notif_comments_desc: 'Notificações de novos comentários',
    settings_notif_follows: 'Novos Seguidores',
    settings_notif_follows_desc: 'Notificações de seguimento',

    // Settings Additional
    settings_image_size_error: 'O tamanho da imagem deve ser menor que 5MB',
    settings_upload_failed: 'Falha ao enviar a imagem',
    settings_name_required: 'O nome de exibição é obrigatório',
    settings_allow_notifications_browser: 'Por favor, permita notificações nas configurações do navegador',
    settings_delete_confirm_phrase: 'Excluir minha conta',
    not_specified: 'Não especificado',

    // 2FA Additional
    settings_2fa_enter_code: 'Digite o código de 6 dígitos',
    settings_2fa_enabled_success: 'Autenticação de dois fatores ativada com sucesso',
    settings_2fa_disable_title: 'Desativar Autenticação de Dois Fatores',
    settings_2fa_disable_warning: 'Desativar a autenticação de dois fatores tornará sua conta menos segura',
    settings_2fa_disable_confirm: 'Desativar',
    settings_2fa_disabled_success: 'Autenticação de dois fatores desativada',
    settings_enter_password: 'Digite a senha',
    password: 'Senha',

    // Sessions
    sessions_empty: 'Nenhuma sessão ativa',
    sessions_active_now: 'Ativo agora',
    sessions_ago: 'há',
    sessions_minutes: 'minutos',
    sessions_hours: 'horas',
    sessions_days: 'dias',
    sessions_current: 'Sessão atual',
    sessions_end: 'Encerrar',
    sessions_end_all: 'Encerrar todas as outras sessões',
    sessions_ended: 'Sessão encerrada',
    sessions_all_ended: 'Todas as outras sessões encerradas',

    // Appearance
    settings_appearance: 'Aparência',
    settings_user: 'Usuário',
    settings_users: 'usuários',

    // Additional settings keys (2026-03-10)
    settings_two_factor_off: 'Desativado',
    settings_two_factor_on: 'Ativado',
    settings_notifications_disabled: 'Notificações desativadas',
    settings_notifications_allow_desc: 'Ative a permissão do navegador para receber notificações'
  }
};

// Current language - detect with proper fallback
let currentLang = detectLanguage();

// Detect language with priority: sirr_lang > language > navigator > 'ar'
function detectLanguage() {
  // 1. Check sirr_lang first (user preference)
  const sirrLang = localStorage.getItem('sirr_lang');
  if (sirrLang && translations[sirrLang]) {
    return sirrLang;
  }

  // 2. Check language key (legacy)
  const savedLang = localStorage.getItem('language');
  if (savedLang && translations[savedLang]) {
    return savedLang;
  }

  // 3. Check browser language
  const browserLang = navigator.language?.split('-')[0] ||
                      (navigator.languages && navigator.languages[0]?.split('-')[0]);
  if (browserLang && translations[browserLang]) {
    return browserLang;
  }

  // 4. Default to Arabic
  return 'ar';
}

// Get translation
function t(key) {
  return translations[currentLang]?.[key] || translations['ar'][key] || key;
}

// Set language
function setLanguage(lang) {
  currentLang = lang;
  // Save to both keys for compatibility
  localStorage.setItem('sirr_lang', lang);
  localStorage.setItem('language', lang);

  // Update direction
  const isRTL = lang === 'ar';
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lang);

  // Apply translations to current page
  applyTranslations();

  // Save to server if authenticated
  if (getToken()) {
    api('/settings', {
      method: 'PUT',
      body: JSON.stringify({ language: lang })
    });
  }
}

// Simple language switcher for data-ar/data-en attributes
function setLang(lang) {
  localStorage.setItem('sirr_lang', lang);
  localStorage.setItem('language', lang);
  currentLang = lang;

  // Update direction
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;

  // Apply to elements with data-ar and data-en
  document.querySelectorAll('[data-ar]').forEach(el => {
    const text = lang === 'en' ? (el.dataset.en || el.dataset.ar) : el.dataset.ar;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = text;
    } else {
      el.textContent = text;
    }
  });

  // Also apply old i18n system for backward compatibility
  applyTranslations();
}

// Apply translations to page elements with data-i18n attribute
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });

  // Handle data-i18n-placeholder for inputs/textareas with separate text content
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  // Update page title
  const pageTitles = {
    'home.html': t('nav_home'),
    'messages.html': t('nav_messages'),
    'chat.html': t('chat_title') || t('nav_messages'),
    'explore.html': t('nav_explore'),
    'profile.html': t('nav_profile'),
    'settings.html': t('nav_settings'),
    'notifications.html': t('notifications_title'),
    'channel.html': t('channel_page'),
    'index.html': t('login_title')
  };

  const pageName = window.location.pathname.split('/').pop() || 'index.html';
  if (pageTitles[pageName]) {
    document.title = 'Sirr - ' + pageTitles[pageName];
  }

  // Re-render bottom nav if exists
  const bottomNav = document.querySelector('.bottom-nav');
  if (bottomNav) {
    const activeLink = bottomNav.querySelector('.nav-item.active');
    const active = activeLink?.getAttribute('href')?.replace('.html', '').replace('/', '').replace('/home', 'home') || 'home';
    bottomNav.remove();
    renderBottomNav(active);
  }
}

// Initialize language
function initLanguage() {
  currentLang = detectLanguage();

  const isRTL = currentLang === 'ar';
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', currentLang);

  // Apply translations when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTranslations);
  } else {
    applyTranslations();
  }
}

// Run initLanguage immediately
initLanguage();

// ===== THEME MANAGEMENT =====
function initTheme() {
  const theme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  return next;
}

// ===== AUTH =====
function checkAuth() {
  const token = localStorage.getItem('token');
  if (!token && !window.location.pathname.includes('index.html') && window.location.pathname !== '/') {
    window.location.href = '/index.html';
    return false;
  }
  return true;
}

function getToken() {
  return localStorage.getItem('token');
}

function getUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/index.html';
}

// ===== API =====
async function api(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`/api${endpoint}`, {
      ...options,
      headers
    });

    if (response.status === 401) {
      logout();
      return null;
    }

    return response.json();
  } catch (e) {
    console.error('API Error:', e);
    return null;
  }
}

// ===== TOAST =====
function showToast(message, duration = 3000) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// ===== WEBSOCKET =====
let ws = null;
let wsReconnectTimeout = null;
let wsMessageHandlers = [];

function connectWebSocket(onMessage) {
  const token = getToken();
  if (!token) return;

  if (onMessage) wsMessageHandlers.push(onMessage);

  if (ws && ws.readyState === WebSocket.OPEN) return;

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  ws = new WebSocket(`${protocol}//${window.location.host}`);

  ws.onopen = () => {
    console.log('WebSocket connected');
    ws.send(JSON.stringify({ type: 'auth', token }));
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    wsMessageHandlers.forEach(handler => handler(data));
  };

  ws.onclose = () => {
    console.log('WebSocket disconnected');
    wsReconnectTimeout = setTimeout(() => connectWebSocket(), 3000);
  };

  ws.onerror = (error) => {
    console.error('WebSocket error:', error);
  };
}

function sendWS(data) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(data));
  }
}

function disconnectWebSocket() {
  wsMessageHandlers = [];
  if (wsReconnectTimeout) {
    clearTimeout(wsReconnectTimeout);
  }
  if (ws) {
    ws.close();
  }
}

// معالجة إشعارات الرسائل الجديدة
function handleNewMessageNotification(msg) {
  // لا ترسل إشعار إذا كان المستخدم في نفس المحادثة
  const urlParams = new URLSearchParams(window.location.search);
  const currentRoom = urlParams.get('room');
  const currentUser = urlParams.get('user');

  // تحقق هل المستخدم في نفس المحادثة
  if (currentRoom && String(msg.room_id) === currentRoom) return;
  if (currentUser && String(msg.sender_id) === currentUser) return;

  // تحقق من إذن الإشعارات
  if (!('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  // تحقق من إعدادات الإشعارات
  const notifSettings = JSON.parse(localStorage.getItem('notif_settings') || '{}');
  if (notifSettings.notifications_enabled === false) return;
  if (notifSettings.notifications_messages === false) return;

  // جلب معلومات المرسل
  const senderName = msg.sender_name || msg.from_name || t('messages_new');
  let body = msg.content || '';

  // تحديد نوع الرسالة
  if (msg.type === 'voice' || msg.content_type === 'voice') {
    body = '🎤 ' + t('chat_voice_message') || 'رسالة صوتية';
  } else if (msg.type === 'image' || msg.content_type === 'image') {
    body = '📷 ' + t('chat_image') || 'صورة';
  } else if (msg.type === 'video' || msg.content_type === 'video') {
    body = '🎬 ' + t('chat_video') || 'فيديو';
  } else if (msg.type === 'file' || msg.content_type === 'file') {
    body = '📎 ' + t('chat_file') || 'ملف';
  }

  // تحقق من معاينة الرسائل
  if (notifSettings.message_preview === false) {
    body = t('messages_new') || 'رسالة جديدة';
  }

  // إرسال الإشعار
  try {
    const notif = new Notification(senderName, {
      body: body,
      icon: msg.sender_avatar || msg.from_avatar || '/icons/icon-192x192.png',
      badge: '/icons/icon-192x192.png',
      tag: 'msg_' + (msg.room_id || msg.sender_id),
      renotify: true,
      vibrate: [200, 100, 200],
      silent: false
    });

    // عند الضغط على الإشعار اذهب للمحادثة
    notif.onclick = () => {
      window.focus();
      if (msg.room_id) {
        window.location.href = '/chat.html?room=' + msg.room_id;
      } else if (msg.sender_id) {
        window.location.href = '/chat.html?user=' + msg.sender_id;
      }
      notif.close();
    };

    // إغلاق الإشعار تلقائياً بعد 5 ثواني
    setTimeout(() => notif.close(), 5000);
  } catch (e) {
    console.error('Notification error:', e);
  }

  // تحديث عداد الرسائل
  updateUnreadBadge();
}

// تسجيل معالج الرسائل الجديدة تلقائياً
connectWebSocket((data) => {
  if (data.type === 'new_message') {
    handleNewMessageNotification(data);
  }
});

// ===== PUSH NOTIFICATIONS =====
let notificationsEnabled = false;
let swRegistration = null;

// Check if notifications are supported
function isNotificationsSupported() {
  return 'Notification' in window && 'serviceWorker' in navigator;
}

// Request notification permission
async function requestNotificationPermission() {
  if (!isNotificationsSupported()) {
    console.log('Notifications not supported');
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    notificationsEnabled = permission === 'granted';

    if (notificationsEnabled) {
      // Register service worker if not already registered
      await registerServiceWorker();
      console.log('Notifications enabled');
    }

    return notificationsEnabled;
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return false;
  }
}

// Register service worker
async function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    try {
      swRegistration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered');
      return swRegistration;
    } catch (error) {
      console.error('Service Worker registration failed:', error);
      return null;
    }
  }
  return null;
}

// Show local notification (using Service Worker)
async function showLocalNotification(title, body, options = {}) {
  if (!notificationsEnabled && Notification.permission !== 'granted') {
    return false;
  }

  // Check if page is visible - don't show notification if user is looking at the app
  if (document.visibilityState === 'visible' && !options.forceShow) {
    return false;
  }

  try {
    // Try using Service Worker first (better for mobile)
    if (swRegistration && swRegistration.active) {
      swRegistration.active.postMessage({
        type: 'SHOW_NOTIFICATION',
        title,
        body,
        icon: options.icon || '/icons/icon-192x192.png',
        tag: options.tag || 'sirr-notification',
        data: options.data || {}
      });
      return true;
    }

    // Fallback to direct notification
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: options.icon || '/icons/icon-192x192.png',
        badge: '/icons/icon-72x72.png',
        tag: options.tag || 'sirr-notification',
        vibrate: [100, 50, 100],
        data: options.data || {}
      });
      return true;
    }
  } catch (error) {
    console.error('Error showing notification:', error);
  }

  return false;
}

// Show message notification
function showMessageNotification(message, senderName, roomId) {
  const title = senderName || 'رسالة جديدة';
  let body = '';

  switch (message.type) {
    case 'text':
      body = message.content.length > 100 ? message.content.substring(0, 100) + '...' : message.content;
      break;
    case 'image':
      body = '📷 صورة';
      break;
    case 'video':
      body = '🎬 فيديو';
      break;
    case 'audio':
      body = '🎤 رسالة صوتية';
      break;
    default:
      body = '📎 ملف';
  }

  showLocalNotification(title, body, {
    tag: `message-${roomId}`,
    data: {
      type: 'message',
      room_id: roomId,
      message_id: message.id
    }
  });

  // Also play sound if enabled
  playNotificationSound();
}

// Play notification sound
function playNotificationSound() {
  const settings = JSON.parse(localStorage.getItem('settings') || '{}');
  if (settings.sounds !== false) {
    try {
      const audio = new Audio('/sounds/notification.mp3');
      audio.volume = 0.5;
      audio.play().catch(() => {});
    } catch (e) {}
  }
}

// Initialize notifications on app start
async function initNotifications() {
  if (!isNotificationsSupported()) return;

  // Register service worker first
  await registerServiceWorker();

  // Check current permission status
  if (Notification.permission === 'granted') {
    notificationsEnabled = true;
  }

  // Add global message handler for notifications
  connectWebSocket((data) => {
    if (data.type === 'new_message') {
      const user = getUser();
      // Don't show notification for own messages
      if (data.message.from_user !== user?.id) {
        // Check if we're not on the same chat page
        const currentRoom = new URLSearchParams(window.location.search).get('room');
        if (currentRoom !== String(data.message.room_id) || document.visibilityState !== 'visible') {
          showMessageNotification(
            data.message,
            data.message.display_name || data.message.sender_name,
            data.message.room_id
          );
        }
      }
    }
  });
}

// Auto-initialize notifications
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNotifications);
} else {
  initNotifications();
}

// ===== UTILITIES =====
// تنسيق الوقت حسب توقيت جهاز المستخدم
function formatTime(timestamp) {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now - date;
  const oneDay = 24 * 60 * 60 * 1000;
  const oneWeek = 7 * oneDay;
  const lang = localStorage.getItem('sirr_lang') || 'ar';
  const locale = lang === 'ar' ? 'ar-SA' : lang === 'es' ? 'es-ES' : lang === 'pt' ? 'pt-BR' : 'en-US';

  // أقل من دقيقة
  if (diff < 60000) return t('now');

  // أقل من ساعة
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000);
    return t('ago_minutes').replace('{n}', minutes);
  }

  // نفس اليوم — اعرض الساعة فقط
  if (diff < oneDay && date.getDate() === now.getDate()) {
    return date.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }

  // أمس
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.getDate() === yesterday.getDate() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getFullYear() === yesterday.getFullYear()) {
    return t('yesterday');
  }

  // نفس الأسبوع — اعرض اسم اليوم
  if (diff < oneWeek) {
    return date.toLocaleDateString(locale, { weekday: 'long' });
  }

  // أقدم — اعرض التاريخ كاملاً
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric'
  });
}

// تنسيق وقت الرسائل داخل المحادثة (يظهر الوقت دائماً)
function formatMessageTime(timestamp) {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now - date;
  const oneDay = 24 * 60 * 60 * 1000;
  const lang = localStorage.getItem('sirr_lang') || 'ar';
  const locale = lang === 'ar' ? 'ar-SA' : lang === 'es' ? 'es-ES' : lang === 'pt' ? 'pt-BR' : 'en-US';

  const timeStr = date.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  // نفس اليوم
  if (diff < oneDay && date.getDate() === now.getDate()) {
    return timeStr;
  }

  // أمس
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.getDate() === yesterday.getDate() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getFullYear() === yesterday.getFullYear()) {
    return `${t('yesterday')} ${timeStr}`;
  }

  // أقدم
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short'
  }) + ' ' + timeStr;
}

function formatNumber(num) {
  if (!num) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'م';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'ك';
  return num.toString();
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderMediaContent(content, type) {
  if (!content) return '';

  if (type === 'image') {
    return `<img src="${content}" alt="صورة" loading="lazy" onclick="openImageViewer('${content}')">`;
  }
  if (type === 'video') {
    return `<video src="${content}" controls playsinline></video>`;
  }
  if (type === 'audio') {
    return `<audio src="${content}" controls></audio>`;
  }
  if (type === 'file') {
    const filename = content.split('/').pop();
    return `<a href="${content}" target="_blank" class="file-link">📎 ${filename}</a>`;
  }

  // Check for URLs in text
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const escaped = escapeHtml(content);
  return escaped.replace(urlRegex, '<a href="$1" target="_blank" class="text-link">$1</a>');
}

// ===== IMAGE VIEWER =====
function openImageViewer(src) {
  const viewer = document.createElement('div');
  viewer.className = 'video-player-modal show';
  viewer.innerHTML = `
    <div class="video-player-header">
      <span></span>
      <span class="video-player-close" onclick="this.parentElement.parentElement.remove()">✕</span>
    </div>
    <div class="video-player-content">
      <img src="${src}" style="max-width: 100%; max-height: 100%; border-radius: 12px;">
    </div>
  `;
  document.body.appendChild(viewer);
}

// ===== SKELETON LOADING =====
function showSkeleton(container, type = 'list', count = 3) {
  let html = '';

  for (let i = 0; i < count; i++) {
    if (type === 'list') {
      html += `
        <div class="skeleton-card">
          <div style="display: flex; gap: 12px; align-items: center;">
            <div class="skeleton skeleton-circle" style="width: 56px; height: 56px;"></div>
            <div style="flex: 1;">
              <div class="skeleton skeleton-text medium"></div>
              <div class="skeleton skeleton-text short"></div>
            </div>
          </div>
        </div>
      `;
    } else if (type === 'video') {
      html += `
        <div class="video-card">
          <div class="skeleton" style="aspect-ratio: 16/9;"></div>
          <div style="padding: 12px;">
            <div style="display: flex; gap: 12px;">
              <div class="skeleton skeleton-circle" style="width: 40px; height: 40px;"></div>
              <div style="flex: 1;">
                <div class="skeleton skeleton-text long"></div>
                <div class="skeleton skeleton-text short"></div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (type === 'grid') {
      html += `
        <div class="video-grid-item">
          <div class="skeleton" style="aspect-ratio: 16/9;"></div>
          <div style="padding: 10px;">
            <div class="skeleton skeleton-text medium"></div>
            <div class="skeleton skeleton-text short"></div>
          </div>
        </div>
      `;
    }
  }

  container.innerHTML = html;
}

// ===== BOTTOM NAV =====
let notificationCount = 0;

async function updateNotificationBadge() {
  const result = await api('/notifications');
  if (result) {
    notificationCount = result.unreadCount;
    const badge = document.querySelector('.nav-item[href="/notifications.html"] .nav-badge');
    if (badge) {
      badge.textContent = notificationCount;
      badge.style.display = notificationCount > 0 ? 'flex' : 'none';
    }
  }
}

function renderBottomNav(active) {
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.innerHTML = `
    <a href="/home.html" class="nav-item ${active === 'home' ? 'active' : ''}">
      <span>🏠</span>
      <span>${t('nav_home')}</span>
    </a>
    <a href="/messages.html" class="nav-item ${active === 'messages' ? 'active' : ''}" style="position: relative;">
      <span>💬</span>
      <span class="nav-messages-badge" id="unreadBadge" style="display:none;"></span>
      <span>${t('nav_messages')}</span>
    </a>
    <a href="/explore.html" class="nav-item ${active === 'explore' ? 'active' : ''}">
      <span>🔍</span>
      <span>${t('nav_explore')}</span>
    </a>
    <a href="/profile.html" class="nav-item ${active === 'profile' ? 'active' : ''}">
      <span>👤</span>
      <span>${t('nav_profile')}</span>
    </a>
    <a href="/settings.html" class="nav-item ${active === 'settings' ? 'active' : ''}">
      <span>⚙️</span>
      <span>${t('nav_settings')}</span>
    </a>
  `;
  document.body.appendChild(nav);

  // تحديث عداد الرسائل غير المقروءة
  updateUnreadBadge();
}

// تحديث عداد الرسائل غير المقروءة
async function updateUnreadBadge() {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    const res = await fetch('/api/messages/unread-count', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    if (!res.ok) return;

    const data = await res.json();
    const badge = document.getElementById('unreadBadge');
    if (!badge) return;

    if (data.total > 0) {
      badge.textContent = data.total > 99 ? '99+' : data.total;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  } catch (e) {
    // Silently fail
  }
}

// تحديث العداد كل 30 ثانية
setInterval(updateUnreadBadge, 30000);

// ===== MODAL =====
function showModal(title, content, options = {}) {
  let overlay = document.querySelector('.modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = '<div class="modal"></div>';
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay && !options.persistent) hideModal();
    });
  }

  const modal = overlay.querySelector('.modal');
  modal.innerHTML = `
    ${options.showClose !== false ? '<span class="modal-close" onclick="hideModal()">✕</span>' : ''}
    <h3 class="modal-title">${title}</h3>
    ${content}
  `;
  overlay.classList.add('show');
}

function hideModal() {
  const overlay = document.querySelector('.modal-overlay');
  if (overlay) overlay.classList.remove('show');
}

// ===== REACTIONS =====
const REACTIONS = ['❤️', '😂', '👍', '😮', '😢', '🔥'];

function showReactionsPicker(messageId, x, y) {
  hideReactionsPicker();

  const picker = document.createElement('div');
  picker.className = 'reactions-picker show';
  picker.id = 'reactions-picker';
  picker.style.top = `${y}px`;
  picker.style.left = `${x}px`;

  picker.innerHTML = REACTIONS.map(emoji =>
    `<span class="reaction" onclick="addReaction(${messageId}, '${emoji}')">${emoji}</span>`
  ).join('');

  document.body.appendChild(picker);

  // Close on click outside
  setTimeout(() => {
    document.addEventListener('click', hideReactionsPicker, { once: true });
  }, 100);
}

function hideReactionsPicker() {
  const picker = document.getElementById('reactions-picker');
  if (picker) picker.remove();
}

async function addReaction(messageId, emoji) {
  hideReactionsPicker();
  await api(`/messages/${messageId}/react`, {
    method: 'POST',
    body: JSON.stringify({ emoji })
  });
}

// ===== MESSAGE CONTEXT MENU =====
function showMessageMenu(messageId, isMine, x, y) {
  hideMessageMenu();

  const menu = document.createElement('div');
  menu.className = 'message-menu show';
  menu.id = 'message-menu';
  menu.style.top = `${y}px`;
  menu.style.left = `${Math.min(x, window.innerWidth - 200)}px`;

  menu.innerHTML = `
    <div class="message-menu-item" onclick="replyToMessage(${messageId})">
      <span>↩️</span>
      <span>رد</span>
    </div>
    <div class="message-menu-item" onclick="copyMessage(${messageId})">
      <span>📋</span>
      <span>نسخ</span>
    </div>
    <div class="message-menu-item" onclick="forwardMessage(${messageId})">
      <span>↪️</span>
      <span>إعادة توجيه</span>
    </div>
    ${isMine ? `
      <div class="message-menu-item" onclick="editMessage(${messageId})">
        <span>✏️</span>
        <span>تعديل</span>
      </div>
      <div class="message-menu-item danger" onclick="deleteMessage(${messageId}, true)">
        <span>🗑️</span>
        <span>حذف للجميع</span>
      </div>
    ` : ''}
    <div class="message-menu-item danger" onclick="deleteMessage(${messageId}, false)">
      <span>🗑️</span>
      <span>حذف لي فقط</span>
    </div>
  `;

  document.body.appendChild(menu);

  setTimeout(() => {
    document.addEventListener('click', hideMessageMenu, { once: true });
  }, 100);
}

function hideMessageMenu() {
  const menu = document.getElementById('message-menu');
  if (menu) menu.remove();
}

// ===== AUDIO RECORDING =====
let mediaRecorder = null;
let audioChunks = [];
let recordingStartTime = null;
let recordingTimer = null;
let currentAudioStream = null;
let currentMimeType = 'audio/webm';
let stopRecordingCallback = null;

// Make mediaRecorder accessible from window for pause/resume
window.mediaRecorder = null;

async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    currentAudioStream = stream;

    // Determine supported mime type
    currentMimeType = 'audio/webm';
    if (!MediaRecorder.isTypeSupported(currentMimeType)) {
      currentMimeType = 'audio/ogg';
      if (!MediaRecorder.isTypeSupported(currentMimeType)) {
        currentMimeType = 'audio/mp4';
      }
    }

    mediaRecorder = new MediaRecorder(stream, { mimeType: currentMimeType });
    window.mediaRecorder = mediaRecorder;
    audioChunks = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        audioChunks.push(e.data);
      }
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunks, { type: currentMimeType });
      stream.getTracks().forEach(track => track.stop());

      // If there's a callback, use it instead of auto-upload
      if (stopRecordingCallback) {
        stopRecordingCallback(audioBlob);
        stopRecordingCallback = null;
        return;
      }

      // Upload and send (legacy behavior)
      const formData = new FormData();
      formData.append('file', audioBlob, `voice_${Date.now()}.${currentMimeType.split('/')[1]}`);

      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${getToken()}` },
        body: formData
      });

      const result = await response.json();
      if (result.url && window.sendVoiceMessage) {
        window.sendVoiceMessage(result.url);
      }
    };

    mediaRecorder.start(100); // Collect data every 100ms for smoother pause/resume
    recordingStartTime = Date.now();

    return true;
  } catch (e) {
    console.error('Recording error:', e);
    showToast('لا يمكن الوصول للميكروفون');
    return false;
  }
}

function stopRecording() {
  if (mediaRecorder && (mediaRecorder.state === 'recording' || mediaRecorder.state === 'paused')) {
    mediaRecorder.stop();
  }
  if (recordingTimer) {
    clearInterval(recordingTimer);
  }
}

// New function to stop recording and get the blob via callback
function stopRecordingWithCallback(callback) {
  stopRecordingCallback = callback;
  if (mediaRecorder && (mediaRecorder.state === 'recording' || mediaRecorder.state === 'paused')) {
    mediaRecorder.stop();
  }
  if (recordingTimer) {
    clearInterval(recordingTimer);
  }
}

function cancelRecording() {
  stopRecordingCallback = null;
  if (mediaRecorder) {
    mediaRecorder.ondataavailable = null;
    mediaRecorder.onstop = null;
    if (mediaRecorder.state === 'recording' || mediaRecorder.state === 'paused') {
      mediaRecorder.stop();
    }
  }
  if (currentAudioStream) {
    currentAudioStream.getTracks().forEach(track => track.stop());
  }
  if (recordingTimer) {
    clearInterval(recordingTimer);
  }
  audioChunks = [];
}

function formatRecordingTime(ms) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// ===== IMAGE COMPRESSION =====
async function compressImage(file, maxSize = 800 * 1024) {
  if (file.size <= maxSize) return file;

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        // Scale down if too large
        const maxDim = 1920;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = (height / width) * maxDim;
            width = maxDim;
          } else {
            width = (width / height) * maxDim;
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Start with high quality and reduce until size is acceptable
        let quality = 0.9;
        const tryCompress = () => {
          canvas.toBlob((blob) => {
            if (blob.size <= maxSize || quality <= 0.1) {
              resolve(new File([blob], file.name, { type: 'image/jpeg' }));
            } else {
              quality -= 0.1;
              tryCompress();
            }
          }, 'image/jpeg', quality);
        };

        tryCompress();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ===== LINK PREVIEW =====
async function fetchLinkPreview(url) {
  const result = await api(`/link-preview?url=${encodeURIComponent(url)}`);
  return result;
}

function renderLinkPreview(preview) {
  if (!preview || !preview.title) return '';

  return `
    <div class="link-preview">
      ${preview.image ? `<img src="${preview.image}" alt="">` : ''}
      <div class="link-preview-title">${escapeHtml(preview.title)}</div>
      ${preview.description ? `<div class="link-preview-desc">${escapeHtml(preview.description)}</div>` : ''}
    </div>
  `;
}

// ===== LAZY LOADING =====
function initLazyLoading() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.dataset.src) {
          el.src = el.dataset.src;
          el.removeAttribute('data-src');
        }
        observer.unobserve(el);
      }
    });
  }, { rootMargin: '100px' });

  document.querySelectorAll('[data-src]').forEach(el => observer.observe(el));
}

// ===== EMOJI PICKER =====
const EMOJI_LIST = [
  '😊', '😂', '🥰', '😍', '🤔', '😎', '🥺', '😢',
  '😡', '🤯', '😱', '🥳', '🤗', '😴', '🤢', '🤮',
  '👍', '👎', '👏', '🙌', '🤝', '✌️', '🤞', '💪',
  '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '💔',
  '🔥', '⭐', '✨', '💯', '💢', '💥', '💫', '🎉',
  '🎁', '🎂', '🍕', '🍔', '☕', '🍷', '🌹', '🌸'
];

function showEmojiPicker(callback) {
  showModal('اختر إيموجي', `
    <div class="emoji-picker">
      ${EMOJI_LIST.map(e => `<span onclick="selectEmoji('${e}')">${e}</span>`).join('')}
    </div>
  `);

  window.selectEmoji = (emoji) => {
    hideModal();
    callback(emoji);
  };
}

// ===== TYPING INDICATOR =====
let typingTimeout = null;

function sendTypingIndicator(roomId) {
  sendWS({ type: 'typing', room_id: roomId });

  if (typingTimeout) clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => {
    sendWS({ type: 'stop_typing', room_id: roomId });
  }, 3000);
}

// Initialize theme and language on load
initTheme();
initLanguage();

// Connect WebSocket if authenticated
if (getToken()) {
  connectWebSocket((data) => {
    // Handle notifications
    if (data.type === 'notification') {
      updateNotificationBadge();
    }
  });
}

// ===== PWA INSTALL =====
let deferredPrompt = null;

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('SW registered'))
      .catch(err => console.log('SW registration failed'));
  });
}

// Listen for install prompt
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;

  // Show install banner if not installed and not dismissed recently
  const dismissed = localStorage.getItem('pwa_dismissed');
  if (!dismissed || Date.now() - parseInt(dismissed) > 24 * 60 * 60 * 1000) {
    showInstallBanner();
  }
});

function showInstallBanner() {
  // Don't show on iOS (use Safari's Add to Home Screen)
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches;

  if (isStandalone) return; // Already installed

  const banner = document.createElement('div');
  banner.id = 'pwa-install-banner';
  banner.innerHTML = `
    <div class="pwa-banner-content">
      <img src="/icons/icon-72x72.png" alt="Sirr" class="pwa-banner-icon">
      <div class="pwa-banner-text">
        <strong>${t('pwa_install_title') || 'Install Sirr'}</strong>
        <span>${t('pwa_install_desc') || 'Add to home screen'}</span>
      </div>
    </div>
    <div class="pwa-banner-actions">
      <button class="pwa-btn-dismiss" onclick="dismissInstallBanner()">${t('cancel') || 'Cancel'}</button>
      <button class="pwa-btn-install" onclick="installPWA()">${t('pwa_install') || 'Install'}</button>
    </div>
  `;
  document.body.appendChild(banner);

  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    #pwa-install-banner {
      position: fixed;
      bottom: 70px;
      left: 16px;
      right: 16px;
      background: var(--card);
      border-radius: 16px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      z-index: 2000;
      animation: slideUp 0.3s ease;
    }
    @keyframes slideUp {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .pwa-banner-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .pwa-banner-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
    }
    .pwa-banner-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .pwa-banner-text strong {
      font-size: 16px;
      color: var(--text);
    }
    .pwa-banner-text span {
      font-size: 13px;
      color: var(--gray);
    }
    .pwa-banner-actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    .pwa-btn-dismiss {
      padding: 10px 16px;
      border: none;
      border-radius: 8px;
      background: var(--hover);
      color: var(--text);
      cursor: pointer;
    }
    .pwa-btn-install {
      padding: 10px 20px;
      border: none;
      border-radius: 8px;
      background: var(--primary);
      color: white;
      font-weight: 600;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);
}

function dismissInstallBanner() {
  const banner = document.getElementById('pwa-install-banner');
  if (banner) banner.remove();
  localStorage.setItem('pwa_dismissed', Date.now().toString());
}

async function installPWA() {
  if (!deferredPrompt) return;

  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;

  if (outcome === 'accepted') {
    showToast(t('pwa_installed') || 'App installed!');
  }

  deferredPrompt = null;
  dismissInstallBanner();
}

// iOS install instructions
function showIOSInstallInstructions() {
  showModal(t('pwa_install_title') || 'Install Sirr', `
    <div style="text-align: center; padding: 16px;">
      <p style="margin-bottom: 16px;">
        ${t('pwa_ios_instructions') || 'To install Sirr on your iPhone:'}
      </p>
      <ol style="text-align: start; direction: rtl;">
        <li>اضغط على <strong>زر المشاركة</strong> ↑</li>
        <li>اختر <strong>"إضافة إلى الشاشة الرئيسية"</strong></li>
        <li>اضغط <strong>"إضافة"</strong></li>
      </ol>
    </div>
  `);
}
