# خارطة الطريق (CatchKit Roadmap)

## v1.0.0 — المنصة الأساسية (تم الإطلاق)
- [x] بروتوكول موحّد (`JSON Schema` + `OpenAPI`)
- [x] مكتبة TypeScript SDK (`defineGroup`, `CatchKitException`, `ensure`, `trySync`/`tryAsync`, `PrivacyRedactor`, `HttpTransport`)
- [x] تكاملات أطر العمل (`node`, `browser`, `express`, `nestjs`)
- [x] السيرفر المحلي (`NestJS` + `Prisma` + `SQLite` + `Fingerprinting`)
- [x] لوحة التحكم (`Next.js` + `Recharts` + وضع ليلي ونهاري)
- [x] أداة سطر الأوامر (`start`, `stop`, `status`, `open`, `doctor`, `reset`, `help`)
- [x] **النشر على npm:** إتاحة `@catchkit-dev/sdk` و`@catchkit-dev/integration-*` و`@catchkit-dev/cli`

## v1.1.x — التشغيل المستقل والوثائق (تم الإطلاق)
- [x] **CLI مستقل ومتكامل (`v1.1.1`):** تضمين السيرفر المحلي ولوحة التحكم وقاعدة SQLite التلقائية داخل `@catchkit-dev/cli`.
- [x] **Landing Page + مرجع API كامل:** توثيق تفصيلي ثنائي اللغة (`AR / EN`) مطابق 100% لواجهات الـ SDK الفعلية.

## v2.0.0 — الجاهزية للإنتاج واسع النطاق (Production-Ready Roadmap)
- [ ] **دعم PostgreSQL:** خيار قاعدة بيانات إنتاجية بجانب SQLite لتحمّل الترافيك العالي وتعدد السيرفرات.
- [ ] **التنبيهات الفورية (Alerts & Webhooks):** إرسال إشعارات تلقائية إلى **Slack / Discord / Email / Webhooks** عند وقوع أخطاء `CRITICAL` أو عودة خطأ تم حله (Regression).
- [ ] **أمان الإنتاج وSource Maps:** مصادقة **API Keys** + تحليل **Source Maps** لعرض أسطر TypeScript الأصلية بعد الـ Build.
- [ ] **دعم لغات برمجة إضافية:** إصدار SDKs رسمية لـ **Python** (Django/FastAPI)، **Java** (Core + Spring Boot)، و **Go** (Core + Gin).
