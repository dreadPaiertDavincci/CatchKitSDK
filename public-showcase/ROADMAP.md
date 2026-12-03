# خارطة الطريق (CatchKit Roadmap)

## v1.0.0 — المنصة الأساسية (تم الإطلاق)
- [x] بروتوكول موحّد (`JSON Schema` + `OpenAPI`)
- [x] مكتبة TypeScript SDK (`defineGroup`, `CatchKitException`, `ensure`, `trySync`/`tryAsync`, `PrivacyRedactor`, `HttpTransport`)
- [x] تكاملات أطر العمل (`node`, `browser`, `express`, `nestjs`)
- [x] السيرفر المحلي (`NestJS` + `Prisma` + `SQLite` + `Fingerprinting`)
- [x] لوحة التحكم (`Next.js` + `Recharts` + وضع ليلي ونهاري)
- [x] أداة سطر الأوامر (`start`, `stop`, `status`, `open`, `doctor`, `reset`, `help`)

## القادم (Upcoming)
- [ ] **التنبيهات (Alerts & Webhooks):** إرسال إشعارات إلى Slack أو Discord أو Webhooks عند وقوع أخطاء `CRITICAL`.
- [ ] **دعم لغات برمجة إضافية:** إصدار SDKs رسمية لـ **Python** (Django/FastAPI)، **Java** (Core + Spring Boot)، و **Go** (Core + Gin).
- [ ] **مقارنة الإصدارات (Release Regression Tracking):** تتبع ارتفاع الأخطاء بعد كل إصدار جديد.
- [ ] **النشر على npm:** إتاحة `@catchkit/sdk` و `@catchkit/cli` و `@catchkit/integration-*` للتثبيت العام.
