<div align="center">
  <img src="./public-showcase/assets/catchkit-logo.png" alt="CatchKit Logo" width="120" />
  <h1>CatchKit</h1>
  <p><strong>منصة ذكية لإدارة الاستثناءات وتحليل الأخطاء محلياً (Local-First)</strong></p>
  <p>
    تعريف مركزي للأخطاء • التقاط تلقائي • حماية الخصوصية • Dashboard محلية و CLI
  </p>
  <p>
    <a href="https://www.npmjs.com/package/@catchkit-dev/sdk">
      <img src="https://img.shields.io/badge/%40catchkit--dev%2Fsdk-v1.0.1-cb3837" alt="npm sdk version" />
    </a>
    <a href="https://www.npmjs.com/package/@catchkit-dev/cli">
      <img src="https://img.shields.io/badge/%40catchkit--dev%2Fcli-v1.1.3-10b981" alt="npm cli version" />
    </a>
    <a href="./landing/public/downloads/catchkit-sdk-1.0.0.jar">
      <img src="https://img.shields.io/badge/Java%20SDK%20(17%2B)-v1.0.0-f59e0b" alt="java sdk version" />
    </a>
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
    TSApp["تطبيقك (Node / Browser / NestJS / Express)"] --> TSSDK["@catchkit-dev/sdk (v1.0.1)"]
    JavaApp["تطبيقك (Java 17+ / JavaFX / Spring Boot)"] --> JavaSDK["catchkit-sdk-1.0.0.jar (v1.0.0)"]
    TSSDK -->|"HTTP POST /api/v1"| Server["CatchKit Local Server (NestJS)"]
    JavaSDK -->|"HTTP POST /api/v1"| Server
    Server --> DB[("SQLite via Prisma")]
    DB --> UI["CatchKit Dashboard (Next.js + Recharts)"]
```

---

## التثبيت عبر npm

| الحزمة | الاستخدام | أمر التثبيت |
|---|---|---|
| `@catchkit-dev/sdk` | الحزمة الأساسية (Core SDK) | `npm install @catchkit-dev/sdk` |
| `@catchkit-dev/integration-node` | تكامل Node.js | `npm install @catchkit-dev/sdk @catchkit-dev/integration-node` |
| `@catchkit-dev/integration-browser` | تكامل المتصفح (Browser) | `npm install @catchkit-dev/sdk @catchkit-dev/integration-browser` |
| `@catchkit-dev/integration-express` | تكامل Express | `npm install @catchkit-dev/sdk @catchkit-dev/integration-express` |
| `@catchkit-dev/integration-nestjs` | تكامل NestJS | `npm install @catchkit-dev/sdk @catchkit-dev/integration-nestjs` |
| `@catchkit-dev/cli` | أداة سطر الأوامر (CLI) `v1.1.3` | `npm install -g @catchkit-dev/cli` |
| `dev.catchkit:catchkit-sdk` | حزمة Java 17+ (`Core / JavaFX / Spring Boot`) `v1.0.0` | تحميل [`catchkit-sdk-1.0.0.jar`](./landing/public/downloads/catchkit-sdk-1.0.0.jar) |

> للتشغيل المباشر بدون تثبيت عالمي للـ CLI: `npx @catchkit-dev/cli start`

---

## تثبيت واستخدام حزمة Java (`Java 17+`)

حزمة Java مجمّعة بدون أي اعتماديات خارجية (**Zero-Dependency**):

1. **تحميل مباشر (IntelliJ / Eclipse / JavaFX):** حمّل [`catchkit-sdk-1.0.0.jar`](./landing/public/downloads/catchkit-sdk-1.0.0.jar) وأضفه إلى `Libraries` في مشروعك.
2. **Maven:**
   ```bash
   mvn install:install-file -Dfile=catchkit-sdk-1.0.0.jar -DgroupId=dev.catchkit -DartifactId=catchkit-sdk -Dversion=1.0.0 -Dpackaging=jar
   ```
3. **Gradle:**
   ```groovy
   implementation files('libs/catchkit-sdk-1.0.0.jar')
   ```

### مثال الاستخدام (فصل الإعدادات + مجموعات الأخطاء)
```java
// 1. كلاس الإعدادات المستقل
public final class CatchKitSetup implements CatchKitConfiguration {
    @Override
    public void configure(CatchKitConfig.Builder config) {
        config.projectId("orders-java-service")
              .environment("development")
              .endpoint("http://127.0.0.1:4318")
              .release("1.0.0");
    }
}

// 2. كلاس كتالوج الأخطاء المستقل (Auth, Order, Email)
public final class AppErrors implements CatchKitErrorCatalog {
    public static final class Order { public static ExceptionDefinition OUT_OF_STOCK; }

    @Override
    public void registerErrors(ExceptionRegistry registry) {
        ExceptionGroup orders = registry.defineGroup("orders");
        Order.OUT_OF_STOCK = orders.define("ORD_002", "Out of stock", Severity.HIGH, 409);
    }
}

// 3. التشغيل في Main / JavaFX / Spring Boot
CatchKit.bootstrap(new CatchKitSetup(), new AppErrors());
JavaIntegration.install();
CatchKit.run(() -> Ensure.that(stock > 0, AppErrors.Order.OUT_OF_STOCK));
```

---

## أبرز تحديثات الإصدار `v1.1.3`
- **دعم لغة Java (`v1.0.0`):** إطلاق `catchkit-sdk-1.0.0.jar` لـ Java 17+ و JavaFX و Spring Boot مع فرض فصل الإعدادات وكتالوج الأخطاء.
- **تحسينات الـ SDK والـ Dashboard:** تقليص حجم `@catchkit-dev/sdk`، إضافة التحديث المباشر `Live (5s)`، ونسبة الحل في `Resolved Issues`، وبحث ونسخ الأكواد في صفحة `Registry`.
- **تحديث الـ Landing Page والتوثيق:** تصميم مريح مقسّم حسب اللغة مع محرر أكواد ملون بأرقام الأسطر ورابط تحميل مباشر لحزمة Java.

---

## البدء السريع

### 1. تشغيل المنصة محلياً
```bash
catchkit start
catchkit open
```

### 2. الاستخدام داخل مشروعك
```ts
import { CatchKit } from '@catchkit-dev/sdk';
import { nodeIntegration } from '@catchkit-dev/integration-node';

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
