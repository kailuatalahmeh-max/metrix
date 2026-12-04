<div dir="rtl">

# Metrix

[English](../en/README.md) | **العربية**

تطبيق صغير لحفظ أعمالي (الزبون، المنتج، المنطقة، الأمتار)
ورؤية إحصائياتي، حتى أقارنها مع المحاسب.

| المجلد       | ما هو                                                   | المنفذ |
| ------------ | ------------------------------------------------------- | ------ |
| `metrix-web` | الموقع — React 19 (Vite)، TypeScript، Zustand، Tailwind | 3000   |
| `metrix-api` | الـ API — NestJS، TypeScript، Prisma 7                  | 3001   |
| (Docker)     | قاعدة البيانات — PostgreSQL 18                          | 5432   |

## ما تحتاجه

- **Node.js 24.15 أو أحدث** (`node -v`)
- **Docker Desktop** (لتشغيل PostgreSQL) — https://www.docker.com/products/docker-desktop/
- **Git**

## الإعداد لأول مرة

</div>

```bash
# 0. Get the code
git clone https://github.com/kailuatalahmeh-max/metrix.git
cd metrix

# 1. Start the database
docker compose up -d

# 2. Set up the API
cd metrix-api
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npm install                 # also runs "prisma generate"
npm run prisma:migrate      # creates the tables in the database

# 3. Set up the website
cd ../metrix-web
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npm install
```

<div dir="rtl">

| الخطوة | ماذا تفعل |
| --- | --- |
| 0 | تنزيل الكود من GitHub |
| 1 | تشغيل قاعدة البيانات |
| 2 | إعداد الـ API: نسخ ملف `.env`، تثبيت الحزم (يشغّل `prisma generate` أيضاً)، إنشاء الجداول |
| 3 | إعداد الموقع: نسخ ملف `.env` وتثبيت الحزم |

## تشغيل المشروع (كل يوم)

تأكد أن قاعدة البيانات تعمل: `docker compose up -d`.

ثم افتح **نافذتي Terminal**:

</div>

```bash
# Terminal 1 — API
cd metrix-api
npm run start:dev           # http://localhost:3001
```

```bash
# Terminal 2 — Website
cd metrix-web
npm run dev                 # http://localhost:3000
```

<div dir="rtl">

## صفحات الموقع

| الصفحة       | الرابط                          | ماذا تعرض                                                  |
| ------------ | ------------------------------- | ---------------------------------------------------------- |
| لوحة التحكم  | `/`                             | الأمتار والأعمال منذ آخر دفعة، آخر 5 أعمال، تسجيل دفعة      |
| الورش        | `/workshops`                    | جدول كل الأعمال، مع زر تعديل وزر حذف                       |
| إضافة ورشة   | `/workshops/new`                | نموذج لحفظ عمل جديد                                        |
| تعديل ورشة   | `/workshops/edit/:workshopId`   | نموذج لتعديل عمل واحد                                      |
| غير موجود    | أي رابط آخر                     | صفحة 404 مع رابط للعودة إلى لوحة التحكم                    |

### اللغات

الموقع يدعم **الإنجليزية** (من اليسار لليمين) و**العربية** (من اليمين لليسار).

- استخدم الزر في القائمة العلوية لتغيير اللغة.
- يُحفظ اختيارك في المتصفح (`localStorage`، المفتاح `metrix-language`)، فيبقى بعد تحديث الصفحة.
- كل النصوص موجودة في `src/i18n/locales/en.ts` و `ar.ts`. إذا أضفت نصاً في `en.ts` أضفه في `ar.ts` أيضاً — TypeScript يعرض خطأ إذا نسيت.

## مسارات الـ API

| الطريقة | المسار                  | ماذا يفعل                                                |
| ------- | ----------------------- | -------------------------------------------------------- |
| POST    | `/workshop`             | حفظ عمل جديد                                             |
| GET     | `/workshop`             | جلب كل الأعمال، الأحدث أولاً                             |
| PUT     | `/workshop/:workshopId` | تعديل عمل واحد (أرسل كل الحقول، 404 إذا لم يكن موجوداً)  |
| DELETE  | `/workshop/:workshopId` | حذف عمل واحد (404 إذا لم يكن موجوداً)                    |
| POST    | `/payment`              | حفظ دفعة                                                 |
| GET     | `/statistics`           | مجموع الأمتار وعدد الأعمال منذ آخر دفعة                  |

مثال على body لـ `POST /workshop` و `PUT /workshop/:workshopId`:

</div>

```json
{
  "customerName": "Ali",
  "productName": "Marble",
  "region": "Amman",
  "meters": 12.5
}
```

<div dir="rtl">

- `customerName` و `region`: نص، من 3 إلى 100 حرف. مطلوب.
- `productName`: نص، 100 حرف كحد أقصى. **اختياري** (يُحفظ `null`).
- تُحذف المسافات من بداية النص ونهايته.
- `meters`: رقم موجب، منزلتان عشريتان كحد أقصى.

مثال على body لـ `POST /payment` (الحقل `amount` اختياري):

</div>

```json
{
  "amount": 150
}
```

<div dir="rtl">

مثال على رد `GET /statistics`:

</div>

```json
{
  "success": true,
  "data": {
    "totalMeters": 37.5,
    "workshopCount": 3,
    "lastPayment": "2026-11-10T09:30:00.000Z"
  }
}
```

<div dir="rtl">

قيمة `lastPayment` تكون `null` إذا لم توجد أي دفعة بعد.

**قواعد الـ API:**

- الحقول الخاطئة أو غير المعروفة في الـ body تُرجع خطأ **400** (`ValidationPipe`).
- كل مستخدم يستطيع إرسال **30 طلباً في الدقيقة**. بعدها يُرجع الـ API خطأ **429** (`ThrottlerGuard`).
- أخطاء قاعدة البيانات تتحول إلى أخطاء HTTP واضحة (`PrismaErrorFilter`):
  غير موجود ← **404**، مكرر ← **409**، قاعدة البيانات متوقفة ← **503**.

## جداول قاعدة البيانات

| الجدول     | الحقول                                                               |
| ---------- | -------------------------------------------------------------------- |
| `Workshop` | `id`، `customerName`، `productName`، `region`، `meters`، `createdAt` |
| `Payment`  | `id`، `amount`، `createdAt`                                          |

الحقل `createdAt` يُحفظ تلقائياً.

## مجلدات المشروع

</div>

```
metrix/
├── docker-compose.yml          → يشغّل PostgreSQL في Docker
├── docs/                       → هذه الملفات (en و ar)
├── metrix-api/
│   ├── prisma/
│   │   ├── schema.prisma       → الجداول
│   │   └── migrations/         → تاريخ تغييرات قاعدة البيانات
│   ├── prisma.config.ts        → إعدادات Prisma (يقرأ .env)
│   └── src/
│       ├── main.ts             → هنا يبدأ الـ API
│       ├── app.module.ts       → يربط كل الـ modules
│       ├── common/filters/     → يحوّل أخطاء Prisma إلى أخطاء HTTP
│       ├── prisma/             → الاتصال بقاعدة البيانات
│       ├── workshop/           → الأعمال
│       ├── payment/            → الدفعات
│       └── statistics/         → الإحصائيات
└── metrix-web/
    ├── index.html              → صفحة HTML الوحيدة
    ├── vite.config.ts          → إعدادات Vite (المنفذ 3000، "@" = src)
    └── src/
        ├── main.tsx            → هنا يبدأ الموقع
        ├── App.tsx             → المسارات (أي صفحة لأي رابط)
        ├── index.css           → التنسيقات العامة
        ├── components/         → Layout (القائمة + زر اللغة)، Spinner، ConfirmModal
        ├── pages/              → مجلد لكل صفحة (.tsx + .module.css)
        ├── store/              → مخازن Zustand (تتكلم مع الـ API، تحفظ اللغة)
        ├── i18n/               → النصوص الإنجليزية والعربية
        ├── api/handleError.ts  → يعرض رسالة الخطأ (toast)
        └── types/              → أنواع TypeScript
```

<div dir="rtl">

## أوامر مفيدة

داخل `metrix-api`:

| الأمر                     | ماذا يفعل                                                 |
| ------------------------- | --------------------------------------------------------- |
| `npm run start:dev`       | تشغيل الـ API، ويعيد التشغيل بعد كل تغيير في الكود       |
| `npm run build`           | بناء الـ API                                              |
| `npm test`                | تشغيل الاختبارات                                          |
| `npm run prisma:migrate`  | بعد تغيير `schema.prisma`: تحديث قاعدة البيانات           |
| `npm run prisma:generate` | إنشاء TypeScript client من جديد                           |
| `npm run prisma:studio`   | فتح موقع لرؤية وتعديل البيانات في قاعدة البيانات         |

داخل `metrix-web`:

| الأمر           | ماذا يفعل                             |
| --------------- | ------------------------------------- |
| `npm run dev`   | تشغيل الموقع                          |
| `npm run build` | إنشاء ملفات الإنتاج في `dist/`        |
| `npm run lint`  | فحص الكود                             |

## حفظ عملك على GitHub

</div>

```bash
git status                  # see what changed
git add .                   # choose all changes
git commit -m "Short message"
git push                    # send to GitHub
```

<div dir="rtl">

## إيقاف قاعدة البيانات

</div>

```bash
docker compose down         # stops it, your data is kept
docker compose down -v      # stops it and DELETES all data
```
