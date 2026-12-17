# سجل التغييرات (Changelog)

جميع التحديثات المهمة في **CatchKit** موثّقة في هذا الملف.

## [v1.1.4] — 2026-12-17
### الإضافات والميزات الجديدة (Added)
- **ترقية موحّدة لـ `@catchkit-dev/sdk` (`v1.1.0`) و `Java SDK` (`v1.0.0`):** إضافة `retry`، `fallback`، `measure`، `scope`/`withScope`، `run`، `setOnError`، اختصارات `throwIf` و `withContext`، وتوسيع `ensure` (`positive`, `range`, `email`, `notEmpty`, `matches`) مع دعم `map`/`recover`/`orElse` في Java `Result`.
- **تحديث `@catchkit-dev/cli` (`v1.1.3`):** تضمين `JavaPlatformAdapter` في السيرفر المحلي وأحدث تحسينات لوحة التحكم.

## [v1.1.3] — 2026-12-07
### الإضافات والميزات الجديدة (Added)
- **دعم لغة Java (`Java 17+`, `JavaFX`, `Spring Boot`):** إطلاق حزمة `dev.catchkit:catchkit-sdk` (`catchkit-sdk-1.0.0.jar`) بدون اعتماديات خارجية، مع فرض فصل كلاس الإعدادات (`CatchKitConfiguration`) وكتالوج الأخطاء (`CatchKitErrorCatalog`) عبر `CatchKit.bootstrap(...)`، ودعم `defineGroup`، `Ensure`، `trySync`/`tryAsync`، `run`، `setOnError`، ومحوّل `JavaPlatformAdapter` على السيرفر المحلي.
- **تحديث التوثيق والـ Landing Page:** إضافة قسم التوثيق الكامل لحزمة Java مع رابط التحميل المباشر وطرق التثبيت عبر Direct JAR و Maven و Gradle.
- **تحسينات لوحة التحكم والـ SDK:** تحديث مباشر `Live (5s)`، نسبة الحل في `Resolved Issues`، بحث ونسخ في `Registry`، وتقليص حجم `@catchkit-dev/sdk`.

## [v1.1.1] — 2026-12-03
### الإصلاحات والتحسينات (Fixed & Improved)
- **`@catchkit-dev/cli`:** تشغيل لوحة التحكم المدمجة عبر `next start` باستخدام اعتماديات npm القياسية بدون `node_modules` داخل الحزمة (تقليص الحجم إلى `3.8 MB` وحل مشكلة تشغيل الـ Dashboard عند التثبيت العالمي).
- **السيرفر المحلي:** استبدال رسالة الجذر بـ JSON لحالة السيرفر ورابط الـ Dashboard، وإضافة `--skip-generate` لتهيئة قاعدة SQLite التلقائية.

## [v1.1.0] — 2026-12-03
### الإضافات (Added)
- **CLI مستقل ومتكامل (`@catchkit-dev/cli`):** تضمين السيرفر المحلي ولوحة التحكم (`Dashboard`) وملف `schema.prisma` داخل الحزمة لتعمل مباشرة عبر `npx @catchkit-dev/cli start` و`catchkit open` على أي جهاز.

## [v1.0.0] — 2026-12-03
### الإضافات (Added)
- **`@catchkit-dev/sdk`:** سجل الأخطاء المركزي `ExceptionRegistry` (`defineGroup`)، كائن `CatchKitException`، أداة التحقق `ensure`، معالج الأخطاء `ExceptionHandler` (`trySync` / `tryAsync`)، أداة الخصوصية `PrivacyRedactor` (مع حماية `.env` وحقول المطور المخصصة)، محلل `StackTraceParser`، وطبقة الإرسال `HttpTransport` (مع Batching و Retry).
- **تكاملات أطر العمل على npm:** `@catchkit-dev/integration-node` و `@catchkit-dev/integration-browser` و `@catchkit-dev/integration-express` و `@catchkit-dev/integration-nestjs`.
- **السيرفر المحلي:** خادم `NestJS` لاستقبال الأحداث وتوليد البصمة (`Fingerprinting`) وتقديم APIs عبر `Prisma ORM` + `SQLite`.
- **لوحة التحكم (`Dashboard`):** واجهة `Next.js` + `Recharts` تشمل بطاقات الملخص، منحنى الأخطاء آخر 24 ساعة، توزيع الخطورة، أكثر الأكواد تكراراً، إدارة الـ `Issues`، تفاصيل الحدث والـ Stack Trace، سجل التعريفات `Exception Registry`، قائمة جانبية ثابتة، ووضع `Dark / Light Mode`.
- **أداة الـ CLI:** أوامر `start`، `stop`، `status`، `open`، `doctor`، `reset`، و `help`.
