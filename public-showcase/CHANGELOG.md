# Changelog

All notable changes to **CatchKit** are documented in this file.

## [v1.0.0] — 2026-12-03
### Added
- **@catchkit/sdk:** Centralized `ExceptionRegistry` (`defineGroup`), `CatchKitException`, `ensure` contract helpers, `ExceptionHandler` (`trySync` / `tryAsync`), `PrivacyRedactor` (with `.env` and custom key protection), `StackTraceParser`, and `HttpTransport` (batching + exponential backoff retry).
- **Framework Integrations:** Official integrations for `node`, `browser`, `express`, and `nestjs`.
- **Local Monitoring Server:** NestJS ingestion, fingerprinting, dynamic platform adapters, and management APIs backed by Prisma ORM + SQLite.
- **CatchKit Dashboard:** Next.js + Recharts UI with Overview KPIs, 24h Error Timeline, Severity Donut, Top Error Codes, Issues Management, Issue Details, Exception Registry, Sticky Sidebar, and Dark/Light Mode.
- **CatchKit CLI:** `start`, `stop`, `status`, `open`, `doctor`, `reset`, and `help` commands.
