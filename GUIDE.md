# 🌳 شجرة النور - دليل التطوير والنشر الكامل

## 📁 هيكل المشروع

```
shajarat-alnoor/
├── App.tsx                 # الملف الرئيسي للتطبيق
├── app.json               # إعدادات Expo
├── package.json           # المكتبات المطلوبة
├── tsconfig.json          # إعدادات TypeScript
├── babel.config.js        # إعدادات Babel
├── assets/                # الصور والأيقونات
│   ├── icon.png          # أيقونة التطبيق (1024x1024)
│   ├── splash.png        # شاشة البداية (1284x2778)
│   ├── adaptive-icon.png # أيقونة Android (1024x1024)
│   └── favicon.png       # أيقونة الويب (48x48)
├── src/                   # كود المصدر (اختياري للتنظيم)
│   ├── components/       # المكونات
│   ├── screens/          # الشاشات
│   ├── hooks/            # Custom Hooks
│   ├── utils/            # الأدوات المساعدة
│   ├── types/            # أنواع TypeScript
│   └── constants/        # الثوابت
└── eas.json              # إعدادات EAS Build
```

---

## 🚀 الخطوة 1: تجهيز بيئة التطوير

### المتطلبات الأساسية

```bash
# 1. تثبيت Node.js (الإصدار 18 أو أحدث)
# حمّله من: https://nodejs.org

# 2. تثبيت Git
# حمّله من: https://git-scm.com

# 3. تثبيت Expo CLI
npm install -g expo-cli

# 4. تثبيت EAS CLI (للنشر)
npm install -g eas-cli

# 5. إنشاء حساب Expo
# سجّل في: https://expo.dev/signup
```

### للاختبار على الهاتف
- حمّل تطبيق **Expo Go** من Play Store أو App Store

---

## 🏃 الخطوة 2: تشغيل المشروع

```bash
# 1. انتقل لمجلد المشروع
cd shajarat-alnoor

# 2. تثبيت المكتبات
npm install

# 3. تشغيل التطبيق
npx expo start

# 4. خيارات التشغيل:
#    - اضغط 'a' لفتح Android Emulator
#    - اضغط 'w' لفتح في المتصفح
#    - امسح QR Code بتطبيق Expo Go على هاتفك
```

---

## 📱 الخطوة 3: الاختبار

### على المحاكي (Emulator)

```bash
# لـ Android (يتطلب Android Studio)
npx expo start --android

# لـ iOS (يتطلب macOS + Xcode)
npx expo start --ios
```

### على هاتف حقيقي
1. تأكد أن الهاتف والكمبيوتر على نفس شبكة WiFi
2. افتح تطبيق Expo Go
3. امسح QR Code الظاهر في Terminal

---

## 🎨 الخطوة 4: تجهيز الأصول (Assets)

### الأيقونات المطلوبة

قم بإنشاء هذه الصور:

| الملف | الحجم | الوصف |
|-------|-------|-------|
| icon.png | 1024x1024 | أيقونة التطبيق الرئيسية |
| adaptive-icon.png | 1024x1024 | أيقونة Android التكيفية |
| splash.png | 1284x2778 | شاشة البداية |
| favicon.png | 48x48 | أيقونة الويب |

### أدوات مجانية للتصميم:
- [Canva](https://canva.com)
- [Figma](https://figma.com)
- [App Icon Generator](https://appicon.co)

---

## 🔧 الخطوة 5: إعداد EAS Build

### إنشاء ملف eas.json

```bash
# تسجيل الدخول لحساب Expo
eas login

# إعداد المشروع
eas build:configure
```

سيُنشئ ملف `eas.json`:

```json
{
  "cli": {
    "version": ">= 5.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  },
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json",
        "track": "production"
      }
    }
  }
}
```

---

## 📦 الخطوة 6: بناء التطبيق

### بناء APK للاختبار

```bash
# بناء APK (للاختبار المحلي)
eas build -p android --profile preview

# سيعطيك رابط لتحميل APK بعد انتهاء البناء
```

### بناء AAB للنشر على Play Store

```bash
# بناء App Bundle (مطلوب لـ Play Store)
eas build -p android --profile production
```

---

## 🏪 الخطوة 7: النشر على Google Play Store

### المتطلبات الأولية

1. **حساب مطور Google Play**
   - الرسوم: $25 (مرة واحدة)
   - التسجيل: https://play.google.com/console/signup

2. **متطلبات التطبيق:**
   - أيقونة التطبيق (512x512)
   - صور شاشة (Screenshots) - على الأقل 2
   - وصف قصير (80 حرف)
   - وصف كامل (4000 حرف)
   - سياسة الخصوصية (رابط)

### خطوات النشر

#### 1. إنشاء التطبيق في Play Console

```
1. ادخل إلى: https://play.google.com/console
2. اضغط "Create app"
3. املأ البيانات:
   - App name: شجرة النور
   - Default language: العربية
   - App or game: App
   - Free or paid: Free
4. اقبل الشروط واضغط "Create app"
```

#### 2. إعداد معلومات المتجر (Store Listing)

```
Main store listing:
├── App name: شجرة النور
├── Short description: تطبيق لتتبع العادات الدينية والتطوير الذاتي
├── Full description: (انظر النموذج أدناه)
├── App icon: 512x512 PNG
├── Feature graphic: 1024x500 PNG
├── Screenshots: 
│   ├── Phone: على الأقل 2 صور (16:9 أو 9:16)
│   └── Tablet: اختياري
└── Privacy policy URL: رابط سياسة الخصوصية
```

#### 3. نموذج الوصف الكامل

```
🌳 شجرة النور - رفيقك في طريق الخير

تطبيق فريد لمتابعة عاداتك اليومية بطريقة تفاعلية ومحفزة!

✨ المميزات الرئيسية:
• متابعة الصلوات الخمس
• تسجيل الأذكار اليومية
• إضافة عادات حسنة مخصصة
• تتبع العادات السيئة للتخلص منها
• تمثيل بصري جميل (شجرة تنمو مع أعمالك الصالحة)
• إحصائيات أسبوعية وشهرية
• تذكيرات ذكية
• تخزين محلي آمن

🌱 كلما زادت حسناتك، نمت شجرتك وأثمرت
🌵 وكلما وقعت في سيئة، ظهرت الأشواك

ابدأ رحلتك نحو حياة أفضل اليوم!

#تطوير_ذاتي #عادات #إسلام #صلاة #أذكار
```

#### 4. رفع التطبيق

```
1. اذهب إلى Production > Releases
2. اضغط "Create new release"
3. ارفع ملف .aab (من خطوة البناء)
4. أضف Release notes (ملاحظات الإصدار)
5. اضغط "Review release"
6. اضغط "Start rollout to Production"
```

#### 5. مراجعة المحتوى (Content Rating)

```
1. اذهب إلى Policy > App content
2. أكمل Content rating questionnaire
3. أكمل Privacy policy
4. أكمل Ads declaration
5. أكمل Target audience
```

---

## 🔐 الخطوة 8: النشر التلقائي (اختياري)

### إعداد Service Account للنشر التلقائي

```bash
# 1. أنشئ Service Account في Google Cloud Console
# 2. حمّل ملف JSON key
# 3. أضفه للمشروع

# 4. النشر التلقائي
eas submit -p android --latest
```

---

## 📋 قائمة التحقق قبل النشر

### التقنية
- [ ] التطبيق يعمل بدون أخطاء
- [ ] تم اختباره على أجهزة مختلفة
- [ ] الأداء جيد
- [ ] حجم التطبيق معقول (< 50MB)

### المتجر
- [ ] أيقونة التطبيق جاهزة
- [ ] صور الشاشة جاهزة
- [ ] الوصف مكتوب
- [ ] سياسة الخصوصية جاهزة
- [ ] تصنيف المحتوى مكتمل

### قانونية
- [ ] لا توجد انتهاكات حقوق ملكية
- [ ] المحتوى مناسب لجميع الأعمار
- [ ] سياسة الخصوصية متوافقة مع GDPR

---

## 🛠 حل المشاكل الشائعة

### مشكلة: فشل البناء
```bash
# تنظيف الكاش
npx expo start --clear
rm -rf node_modules
npm install
```

### مشكلة: الأيقونات لا تظهر
```bash
# تأكد من وجود الملفات في assets/
# وتحديث app.json
```

### مشكلة: رفض من Play Store
```
- راجع البريد الإلكتروني من Google
- عادةً بسبب سياسة الخصوصية أو المحتوى
- أصلح المشكلة وأعد الرفع
```

---

## 📞 المساعدة والدعم

- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)

---

## 🎉 مبروك!

بعد قبول التطبيق (عادةً 1-3 أيام)، سيكون متاحاً للتحميل على Google Play!

رابط التطبيق سيكون:
`https://play.google.com/store/apps/details?id=com.shajarat.alnoor`

---

**تم إنشاء هذا الدليل لتطبيق شجرة النور 🌳**
