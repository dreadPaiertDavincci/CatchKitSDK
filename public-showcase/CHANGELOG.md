# سجل التغييرات (Changelog)

جميع التحديثات المهمة في **CatchKit** موثّقة في هذا الملف.

## [v1.0.0] — 2026-12-03
### الإضافات (Added)
- **`@catchkit-dev/sdk`:** سجل الأخطاء المركزي `ExceptionRegistry` (`defineGroup`)، كائن `CatchKitException`، أداة التحقق `ensure`، معالج الأخطاء `ExceptionHandler` (`trySync` / `tryAsync`)، أداة الخصوصية `PrivacyRedactor` (مع حماية `.env` وحقول المطور المخصصة)، محلل `StackTraceParser`، وطبقة الإرسال `HttpTransport` (مع Batching و Retry).
- **تكاملات أطر العمل على npm:** `@catchkit-dev/integration-node` و `@catchkit-dev/integration-browser` و `@catchkit-dev/integration-express` و `@catchkit-dev/integration-nestjs`.
- **السيرفر المحلي:** خادم `NestJS` لاستقبال الأحداث وتوليد البصمة (`Fingerprinting`) وتقديم APIs عبر `Prisma ORM` + `SQLite`.
- **لوحة التحكم (`Dashboard`):** واجهة `Next.js` + `Recharts` تشمل بطاقات الملخص، منحنى الأخطاء آخر 24 ساعة، توزيع الخطورة، أكثر الأكواد تكراراً، إدارة الـ `Issues`، تفاصيل الحدث والـ Stack Trace، سجل التعريفات `Exception Registry`، قائمة جانبية ثابتة، ووضع `Dark / Light Mode`.
- **أداة الـ CLI:** أوامر `start`، `stop`، `status`، `open`، `doctor`، `reset`، و `help`.
