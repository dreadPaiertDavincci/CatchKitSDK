<div align="center">
  <img src="./public-showcase/assets/catchkit-logo.png" alt="CatchKit Logo" width="120" />
  <h1>CatchKit</h1>
  <p><strong>منصة ذكية لإدارة الاستثناءات وتحليل الأخطاء محلياً (Local-First)</strong></p>
  <p>
    تعريف مركزي للأخطاء • التقاط تلقائي • حماية الخصوصية • Dashboard محلية و CLI
  </p>
</div>

---

## لماذا CatchKit؟

غالباً ما يكتب المطورون `throw new Error("...")` بشكل عشوائي داخل ملفات المشروع بدون أكواد موحّدة، وبدون تصنيف خطورة، وبدون رؤية واضحة للأخطاء المتكررة.

**CatchKit** يحل هذه المشكلة في أداة متكاملة واحدة:
1. **سجل استثناءات مركزي (`ExceptionRegistry`):** عرّف جميع أخطاء مشروعك في مكان واحد (`defineGroup`) مع الكود، درجة الخطورة، وحالة HTTP.
2. **عقود تحقق نظيفة (`ensure`) ومعالجة آمنة (`trySync` / `tryAsync`):** استبدل تكرار `if / throw` و `try / catch` بسطر واحد واضح.
3. **التقاط تلقائي بدون تعقيد:** تكامل جاهز مع **Node.js** و **Browser** و **Express** و **NestJS** مع تحليل الـ Stack Trace وإخفاء البيانات الحساسة تلقائياً (`password`, `token`, `.env`, وحقول المطور المخصصة).
4. **لوحة تحكم محلية (`Dashboard`) و `CLI`:** راقب الأخطاء المجمّعة (`Issues`)، الرسوم البيانية (آخر 24 ساعة، توزيع الخطورة، أكثر الأكواد تكراراً)، وسجل التعريفات مباشرة على جهازك.

---

## المعمارية (Architecture)

```mermaid
flowchart LR
    App["تطبيقك (Node / Browser / NestJS / Express)"] --> SDK["@catchkit/sdk"]
    SDK -->|"HTTP POST /api/v1"| Server["CatchKit Local Server (NestJS)"]
    Server --> DB[("SQLite via Prisma")]
    DB --> UI["CatchKit Dashboard (Next.js + Recharts)"]
```

---

## البدء السريع

### 1. تشغيل المنصة محلياً
```bash
catchkit start
catchkit open
```

### 2. الاستخدام داخل مشروعك
```ts
import { CatchKit } from '@catchkit/sdk';
import { nodeIntegration } from '@catchkit/integration-node';

// تهيئة تلقائية بدون إعدادات معقدة
CatchKit.init({ environment: 'development', release: '1.0.0' });
nodeIntegration.install();

// تعريف أخطاء المشروع في مكان مركزي
const OrderErrors = CatchKit.defineGroup('orders', {
  NOT_FOUND: {
    code: 'ORD_001',
    message: 'Order not found',
    severity: 'HIGH',
    httpStatus: 404,
  },
});

await CatchKit.syncRegistry();

// التحقق من الشروط بسطر واحد
CatchKit.ensure.defined(order, OrderErrors.NOT_FOUND, {
  context: { orderId: 'ORD-77' },
});
```

---

## أوامر الـ CLI

| الأمر | الوظيفة |
|---|---|
| `catchkit start` | تشغيل السيرفر المحلي (`4318`) والـ Dashboard (`4319`) |
| `catchkit stop` | إيقاف السيرفر والـ Dashboard |
| `catchkit status` | فحص حالة التشغيل والروابط |
| `catchkit open` | فتح الـ Dashboard في المتصفح |
| `catchkit doctor` | فحص نسخة Node.js، البناء، قاعدة البيانات، وصحة الاتصال بالسيرفر |
| `catchkit reset` | تصفير قاعدة البيانات المحلية (حذف جميع الأخطاء والأحداث) |
| `catchkit help` | عرض جميع الأوامر والخيارات والأمثلة |

---

## روابط المشروع
- [خارطة الطريق (Roadmap)](./public-showcase/ROADMAP.md)
- [سجل التغييرات (Changelog)](./public-showcase/CHANGELOG.md)
